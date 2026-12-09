// Gera data/taticas/<abertura>-temas-*.json: problemas do lichess de uma abertura escolhidos pelo golpe
// típico dela (o sacrifício de qualidade em c3 da Dragão, o Bxh7+ do Londres…). Cada tema é um conjunto,
// sempre resolvido pelo mesmo lado, com até POR_FAIXA problemas em cada faixa de dificuldade.
// Fonte: base de problemas do lichess (CC0), https://database.lichess.org/lichess_db_puzzle.csv.zst
// Uso: node scripts/taticas/gerar-temas.mjs <puzzle.csv> [--contar]
//   --contar: só mostra quantos candidatos cada tema tem, sem gravar nada.
import { createReadStream, mkdirSync, writeFileSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { Chess } from 'chess.js'

const ARQUIVO = process.argv[2]
if (!ARQUIVO) throw new Error('Informe o caminho do lichess_db_puzzle.csv')
const SO_CONTAR = process.argv.includes('--contar')

const FAIXAS = [
  { nome: 'facil', min: 400, max: 1300 },
  { nome: 'medio', min: 1300, max: 1800 },
  { nome: 'dificil', min: 1800, max: 3000 },
]
const POR_FAIXA = 100
/** Um tema com menos candidatos que isso, somando as faixas, não é gravado. */
const MINIMO_DO_TEMA = 40
const RESERVATORIO = 1000

// ---------------------------------------------------------------- casas e linhas
const GRANDE_DIAGONAL_A1 = ['a1', 'b2', 'c3', 'd4', 'e5', 'f6', 'g7', 'h8']
const GRANDE_DIAGONAL_H1 = ['h1', 'g2', 'f3', 'e4', 'd5', 'c6', 'b7', 'a8']
const DIAGONAL_H2_B8 = ['h2', 'g3', 'f4', 'e5', 'd6', 'c7', 'b8']
const coluna = (casa) => casa[0]

/** Um bispo do lado anda pela diagonal capturando ou dando xeque, ou uma peça sai da frente dele nela (descoberto). */
function bispoNaDiagonal(ctx, diagonal) {
  return ctx.lances.some((l, i) => {
    if (l.piece === 'b' && diagonal.includes(l.from) && diagonal.includes(l.to) && (l.captured || l.san.includes('+'))) return true
    if (!ctx.temas.has('discoveredAttack') || !diagonal.includes(l.from) || diagonal.includes(l.to)) return false
    // Descoberto: há um bispo do lado na mesma diagonal, com o caminho livre até a casa de onde a peça saiu.
    const tabuleiro = ctx.antes(i)
    const k = diagonal.indexOf(l.from)
    for (const passo of [-1, 1]) {
      for (let j = k + passo; j >= 0 && j < diagonal.length; j += passo) {
        const p = tabuleiro.get(diagonal[j])
        if (!p) continue
        if (p.type === 'b' && p.color === l.color) return true
        break
      }
    }
    return false
  })
}
const algum = (ctx, f) => ctx.lances.some(f)
const chave = (ctx, f) => f(ctx.lances[0])
const capturaEm = (casa, pecas) => (l) => l.to === casa && !!l.captured && (!pecas || pecas.includes(l.piece))
const peaoPara = (casas) => (l) => l.piece === 'p' && casas.includes(l.to)
const colunaC = (l) => ['r', 'q'].includes(l.piece) && coluna(l.from) === 'c' && coluna(l.to) === 'c' && (!!l.captured || l.san.includes('+'))

// ---------------------------------------------------------------- temas comuns da Siciliana
const T = {
  qualidadeC3: {
    nome: 'Sacrifício de qualidade em c3 (…Rxc3)',
    texto: 'O golpe mais famoso da Siciliana: a torre da coluna c se entrega pelo cavalo de c3. Os peões das brancas se desfazem, o peão de e4 fica sem defesa e o bispo de g7 (ou a dama) ganha força.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'r' && l.to === 'c3' && !!l.captured),
  },
  colunaC: {
    nome: 'A coluna c semiaberta',
    texto: 'Depois de …cxd4 a coluna c é das pretas. Torre e dama nela atacam c2 e o cavalo de c3, e muitas vezes chegam à primeira fileira.',
    teste: (ctx) => algum(ctx, colunaC) && !algum(ctx, (l) => l.piece === 'r' && l.to === 'c3' && !!l.captured),
  },
  golpesE4: {
    nome: 'Golpes no peão de e4 (…Nxe4)',
    texto: 'O peão de e4 é o alvo natural das pretas: o cavalo de f6, o bispo de b7 e a dama o pressionam. Quando o defensor se distrai, …Nxe4 ganha material ou abre a posição do rei branco.',
    teste: (ctx) => chave(ctx, capturaEm('e4')),
  },
  rupturaD5: {
    nome: 'A ruptura …d5',
    texto: 'Na Siciliana, …d5 é o lance libertador das pretas: abre o centro, ataca e4 e muitas vezes chega com um golpe tático, aproveitando que o rei branco ainda não está seguro.',
    teste: (ctx) => chave(ctx, peaoPara(['d5'])) || chave(ctx, (l) => l.piece === 'p' && l.from === 'd5'),
  },
  bispoG7: {
    nome: 'O bispo de g7 na grande diagonal',
    texto: 'O bispo do fianqueto de g7 mira d4, c3, b2 e a1. Quando o cavalo de f6 ou o de d4 sai da frente, ou quando a diagonal se abre, ele entra com força.',
    teste: (ctx) => bispoNaDiagonal(ctx, GRANDE_DIAGONAL_A1),
  },
  sacrificioE6: {
    nome: 'Sacrifícios em e6 e f5 (Nxe6, Bxe6, Nf5)',
    texto: 'Com o peão em e6 e o rei preto ainda no centro, as brancas sacrificam em e6 ou f5: a coluna e e a diagonal a2–g8 se abrem contra o rei.',
    teste: (ctx) => algum(ctx, (l) => (l.to === 'e6' && !!l.captured && l.piece !== 'p') || (l.to === 'f5' && l.piece === 'n')),
  },
  cavaloD5: {
    nome: 'O salto Nd5',
    texto: 'A casa d5 é o ponto fraco das pretas na Siciliana. O cavalo branco salta para lá, muitas vezes como sacrifício: se for capturado, a coluna e ou a diagonal do bispo se abre.',
    teste: (ctx) => chave(ctx, (l) => l.piece === 'n' && l.to === 'd5'),
  },
  sacrificioB5: {
    nome: 'Sacrifícios em b5 (Nxb5, Bxb5)',
    texto: 'Quando as pretas avançam …a6 e …b5, o peão de b5 pode ser um alvo: a peça branca se sacrifica nele para cravar ou atacar o rei que ficou no centro, pela diagonal a4–e8.',
    teste: (ctx) => algum(ctx, (l) => l.to === 'b5' && !!l.captured && l.piece !== 'p'),
  },
  rupturaE5: {
    nome: 'O avanço e4–e5',
    texto: 'O avanço e5 expulsa o cavalo de f6 (o defensor do roque), abre a diagonal do bispo e a coluna e, ou ganha a peça cravada.',
    teste: (ctx) => chave(ctx, (l) => l.piece === 'p' && (l.to === 'e5' || l.from === 'e5')),
  },
  colunaH: {
    nome: 'O ataque pela coluna h e em h6',
    texto: 'O plano clássico contra o roque com fianqueto: h4–h5 para abrir a coluna h, Bh6 para trocar o bispo de g7 e a dama chegando a h6 e h7.',
    teste: (ctx) =>
      algum(ctx, (l) => (l.piece === 'p' && (l.to === 'h5' || l.from === 'h5')) || ((l.to === 'h7' || l.to === 'h8' || l.to === 'h6') && (!!l.captured || l.san.includes('+')))),
  },
  avancoF5: {
    nome: 'O ataque com f4–f5',
    texto: 'Na Siciliana Fechada as brancas atacam pela ala do rei com f4–f5: o peão abre a coluna f e as diagonais contra o roque preto.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'p' && (['f5', 'f6', 'f7'].includes(l.to) || l.from === 'f5' || l.from === 'f6')),
  },
  bispoG2: {
    nome: 'O bispo de g2 na grande diagonal',
    texto: 'O bispo do fianqueto branco mira e4, d5, c6, b7 e a8. Quando o centro se abre, ou o cavalo de d5 ou de e4 sai da frente, ele ganha material na ala da dama.',
    teste: (ctx) => bispoNaDiagonal(ctx, GRANDE_DIAGONAL_H1),
  },
  cavaloD4: {
    nome: 'O cavalo em d4',
    texto: 'Na Siciliana Fechada a casa d4 é das pretas: o cavalo se instala lá e ataca c2, e2, f3 e b3, muitas vezes com golpes contra a dama ou garfos.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'n' && l.to === 'd4'),
  },
  cravadaC3: {
    nome: 'A cravada em c3 (…Bb4) e …Nxe4',
    texto: 'Com o bispo em b4 cravando o cavalo de c3, o peão de e4 perde um defensor: …Bxc3 e …Nxe4 são golpes típicos.',
    teste: (ctx) => algum(ctx, (l) => (l.piece === 'b' && (l.to === 'b4' || l.to === 'c3')) ) || chave(ctx, capturaEm('e4', ['n'])),
  },
  saltoB5: {
    nome: 'Os saltos Ndb5 e Nd6',
    texto: 'O cavalo de d4 salta para b5 e depois para d6, a casa fraca deixada por …e6: ataca c7, garfeia rei e torre ou bloqueia o desenvolvimento das pretas.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'n' && (l.to === 'b5' || l.to === 'd6')),
  },
  trocaC6E5: {
    nome: 'Nxc6 seguido de e5',
    texto: 'Uma ideia típica dos Quatro Cavalos: depois de Nxc6 bxc6, o peão vai a e5 e ataca o cavalo de f6.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'p' && l.to === 'e5'),
  },
}

// ---------------------------------------------------------------- temas do Londres
const L = {
  h7: {
    nome: 'Golpes em h7 (Bxh7+, Qxh7)',
    texto: 'O golpe clássico do Londres: o bispo de d3 se entrega em h7, e o cavalo vai a g5 e a dama a h5. Quando h7 fica sem defensores (o cavalo de f6 foi expulso ou trocado), a dama e a torre também entram por lá.',
    teste: (ctx) => algum(ctx, capturaEm('h7')),
  },
  e5: {
    nome: 'O cavalo em e5',
    texto: 'A casa e5 é o posto avançado do cavalo no Londres. De lá ele ataca f7, d7, c6 e g6, e abre caminho para o ataque com f4 ou com a dama em h5.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'n' && (l.from === 'e5' || l.to === 'e5' || l.to === 'g5')),
  },
  bispoF4: {
    nome: 'O bispo de f4 na diagonal h2–b8',
    texto: 'O bispo que sai para f4 antes de e3 controla a diagonal h2–b8: c7 (a dama preta costuma estar lá), d6 e b8. Muitas vezes é o bispo que dá o golpe final.',
    teste: (ctx) => bispoNaDiagonal(ctx, DIAGONAL_H2_B8),
  },
  colunaH: {
    nome: 'O ataque ao roque: dama em h5 e coluna h',
    texto: 'Com o bispo em d3, as brancas atacam o roque: dama em h5 ou h7, torre pela coluna h (Rh3) e o peão h avançando.',
    teste: (ctx) => algum(ctx, (l) => (l.piece === 'q' && l.to[0] === 'h') || (l.piece === 'r' && l.to[0] === 'h' && (!!l.captured || l.san.includes('+')))) && !algum(ctx, capturaEm('h7', ['b'])),
  },
  b2: {
    nome: 'O peão de b2 e a dama em b6',
    texto: 'Como o bispo da dama sai cedo para f4, o peão de b2 fica sem defesa: …Qb6 o ataca junto com d4 ou f2, e …Qxb2 pode ganhar material.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'q' && (l.to === 'b2' || l.to === 'b6' || l.to === 'b4')),
  },
  contraBispo: {
    nome: 'Contra o bispo de f4: …Nh5, …Bd6 e …e5',
    texto: 'As pretas incomodam o bispo de f4 para trocá-lo ou ganhar tempo: …Nh5, …Bd6 e a ruptura …e5 com ganho de tempo.',
    teste: (ctx) => algum(ctx, (l) => ['f4', 'g3'].includes(l.to) && !!l.captured) || chave(ctx, peaoPara(['e5'])),
  },
  colunaC: {
    nome: 'A ruptura …c5 e a coluna c',
    texto: 'Contra o Londres, …c5 abre a coluna c e ataca d4; a dama e as torres pretas entram por ela, contra c2 e c3.',
    teste: (ctx) => algum(ctx, colunaC) || chave(ctx, (l) => l.piece === 'p' && l.from[0] === 'c' && l.captured),
  },
}

/** Vários temas num conjunto só (aberturas com poucos problemas). */
const juntos = (nome, lista, texto) => ({ nome, texto, teste: (ctx) => lista.some((t) => t.teste(ctx)) })

// ---------------------------------------------------------------- aberturas
const tags = (...lista) => lista.map((t) => `Sicilian_Defense_${t}`)
const ABERTURAS = [
  {
    id: 'siciliana-temas-dragao',
    nome: 'Siciliana Dragão',
    livro: 'Temas da Siciliana Dragão, golpes típicos',
    descricao: 'da Siciliana Dragão (1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6)',
    etiquetas: tags('Dragon_Variation'),
    temas: {
      pretas: [T.qualidadeC3, T.bispoG7, T.colunaC, T.golpesE4],
      brancas: [T.colunaH, T.cavaloD5],
    },
  },
  {
    id: 'siciliana-temas-aberta',
    nome: 'Siciliana Aberta',
    livro: 'Temas da Siciliana Aberta, golpes típicos',
    descricao: 'da Siciliana Aberta (1.e4 c5 2.Nf3 e 3.d4 cxd4 4.Nxd4: Najdorf, Taimanov, Kan, Scheveningen, Sveshnikov, Clássica, Dragão Acelerado…)',
    etiquetas: tags(
      'Open', 'Najdorf_Variation', 'Taimanov_Variation', 'Kan_Variation', 'Lowenthal_Variation', 'Lasker-Pelikan_Variation',
      'Classical_Variation', 'Scheveningen_Variation', 'Kalashnikov_Variation', 'Richter-Rauzer_Variation', 'Sozin_Attack', 'Sozin',
      'Pin_Variation', 'Paulsen-Basman_Defense', 'Accelerated_Dragon', 'Hyperaccelerated_Dragon', 'Boleslavsky_Variation', 'Venice_Attack', 'Kveinis_Variation',
    ),
    temas: {
      brancas: [T.sacrificioE6, T.cavaloD5, T.sacrificioB5, T.rupturaE5],
      pretas: [T.qualidadeC3, T.colunaC, T.golpesE4, T.rupturaD5],
    },
  },
  {
    id: 'siciliana-temas-fechada',
    nome: 'Siciliana Fechada',
    livro: 'Temas da Siciliana Fechada, golpes típicos',
    descricao: 'da Siciliana Fechada (1.e4 c5 2.Nc3, com g3 e Bg2 ou com f4, o Ataque Grand Prix)',
    etiquetas: tags('Closed', 'Grand_Prix_Attack'),
    temas: {
      brancas: [T.avancoF5, T.bispoG2, T.cavaloD5, T.colunaH],
      pretas: [T.bispoG7, T.cavaloD4, T.rupturaD5],
    },
  },
  {
    id: 'siciliana-temas-quatro-cavalos',
    nome: 'Siciliana dos Quatro Cavalos',
    livro: 'Temas da Siciliana dos Quatro Cavalos, golpes típicos',
    descricao: 'da Siciliana dos Quatro Cavalos (1.e4 c5 2.Nf3 e6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 Nc6)',
    etiquetas: tags('Four_Knights_Variation'),
    temas: {
      // A variante quase não aparece no lichess com os filtros de qualidade: os temas vão juntos, um conjunto por lado.
      brancas: [
        juntos('Golpes típicos: Ndb5, Nd6, e5, Nd5 e sacrifícios em e6', [T.saltoB5, T.trocaC6E5, T.cavaloD5, T.sacrificioE6],
          'Os golpes das brancas nos Quatro Cavalos: o cavalo de d4 salta para b5 e d6 (a casa fraca deixada por …e6); depois de Nxc6 bxc6, o peão vai a e5 contra o cavalo de f6; o cavalo de c3 salta para d5; e as peças se sacrificam em e6 contra o rei que ficou no centro.'),
      ],
      pretas: [
        juntos('Golpes típicos: …Bb4, …Nxe4, …d5 e a coluna c', [T.cravadaC3, T.rupturaD5, T.colunaC],
          'Os golpes das pretas nos Quatro Cavalos: o bispo em b4 crava o cavalo de c3 e tira um defensor de e4 (…Bxc3 e …Nxe4); a ruptura …d5 abre o centro; e a torre e a dama entram pela coluna c.'),
      ],
    },
  },
  {
    id: 'londres-temas',
    nome: 'Sistema Londres',
    livro: 'Temas do Sistema Londres, golpes típicos',
    descricao: 'do Sistema Londres (1.d4 com Bf4, contra ...d5 ou ...Nf6)',
    etiquetas: ['London_System', 'London_System_with_Bd3', 'London_System_with_Be2'],
    subetiquetas: [
      'Queens_Pawn_Game_London_System',
      'Queens_Pawn_Game_Accelerated_London_System',
      'Indian_Defense_London_System',
      'Indian_Defense_Accelerated_London_System',
    ],
    temas: {
      brancas: [L.h7, L.e5, L.bispoF4, L.colunaH],
      pretas: [L.b2, L.contraBispo, L.colunaC],
    },
  },
]

/** A abertura do problema: Siciliana pela 2ª etiqueta; o Londres pela 1ª (família) ou pela 2ª. */
function aberturaDe(etiquetas) {
  const [familia, sub] = etiquetas.split(' ')
  return ABERTURAS.find((a) => (a.subetiquetas ? a.etiquetas.includes(familia) || a.subetiquetas.includes(sub) : a.etiquetas.includes(sub)))
}

// PRNG com semente (mulberry32), para a amostra ser reproduzível.
let semente = 20261209
const aleatorio = () => {
  semente |= 0
  semente = (semente + 0x6d2b79f5) | 0
  let t = Math.imul(semente ^ (semente >>> 15), 1 | semente)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

// Um reservatório por abertura × lado × tema × faixa.
const reservatorios = new Map()
const chaveDe = (a, lado, i, f) => `${a.id}|${lado}|${i}|${f}`

const linhas = createInterface({ input: createReadStream(ARQUIVO), crlfDelay: Infinity })
let total = 0
let cabecalho = true
for await (const linha of linhas) {
  if (cabecalho) {
    cabecalho = false
    continue
  }
  total++
  if (total % 1000000 === 0) console.log(`${total.toLocaleString('pt-BR')} problemas lidos…`)
  const [id, fen, uci, rating, desvio, popularidade, jogadas, temas, , etiquetas] = linha.split(',')
  if (!etiquetas) continue
  const abertura = aberturaDe(etiquetas)
  if (!abertura) continue
  if (Number(popularidade) < 85 || Number(jogadas) < 300 || Number(desvio) > 90) continue
  const r = Number(rating)
  const faixa = FAIXAS.findIndex((f) => r >= f.min && r < f.max)
  if (faixa < 0) continue
  // O FEN é a posição antes do lance do adversário: brancas na vez = as pretas resolvem.
  const lado = fen.split(' ')[1] === 'w' ? 'pretas' : 'brancas'
  const lista = abertura.temas[lado]
  if (!lista?.length) continue

  const jogo = new Chess(fen)
  const fens = []
  const todos = uci.split(' ').map((u) => {
    fens.push(jogo.fen())
    return jogo.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] })
  })
  const indices = todos.map((_, i) => i).filter((i) => i % 2 === 1)
  const ctx = {
    lances: indices.map((i) => todos[i]),
    temas: new Set(temas.split(' ')),
    antes: (k) => new Chess(fens[indices[k]]),
  }
  // Cada problema entra só no primeiro tema da lista que ele mostra.
  const i = lista.findIndex((tema) => tema.teste(ctx))
  if (i < 0) continue
  const k = chaveDe(abertura, lado, i, faixa)
  const res = reservatorios.get(k) ?? { vistos: 0, lista: [] }
  reservatorios.set(k, res)
  res.vistos++
  const item = { id, fen, sans: todos.map((l) => l.san), rating: r, lance: Number(fen.split(' ')[5]) + (lado === 'pretas' ? 0 : 1), variante: etiquetas.split(' ')[1] ?? etiquetas.split(' ')[0] }
  if (res.lista.length < RESERVATORIO) res.lista.push(item)
  else {
    const j = Math.floor(aleatorio() * res.vistos)
    if (j < RESERVATORIO) res.lista[j] = item
  }
}
console.log(`Total: ${total.toLocaleString('pt-BR')} problemas.`)
if (total < 100000) throw new Error('A base parece incompleta; nada foi gravado.')

