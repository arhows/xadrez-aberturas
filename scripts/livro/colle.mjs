// Livro Ten ways to play with the Colle System (David Regis): partidas completas e exercícios.
// - data/estudos/livro-colle.json: as 7 partidas que o livro dá inteiras, para o Estudo de partidas.
// - data/taticas/livro-colle-{1-quiz,2-golpes}.json: o quiz do capítulo 3 (com as respostas do livro) e os golpes
//   que o livro destaca nas partidas e variantes. Cada posição nasce dos lances do livro (conferidos com os
//   diagramas do PDF); onde o livro deixa a solução em aberto, a linha é do Stockfish e a explicação diz isso.
// Os capítulos de Aberturas ficam em scripts/curso/livro-colle-*.cjs.
// Uso (na raiz do projeto): node scripts/livro/colle.mjs
import { writeFileSync } from 'node:fs'
import { Chess } from 'chess.js'

const sans = (texto) => texto.replace(/\d+\.(\.\.)?/g, ' ').trim().split(/\s+/).filter(Boolean)
function jogar(texto, onde) {
  const jogo = new Chess()
  for (const san of sans(texto)) {
    try {
      jogo.move(san)
    } catch {
      throw new Error(`${onde}: lance ilegal ${san} em ${jogo.fen()}`)
    }
  }
  return jogo
}

// ---------- partidas ----------
const COLLE_DELVAUX = '1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.c3 Nc6 6.Nbd2 Be7 7.O-O c4 8.Bc2 b5 9.e4 dxe4 10.Nxe4 O-O 11.Qe2 Bb7 12.Nfg5 h6 13.Nxf6+ Bxf6 14.Qe4 g6 15.Nxe6 fxe6 16.Qxg6+ Bg7 17.Qh7+ Kf7 18.Bg6+ Kf6 19.Bh5 Ne7 20.Bxh6 Rg8 21.h4 Bxh6 22.Qf7#'
const PLASKETT_SHORT = '1.e4 e6 2.d4 d5 3.Nd2 Be7 4.Ngf3 Nf6 5.Bd3 c5 6.c3 Nc6 7.O-O dxe4 8.Nxe4 cxd4 9.cxd4 O-O 10.Nc3 Nb4 11.Bb1 b6 12.Re1 Bb7 13.Ne5 Nbd5 14.Qd3 Rc8 15.Qh3 Nxc3 16.bxc3 Qd5 17.Bd2 g6 18.Bc2 Qa5 19.Qh4 Rxc3 20.Bb3 Nd5 21.Qh6 Bb4 22.Nd7 Rd8 23.Bxd5 Rxd7 24.Rxe6 fxe6 25.Bxe6+ Kh8 26.Bxc3 Rd8 27.Qf4'
const KASHDAN_STEINER = '1.d4 Nf6 2.Nf3 e6 3.e3 d5 4.Bd3 Be7 5.O-O O-O 6.Qe2 Nbd7 7.Nbd2 c5 8.c3 b6 9.e4 dxe4 10.Nxe4 Bb7 11.Rd1 Qc7 12.Bg5 Rfe8 13.dxc5 Bxe4 14.Bxe4 Nxe4 15.Qxe4 Nxc5 16.Qc4 Bxg5 17.Nxg5 Qe7 18.Nf3 Red8 19.Nd4 Qh4 20.Qe2 Rac8 21.a4 Qf6 22.b4 Nd7 23.Nb5 Nf8 24.Qe3 a6 25.Nd6 Rb8 26.Rd2 Qe7 27.Rad1 Qc7 28.c4 Rd7 29.Qc3 h6 30.Ne4 Rxd2 31.Rxd2 Rc8 32.Nd6 Rd8 33.c5 Qc6 34.Qf3 Qxa4 35.Qxf7+ Kh7 36.h3 bxc5 37.bxc5 Rb8 38.Kh2 Ng6 39.Re2 Rf8 40.Qxe6 Qf4+ 41.g3 Qd4 42.Qe3 Qxe3 43.fxe3 Ne5 44.Kg2 a5 45.Rf2 Rd8 46.Rc2 Nc6 47.Nb5 Rd5 48.Nd4 Nxd4 49.exd4 Rxd4 50.c6 Rd8 51.Kf3 a4 52.Ke4 a3 53.Ke5 Rd3 54.c7 a2 55.Rxa2 Rc3 56.Kd6 Rd3+ 57.Kc6 Rc3+ 58.Kb7 Rb3+ 59.Ka8 Rc3 60.Ra7'
const FILATOV_MAYER = '1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.b3 Be7 6.Bb2 Nbd7 7.Nbd2 b6 8.O-O Bb7 9.Qe2 O-O 10.Ne5 Qc7 11.a3 a6 12.f4 b5 13.Nxd7 Nxd7 14.dxc5 Nxc5 15.Bxh7+ Kxh7 16.Qh5+ Kg8 17.Bxg7 Kxg7 18.Qg4+'
const SANMARCO_BIRO = '1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.c3 Be7 6.Nbd2 Nbd7 7.O-O O-O 8.Ne5 Qc7 9.f4 b6 10.g4 Bb7 11.Qf3 c4 12.Bc2 Rfd8 13.g5 Ne8 14.Bxh7+ Kf8 15.Qh5'
const PIANTONI_POPA = '1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.c3 Nbd7 6.Nbd2 Bd6 7.O-O O-O 8.Re1 e5 9.e4 cxd4 10.cxd4 dxe4 11.Nxe4 Nxe4 12.Rxe4 f5 13.Rh4 Be7 14.Rh3 e4 15.Bc4+ Kh8 16.Ne5 Qe8 17.Bf7 Rxf7 18.Ng6+ Kg8 19.Rxh7 Rf8 20.Qh5'
const LUCIO_SCHNEIDER = '1.d4 d5 2.Nf3 Nf6 3.e3 c5 4.c3 Bg4 5.Nbd2 Nc6 6.Qa4 Qb6 7.Ne5 e6 8.Nxg4 Nxg4 9.dxc5 Bxc5 10.Qxg4'

