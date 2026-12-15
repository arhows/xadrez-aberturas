// Escreve os textos de um capítulo do curso a partir do que o próprio curso diz, sem acréscimos:
// - comentários das notas e resumos das colunas: tradução dos comentários originais (traducoes.cjs), os sinais
//   dos lances (!, ?, ?! ...), a avaliação do fim da linha e o resultado da partida citada;
// - dicas lance a lance (<capitulo>-dicas.cjs): as do MCO para a mesma posição e o mesmo lance, quando há;
//   senão uma descrição do que o lance faz no tabuleiro (captura, xeque, ataque, troca oferecida, defesa).
// Os capítulos livro-* (The Agile London System) já chegam com os textos prontos: aqui só ganham as dicas que faltam.
// Uso: node scripts/curso/redigir.mjs <capitulo>
// Só preenche o que ainda está por fazer (textos entre [[ ]] e dicas que faltam): edições à mão ficam.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { Chess } = require('chess.js')
const traducoes = require('./traducoes.cjs')

const nome = process.argv[2]
if (!nome) throw new Error('uso: node scripts/curso/redigir.mjs <capitulo>')
const arquivoCap = new URL(`./${nome}.cjs`, import.meta.url)
const arquivoDicas = new URL(`./${nome}-dicas.cjs`, import.meta.url)
const { colunas, notas } = require(`./${nome}.cjs`)

const sansDe = (t) => t.replace(/\d+\.(\.\.)?/g, ' ').trim().split(/\s+/).filter(Boolean)
const chave = (ply, san) => `${Math.ceil(ply / 2)}${ply % 2 ? '.' : '...'} ${san}`
const lanceTexto = (k) => k.replace(/^(\d+)\. /, '$1.').replace(/^(\d+)\.\.\. /, '$1...')
const fenCurto = (f) => f.split(' ').slice(0, 4).join(' ')

// ---------- comentários ----------
const PALAVRAS = {
  '=': 'a posição fica igual',
  '⩲': 'as brancas ficam um pouco melhor',
  '±': 'as brancas ficam melhor',
  '+−': 'as brancas ganham',
  '⩱': 'as pretas ficam um pouco melhor',
  '∓': 'as pretas ficam melhor',
  '−+': 'as pretas ganham',
  '∞': 'a posição fica pouco clara',
}
const SINAL = { '??': 'é um erro grave', '?': 'é um erro', '?!': 'é duvidoso', '!?': 'é uma ideia interessante', '!': 'é um bom lance', '!!': 'é um lance excelente' }
const RESULTADO = { '1–0': 'com vitória das brancas', '0–1': 'com vitória das pretas', '½–½': 'empatada' }
const VALOR = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }

function materialDoFim(sans) {
  const c = new Chess()
  for (const s of sans) c.move(s)
  let saldo = 0
  for (const linha of c.board()) for (const p of linha) if (p) saldo += (p.color === 'w' ? 1 : -1) * VALOR[p.type]
  return saldo
}

function frasesDoCurso(bruto, sans, avaliacao, referencia, desvio) {
  const pedacos = bruto.replace(/^\[\[|\]\]$/g, '').split(' | ').filter(Boolean)
  const frases = []
  let sinais = []
  for (const p of pedacos) {
    if (p.startsWith('sinais: ')) sinais = p.slice(8).split(', ')
    else if (p.startsWith('partida: ')) referencia = p.slice(9)
    else {
      const m = p.match(/^(?:início|(\d+\.(?:\.\.)? \S+)): (.+)$/)
      const original = m[2]
      const traducao = traducoes[original]
      if (!traducao) throw new Error(`sem tradução: "${original}" (acrescente em scripts/curso/traducoes.cjs)`)
      frases.push(traducao.replace('{lance}', m[1] ? lanceTexto(m[1]) : '').trim())
    }
  }
  // Sinal de um lance que já abre uma frase traduzida entra nela; o do lance do desvio abre o comentário;
  // os demais vêm como anotação do curso.
  const outros = []
  const saida = []
  for (const s of sinais) {
    const sinal = s.match(/[!?]+$/)[0]
    const lance = lanceTexto(s.replace(/[!?]+$/, ''))
    const i = frases.findIndex((f) => f.startsWith(lance + ' ') || f.startsWith(lance + ',') || f.startsWith(lance + ':'))
    const comLance = frases.findIndex((f) => f.includes(`de ${lance},`))
    if (i >= 0) frases[i] = lance + sinal + frases[i].slice(lance.length)
    else if (comLance >= 0) frases[comLance] = frases[comLance].replace(`de ${lance},`, `de ${lance}${sinal},`)
    else if (desvio && s.replace(/[!?]+$/, '') === chave(desvio, sans[desvio - 1])) saida.push(`${lance}${sinal} ${SINAL[sinal]}.`)
    else outros.push(lance + sinal)
  }
  saida.push(...frases)
  if (outros.length) saida.push(`O curso anota ${juntar(outros)}.`)
  if (avaliacao === 'comp.') {
    const saldo = materialDoFim(sans)
    saida.push(saldo > 0 ? 'No fim da linha, as pretas têm compensação pelo material.' : saldo < 0 ? 'No fim da linha, as brancas têm compensação pelo material.' : 'No fim da linha, há compensação.')
  } else if (avaliacao) saida.push(`No fim da linha, ${PALAVRAS[avaliacao]}.`)
  if (!desvio && referencia) saida.push(`O curso segue a partida ${referencia}.`)
  else if (!avaliacao && referencia) {
    const res = referencia.match(/(1–0|0–1|½–½)$/)?.[1]
    saida.push(`O curso segue a partida citada, que terminou ${RESULTADO[res]}.`)
  }
  if (!saida.length) saida.push('O curso mostra esta linha sem avaliação.')
  return saida.join(' ')
}