const NOMES_DAS_VARIANTES = {
  Sicilian_Defense_Dragon_Variation: 'Dragão',
  Sicilian_Defense_Open: 'Siciliana Aberta',
  Sicilian_Defense_Najdorf_Variation: 'Najdorf',
  Sicilian_Defense_Taimanov_Variation: 'Taimanov',
  Sicilian_Defense_Kan_Variation: 'Kan (Paulsen)',
  Sicilian_Defense_Lowenthal_Variation: 'Löwenthal',
  'Sicilian_Defense_Lasker-Pelikan_Variation': 'Sveshnikov (Lasker-Pelikan)',
  Sicilian_Defense_Classical_Variation: 'Clássica',
  Sicilian_Defense_Scheveningen_Variation: 'Scheveningen',
  Sicilian_Defense_Kalashnikov_Variation: 'Kalashnikov',
  'Sicilian_Defense_Richter-Rauzer_Variation': 'Richter-Rauzer',
  Sicilian_Defense_Sozin_Attack: 'Ataque Sozin',
  Sicilian_Defense_Sozin: 'Ataque Sozin',
  Sicilian_Defense_Pin_Variation: 'Variante da Cravada (…Bb4)',
  'Sicilian_Defense_Paulsen-Basman_Defense': 'Paulsen-Basman',
  Sicilian_Defense_Accelerated_Dragon: 'Dragão Acelerado',
  Sicilian_Defense_Hyperaccelerated_Dragon: 'Dragão Hiperacelerado',
  Sicilian_Defense_Boleslavsky_Variation: 'Boleslavsky',
  Sicilian_Defense_Venice_Attack: 'Ataque Veneziano',
  Sicilian_Defense_Kveinis_Variation: 'Kveinis (…Qb6)',
  Sicilian_Defense_Closed: 'Siciliana Fechada',
  Sicilian_Defense_Grand_Prix_Attack: 'Ataque Grand Prix (f4)',
  Sicilian_Defense_Four_Knights_Variation: 'Quatro Cavalos',
  Queens_Pawn_Game_London_System: 'Londres contra ...d5',
  Queens_Pawn_Game_Accelerated_London_System: 'Londres acelerado',
  Indian_Defense_London_System: 'Londres contra ...Nf6',
  Indian_Defense_Accelerated_London_System: 'Londres acelerado contra ...Nf6',
}
const nomeDaVariante = (v, abertura) => NOMES_DAS_VARIANTES[v] ?? abertura.nome

