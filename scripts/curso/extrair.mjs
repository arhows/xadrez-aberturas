// Converte os PGN de um capítulo do curso em colunas e notas no formato de scripts/curso/<capitulo>.cjs.
// Uso: node scripts/curso/extrair.mjs <capitulo> <pasta dos PGN> [--gravar]
//   Sem --gravar, só mostra o resultado (para escolher as colunas e conferir os cortes).
//   Com --gravar, escreve scripts/curso/<capitulo>.cjs com os lances, as avaliações do curso e as
//   partidas citadas; os comentários ficam com o texto original entre [[ ]] para serem traduzidos.
//   Depois da tradução o .cjs passa a ser a fonte: não rode --gravar de novo por cima dele.
//
// Regras:
// - A linha principal de cada PGN e os caminhos listados em `colunas` viram colunas; as demais variantes
//   viram notas da linha de onde saem (subnotas quando saem de uma nota).
// - Variantes em que as pretas (o lado do repertório) jogam outro lance são marcadas `fora` (foraDoTreino):
//   aparecem no Estudo e no Explorar, mas o Treino cobra um único lance por posição.
// - Linhas que terminam numa partida citada são cortadas na última avaliação do curso (ou 5 lances depois
//   do desvio, se não houver avaliação); o resto da partida fica para o Estudo de partidas.
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { anotacaoDe, avaliacaoDe, lerPgn, partidaCitada } from './pgn-arvore.mjs'
import { CAPITULOS } from './capitulos.mjs'

const [nome, pasta] = process.argv.slice(2)
const gravar = process.argv.includes('--gravar')
const config = CAPITULOS[nome]
if (!config || !pasta) throw new Error('uso: node scripts/curso/extrair.mjs <capitulo> <pasta dos PGN> [--gravar]')

const pgn = (sans, desde = 1) =>
  sans
    .slice(desde - 1)
    .map((san, i) => {
      const ply = desde + i
      return ply % 2 ? `${(ply + 1) / 2}. ${san}` : i === 0 ? `${ply / 2}... ${san}` : san
    })
    .join(' ')
const chave = (ply, san) => `${Math.ceil(ply / 2)}${ply % 2 ? '.' : '...'} ${san}`
const letras = 'abcdefghijklmnopqrstuvwxyz'

/** Comentários de um trecho de linha que não são a referência da partida. */
const textos = (lances) => {
  const sinais = lances.filter((l) => anotacaoDe(l.nags)).map((l) => chave(l.ply, l.san) + anotacaoDe(l.nags))
  return [
    ...(sinais.length ? [`sinais: ${sinais.join(', ')}`] : []),
    ...lances.flatMap((l) => l.comentarios.filter((c) => !partidaCitada(c)).map((c) => `${chave(l.ply, l.san)}: ${c}`)),
  ]
}

/** A variante (ou alguma subvariante dela) tem avaliação do curso? */
const temAvaliacao = (linha) => linha.lances.some((l) => avaliacaoDe(l.nags) || l.variantes.some(temAvaliacao))

/**
 * Até que ply a linha fica no capítulo. Linha que termina numa partida citada é cortada na avaliação do
 * curso (a última nas colunas dos PGN, a primeira nas demais) e estendida até 4 lances adiante se houver
 * ali variantes avaliadas; sem avaliação, 5 lances depois do desvio. Corte num lance das brancas ganha a
 * resposta das pretas, para a linha terminar num lance do repertório.
 */
function corte(lances, principal) {
  const fim = lances.at(-1).ply
  const citada = lances.flatMap((l) => l.comentarios).some((c) => partidaCitada(c))
  if (!citada) return fim
  const avaliados = lances.filter((l) => avaliacaoDe(l.nags)).map((l) => l.ply)
  // Coluna sem avaliação na linha: vai até o último lance de onde sai uma variante avaliada.
  const ramos = lances.filter((l) => l.variantes.some(temAvaliacao)).map((l) => l.ply)
  let ate = avaliados.length
    ? principal ? avaliados.at(-1) : avaliados[0]
    : principal && ramos.length ? ramos.at(-1) : Math.min(fim, lances[0].ply + 9)
  const limite = ate + 8
  for (const l of lances) if (l.ply > ate && l.ply <= limite && l.variantes.some(temAvaliacao)) ate = l.ply
  if (ate % 2 === 1 && ate < fim) ate++
  return ate
}