function juntar(lista) {
  return lista.length < 2 ? lista.join('') : `${lista.slice(0, -1).join(', ')} e ${lista.at(-1)}`
}

// ---------- dicas ----------
const NOME = { p: 'peão', n: 'cavalo', b: 'bispo', r: 'torre', q: 'dama', k: 'rei' }
const PLURAL = { n: 'dos cavalos', b: 'dos bispos', r: 'das torres', q: 'das damas' }
const artigo = (t) => (t === 'r' || t === 'q' ? 'a' : 'o')
const peca = (t, casa) => `${artigo(t)} ${NOME[t]} de ${casa}`

function descrever(antes, lance, anterior) {
  const depois = new Chess(antes.fen())
  depois.move(lance.san)
  const nos = lance.color
  const eles = nos === 'w' ? 'b' : 'w'
  let base
  if (lance.isKingsideCastle()) base = 'Roque pequeno'
  else if (lance.isQueensideCastle()) base = 'Roque grande'
  else if (lance.isEnPassant()) base = 'Captura o peão en passant'
  else if (lance.captured && anterior?.to === lance.to && anterior.captured) base = `Retoma em ${lance.to}`
  else if (lance.captured) base = `Captura ${peca(lance.captured, lance.to)}`
  else if (lance.piece === 'p') base = `Avança o peão para ${lance.to}`
  else base = `${artigo(lance.piece) === 'a' ? 'A' : 'O'} ${NOME[lance.piece]} vai para ${lance.to}`
  if (lance.promotion) base += ` e promove a ${NOME[lance.promotion]}`

  const efeitos = []
  if (lance.san.includes('#')) efeitos.push('dá xeque-mate')
  else if (lance.san.includes('+')) efeitos.push('dá xeque')
  if (!lance.isKingsideCastle() && !lance.isQueensideCastle()) {
    const valor = VALOR[lance.piece] || 100
    const trocas = []
    const ataques = []
    for (const linha of depois.board()) {
      for (const p of linha) {
        if (!p || p.color !== eles || p.type === 'k') continue
        if (!depois.attackers(p.square, nos).includes(lance.to)) continue
        if (antes.attackers(p.square, nos).includes(lance.from)) continue // já atacava antes de sair
        const defendida = depois.attackers(p.square, eles).length > 0
        if (p.type === lance.piece && p.type !== 'p' && defendida) trocas.push(p)
        else if (VALOR[p.type] > valor || !defendida) ataques.push(p)
      }
    }
    if (trocas.length) efeitos.push(`oferece a troca ${PLURAL[trocas[0].type]}`)
    if (ataques.length) efeitos.push(`ataca ${juntar(ataques.map((p) => peca(p.type, p.square)))}`)
    // Defende peças próprias que estavam atacadas e sem defesa.
    const defendidas = []
    for (const linha of depois.board()) {
      for (const p of linha) {
        if (!p || p.color !== nos || p.square === lance.to || p.type === 'k') continue
        if (!depois.attackers(p.square, eles).length) continue
        if (antes.attackers(p.square, nos).length) continue
        if (depois.attackers(p.square, nos).includes(lance.to)) defendidas.push(p)
      }
    }
    if (defendidas.length) efeitos.push(`defende ${juntar(defendidas.map((p) => peca(p.type, p.square)))}`)
  }
  return `${base}${efeitos.length === 1 ? ` e ${efeitos[0]}` : efeitos.length ? `, ${juntar(efeitos)}` : ''}.`
}

