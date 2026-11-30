// Notação descritiva inglesa (P-K4, KtxKP, R(Q1)-Q2, PxP e.p., P-Kt8(Q)) → SAN, conferida no tabuleiro.
// Para cada lance, testa todos os lances legais da posição e fica com os que batem com o texto.
// Exatamente um precisa bater; zero ou mais de um é erro (quase sempre de transcrição).
// Também confere o "ch" e o "mate" do texto com o xeque/mate do tabuleiro.
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { Chess } = require('chess.js')

const PECA = { K: 'k', Q: 'q', R: 'r', B: 'b', Kt: 'n', N: 'n', P: 'p' }
const COLUNAS_DA_PECA = { R: ['a', 'h'], Kt: ['b', 'g'], N: ['b', 'g'], B: ['c', 'f'] }
const COLUNA = { QR: 'a', QKt: 'b', QN: 'b', QB: 'c', Q: 'd', K: 'e', KB: 'f', KKt: 'g', KN: 'g', KR: 'h' }

/** Colunas possíveis para "KB", "B", "K", "QKt"... (ala opcional + peça opcional). */
function colunas(ala, peca) {
  if (!peca) return [COLUNA[ala]]
  if (ala) return [COLUNA[ala + peca]]
  return COLUNAS_DA_PECA[peca]
}

/** Casas que um nome descritivo de casa ("KB3", "B4", "K4", "QKt5") pode ser, para quem joga com `cor`. */
export function casas(nome, cor) {
  const m = nome.match(/^(K|Q)?(R|Kt|N|B)?([1-8])$/)
  if (!m || (!m[1] && !m[2])) return null
  const fila = cor === 'w' ? Number(m[3]) : 9 - Number(m[3])
  return colunas(m[1], m[2]).map((c) => c + fila)
}

/** "QBP" → colunas do peão; "KKt" → { peça, ala }; "P" → peão de qualquer coluna. */
function lerPeca(texto) {
  let m = texto.match(/^(K|Q)?(R|Kt|N|B)?P$/)
  if (m) return { tipo: 'p', colunas: m[1] || m[2] ? colunas(m[1], m[2]) : null }
  m = texto.match(/^(K|Q)?(R|Kt|N|B)$/)
  if (m) return { tipo: PECA[m[2]], ala: m[1] ?? null }
  if (texto === 'K' || texto === 'Q') return { tipo: PECA[texto], ala: null }
  return null
}

/** Separa o lance: peça[(casa)] - casa | peça[(casa)] x peça[(casa)], promoção, sufixos. */
export function analisar(bruto) {
  let t = bruto.trim()
  const marcas = { xeque: false, mate: false, ep: false }
  t = t.replace(/[!?]+/g, '')
  if (/\bmate\b/.test(t)) { marcas.mate = true; t = t.replace(/\s*\bmate\b/, '') }
  if (/e\.?\s?p\.?/.test(t)) { marcas.ep = true; t = t.replace(/\s*e\.?\s?p\.?/, '') }
  if (/(dis\.?\s*)?(dbl\.?\s*)?ch$/.test(t)) { marcas.xeque = true; t = t.replace(/\s*(dis\.?\s*)?(dbl\.?\s*)?ch$/, '') }
  t = t.replace(/\s+/g, '')
  if (/^(O-O-O|0-0-0)$/.test(t)) return { roque: 'q', ...marcas }
  if (/^(O-O|0-0)$/.test(t)) return { roque: 'k', ...marcas }
  let promocao = null
  // Promoção: "P-Kt8=Q", "P-Kt8(Q)" ou, na captura, "PxKt(Kt)" (parêntese só com letras).
  const p = t.match(/^(.+?)(?:=(Q|R|B|Kt|N)|\((Q|R|B|Kt|N)\))$/)
  if (p) {
    promocao = PECA[p[2] ?? p[3]]
    t = p[1]
  }
  const captura = t.includes('x')
  const [a, b] = captura ? t.split('x') : t.split('-')
  if (!a || !b) return null
  const parte = (s) => {
    const m = s.match(/^([A-Za-z]+)(?:\(([A-Za-z]*[1-8])\)|\/([A-Za-z]*[1-8]))?$/)
    return m ? { nome: m[1], casa: m[2] ?? m[3] ?? null } : null
  }
  const de = parte(a)
  if (!de) return null
  const peca = lerPeca(de.nome)
  if (!peca) return null
  if (captura) {
    const alvo = parte(b)
    if (!alvo) return null
    const alvoPeca = lerPeca(alvo.nome)
    if (!alvoPeca) return null
    return { peca, origem: de.casa, captura: { peca: alvoPeca, casa: alvo.casa }, promocao, ...marcas }
  }
  return { peca, origem: de.casa, destino: b, promocao, ...marcas }
}

