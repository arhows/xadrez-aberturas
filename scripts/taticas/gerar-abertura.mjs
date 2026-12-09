// Gera data/taticas/<abertura>-<lado>-*.json: 900 problemas táticos de partidas de uma abertura no
// lichess, resolvidos pelo lado escolhido, em 3 fases (pelo número do lance) × 3 faixas de dificuldade.
// O lado "da abertura" é quem a escolhe: pretas na Siciliana, Índia do Rei e Petrov; brancas na Italiana,
// Ruy López, Escocesa e Quatro Cavalos. O outro lado ganha o conjunto "Contra a ...".
// Fonte: base de problemas do lichess (CC0), https://database.lichess.org/lichess_db_puzzle.csv.zst
// (o .zst vem no formato pzstd, com vários frames; descompacte com zstd -d ou pzstd -d)
// Uso: node scripts/taticas/gerar-abertura.mjs <caminho do .csv (descompactado)> <abertura (ver ABERTURAS)> <pretas|brancas>
//
// O lichess só marca a abertura (coluna OpeningTags) em problemas do começo da partida, por isso
// as fases vão do lance 2 até o meio-jogo. A escolha é aleatória com semente fixa.
import { createReadStream, mkdirSync, writeFileSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { Chess } from 'chess.js'
import { ABERTURAS, nomeDaVariante as nomeEmPortugues } from './aberturas.mjs'

const ARQUIVO = process.argv[2]
if (!ARQUIVO) throw new Error('Informe o caminho do lichess_db_puzzle.csv')
const ABERTURA = process.argv[3]
const LADO = process.argv[4]
if (!['pretas', 'brancas'].includes(LADO)) throw new Error('Lado: pretas ou brancas')
const PRETAS = LADO === 'pretas'

/** Fases pelo número do lance; `a` e `b` = últimos lances da abertura e da saída da abertura. */
const fases = ([a, b]) => [
  { arquivo: `${ABERTURA}-${LADO}-1-abertura`, nome: `Abertura (lances 2 a ${a})`, min: 2, max: a },
  { arquivo: `${ABERTURA}-${LADO}-2-transicao`, nome: `Saída da abertura (lances ${a + 1} a ${b})`, min: a + 1, max: b },
  { arquivo: `${ABERTURA}-${LADO}-3-meio-jogo`, nome: `Meio-jogo (lance ${b + 1} em diante)`, min: b + 1, max: 999 },
]
const FAIXAS = [
  { nome: 'facil', min: 400, max: 1300 },
  { nome: 'medio', min: 1300, max: 1800 },
  { nome: 'dificil', min: 1800, max: 3000 },
]
/** Problemas por faixa; uma abertura pode pedir mais com `porFaixa` (o Londres usa 300). */
const POR_FAIXA_PADRAO = 100
/** Abaixo disso a faixa é considerada vazia demais e nada é gravado. */
const MINIMO_POR_FAIXA = 50
const RESERVATORIO = 1500

const CONFIG = ABERTURAS[ABERTURA]
if (!CONFIG) throw new Error(`Abertura: ${Object.keys(ABERTURAS).join(' ou ')}`)
const VARIANTES = CONFIG.variantes
const PREFIXOS = [CONFIG.etiqueta].flat()
const FASES = fases(CONFIG.fases ?? [10, 15])
const POR_FAIXA = CONFIG.porFaixa ?? POR_FAIXA_PADRAO

const nomeDaVariante = (etiqueta) => nomeEmPortugues(CONFIG, etiqueta)

// PRNG com semente (mulberry32), para a amostra ser reproduzível.
let semente = 20261119
const aleatorio = () => {
  semente |= 0
  semente = (semente + 0x6d2b79f5) | 0
  let t = Math.imul(semente ^ (semente >>> 15), 1 | semente)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

const reservatorios = FASES.map(() => FAIXAS.map(() => ({ vistos: 0, lista: [] })))
const semNome = new Map()

const linhas = createInterface({ input: createReadStream(ARQUIVO), crlfDelay: Infinity })
let total = 0
let cabecalho = true
for await (const linha of linhas) {
  if (cabecalho) {
    cabecalho = false
    continue
  }
  total++
  const [id, fen, lances, rating, desvio, popularidade, jogadas, temas, url, aberturas] = linha.split(',')
  const [familia, subetiqueta] = aberturas?.split(' ') ?? []
  if (!PREFIXOS.includes(familia) && !(CONFIG.subetiquetas ?? []).includes(subetiqueta)) continue
  // O FEN é a posição antes do lance do adversário: brancas na vez = as pretas resolvem.
  if (fen.split(' ')[1] !== (PRETAS ? 'w' : 'b')) continue
  if (Number(popularidade) < 85 || Number(jogadas) < 300 || Number(desvio) > 90) continue
  const r = Number(rating)
  const faixa = FAIXAS.findIndex((f) => r >= f.min && r < f.max)
  if (faixa < 0) continue
  // Número do lance que resolve: as pretas respondem no mesmo lance do FEN; as brancas, no seguinte.
  const lance = Number(fen.split(' ')[5]) + (PRETAS ? 0 : 1)
  const fase = FASES.findIndex((f) => lance >= f.min && lance <= f.max)
  if (fase < 0) continue
  const etiquetas = aberturas.split(' ')
  const variante = etiquetas[1] ?? etiquetas[0]
  if (!VARIANTES[variante]) semNome.set(variante, (semNome.get(variante) ?? 0) + 1)
  const res = reservatorios[fase][faixa]
  res.vistos++
  const item = { id, fen, lances, rating: r, lance, variante, temas: temas.split(' '), url }
  if (res.lista.length < RESERVATORIO) res.lista.push(item)
  else {
    const j = Math.floor(aleatorio() * res.vistos)
    if (j < RESERVATORIO) res.lista[j] = item
  }
  if (total % 1000000 === 0) console.log(`${total.toLocaleString('pt-BR')} problemas lidos…`)
}
console.log(`Total: ${total.toLocaleString('pt-BR')} problemas.`)
if (total < 100000) throw new Error('A base parece incompleta; nada foi gravado.')

function converter(item) {
  const jogo = new Chess(item.fen)
  const sans = item.lances.split(' ').map((uci) => jogo.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }).san)
  return { fen: item.fen, previo: sans[0], linha: sans.slice(1) }
}

