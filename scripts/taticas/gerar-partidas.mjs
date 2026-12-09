// Gera data/taticas/<id>-{1-abertura,2-meio-jogo,3-finais}.json: problemas táticos tirados de um
// PGN de partidas (ex.: o material de apoio de um curso), achados pelo Stockfish como o lichess faz:
// depois do lance do adversário (`previo`) só um lance ganha, e a combinação segue enquanto o lance
// certo continuar único. Vale para os dois lados: quem ganha a chance é quem joga.
//
// Uso: node scripts/taticas/gerar-partidas.mjs <stockfish> <arquivo.pgn> <id> [cache.json]
// O cache guarda as análises (a 1ª passada leva uns 40 min); com ele, rodar de novo é rápido.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { spawn } from 'node:child_process'
import { Chess } from 'chess.js'

const [BINARIO, PGN, ID, CACHE = `${ID}-cache.json`] = process.argv.slice(2)
if (!BINARIO || !PGN || !ID) throw new Error('Uso: node scripts/taticas/gerar-partidas.mjs <stockfish> <pgn> <id> [cache]')

const CONJUNTOS = {
  londres: {
    tema: 'londres-curso',
    livro: 'Sistema Londres, táticas pelas brancas',
    fonte: 'Partidas históricas do Sistema Londres (variante clássica com ...e6), material de apoio do curso. Problemas achados pelo Stockfish 19.',
  },
}
const CONFIG = CONJUNTOS[ID]
if (!CONFIG) throw new Error(`Conjunto desconhecido: ${ID}`)

const NOS_TRIAGEM = 600_000
const NOS_PROFUNDO = 2_000_000
/** Diferença mínima (em pontos de chance, 0–100) entre o melhor e o 2º lance para ser "o único". */
const UNICO = 20
const MAX_LANCES = 4

// ---------- motor ----------
const motor = spawn(BINARIO, [], { stdio: ['pipe', 'pipe', 'ignore'] })
let buffer = ''
let linhas = {}
let aoTerminar = null
motor.stdout.on('data', (d) => {
  buffer += d
  let i
  while ((i = buffer.indexOf('\n')) >= 0) {
    const linha = buffer.slice(0, i).trim()
    buffer = buffer.slice(i + 1)
    if (linha.startsWith('info') && / pv /.test(linha) && !/bound/.test(linha)) {
      const k = Number(linha.match(/ multipv (\d+)/)?.[1] ?? 1)
      const m = linha.match(/ score (cp|mate) (-?\d+)/)
      if (!m) continue
      const pv = linha.split(' pv ')[1].split(' ')
      linhas[k] = { tipo: m[1], valor: Number(m[2]), pv }
    }
    if (linha.startsWith('bestmove')) {
      const cb = aoTerminar
      aoTerminar = null
      cb(Object.keys(linhas).sort().map((k) => linhas[k]))
    }
  }
})
const enviar = (t) => motor.stdin.write(t + '\n')
let multipvAtual = 0
const pensar = (fen, nos, multipv) =>
  new Promise((res) => {
    linhas = {}
    aoTerminar = res
    if (multipv !== multipvAtual) {
      enviar(`setoption name MultiPV value ${multipv}`)
      multipvAtual = multipv
    }
    enviar(`position fen ${fen}`)
    enviar(`go nodes ${nos}`)
  })

const cache = existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, 'utf8')) : {}
let mudou = 0
async function analisar(fen, nos, multipv = 2) {
  const k = `${nos}/${multipv}/${fen}`
  const legal = (r) => r.every((l) => { try { return !!new Chess(fen).move({ from: l.pv[0].slice(0, 2), to: l.pv[0].slice(2, 4), promotion: l.pv[0][4] }) } catch { return false } })
  if (cache[k] && !legal(cache[k])) delete cache[k]
  if (!cache[k]) {
    // Às vezes uma busca curta devolve um lance de outra posição: confere e repete.
    for (let tentativa = 0; !cache[k] && tentativa < 3; tentativa++) {
      const r = await pensar(fen, nos, multipv)
      if (legal(r)) cache[k] = r
    }
    cache[k] ??= []
    if (++mudou % 50 === 0) writeFileSync(CACHE, JSON.stringify(cache))
  }
  return cache[k]
}

/** Chance de vitória (0–100) de quem joga, como no lichess. */
const chance = (l) => {
  if (!l) return 0
  if (l.tipo === 'mate') return l.valor > 0 ? 100 : 0
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * l.valor)) - 1)
}
const ehMate = (l) => l?.tipo === 'mate' && l.valor > 0