const CAPITULOS = {
  'livro-colle-ideias': 'Colle: as ideias do sistema e as armas secretas',
  'livro-colle-nbd7': 'Colle: …Nbd7 com …Be7 ou …Bd6',
  'livro-colle-outras': 'Colle contra o fianqueto da dama, 3…c5 e 3…Bg4',
}
// [capítulo, brancas, pretas, evento, ano, variante, lances]; todas vencidas pelas brancas, que jogam o Colle.
const PARTIDAS = [
  ['livro-colle-ideias', 'Colle', 'Delvaux', 'Terneuzen', 1929, 'Linha principal com 7...c4?', COLLE_DELVAUX],
  ['livro-colle-ideias', 'Plaskett', 'Short', 'Birmingham (4NCL)', 2000, 'Ataque com o peão isolado (pela Francesa)', PLASKETT_SHORT],
  ['livro-colle-ideias', 'Filatov', 'Mayer', 'Filadélfia', 2000, 'Colle-Zukertort (5.b3)', FILATOV_MAYER],
  ['livro-colle-ideias', 'San Marco', 'Biro', 'por correspondência, França', 1982, 'Ataque Stonewall (Ne5 e f4)', SANMARCO_BIRO],
  ['livro-colle-nbd7', 'Kashdan', 'Steiner', 'Pasadena', 1932, '…Nbd7 e …Be7: a maioria na ala da dama', KASHDAN_STEINER],
  ['livro-colle-nbd7', 'Piantoni', 'Popa', 'Verona', 2002, '…Nbd7 e …Bd6: 8.Re1! e5?!', PIANTONI_POPA],
  ['livro-colle-outras', 'Lucio', 'Schneider', 'Avoine', 2003, '3...c5 4.c3 Bg4', LUCIO_SCHNEIDER],
]
const partidas = PARTIDAS.map(([capitulo, brancas, pretas, evento, ano, variante, texto], i) => {
  const jogo = jogar(texto, `${brancas}–${pretas}`)
  return {
    id: `livro-colle-${i + 1}`,
    capitulo,
    capituloNome: CAPITULOS[capitulo],
    brancas, pretas, ano, evento,
    resultado: '1–0',
    variante,
    lado: 'w',
    lances: jogo.history().join(' '),
  }
})
writeFileSync('data/estudos/livro-colle.json', JSON.stringify(partidas, null, 1) + '\n')
console.log(`${partidas.length} partidas`)

