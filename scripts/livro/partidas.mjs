// Gera data/estudos/livro-londres.json: as 72 partidas completas do livro, para o Estudo de partidas.
// Os lances vêm de livro.txt (extrai.py); jogadores, torneio e resultado, dos resumos em textos/.
// Uso: node scripts/livro/partidas.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const { partidas: textos, parse } = createRequire(import.meta.url)('./arvore.cjs')

/** Lances da partida; no PDF o negrito às vezes começa depois da letra da peça ("K«h8"). */
function lances(id) {
  const { main, avisos } = parse(id, textos[id].replace(/([KQRBN])«/g, '«$1'))
  const falhas = avisos.filter((a) => a.startsWith('MAIN'))
  if (falhas.length) throw new Error(`Partida ${id}: ${falhas[0]}`)
  return main.join(' ')
}

// Partidas históricas do capítulo 1, que não são colunas de nenhum capítulo de Aberturas.
const HISTORICAS = [
  [1, 'Mason', 'Wittek', 'Viena', 1882, '1–0', '…d5 com …e6 cedo'],
  [2, 'Blackburne', 'Harmonist', 'Breslau', 1889, '1–0', '…d5 com …e6 cedo'],
  [3, 'Capablanca', 'Tipal', 'Londres', 1911, '1–0', '…d5 sem …e6 cedo'],
  [4, 'Alekhine', 'Euwe', 'Londres', 1922, '1–0', 'Índia do Rei'],
  [5, 'Pereyra Puebla', 'Cassani', 'por correspondência, Argentina', 1982, '1–0', '…d5 com …e6 cedo'],
  [6, 'Kasparov', 'Kengis', 'Riga', 1977, '1–0', '2...b6 3.Bf4 Bb7, por transposição uma Índia do Rei'],
  [7, 'Bawart', 'Schumi', 'Áustria', 1998, '1–0', 'Londres com ideias do Ataque Barry'],
]
// Resumos que não trazem a partida no formato "Partida A–B, torneio ano (resultado)".
const A_MAO = { 18: '0–1', 27: '1–0' }

const lista = HISTORICAS.map(([n, brancas, pretas, evento, ano, resultado, variante]) => ({
  id: `livro-londres-${n}`,
  capitulo: 'livro-londres-historicas',
  capituloNome: 'Partidas históricas',
  brancas, pretas, ano, evento, resultado,
  variante,
  lado: 'w',
  lances: lances(n),
}))

const capitulos = readdirSync(new URL('./textos/', import.meta.url)).map((f) => {
  const linhas = readFileSync(new URL(`./textos/${f}`, import.meta.url), 'utf-8').split(/\r?\n/)
  return { id: f.replace('.txt', ''), meta: JSON.parse(linhas.find((l) => l.startsWith('META ')).slice(5)), linhas }
}).sort((a, b) => a.meta.ordem - b.meta.ordem)

for (const { id, meta, linhas } of capitulos) {
  linhas.forEach((linha, i) => {
    if (!linha.startsWith('G ')) return
    const [n, , , , variante] = linha.slice(2).split('|')
    const resumo = linhas.slice(i + 1).find((l) => l.startsWith('R '))
    const m = resumo.match(/Partida ([^–(]+)–([^,]+), (.+?),? (\d{4})(?:\/\d+)?(?: \(([^)]*)\))?/)
    const resultado = A_MAO[n] ?? m?.[5]
    if (!m || !['1–0', '0–1', '½–½'].includes(resultado)) throw new Error(`Partida ${n}: ${resumo.slice(-160)}`)
    lista.push({
      id: `livro-londres-${n}`,
      capitulo: id,
      capituloNome: meta.nome,
      brancas: m[1].trim(), pretas: m[2].trim(), ano: Number(m[4]), evento: m[3], resultado,
      variante: variante.replace(/ \([^)]*\)$/, ''),
      // Adivinha-se quem venceu; nos empates, as brancas, que jogam o Londres.
      lado: resultado === '0–1' ? 'b' : 'w',
      lances: lances(n),
    })
  })
}
writeFileSync('data/estudos/livro-londres.json', JSON.stringify(lista, null, 1) + '\n')
console.log(`${lista.length} partidas`)