// ---------- partidas ----------
const texto = readFileSync(PGN, 'utf8').replace(/\r/g, '')
const partidas = texto
  .split(/\n(?=\[Event )/)
  .map((t) => t.trim())
  .filter(Boolean)
  .map((t) => {
    const c = new Chess()
    c.loadPgn(t)
    const tag = (n) => t.match(new RegExp(`\\[${n} "([^"]*)"\\]`))?.[1] ?? ''
    return { tags: { white: tag('White'), black: tag('Black'), event: tag('Event'), site: tag('Site'), date: tag('Date'), result: tag('Result') }, lances: c.history({ verbose: true }) }
  })

const sobrenome = (nome) => nome.split(',')[0].trim()
const ano = (d) => d.slice(0, 4).replace(/\?/g, '')
const titulo = ({ white, black, event, date }) => `${sobrenome(white)} × ${sobrenome(black)}, ${event}${ano(date) && !event.includes(ano(date)) ? ` ${ano(date)}` : ''}`

const VALOR = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }
function fase(fen) {
  const pecas = fen.split(' ')[0].replace(/[^nbrqNBRQ]/g, '').length
  if (pecas <= 6) return 'finais'
  return Number(fen.split(' ')[5]) <= 15 ? 'abertura' : 'meio-jogo'
}

/** Lança `uci` e devolve o lance verbose do chess.js. */
const jogarUci = (c, uci) => c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] })

/** O melhor lance é o único bom? Devolve o lance (uci) ou null. */
function unico(analise) {
  const [a, b] = analise
  if (!a) return null
  if (!b) return null // lance forçado não é problema
  if (ehMate(a) && ehMate(b)) return null
  return chance(a) - chance(b) >= UNICO ? a.pv[0] : null
}

async function montarLinha(fen) {
  const c = new Chess(fen)
  const linha = []
  const lado = c.turn()
  for (let i = 0; i < MAX_LANCES; i++) {
    const analise = await analisar(c.fen(), NOS_PROFUNDO)
    const lance = unico(analise)
    // Na primeira vez exige lance ganhador; depois, segue enquanto o certo for único.
    if (!lance) break
    if (i === 0 && !(ehMate(analise[0]) || analise[0].valor >= 250)) return null
    linha.push(jogarUci(c, lance).san)
    if (c.isGameOver()) break
    // Resposta do adversário: o melhor lance do motor.
    const resposta = await analisar(c.fen(), NOS_PROFUNDO, 1)
    if (!resposta[0]) break
    const r = jogarUci(c, resposta[0].pv[0])
    linha.push(r.san)
  }
  if (linha.length % 2 === 0) linha.pop()
  if (!linha.length) return null
  // Confere que a linha termina com vantagem para quem resolve (não só "o único lance que salva").
  if (!c.isCheckmate()) {
    const final = await analisar(c.fen(), NOS_PROFUNDO, 1)
    const nota = c.turn() === lado ? chance(final[0]) : 100 - chance(final[0])
    if (nota < 75) return null
  }
  return { linha, lado }
}

/** Dificuldade: quantos lances, lance silencioso, sacrifício e quanto o motor precisa pensar para achar. */
async function dificuldade(fen, linha) {
  const c = new Chess(fen)
  const primeiro = c.move(linha[0])
  let pontos = (linha.length - 1) / 2
  if (!primeiro.captured && !primeiro.san.includes('+')) pontos += 1.5
  if (primeiro.captured && VALOR[primeiro.piece] > VALOR[primeiro.captured] + 1) pontos += 1
  for (const nos of [3_000, 30_000, 300_000]) {
    const [a] = await analisar(fen, nos, 1)
    if (a && jogarUci(new Chess(fen), a.pv[0]).san === primeiro.san) break
    pontos += 1
  }
  return pontos
}