// ---------- exercícios ----------
// [partida, lances até a posição, linha da solução, explicação, { tambem, tarefa }]
const QUIZ = [
  ['Narciso Dublan–Barczay, Budapeste 2001', '1.d4 Nf6 2.Nf3 e6 3.e3 c5 4.Bd3 d5 5.c3 Nc6 6.Nbd2 Bd6 7.O-O O-O 8.dxc5 Bxc5 9.e4 e5 10.exd5 Qxd5 11.Qc2 Bg4 12.Ne4 Bxf3 13.gxf3 Kh8', 'c4',
    'A resposta do livro (que a numera como 15.c4): o peão mina o bispo de c5, porque expulsa a dama de d5, que o defendia, e o cavalo de e4 ataca o bispo. No capítulo 2 o livro usa a mesma posição para mostrar que, mesmo quando o rei preto está defendido, as peças ativas das brancas criam problemas no tabuleiro todo. Atenção: c4 é também o lance do Stockfish, mas ele não vê peça ganha: depois de 14...Qd8 15.Nxc5 b6 16.Ne4 Nb4 as pretas recuperam material com …Nxd3, e a posição fica quase igual.'],
  ['Marjanovic–Popovic, Novi Sad 1985', '1.d4 Nf6 2.Nf3 e6 3.e3 c5 4.Nbd2 d5 5.c3 Nbd7 6.Bd3 Bd6 7.O-O O-O 8.Re1 b6 9.e4 dxe4 10.Nxe4 Be7 11.Qe2 cxd4 12.Nxd4 Bb7 13.Bg5 Bxe4 14.Bxe4 Nxe4', 'Nc6',
    'Não 15.Qxe4, mas 15.Nc6!: o cavalo ataca ao mesmo tempo a dama de d8 e o bispo de e7, que está atacado pelo bispo de g5, e o cavalo de e4 continua pendurado. As brancas ganham uma peça (+−).'],
  ['Colle–Delvaux, Terneuzen 1929 (variante)', '1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.c3 Nc6 6.Nbd2 Be7 7.O-O c4 8.Bc2 b5 9.e4 dxe4 10.Nxe4 O-O 11.Qe2 a5', 'Nxf6+ Bxf6 Qe4',
    'A ameaça escondida de 11.Qe2!: 12.Nxf6+ Bxf6 13.Qe4! garfa o cavalo de c6 e o peão de h7, e as pretas não conseguem defender os dois (+−). Na partida as pretas evitaram isso com 11...Bb7.'],
  ['Ye Rongguang–Miles, 1993', '3r1rk1/pp1b1p1p/2n2Qp1/1q2p1N1/8/2P4P/PP3PP1/3RRNK1 w - - 0 1', 'Nxh7 Kxh7 Re4',
    '1.Nxh7! ganha. Por exemplo, 1...Kxh7 2.Re4!, e a torre vai a h4: com a dama de f6 dominando g7 e h8, o mate na coluna h não tem defesa.'],
  ['Hansen–Vescovi, 1995', '2rr4/pbqn2kp/1p1bQ1p1/8/3P3R/5N2/PP1B1PPP/R5K1 w - - 0 1', 'Rxh7+ Kxh7 Ng5+ Kh8 Qh3+ Kg7 Qh7+ Kf6 Qf7#',
    '1.Rxh7+ e é mate em poucos lances, diz o livro. A linha mostrada é a do Stockfish: 1...Kxh7 2.Ng5+ Kh8 3.Qh3+ Kg7 4.Qh7+ Kf6 5.Qf7#. A torre abre a coluna h, e o cavalo e a dama caçam o rei.'],
  ['Vasseur–Moulain, França 1996', '1.d4 Nf6 2.Nf3 e6 3.e3 c5 4.Bd3 Nc6 5.c3 d5 6.Nbd2 Bd6 7.dxc5 Bxc5 8.O-O O-O 9.e4 e5 10.Qe2 Qc7', 'exd5 Nxd5 Bxh7+ Kxh7 Qe4+ Kg8 Qxd5',
    '11.exd5! Nxd5 12.Bxh7+! Kxh7 13.Qe4+ Kg8 14.Qxd5 ganha um peão: o sacrifício em h7 desvia o rei, e o xeque da dama em e4 pega o cavalo de d5, que ficou sem defesa.'],
  ['Lucio–Schneider, Avoine 2003', '1.d4 d5 2.Nf3 Nf6 3.e3 c5 4.c3 Bg4 5.Nbd2 Nc6 6.Qa4 Qb6 7.Ne5 e6', 'Nxg4 Nxg4 dxc5 Bxc5 Qxg4',
    '8.Nxg4! Nxg4 9.dxc5 Bxc5 10.Qxg4, e as pretas abandonaram (1–0). A troca em c5 abre a quarta fileira, e a dama de a4 alcança o cavalo de g4.'],
]
const GOLPES = [
  ['Colle–Delvaux, Terneuzen 1929', '1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.c3 Nc6 6.Nbd2 Be7 7.O-O c4 8.Bc2 b5 9.e4 dxe4 10.Nxe4 O-O 11.Qe2 Bb7 12.Nfg5 h6 13.Nxf6+ Bxf6 14.Qe4 g6', 'Nxe6 fxe6 Qxg6+ Bg7 Qh7+ Kf7 Bg6+',
    'As brancas se recusam a recuar: 15.Nxe6! fxe6 16.Qxg6+ Bg7 17.Qh7+ Kf7 18.Bg6+ Kf6, e o rei preto foi caçado para fora de casa. Os peões que avançaram com …h6 e …g6 deixaram o roque sem abrigo. Na partida Colle deu mate no lance 22.'],
  ['Colle–Delvaux, Terneuzen 1929 (variante)', '1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.c3 Nc6 6.Nbd2 Be7 7.O-O c4 8.Bc2 b5 9.e4 dxe4 10.Nxe4 O-O 11.Qe2 Bb7 12.Nfg5 h6 13.Nxf6+ Bxf6 14.Qe4 g6 15.Nxe6 fxe6 16.Qxg6+ Bg7 17.Qh7+ Kf7 18.Bg6+ Kf6 19.Bh5 Ne7 20.Bxh6 Bxh6', 'Qxh6+ Ng6 Qxg6+',
    'O livro deixa como desafio achar a vitória se as pretas tomam o bispo em h6. A solução é a do Stockfish: 21.Qxh6+ Ng6 22.Qxg6+, e o rei preto, sem nenhum peão por perto, não escapa da dama e do bispo (por exemplo 22...Ke7 23.Qh7+ e as brancas ganham o bispo de b7).'],
  ['Colle–Delvaux, Terneuzen 1929 (variante)', '1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.c3 Nc6 6.Nbd2 Be7 7.O-O c4 8.Bc2 b5 9.e4 dxe4 10.Nxe4 O-O 11.Qe2 Bb7 12.Nfg5 h6 13.Nxf6+ Bxf6 14.Qe4 g6 15.Nxe6 fxe6 16.Qxg6+ Bg7 17.Qh7+ Kf7 18.Bg6+ Kf6 19.Bh5 Ne7 20.Bxh6 Rg8 21.h4 e5', 'dxe5+',
    'Outro desafio do livro, depois de 21...e5. A solução é a do Stockfish: 22.dxe5+ dá xeque com o peão e abre a coluna d; depois de 22...Ke6 23.Rad1 a torre entra na coluna aberta, e o ataque decide. 22.Bxg7+ também ganha.', { tambem: ['Bxg7+'] }],
  ['Plaskett–Short, Birmingham 2000', '1.e4 e6 2.d4 d5 3.Nd2 Be7 4.Ngf3 Nf6 5.Bd3 c5 6.c3 Nc6 7.O-O dxe4 8.Nxe4 cxd4 9.cxd4 O-O 10.Nc3 Nb4 11.Bb1 b6 12.Re1 Bb7 13.Ne5 Nbd5 14.Qd3 Rc8 15.Qh3 Nxc3 16.bxc3 Qd5 17.Bd2 g6 18.Bc2 Qa5 19.Qh4 Rxc3 20.Bb3 Nd5 21.Qh6 Bb4 22.Nd7 Rd8 23.Bxd5 Rxd7', 'Rxe6 fxe6 Bxe6+ Kh8 Bxc3 Rd8 Qf4',
    'As pretas abandonaram a última fileira, e as brancas têm uma combinação: 24.Rxe6! fxe6 25.Bxe6+ Kh8 26.Bxc3 Rd8 27.Qf4, e as pretas abandonaram (1–0). A torre abre a diagonal do bispo, e as brancas recuperam o material com ataque ao rei e às peças soltas.'],
  ['Kashdan–Steiner, Pasadena 1932', '1.d4 Nf6 2.Nf3 e6 3.e3 d5 4.Bd3 Be7 5.O-O O-O 6.Qe2 Nbd7 7.Nbd2 c5 8.c3 b6 9.e4 dxe4 10.Nxe4 Bb7 11.Rd1 Qc7 12.Bg5 Rfe8 13.dxc5 Bxe4 14.Bxe4 Nxe4 15.Qxe4 Nxc5 16.Qc4 Bxg5 17.Nxg5 Qe7 18.Nf3 Red8 19.Nd4 Qh4 20.Qe2 Rac8 21.a4 Qf6 22.b4 Nd7 23.Nb5 Nf8 24.Qe3 a6 25.Nd6 Rb8 26.Rd2 Qe7 27.Rad1 Qc7 28.c4 Rd7 29.Qc3 h6 30.Ne4 Rxd2 31.Rxd2 Rc8 32.Nd6 Rd8 33.c5 Qc6', 'Nf5 exf5 Rxd8',
    'O livro aponta 34.Nf5!, que ganha a qualidade: o cavalo sai de d6 com ameaça e descobre a torre de d2 contra a torre de d8. Se 34...exf5, 35.Rxd8. Na partida Kashdan jogou 34.Qf3 e venceu o final com a maioria da ala da dama.'],
  ['Filatov–Mayer, Filadélfia 2000', '1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.b3 Be7 6.Bb2 Nbd7 7.Nbd2 b6 8.O-O Bb7 9.Qe2 O-O 10.Ne5 Qc7 11.a3 a6 12.f4 b5 13.Nxd7 Nxd7 14.dxc5 Nxc5', 'Bxh7+ Kxh7 Qh5+ Kg8 Bxg7 Kxg7 Qg4+',
    'O duplo sacrifício de bispos do Colle-Zukertort: 15.Bxh7+ Kxh7 16.Qh5+ Kg8 17.Bxg7! Kxg7 18.Qg4+, e as pretas abandonaram (1–0), porque a torre vai de f1 a f3 e h3 e decide. Foi 14.dxc5! que abriu a grande diagonal para o bispo de b2.'],
  ['San Marco–Biro, por correspondência 1982', '1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.c3 Be7 6.Nbd2 Nbd7 7.O-O O-O 8.Ne5 Qc7 9.f4 b6 10.g4 Bb7 11.Qf3 c4 12.Bc2 Rfd8 13.g5 Ne8', 'Bxh7+ Kf8 Qh5',
    'No Ataque Stonewall, o avanço 13.g5 expulsou o cavalo de f6, e h7 ficou sem defesa: 14.Bxh7+ Kf8 15.Qh5, e as pretas abandonaram (1–0).'],
  ['Dubleumortier–Hasler, por correspondência 1991', '1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.c3 Nbd7 6.Nbd2 Be7 7.O-O O-O 8.Qe2 b6 9.e4 dxe4 10.Nxe4 Bb7 11.Rd1 Qc7 12.Bg5 Rfe8 13.dxc5 Nxc5 14.Nxc5 Qxc5 15.Ne5 Nd7', 'Bxh7+ Kxh7 Qh5+ Kg8 Qxf7+ Kh8 Ng6+ Kh7 Bxe7',
    '15...Nd7? tirou o último defensor de h7. Segue 16.Bxh7+! Kxh7 17.Qh5+ Kg8 18.Qxf7+ Kh8 19.Ng6+ Kh7 20.Bxe7, e as brancas ganham (+−).'],
  ['Piantoni–Popa, Verona 2002', '1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.c3 Nbd7 6.Nbd2 Bd6 7.O-O O-O 8.Re1 e5 9.e4 cxd4 10.cxd4 dxe4 11.Nxe4 Nxe4 12.Rxe4 f5 13.Rh4 Be7 14.Rh3 e4 15.Bc4+ Kh8 16.Ne5 Qe8', 'Bf7 Rxf7 Ng6+ Kg8 Rxh7 Rf8 Qh5',
    '17.Bf7! Rxf7 deixa as casas claras sem defesa: 18.Ng6+! Kg8 19.Rxh7!, e se 19...Kxh7 20.Qh5+ e mate. Na partida 19...Rf8 20.Qh5 e as pretas abandonaram (1–0). A mesma partida, lance por lance, foi jogada também em Piantoni–Berni, Bratto 2002!'],
  ['Linha principal, 7...e5 (variante)', '1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.c3 Nc6 6.Nbd2 Bd6 7.O-O e5 8.dxe5 Nxe5 9.Nxe5 Bxe5 10.e4 Bxh2+ 11.Kxh2 Ng4+ 12.Kg1 Qh4', 'Nf3',
    'O sacrifício 10...Bxh2+? não funciona: depois de 11.Kxh2 Ng4+ 12.Kg1 Qh4, 13.Nf3! defende h2 e as brancas ficam com uma peça a mais (+−). 13.Bb5+ também ganha.', { tambem: ['Bb5+'] }],
]