const alaDaColuna = (c) => ('abcd'.includes(c) ? 'Q' : 'K')

/** Identidade de origem de cada peça ("KKt", "QR"...), para os qualificadores K/Q das peças. */
function identidadesIniciais(jogo) {
  const ids = {}
  for (const linha of jogo.board()) for (const c of linha) if (c) {
    const col = c.square[0]
    ids[c.square] = c.type === 'p' || c.type === 'k' || c.type === 'q' ? null : alaDaColuna(col)
  }
  return ids
}

function bate(lance, alvo, cor, ids, solto) {
  const p = alvo.peca
  if (lance.piece !== p.tipo) return false
  // Roque só quando escrito O-O / O-O-O ("K-B1" nunca é o roque grande).
  if (lance.flags.includes('k') || lance.flags.includes('q')) return false
  if (p.tipo === 'p' && p.colunas && !p.colunas.includes(lance.from[0])) return false
  if (p.ala && p.tipo !== 'p') {
    const ala = solto ? alaDaColuna(lance.from[0]) : ids[lance.from]
    if (ala !== p.ala) return false
  }
  if (alvo.origem) {
    const cs = casas(alvo.origem, cor)
    if (!cs || !cs.includes(lance.from)) return false
  }
  if (alvo.ep && !lance.flags.includes('e')) return false
  if (alvo.captura) {
    if (!lance.captured) return false
    const q = alvo.captura.peca
    if (q.tipo !== lance.captured) return false
    const casaCapturada = lance.flags.includes('e') ? lance.to[0] + lance.from[1] : lance.to
    if (q.tipo === 'p' && q.colunas && !q.colunas.includes(casaCapturada[0])) return false
    if (q.ala && q.tipo !== 'p') {
      const ala = solto ? alaDaColuna(lance.to[0]) : ids[lance.to]
      if (ala !== q.ala) return false
    }
    if (alvo.captura.casa) {
      // Às vezes o livro dá a casa da peça capturada do ponto de vista do dono dela.
      const cs = [...(casas(alvo.captura.casa, cor) ?? []), ...(solto ? (casas(alvo.captura.casa, cor === 'w' ? 'b' : 'w') ?? []) : [])]
      if (!cs.includes(lance.to)) return false
    }
  } else {
    if (lance.captured) return false
    const cs = casas(alvo.destino, cor)
    if (!cs || !cs.includes(lance.to)) return false
  }
  if (lance.promotion && (alvo.promocao ?? 'q') !== lance.promotion) return false
  return true
}

/**
 * Converte uma partida. `lances` = lista de textos descritivos na ordem; `fen` opcional.
 * Devolve { sans, erros, avisos }. Para no primeiro erro.
 */