// Dicas do MCO por posição e lance.
const reuso = new Map()
const pastaAberturas = new URL('../../data/openings/', import.meta.url)
for (const f of readdirSync(pastaAberturas)) {
  if (f.startsWith('curso-') || f.startsWith('livro-')) continue
  const d = JSON.parse(readFileSync(new URL(f, pastaAberturas), 'utf8'))
  for (const l of [...d.linhas, ...(d.notas ?? [])]) {
    if (!l.dicas) continue
    const c = new Chess()
    sansDe(l.lances).forEach((san, i) => {
      const fen = fenCurto(c.fen())
      try { c.move(san) } catch { return }
      const k = chave(i + 1, san)
      if (l.dicas[k] && !reuso.has(fen + '|' + san)) reuso.set(fen + '|' + san, l.dicas[k])
    })
  }
}
// Nos capítulos de livro (livro-*) não entra texto do MCO: só o que o livro diz ou o que o lance faz.
const ehLivro = nome.startsWith('livro-')
const dicaDe = (antes, lance, anterior) =>
  (ehLivro ? null : reuso.get(fenCurto(antes.fen()) + '|' + lance.san)) ?? descrever(antes, lance, anterior)

// ---------- aplicar ----------
const dicas = existsSync(arquivoDicas) ? require(`./${nome}-dicas.cjs`) : { linhas: {}, notas: {} }
const sequencias = {}
const cobertas = new Set() // prefixos com dica numa coluna anterior
let texto = readFileSync(arquivoCap, 'utf8')
let novos = 0

for (const [id, [lances, , , avaliacao, resumo]] of Object.entries(colunas)) {
  const sans = sansDe(lances)
  sequencias[id] = sans
  if (resumo.startsWith('[[')) {
    const novo = frasesDoCurso(resumo, sans, avaliacao, null, 0)
    texto = texto.replace(JSON.stringify(resumo), JSON.stringify(novo))
    novos++
  }
  const proprias = (dicas.linhas[id] ??= {})
  const c = new Chess()
  let anterior = null
  sans.forEach((san, i) => {
    const k = chave(i + 1, san)
    const prefixo = sans.slice(0, i + 1).join(' ')
    const antes = new Chess(c.fen())
    const lance = c.move(san)
    const marca = dicas.marcas?.[id]?.[k] // sinal do livro num lance que ele não comenta
    if (!proprias[k] && (marca || !cobertas.has(prefixo))) proprias[k] = `${marca ? `${lanceTexto(k)}${marca} — ` : ''}${dicaDe(antes, lance, anterior)}`
    if (proprias[k]) cobertas.add(prefixo)
    anterior = lance
  })
}

for (const [base, sufixo, lances, o] of notas) {
  const id = `${base}-${sufixo}`
  const toks = lances.trim().split(/\s+/)
  const n = toks[0].match(/^(\d+)(\.\.\.|\.)$/)
  const inicio = (Number(n[1]) - 1) * 2 + (n[2] === '...' ? 2 : 1)
  const sans = [...sequencias[base].slice(0, inicio - 1), ...sansDe(lances)]
  sequencias[id] = sans
  if (o.c.startsWith('[[')) {
    const novo = frasesDoCurso(o.c, sans, o.a, o.r, inicio)
    texto = texto.replace(JSON.stringify(o.c), JSON.stringify(novo))
    novos++
  }
  if (!dicas.notas[id]) {
    const c = new Chess()
    let anterior = null
    for (let i = 0; i < inicio - 1; i++) anterior = c.move(sans[i])
    const antes = new Chess(c.fen())
    dicas.notas[id] = dicaDe(antes, c.move(sans[inicio - 1]), anterior)
  }
}

writeFileSync(arquivoCap, texto)
writeFileSync(
  arquivoDicas,
  `// Dicas lance a lance (texto do app): as do MCO para a mesma posição, ou o que o lance faz no tabuleiro.\n` +
    `// Geradas por scripts/curso/redigir.mjs, que só acrescenta as que faltam; pode editar à mão.\n` +
    `module.exports = ${JSON.stringify(dicas, null, 2)}\n`,
)
console.log(`${novos} textos escritos; dicas: ${Object.values(dicas.linhas).reduce((t, d) => t + Object.keys(d).length, 0)} nas colunas, ${Object.keys(dicas.notas).length} nas notas`)
