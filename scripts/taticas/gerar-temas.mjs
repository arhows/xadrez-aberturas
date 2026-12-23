// Gera data/taticas/<abertura>-temas-*.json: problemas do lichess de uma abertura escolhidos pelo golpe
// típico dela (o sacrifício de qualidade em c3 da Dragão, o Bxh7+ do Londres…). Cada tema é um conjunto,
// sempre resolvido pelo mesmo lado, com até POR_FAIXA problemas em cada faixa de dificuldade.
// Fonte: base de problemas do lichess (CC0), https://database.lichess.org/lichess_db_puzzle.csv.zst
// Uso: node scripts/taticas/gerar-temas.mjs <puzzle.csv> [--contar]
//   --contar: só mostra quantos candidatos cada tema tem, sem gravar nada.
import { createReadStream, mkdirSync, writeFileSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { Chess } from 'chess.js'
import { ABERTURAS as CONFIGURACOES, nomeDaVariante as nomeEmPortugues } from './aberturas.mjs'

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
const DIAGONAL_A2_G8 = ['a2', 'b3', 'c4', 'd5', 'e6', 'f7', 'g8']
const DIAGONAL_A7_G1 = ['a7', 'b6', 'c5', 'd4', 'e3', 'f2', 'g1']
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

// ---------------------------------------------------------------- temas do Sistema Colle
const C = {
  h7: {
    nome: 'Golpes em h7 (Bxh7+, Qxh7)',
    texto: 'O golpe que mais aparece no Colle: o bispo de d3 (ou c2) mira h7 desde o começo, e quando a ruptura e4-e5 expulsa o cavalo de f6, o sacrifício Bxh7+ funciona, sobretudo se a dama chega a h5 ou g4 e mais uma peça entra no ataque (o cavalo em g5, a torre pela terceira fileira).',
    teste: (ctx) => algum(ctx, capturaEm('h7')),
  },
  cavalo: {
    nome: 'O cavalo em e5 e g5',
    texto: 'Depois da ruptura e4, ou no Stonewall com f4, o cavalo de f3 salta para e5 ou g5: ataca f7, h7 e e6, troca o defensor de f6 e abre caminho para a dama.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'n' && (l.from === 'e5' || l.to === 'e5' || l.to === 'g5')),
  },
  centro: {
    nome: 'As rupturas no centro: e4, e5 e d5',
    texto: 'O Colle é uma caixa de surpresas: as peças ficam enfileiradas atrás do peão e, e a ruptura e3-e4 as libera. Depois o peão vai a e5 e corta o tabuleiro em dois; com o peão isolado em d4, o avanço d5 abre as linhas contra o rei.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'p' && ['e4', 'e5', 'e6', 'd5'].includes(l.to)),
  },
  roque: {
    nome: 'A dama e as torres contra o roque',
    texto: 'O ataque típico do Colle chega rápido à ala do rei: a dama em h5, h7 ou g4, e as torres pela terceira fileira (Re3, Rf3) até a coluna h ou g.',
    teste: (ctx) => algum(ctx, (l) => (l.piece === 'q' && ['h', 'g'].includes(l.to[0])) || (l.piece === 'r' && (['h', 'g'].includes(l.to[0]) || l.to[1] === '3') && (!!l.captured || l.san.includes('+')))),
  },
  bispoB2: {
    nome: 'O bispo de b2 na grande diagonal (Colle-Zukertort)',
    texto: 'No Colle-Zukertort, com b3 e Bb2, o bispo da dama mira g7 pela grande diagonal. Quando o centro se abre (dxc5, e5 que sai da frente ou um cavalo que salta de e5), ele entra no ataque, às vezes com o duplo sacrifício Bxh7+ e Bxg7.',
    teste: (ctx) => bispoNaDiagonal(ctx, GRANDE_DIAGONAL_A1),
  },
}

/** Vários temas num conjunto só (aberturas com poucos problemas). */
const juntos = (nome, lista, texto) => ({ nome, texto, teste: (ctx) => lista.some((t) => t.teste(ctx)) })

// ---------------------------------------------------------------- temas de 1.e4 e5 e da Índia do Rei
const xequeOuCaptura = (l) => !!l.captured || l.san.includes('+')
const colunaE = (l) => ['r', 'q'].includes(l.piece) && coluna(l.from) === 'e' && coluna(l.to) === 'e' && xequeOuCaptura(l)
const E = {
  f7: {
    nome: 'Golpes em f7 (Bxf7+, Nxf7)',
    texto: 'O f7 é a casa mais fraca das pretas no começo da partida: só o rei a defende. O bispo de c4 e o cavalo que salta para g5 ou e5 miram nela, e um sacrifício em f7 tira o rei do roque ou ganha a dama.',
    teste: (ctx) => algum(ctx, capturaEm('f7')),
  },
  f2: {
    nome: 'Golpes em f2 (…Bxf2+, …Nxf2)',
    texto: 'O f2 é a casa fraca das brancas: só o rei a defende. O bispo de c5 e o cavalo que salta para g4 ou e4 miram nela, e um sacrifício em f2 desloca o rei ou ganha a dama.',
    teste: (ctx) => algum(ctx, capturaEm('f2')),
  },
  g5: {
    nome: 'O salto Ng5',
    texto: 'Com o bispo em c4, o cavalo salta para g5 e ataca f7 (às vezes h7) duas vezes. Se as pretas se descuidam, Nxf7 garfeia dama e torre ou abre o rei.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'n' && l.to === 'g5'),
  },
  g4: {
    nome: 'O salto …Ng4',
    texto: 'O cavalo de f6 salta para g4 e, junto com o bispo de c5 ou a dama, ataca f2 e h2. Se o bispo branco for a g5 cedo, …Ng4 também ameaça trocá-lo ou ganhar tempo.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'n' && l.to === 'g4'),
  },
  bispoA2: {
    nome: 'O bispo na diagonal a2–g8',
    texto: 'O bispo branco de c4 ou b3 aponta para f7 e g8, onde vai ficar o rei preto. Quando a diagonal se abre, ou uma peça sai da frente dele, vem o xeque descoberto ou o ganho de material.',
    teste: (ctx) => bispoNaDiagonal(ctx, DIAGONAL_A2_G8),
  },
  bispoA7: {
    nome: 'O bispo na diagonal a7–g1',
    texto: 'O bispo preto de c5 ou b6 aponta para f2 e g1, onde fica o rei branco. Quando a diagonal se abre, vêm o xeque descoberto e os golpes em f2.',
    teste: (ctx) => bispoNaDiagonal(ctx, DIAGONAL_A7_G1),
  },
  centroBrancas: {
    nome: 'Os avanços d4–d5 e e4–e5',
    texto: 'Com o centro c3–d4, os peões brancos avançam com ganho de tempo: d5 expulsa o cavalo de c6, e5 expulsa o de f6 e abre as linhas contra o rei preto, às vezes com garfo de peão.',
    teste: (ctx) => chave(ctx, (l) => l.piece === 'p' && ['d5', 'e5'].includes(l.to)),
  },
  rupturaD5Pretas: {
    nome: 'A ruptura …d5',
    texto: 'O lance libertador das pretas em 1.e4 e5: …d5 abre o centro, ataca o bispo de c4 e e4 e, muitas vezes, chega com um golpe tático.',
    teste: (ctx) => chave(ctx, (l) => l.piece === 'p' && (l.to === 'd5' || l.from === 'd5')),
  },
  cravadaG5: {
    nome: 'A cravada Bg5',
    texto: 'O bispo em g5 crava o cavalo de f6 contra a dama. Depois de Nd5 ou da troca em f6, o roque preto perde o defensor e os peões se desfazem.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'b' && (l.to === 'g5' || l.to === 'f6' || l.to === 'h4') && (l.to !== 'h4' || !!l.captured || l.san.includes('+'))),
  },
  cravadaG4: {
    nome: 'A cravada …Bg4',
    texto: 'O bispo em g4 crava o cavalo de f3 contra a dama. Com …Nd4 ou …Bxf3, a estrutura do roque branco se desfaz e o peão de e5 fica livre.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'b' && (l.to === 'g4' || l.to === 'f3' || l.to === 'h5') && (l.to === 'g4' || !!l.captured)),
  },
  trocaC6: {
    nome: 'A troca em c6 e o peão de e5',
    texto: 'O bispo de b5 pressiona o cavalo de c6, defensor de e5. Bxc6 seguido de Nxe5 ganha um peão, ou a cravada no c6 (com o rei em e8) prende o cavalo.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'b' && l.to === 'c6' && !!l.captured),
  },
  arcaDeNoe: {
    nome: 'A Arca de Noé: …b5 e …c4 prendem o bispo',
    texto: 'A armadilha clássica da Ruy López: o bispo branco que recuou para b3 é preso pelos peões pretos com …a6, …b5 e …c4 (ou …c5–c4), e cai.',
    teste: (ctx) => ctx.temas.has('trappedPiece') && algum(ctx, (l) => l.piece === 'p' && ['a4', 'c4', 'a5', 'c5', 'b5'].includes(l.to)),
  },
  cavaloD4: {
    nome: 'O salto …Nd4',
    texto: 'O cavalo preto salta para d4 e ataca o bispo de b5, c2 e o cavalo de f3. Se as brancas trocam, a coluna e ou a diagonal do bispo de c5 se abre.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'n' && l.to === 'd4'),
  },
  e4Pretas: {
    nome: 'Golpes em e4 (…Nxe4)',
    texto: 'O peão de e4 é o alvo das pretas: quando ele perde o defensor (o cavalo de c3 cravado, a torre fora da coluna e), …Nxe4 ganha material ou abre o rei branco.',
    teste: (ctx) => chave(ctx, capturaEm('e4')),
  },
  ataqueRoquePretas: {
    nome: 'O ataque ao roque: …Qh4, …Bxh2+ e …Qh3',
    texto: 'Com o bispo em d6 e a dama chegando a h4 ou h3, as pretas atacam o roque branco: sacrifícios em h2 e g3 e a torre entrando pela terceira fileira.',
    teste: (ctx) => algum(ctx, (l) => (l.piece === 'q' && coluna(l.to) === 'h' && xequeOuCaptura(l)) || (['h2', 'g2', 'g3', 'h3'].includes(l.to) && !!l.captured && l.piece !== 'p')),
  },
  colunaEBrancas: {
    nome: 'A coluna e: cravadas e xeques',
    texto: 'Com o centro aberto, a coluna e liga a torre ou a dama ao rei adversário: cravadas, xeques descobertos e golpes contra a peça que bloqueia a coluna.',
    teste: (ctx) => algum(ctx, colunaE) || (ctx.temas.has('pin') && chave(ctx, (l) => coluna(l.to) === 'e' && ['r', 'q'].includes(l.piece))),
  },
  cavaloE5: {
    nome: 'O cavalo de e5 (Nxf7, Nc6, Ng6)',
    texto: 'Quando o cavalo branco chega a e5, ele ameaça f7, c6, d7 e g6. Com a coluna e semiaberta, os saltos dele costumam vir com descoberto da torre ou da dama.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'n' && l.from === 'e5' && xequeOuCaptura(l)),
  },
  avancoF4: {
    nome: 'O ataque com …f5–f4',
    texto: 'O plano típico da Índia do Rei: o peão f avança para f5 e f4 (às vezes até f3) e abre caminho para as peças pretas contra o roque branco.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'p' && (['f5', 'f4', 'f3'].includes(l.to) || ['f5', 'f4', 'f3'].includes(l.from))),
  },
  cavaloF4: {
    nome: 'O cavalo em f4 e em h3',
    texto: 'O cavalo preto chega a f4 (por h5 ou por e6) e ataca g2, h3, e2 e d3; dali muitas vezes sacrifica em g2 ou h3 contra o roque.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'n' && ['f4', 'h3', 'g2'].includes(l.to)),
  },
  roqueBrancoKID: {
    nome: 'O ataque ao roque: …Qh4, …Bxh3 e …Rf6',
    texto: 'Com o peão em f4 ou f5, as peças pretas atacam o roque branco: a dama em h4, o bispo se sacrificando em h3, a torre pela sexta fileira.',
    teste: (ctx) => algum(ctx, (l) => (l.piece === 'q' && coluna(l.to) === 'h' && xequeOuCaptura(l)) || (['h3', 'g2', 'h2'].includes(l.to) && !!l.captured)),
  },
  alaDaDamaBrancas: {
    nome: 'O ataque na ala da dama: c4–c5 e b4–b5',
    texto: 'Enquanto as pretas atacam o rei, as brancas avançam na ala da dama: c5 e b5 abrem a coluna c e as diagonais contra c7 e d6.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'p' && ['b5', 'c5', 'c6', 'c7', 'b6'].includes(l.to)),
  },
  cavaloD5: {
    nome: 'O salto Nd5',
    texto: 'O cavalo branco salta para d5, a casa central que as pretas não controlam com peões: ataca c7, e7, f6 e b6, troca o defensor do roque ou abre a coluna e quando é capturado.',
    teste: (ctx) => chave(ctx, (l) => l.piece === 'n' && l.to === 'd5'),
  },
  saltosEscocesa: {
    nome: 'Os saltos do cavalo de d4 (Nb5, Nf5, Nxc6)',
    texto: 'Na Escocesa o cavalo branco fica em d4 cedo. Dali ele salta para b5 (contra c7), para f5 (contra g7 e a dama em e7) ou troca em c6 para o peão ir a e5.',
    teste: (ctx) => algum(ctx, (l) => l.piece === 'n' && l.from === 'd4' && (['b5', 'f5'].includes(l.to) || (l.to === 'c6' && !!l.captured))),
  },
  e5Escocesa: {
    nome: 'O avanço e4–e5',
    texto: 'Depois de Nxc6 bxc6, o peão branco vai a e5 e expulsa o cavalo de f6, com ganho de tempo; às vezes garfeia duas peças ou abre a coluna e contra o rei preto.',
    teste: (ctx) => chave(ctx, (l) => l.piece === 'p' && (l.to === 'e5' || l.from === 'e5')),
  },
  e4Escocesa: {
    nome: 'Golpes em e4 (…Nxe4, …Qxe4+)',
    texto: 'Com o centro aberto, o peão de e4 fica exposto: …Nxe4 ou …Qxe4+ (com o rei branco ainda na coluna e) ganham material ou abrem o rei.',
    teste: (ctx) => chave(ctx, capturaEm('e4')),
  },
  e5Brancas: {
    nome: 'O avanço e4–e5',
    texto: 'O avanço e5 ataca o cavalo de f6 e abre a diagonal do bispo de g7 para as brancas fecharem ou para golpes na coluna e.',
    teste: (ctx) => chave(ctx, (l) => l.piece === 'p' && (l.to === 'e5' || l.from === 'e5')),
  },
}

// ---------------------------------------------------------------- aberturas
const tags = (...lista) => lista.map((t) => `Sicilian_Defense_${t}`)
const ABERTURAS = [
  {
    id: 'siciliana-temas-dragao',
    nome: 'Siciliana Dragão',
    livro: 'Temas da Siciliana Dragão, golpes típicos',
    descricao: 'da Siciliana Dragão (1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6)',
    subetiquetas: tags('Dragon_Variation'),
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
    subetiquetas: tags(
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
    subetiquetas: tags('Closed', 'Grand_Prix_Attack'),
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
    subetiquetas: tags('Four_Knights_Variation'),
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
    familias: ['London_System', 'London_System_with_Bd3', 'London_System_with_Be2'],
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

// Abertas depois (2026-12-09): cada uma com semente própria; `config` = chave em aberturas.mjs (nomes das variantes).
ABERTURAS.push(
  {
    id: 'italiana-temas',
    config: 'italiana',
    semente: 20261210,
    nome: 'Italiana',
    livro: 'Temas da Italiana, golpes típicos',
    descricao: 'do Jogo Italiano (1.e4 e5 2.Nf3 Nc6 3.Bc4), incluindo a Defesa dos Dois Cavalos,',
    familias: ['Italian_Game'],
    temas: {
      brancas: [E.f7, E.g5, E.bispoA2, E.centroBrancas, E.cravadaG5],
      pretas: [E.f2, E.g4, E.bispoA7, E.rupturaD5Pretas, E.cravadaG4],
    },
  },
  {
    id: 'ruy-lopez-temas',
    config: 'ruy-lopez',
    semente: 20261211,
    nome: 'Ruy López',
    livro: 'Temas da Ruy López, golpes típicos',
    descricao: 'da Ruy López (1.e4 e5 2.Nf3 Nc6 3.Bb5)',
    familias: ['Ruy_Lopez'],
    temas: {
      brancas: [E.trocaC6, E.cavaloD5, E.f7, E.bispoA2, E.colunaEBrancas],
      pretas: [E.arcaDeNoe, E.cavaloD4, E.e4Pretas, E.ataqueRoquePretas, E.cravadaG4],
    },
  },
  {
    id: 'petrov-temas',
    config: 'petrov',
    semente: 20261212,
    nome: 'Petrov',
    livro: 'Temas da Petrov, golpes típicos',
    descricao: 'da Defesa Petrov (1.e4 e5 2.Nf3 Nf6), incluindo o Gambito Stafford,',
    familias: ['Russian_Game', 'Petrovs_Defense'],
    temas: {
      pretas: [E.colunaEBrancas, E.f2, E.e4Pretas, E.bispoA7, E.cravadaG4],
      brancas: [E.colunaEBrancas, E.f7, E.cavaloE5, E.cravadaG5, E.bispoA2],
    },
  },
  {
    id: 'india-do-rei-temas',
    config: 'india-do-rei',
    semente: 20261213,
    nome: 'Índia do Rei',
    livro: 'Temas da Índia do Rei, golpes típicos',
    descricao: 'da Defesa Índia do Rei (1.d4 Nf6 2.c4 g6)',
    familias: ['Kings_Indian_Defense'],
    temas: {
      pretas: [E.avancoF4, T.bispoG7, E.cavaloF4, E.roqueBrancoKID, E.e4Pretas],
      brancas: [E.alaDaDamaBrancas, E.cavaloD5, E.e5Brancas, T.colunaH],
    },
  },
  {
    id: 'escocesa-temas',
    config: 'escocesa',
    semente: 20261214,
    nome: 'Escocesa',
    livro: 'Temas da Escocesa, golpes típicos',
    descricao: 'da Abertura Escocesa (1.e4 e5 2.Nf3 Nc6 3.d4), incluindo o Gambito Escocês e o Göring,',
    familias: ['Scotch_Game'],
    temas: {
      brancas: [E.f7, E.saltosEscocesa, E.e5Escocesa, E.colunaEBrancas, E.bispoA2],
      pretas: [E.f2, E.e4Escocesa, E.bispoA7, T.cravadaC3, E.rupturaD5Pretas],
    },
  },
  {
    id: 'quatro-cavalos-temas',
    config: 'quatro-cavalos',
    semente: 20261215,
    nome: 'Quatro Cavalos',
    livro: 'Temas dos Quatro Cavalos, golpes típicos',
    descricao: 'do Jogo dos Quatro Cavalos (1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6)',
    familias: ['Four_Knights_Game'],
    temas: {
      brancas: [E.f7, E.cavaloD5, E.cravadaG5, E.trocaC6, E.colunaEBrancas],
      pretas: [E.f2, E.cavaloD4, T.cravadaC3, E.cravadaG4, E.e4Pretas],
    },
  },
  // Aberta em 2026-12-22, junto com o livro do Colle.
  {
    id: 'colle-temas',
    config: 'colle',
    semente: 20261222,
    nome: 'Sistema Colle',
    livro: 'Temas do Sistema Colle, golpes típicos',
    descricao: 'do Sistema Colle (1.d4, Nf3, e3, Bd3 e c3) e do Ataque Stonewall',
    familias: ['Colle_System'],
    subetiquetas: ['Queens_Pawn_Game_Colle_System', 'Indian_Defense_Colle_System', 'Queens_Pawn_Game_Stonewall_Attack'],
    temas: {
      brancas: [C.h7, C.cavalo, C.centro, C.roque, C.bispoB2],
    },
  },
)

/** A abertura do problema: pela família (1ª etiqueta do lichess) ou pela variante (2ª). */
function aberturaDe(etiquetas) {
  const [familia, sub] = etiquetas.split(' ')
  return ABERTURAS.find((a) => a.familias?.includes(familia) || a.subetiquetas?.includes(sub))
}

// PRNG com semente (mulberry32), para a amostra ser reproduzível.
const gerador = (inicial) => {
  let semente = inicial
  return () => {
    semente |= 0
    semente = (semente + 0x6d2b79f5) | 0
    let t = Math.imul(semente ^ (semente >>> 15), 1 | semente)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
// As 5 primeiras aberturas (publicadas em 2026-12-09) dividem um gerador; as que vieram depois têm
// `semente` própria, para não mudar a amostra (e a numeração do progresso) das que já existiam.
const aleatorioComum = gerador(20261209)
for (const a of ABERTURAS) a.aleatorio = a.semente ? gerador(a.semente) : aleatorioComum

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
    const j = Math.floor(abertura.aleatorio() * res.vistos)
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
const nomeDaVariante = (v, abertura) =>
  abertura.config ? nomeEmPortugues(CONFIGURACOES[abertura.config], v) : (NOMES_DAS_VARIANTES[v] ?? abertura.nome)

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
          const j = Math.floor(abertura.aleatorio() * (k + 1))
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