const colunas = []
const notas = []
const descartadas = []
const caminhosColuna = new Map(config.colunas.map((c) => [c.caminho, c]))

// Cada linha (coluna ou nota) recebe os lances completos desde 1.e4.
const DUVIDOSO = [2, 4, 6] // ?, ??, ?!

/**
 * O Treino não pode cobrar um lance que o curso marca como ruim. Se um lance das pretas da linha (fora o
 * próprio desvio) tem ?, ?? ou ?!, a linha segue pela alternativa das pretas que o curso dá ali, e o lance
 * marcado vira uma nota fora do treino; sem alternativa, a linha termina antes dele.
 */
function semLanceRuim(linhaPgn, ate) {
  const lances = linhaPgn.lances
  const i = lances.findIndex((l, k) => k > 0 && l.ply <= ate && l.ply % 2 === 0 && l.nags.some((n) => DUVIDOSO.includes(n)))
  if (i < 0) return null
  const ruim = lances[i]
  const melhor = ruim.variantes.find((v) => !v.lances[0].nags.some((n) => DUVIDOSO.includes(n)))
  if (!melhor) return { ...linhaPgn, lances: lances.slice(0, i) }
  // A partida citada seguiu o lance marcado: a referência vai para a nota dele.
  const partida = lances.slice(i).flatMap((l) => l.comentarios).filter((c) => partidaCitada(c))
  const nota = { inicio: ruim.ply, comentarios: [], lances: [{ ...ruim, comentarios: [...ruim.comentarios, ...partida], variantes: [] }] }
  const [primeiro, ...resto] = melhor.lances
  const outras = ruim.variantes.filter((v) => v !== melhor)
  return { ...linhaPgn, lances: [...lances.slice(0, i), { ...primeiro, variantes: [...primeiro.variantes, nota, ...outras] }, ...resto] }
}

function processar(linhaPgn, prefixo, id, ehColuna, fora, info) {
  let lances = linhaPgn.lances
  let ate = corte(lances, prefixo.length === 0)
  if (!fora) {
    for (let trocada; (trocada = semLanceRuim({ ...linhaPgn, lances }, ate)); ) {
      lances = trocada.lances
      ate = Math.min(corte(lances, prefixo.length === 0), lances.at(-1).ply)
    }
    linhaPgn = { ...linhaPgn, lances }
  }
  const proprios = lances.filter((l) => l.ply <= ate)
  const sans = [...prefixo, ...proprios.map((l) => l.san)]
  const avaliacao = [...proprios].reverse().map((l) => avaliacaoDe(l.nags)).find(Boolean) ?? null
  const citada = lances.flatMap((l) => l.comentarios).map(partidaCitada).find(Boolean) ?? null
  const registro = {
    id,
    sans,
    desvio: prefixo.length + 1,
    avaliacao,
    citada,
    textos: [...linhaPgn.comentarios.map((c) => `início: ${c}`), ...textos(proprios)],
    fora,
    ...info,
  }
  ;(ehColuna ? colunas : notas).push(registro)

  // Variantes de cada lance mantido: viram colunas (se listadas) ou notas desta linha.
  let n = 0
  for (const l of proprios) {
    const antes = sans.slice(0, l.ply - 1)
    for (const v of l.variantes) {
      const caminho = pgn([...antes, v.lances[0].san])
      const cfg = caminhosColuna.get(caminho)
      const vFora = fora || v.inicio % 2 === 0
      if (cfg) {
        processar(v, antes, `c${String(colunas.length + 1).padStart(2, '0')}`, true, false, { cfg })
        continue
      }
      const nivel = id.split('-').length // c01 → 1 (letras), c01-a → 2 (números), c01-a-1 → 3 (letras)
      const sufixo = nivel % 2 === 1 ? letras[n] : String(n + 1)
      n++
      processar(v, antes, `${id}-${sufixo}`, false, vFora, { base: id, sufixo })
    }
  }
  for (const l of lances.filter((x) => x.ply > ate)) {
    for (const v of l.variantes) descartadas.push(`${id} depois de ${chave(ate, sans[ate - 1])}: (${chave(v.inicio, v.lances[0].san)} …)`)
  }
}

for (const arquivo of config.arquivos) {
  const { arvore } = lerPgn(join(pasta, arquivo.pgn))
  processar(arvore, [], `c${String(colunas.length + 1).padStart(2, '0')}`, true, false, { cfg: arquivo })
}