mkdirSync('data/taticas', { recursive: true })
for (const abertura of ABERTURAS) {
  let numero = 0
  for (const lado of ['brancas', 'pretas']) {
    for (const [i, tema] of (abertura.temas[lado] ?? []).entries()) {
      const vistos = FAIXAS.map((_, f) => reservatorios.get(chaveDe(abertura, lado, i, f))?.vistos ?? 0)
      const soma = vistos.reduce((a, b) => a + b, 0)
      console.log(`${abertura.nome} · ${lado} · ${tema.nome}: ${vistos.join(' / ')} (total ${soma})`)
      if (SO_CONTAR) continue
      if (soma < MINIMO_DO_TEMA) {
        console.warn('   poucos candidatos: não gravado')
        continue
      }
      const problemas = []
      for (const [f, faixa] of FAIXAS.entries()) {
        const candidatos = reservatorios.get(chaveDe(abertura, lado, i, f))?.lista ?? []
        for (let k = candidatos.length - 1; k > 0; k--) {
          const j = Math.floor(aleatorio() * (k + 1))
          ;[candidatos[k], candidatos[j]] = [candidatos[j], candidatos[k]]
        }
        for (const p of candidatos.slice(0, POR_FAIXA).sort((a, b) => a.rating - b.rating)) {
          problemas.push({
            fen: p.fen,
            previo: p.sans[0],
            linha: p.sans.slice(1),
            partida: `${nomeDaVariante(p.variante, abertura)} · lance ${p.lance} das ${lado}`,
            rating: p.rating,
            faixa: faixa.nome,
            lichess: p.id,
          })
        }
      }
      numero++
      const arquivo = `${abertura.id}-${numero}`
      const conjunto = {
        id: arquivo,
        tipo: 'tatica',
        tema: abertura.id,
        nome: `${tema.nome}, pelas ${lado}`,
        fonte: `Base de problemas do lichess (CC0), lichess.org: partidas ${abertura.descricao}`,
        livro: abertura.livro,
        explicacao: `${tema.texto} Problemas de partidas reais ${abertura.descricao} jogadas no lichess, escolhidos porque a solução mostra este golpe. Você joga com as ${lado}: o adversário acaba de jogar; ache o melhor lance e siga a combinação até o fim.`,
        lances: 0,
        problemas: problemas.map((p, n) => ({ n: n + 1, ...p, solucoes: [p.linha[0]] })),
      }
      writeFileSync(`data/taticas/${arquivo}.json`, JSON.stringify(conjunto))
      console.log(`   ${arquivo}: ${conjunto.problemas.length} problemas`)
    }
  }
}