export function converter(lances, fen, forcados = {}) {
  const jogo = new Chess(fen)
  const ids = identidadesIniciais(jogo)
  const sans = []
  const avisos = []
  const avisosDeAmbiguidade = []
  for (let i = 0; i < lances.length; i++) {
    const texto = lances[i]
    const cor = jogo.turn()
    const rotulo = `${Math.floor(i / 2) + 1}${cor === 'w' ? '.' : '...'}${texto}`
    const alvo = analisar(texto)
    if (!alvo) return { sans, erro: `${rotulo}: não entendi a notação`, avisos }
    const legais = jogo.moves({ verbose: true })
    let achados
    if (alvo.roque) achados = legais.filter((l) => l.flags.includes(alvo.roque))
    else {
      achados = legais.filter((l) => bate(l, alvo, cor, ids, false))
      if (!achados.length) achados = legais.filter((l) => bate(l, alvo, cor, ids, true))
    }
    // O livro desempata pelo xeque: "B-Kt5ch" é o bispo que dá xeque.
    if (achados.length > 1) {
      const comXeque = (l) => l.san.includes('+') || l.san.includes('#')
      const filtrados = achados.filter((l) => (alvo.mate ? l.san.includes('#') : comXeque(l) === alvo.xeque))
      if (filtrados.length) achados = filtrados
    }
    // Promoção sem peça escrita: fica a dama.
    if (achados.length > 1 && achados.every((l) => l.promotion)) achados = achados.filter((l) => l.promotion === (alvo.promocao ?? 'q'))
    // Escolha já feita numa tentativa anterior (ver abaixo).
    if (forcados[i]) achados = achados.filter((l) => l.san === forcados[i])
    // O livro às vezes escreve um lance que serve para duas peças ("Q-B4"): fica a única opção
    // com que o resto da partida continua legal.
    if (achados.length > 1) {
      const servem = achados.filter((l) => {
        const r = converter(lances, fen, { ...forcados, [i]: l.san })
        return !r.erro && !r.avisos.length
      })
      if (servem.length === 1) {
        avisosDeAmbiguidade.push(`${rotulo}: ambíguo no livro (${achados.map((l) => l.san).join(', ')}); só ${servem[0].san} permite o resto da partida, com os mesmos xeques e mates`)
        achados = servem
      }
    }
    if (achados.length !== 1) {
      const opcoes = achados.map((l) => l.san).join(', ')
      return { sans, erro: `${rotulo}: ${achados.length ? `ambíguo (${opcoes})` : 'nenhum lance legal bate'}`, avisos }
    }
    const l = achados[0]
    // Identidades: move a peça (e a torre no roque).
    const id = ids[l.from]
    delete ids[l.from]
    if (l.flags.includes('e')) delete ids[l.to[0] + l.from[1]]
    ids[l.to] = id
    if (l.flags.includes('k') || l.flags.includes('q')) {
      const f = l.from[1]
      const [rd, rp] = l.flags.includes('k') ? ['h' + f, 'f' + f] : ['a' + f, 'd' + f]
      ids[rp] = ids[rd]
      delete ids[rd]
    }
    jogo.move(l.san)
    sans.push(l.san)
    const xequeNoTabuleiro = jogo.inCheck()
    if (alvo.mate && !jogo.isCheckmate()) avisos.push(`${rotulo}: o texto diz mate, o tabuleiro não`)
    else if (!alvo.mate && jogo.isCheckmate()) avisos.push(`${rotulo}: é mate no tabuleiro, o texto não diz`)
    else if (alvo.xeque && !xequeNoTabuleiro) avisos.push(`${rotulo}: o texto diz xeque, o tabuleiro não`)
    else if (!alvo.xeque && !alvo.mate && xequeNoTabuleiro) avisos.push(`${rotulo}: é xeque no tabuleiro, o texto não diz`)
  }
  return { sans, erro: null, avisos, ambiguidades: avisosDeAmbiguidade, fen: jogo.fen(), mate: jogo.isCheckmate() }
}

/** Posição inicial com a vantagem dada ("Remove White's Queen Knight", "Remove Black's Queen"...). */
export function fenComVantagem(texto) {
  if (!texto) return undefined
  // Uma ou mais remoções: "Remove White's Queen Knight and Black's King Bishop Pawn".
  const partes = [...texto.matchAll(/(White|Black)'s (King|Queen)(?: (Rook|Knight|Bishop))?( Pawn)?/gi)]
  if (!/^Remove /i.test(texto) || !partes.length) throw new Error(`vantagem desconhecida: ${texto}`)
  const jogo = new Chess()
  let tirar = ''
  for (const m of partes) {
    const branca = m[1].toLowerCase() === 'white'
    const ala = m[2].toLowerCase()
    const coluna = m[3]
      ? { rook: { king: 'h', queen: 'a' }, knight: { king: 'g', queen: 'b' }, bishop: { king: 'f', queen: 'c' } }[m[3].toLowerCase()][ala]
      : ala === 'king' ? (m[4] ? 'e' : null) : 'd'
    if (!coluna) throw new Error(`vantagem desconhecida: ${texto}`)
    // "King Bishop Pawn" = peão da coluna f; sem "Pawn", a peça na primeira fila.
    const casa = coluna + (m[4] ? (branca ? '2' : '7') : branca ? '1' : '8')
    jogo.remove(casa)
    tirar += { a1: 'Q', h1: 'K', a8: 'q', h8: 'k' }[casa] ?? ''
  }
  let [pos, vez, roque, ...resto] = jogo.fen().split(' ')
  for (const c of tirar) roque = roque.replace(c, '')
  return [pos, vez, roque || '-', ...resto].join(' ')
}