async function principal() {
  enviar('uci')
  enviar('setoption name Threads value 4')
  enviar('setoption name Hash value 512')
  const problemas = []
  const vistas = new Set()
  let analisadas = 0
  for (const [ip, p] of partidas.entries()) {
    const c = new Chess()
    const fens = [c.fen()]
    for (const l of p.lances) fens.push((c.move(l.san), c.fen()))
    // Triagem: todas as posições com 2 lances do motor.
    const triagem = []
    for (const fen of fens) {
      triagem.push(await analisar(fen, NOS_TRIAGEM))
      analisadas++
    }
    // Posições que a partida alcançou seguindo a linha do problema anterior (mesma combinação).
    let dentroDaLinha = new Set()
    for (let i = 2; i < fens.length; i++) {
      // Posição i: quem joga acaba de ver o adversário jogar o lance i-1 (o `previo`).
      const agora = triagem[i]
      if (!agora[0] || !unico(agora)) continue
      if (!(ehMate(agora[0]) || agora[0].valor >= 250)) continue
      // Em partidas de mestres quase todo lance único vem no meio de uma combinação, por isso não se
      // exige que o lance anterior tenha sido um erro; basta que ele não tenha melhorado a posição de quem joga.
      const antes = 100 - chance(triagem[i - 1][0])
      if (chance(agora[0]) < antes) continue
      if (vistas.has(fens[i].split(' ').slice(0, 4).join(' '))) continue
      if (dentroDaLinha.has(i)) continue
      const fenAntes = fens[i - 1]
      const previo = p.lances[i - 1]
      const r = await montarLinha(fens[i])
      if (!r) continue
      // Recaptura simples de um lance só: não é problema.
      const primeiro = new Chess(fens[i]).move(r.linha[0])
      if (r.linha.length === 1 && previo.captured && primeiro.to === previo.to && !primeiro.san.includes('#')) continue
      dentroDaLinha = new Set()
      for (let k = 1; k < r.linha.length && p.lances[i + k - 1]?.san === r.linha[k - 1]; k++) dentroDaLinha.add(i + k)
      vistas.add(fens[i].split(' ').slice(0, 4).join(' '))
      const numero = Math.floor(i / 2) + 1
      const cor = r.lado === 'w' ? 'brancas' : 'pretas'
      const jogador = sobrenome(r.lado === 'w' ? p.tags.white : p.tags.black)
      const jogado = p.lances[i]
      const lanceJogado = jogado ? `${numero}.${r.lado === 'b' ? '..' : ''}${jogado.san}` : null
      const achou = jogado?.san === r.linha[0]
      const explicacao = !jogado
        ? `A partida terminou aqui (${p.tags.result}).`
        : achou
          ? `Na partida, ${jogador} encontrou ${lanceJogado}.`
          : `Na partida, ${jogador} jogou ${lanceJogado} e deixou passar a chance.`
      problemas.push({
        fen: fenAntes,
        previo: previo.san,
        linha: r.linha,
        partida: `${titulo(p.tags)} · lance ${numero} das ${cor}`,
        explicacao,
        solucoes: [r.linha[0]],
        _fase: fase(fens[i]),
        _dif: await dificuldade(fens[i], r.linha),
      })
      console.log(`partida ${ip + 1}: ${numero}${r.lado === 'b' ? '...' : '.'}${r.linha.join(' ')} (${problemas.at(-1)._fase})`)
    }
    console.log(`-- ${ip + 1}/${partidas.length} partidas, ${analisadas} posições, ${problemas.length} problemas`)
  }
  writeFileSync(CACHE, JSON.stringify(cache))

  const FASES = [
    { chave: 'abertura', arquivo: '1-abertura', nome: 'Extra, das partidas do curso: abertura (até o lance 15)' },
    { chave: 'meio-jogo', arquivo: '2-meio-jogo', nome: 'Extra, das partidas do curso: meio-jogo' },
    { chave: 'finais', arquivo: '3-finais', nome: 'Extra, das partidas do curso: finais' },
  ]
  for (const f of FASES) {
    const lista = problemas.filter((p) => p._fase === f.chave).sort((a, b) => a._dif - b._dif)
    const faixas = ['facil', 'medio', 'dificil']
    const saida = lista.map((p, i) => {
      const { _fase, _dif, ...resto } = p
      return { n: i + 1, ...resto, faixa: faixas[Math.min(2, Math.floor((i * 3) / lista.length))] }
    })
    const conjunto = { id: `${ID}-${f.arquivo}`, tipo: 'tatica', tema: CONFIG.tema, nome: f.nome, fonte: CONFIG.fonte, livro: CONFIG.livro, lances: 0, problemas: saida }
    writeFileSync(`data/taticas/${ID}-${f.arquivo}.json`, JSON.stringify(conjunto))
    console.log(`${f.nome}: ${saida.length} problemas`)
  }
  motor.kill()
}
principal()