mkdirSync('data/taticas', { recursive: true })
for (const [f, fase] of FASES.entries()) {
  const problemas = []
  for (const [i, faixa] of FAIXAS.entries()) {
    const candidatos = reservatorios[f][i].lista
    for (let k = candidatos.length - 1; k > 0; k--) {
      const j = Math.floor(aleatorio() * (k + 1))
      ;[candidatos[k], candidatos[j]] = [candidatos[j], candidatos[k]]
    }
    // Faixa curta: usa todos os candidatos em vez de afrouxar os filtros de qualidade.
    if (candidatos.length < MINIMO_POR_FAIXA) throw new Error(`${fase.arquivo}/${faixa.nome}: só ${candidatos.length} candidatos`)
    if (candidatos.length < POR_FAIXA) console.warn(`${fase.arquivo}/${faixa.nome}: só ${candidatos.length} candidatos, usando todos`)
    const escolhidos = candidatos.slice(0, POR_FAIXA).sort((a, b) => a.rating - b.rating)
    console.log(`${fase.arquivo} ${faixa.nome}: ${reservatorios[f][i].vistos} candidatos`)
    for (const p of escolhidos) {
      problemas.push({
        ...converter(p),
        partida: `${nomeDaVariante(p.variante)} · lance ${p.lance} das ${LADO}`,
        rating: p.rating,
        faixa: faixa.nome,
        lichess: p.id,
      })
    }
  }
  const conjunto = {
    id: fase.arquivo,
    tipo: 'tatica',
    tema: CONFIG.tema[LADO],
    nome: fase.nome,
    fonte: `Base de problemas do lichess (CC0), lichess.org: ${CONFIG.fonte}`,
    livro: CONFIG.livro[LADO],
    lances: 0,
    problemas: problemas.map((p, i) => ({ n: i + 1, ...p, solucoes: [p.linha[0]] })),
  }
  writeFileSync(`data/taticas/${fase.arquivo}.json`, JSON.stringify(conjunto))
  console.log(`${fase.arquivo}: ${conjunto.problemas.length} problemas`)
}
console.log('Variantes sem nome em português (mais comuns):', [...semNome].sort((a, b) => b[1] - a[1]).slice(0, 15))