// Renumera as colunas na ordem dos grupos (e, dentro do grupo, na ordem em que aparecem nos PGN).
const ordemGrupo = (c) => config.grupos.findIndex((g) => g.id === c.cfg.grupo)
const novos = new Map(
  [...colunas]
    .sort((a, b) => ordemGrupo(a) - ordemGrupo(b) || colunas.indexOf(a) - colunas.indexOf(b))
    .map((c, i) => [c.id, `c${String(i + 1).padStart(2, '0')}`]),
)
const renomear = (id) => id && id.replace(/^c\d+/, (c) => novos.get(c))
for (const c of colunas) c.id = renomear(c.id)
colunas.sort((a, b) => a.id.localeCompare(b.id))
for (const n of notas) {
  n.id = renomear(n.id)
  n.base = renomear(n.base)
}
notas.sort((a, b) => a.id.split('-')[0].localeCompare(b.id.split('-')[0]))
if (!gravar) {
  for (const c of colunas) {
    console.log(`\n== ${c.id} [${c.cfg.grupo}] ${c.cfg.nome}  ${c.avaliacao ?? ''}  (${c.sans.length} plies)`)
    console.log('   ' + pgn(c.sans))
    if (c.citada) console.log(`   partida: ${c.citada.brancas}–${c.citada.pretas}, ${c.citada.evento} ${c.citada.ano}`)
    for (const t of c.textos) console.log('   » ' + t)
  }
  console.log('\n== notas')
  for (const nt of notas) {
    const ind = '  '.repeat(nt.id.split('-').length - 1)
    const ref = nt.citada ? ` [${nt.citada.brancas}–${nt.citada.pretas} ${nt.citada.ano}]` : ''
    console.log(`${ind}${nt.id}${nt.fora ? ' (fora)' : ''} ${pgn(nt.sans, nt.desvio)} ${nt.avaliacao ?? ''}${ref}`)
    for (const t of nt.textos) console.log(`${ind}   » ${t}`)
  }
  console.log(`\n${colunas.length} colunas, ${notas.length} notas (${notas.filter((n) => n.fora).length} fora do treino), ${descartadas.length} variantes cortadas:`)
  for (const d of descartadas) console.log('   ' + d)
} else {
  const js = (v) => JSON.stringify(v)
  const nomeProprio = (n) => (n === 'Vachier Lagrave' ? 'Vachier-Lagrave' : n === 'Dominguez Perez' ? 'Domínguez' : n)
  const ref = (p) =>
    p
      ? `${nomeProprio(p.brancas)}–${nomeProprio(p.pretas)}, ${p.evento.replace(/\s+[A-Z]{3}$/, '')} ${p.ano}, ${p.resultado.replace('1/2-1/2', '½–½').replace('-', '–')}`
      : null
  const linhasCol = colunas.map(
    (c) =>
      `  ${c.id}: [\n    ${js(pgn(c.sans))},\n    ${js(c.cfg.grupo)}, ${js(c.cfg.nome)}, ${js(c.avaliacao)},\n    ${js(`[[${[...c.textos, ...(c.citada ? [`partida: ${ref(c.citada)}`] : [])].join(' | ')}]]`)},\n  ],`,
  )

  const linhasNotas = notas.map((nt) => {
    const o = { a: nt.avaliacao }
    if (nt.citada) o.r = ref(nt.citada)
    o.c = `[[${nt.textos.join(' | ')}]]`
    if (nt.fora) o.f = 1
    return `  [${js(nt.base)}, ${js(nt.sufixo)}, ${js(pgn(nt.sans, nt.desvio))}, ${js(o)}],`
  })
  const meta = { ...config.meta, grupos: config.grupos }
  const saida = `// Capítulo do curso (extraído por scripts/curso/extrair.mjs; agora editado à mão).
// colunas: id → [lances desde 1.e4, grupo, nome, avaliação, resumo]
// notas: [linha base, sufixo, lances desde o desvio, { a: avaliação, r: partida, c: comentário, f: fora do treino }]
module.exports = {
  capitulo: ${JSON.stringify(meta, null, 2).replace(/\n/g, '\n  ')},
  colunas: {
${linhasCol.join('\n')}
  },
  notas: [
${linhasNotas.join('\n')}
  ],
}
`
  writeFileSync(new URL(`./${nome}.cjs`, import.meta.url), saida)
  console.log(`gravado: ${colunas.length} colunas, ${notas.length} notas → scripts/curso/${nome}.cjs`)
}