function problema([partida, posicao, linha, explicacao, extra = {}], i) {
  const fen = posicao.includes('/') ? posicao : jogar(posicao, partida).fen()
  const jogo = new Chess(fen)
  const solucao = linha.split(' ').map((san) => {
    try {
      return jogo.move(san).san
    } catch {
      throw new Error(`${partida}: lance ilegal ${san} em ${jogo.fen()}`)
    }
  })
  if (solucao.length % 2 === 0) throw new Error(`${partida}: a linha deve terminar num lance de quem resolve.`)
  const tambem = (extra.tambem ?? []).map((san) => new Chess(fen).move(san).san)
  return {
    n: i + 1,
    rotulo: String(i + 1),
    fen,
    linha: solucao,
    solucoes: [solucao[0], ...tambem],
    partida,
    tarefa: extra.tarefa ?? 'As brancas jogam e ganham.',
    explicacao,
  }
}

const CONJUNTOS = [
  ['livro-colle-1-quiz', 'Quiz do Colle', QUIZ, 'o quiz do capítulo 3, com as respostas do livro'],
  ['livro-colle-2-golpes', 'Golpes das partidas', GOLPES, 'os golpes que o livro destaca nas partidas e variantes dos outros capítulos'],
]
for (const [id, nome, lista, parte] of CONJUNTOS) {
  const problemas = lista.map(problema)
  writeFileSync(
    `data/taticas/${id}.json`,
    JSON.stringify({
      id,
      tipo: 'tatica',
      tema: 'livro-colle',
      nome,
      fonte: `David Regis, "Ten ways to play with the Colle System" (Dawlish): ${parte}.`,
      livro: 'Livro do Colle, Ten ways to play with the Colle System (David Regis)',
      lances: 0,
      problemas,
    }),
  )
  console.log(`${id}: ${problemas.length} exercícios`)
}
