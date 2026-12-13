// Transcrição do MCO 15ª ed. — Benonis incomuns, com o Contragambito Blumenfeld e a Benoni Tcheca (pp. 661–662),
// colunas 25–30.
// Gerar: node scripts/mco/gerar.cjs benoni-e
// Formato: ver gambito-do-rei.cjs. Dicas em benoni-e-dicas.cjs.
//
// A tabela não traz avaliações; as colunas usam a da nota que as continua: 25 (d) ⩲, 26 (g) "chances razoáveis para
// as pretas" =, 27 (k) ⩲, 28 (m) ⩲, 29 (p) ⩲, 30 (r) ±.
// Avaliações tiradas do texto: (c) "centro forte e chances de ataque pelo peão" ∞; (i) A "as brancas ficam sem um
// plano forte" =; (l) "as brancas com claramente mais espaço" ±.
// Sinais conferidos com zoom: (b) ⩲, (d) ⩲, (e) ⩲ e ⩲, (i) B ⩲, (k) ⩲, (m) ⩲, (p) ⩲, (q) A ⩲, B ⩲, (r) ± e ±.
// As notas (a) (a ordem ...e6 antes de ...c5, típica do Blumenfeld) e (h) (transposição para o Ataque dos Quatro
// Peões da Índia do Rei) foram para os resumos e comentários.

const BL = '1 d4 Nf6 2 c4 e6 3 Nf3 c5 4 d5 b5'
const C = '1 d4 Nf6 2 c4 c5 3 d5'
const CZ = `${C} e5 4 Nc3 d6 5 e4 Be7`

const colunas = {
  c25: [`${BL} 5 dxe6 fxe6 6 cxb5 d5 7 e3 Bd6 8 Be2 O-O 9 O-O Nbd7`, 'blumenfeld', 'Blumenfeld 5.dxe6', '⩲',
    'O Contragambito Blumenfeld costuma surgir pela ordem 1.d4 Nf6 2.c4 e6 3.Nf3 c5 4.d5 b5 (o ...e6 antes de ...c5 é normal nele, e muitas Benonis principais também nascem assim). As pretas entregam um peão de ala para ganhar um centro forte. As brancas podem aceitar o gambito com 5.dxe6 fxe6 6.cxb5 d5 7.e3 Bd6 8.Be2 O-O 9.O-O Nbd7; depois de 10.Nbd2 Bb7 11.b3 Qe7 12.Qc2 Rac8 13.Ba3 ficam um pouco melhor.'],
  c26: [`${BL} 5 Bg5 h6 6 Bxf6 Qxf6 7 Nc3 b4 8 Nb5 Kd8 9 e4 g5`, 'blumenfeld', '5.Bg5', '=',
    'Com 5.Bg5 as brancas recusam o gambito e trocam o cavalo de f6, enfraquecendo o controle preto sobre o centro. Depois de 5...h6 6.Bxf6 Qxf6 7.Nc3 b4 8.Nb5 Kd8 9.e4 g5 as pretas têm chances razoáveis: o rei fica no centro, mas o par de bispos e o avanço ...g4 dão contrajogo.'],
  c27: [`${C} g6 4 Nc3 Bg7 5 e4 d6 6 Nf3 O-O 7 Bd3 e6 8 O-O exd5 9 exd5 Bg4`, 'g6', '3...g6 (...e6 adiado)', '⩲',
    'Com 3...g6 as pretas adiam ...e6 e mantêm a opção de jogar sem ele. Depois de 4.Nc3 Bg7 5.e4 d6 6.Nf3 O-O 7.Bd3 e6 8.O-O exd5 9.exd5 Bg4 10.h3 Bxf3 11.Qxf3 Nfd7 12.Qd1 Ne5 13.Be2 f5 14.f4 Nf7 15.Bd2 Nd7 16.Bd3 Re8 17.Qf3 as brancas ficam um pouco melhor.'],
  c28: [`${CZ} 6 Nf3 O-O 7 h3 Na6 8 Bd3 Nc7 9 Be3 Bd7`, 'tcheca', 'Benoni Tcheca 3...e5, 6.Nf3', '⩲',
    'Na Benoni Tcheca as pretas jogam com peões em c5 e e5, fechando o centro: o jogo fica lento e estratégico. As brancas têm a vantagem teórica, mas o fator surpresa pode compensar. Depois de 4.Nc3 d6 5.e4 Be7 6.Nf3 O-O 7.h3 Na6 8.Bd3 Nc7 9.Be3 Bd7 10.Nh2 a6 11.a4 b5 12.O-O bxc4 13.Bxc4 Rb8 14.b3 Nfe8 15.Qd2 as brancas ficam um pouco melhor.'],
  c29: [`${CZ} 6 g3 O-O 7 Bg2 Ne8 8 Nge2 g6 9 Bh6 Ng7`, 'tcheca', '6.g3', '⩲',
    'Com 6.g3 as brancas fazem o fianqueto do bispo do rei e preparam f4. Depois de 6...O-O 7.Bg2 Ne8 8.Nge2 g6 9.Bh6 Ng7 10.Qd2 Nd7 11.O-O Nf6 12.h3 Kh8 13.Be3 Nd7 14.Rad1 f5 15.Bh6 Nf6 16.f4 as brancas ficam um pouco melhor.'],
  c30: ['1 d4 c5 2 d5 e5 3 e4 d6 4 Nc3 Be7 5 Nf3 Nf6 6 Be2 O-O 7 O-O a6 8 a4 Ne8 9 Nd2 Bg5', 'c5', '1...c5 2.d5 e5', '±',
    'Com 1...c5 2.d5 as brancas podem jogar a Benoni sem o peão em c4, o que as favorece: a casa c4 fica livre para o cavalo. Depois de 2...e5 3.e4 d6 4.Nc3 Be7 5.Nf3 Nf6 6.Be2 O-O 7.O-O a6 8.a4 Ne8 9.Nd2 Bg5 10.Nc4 Bxc1 11.Qxc1 Nd7 12.a5 g6 13.Na4 Qe7 14.Ra3 as brancas ficam bem melhor.'],
}

const notas = [
  // Coluna 25 (e o tronco)
  ['c25', 'b', 'b', '(b)', '6... Bb7 7 g3 Be7 8 Bg2 O-O 9 O-O a6 10 Nc3 Nd5 11 Nxd5 Bxd5 12 bxa6 Rxa6 13 Ne5', { a: '⩲', r: 'Grabarczyk–Wojtaszek, Poznań 2005', c: '6...Bb7 7.g3 Be7 8.Bg2 O-O 9.O-O a6 10.Nc3 Nd5 11.Nxd5 Bxd5 12.bxa6 Rxa6 13.Ne5 é um pouco melhor para as brancas, mas alguns jogadores ficariam contentes com o jogo das pretas assim mesmo.' }],
  ['c25', 'c', 'c', '(c)', '8 Nc3 Bb7 9 Be2 O-O 10 b3 Nbd7 11 Bb2 Qe7', { a: '∞', r: 'Tarrasch–Alekhine, Pistyan 1922', c: '8.Nc3 Bb7! 9.Be2 O-O 10.b3 Nbd7 11.Bb2 Qe7: as pretas têm um centro forte e chances de ataque pelo peão.' }],
  ['c25', 'd', 'd', '(d)', '10 Nbd2 Bb7 11 b3 Qe7 12 Qc2 Rac8 13 Ba3', { a: '⩲', r: 'Krasenkow–Werner, Bundesliga 2005', c: '10.Nbd2 Bb7 11.b3 Qe7 12.Qc2 Rac8 13.Ba3 é um pouco melhor para as brancas.' }],
  // Coluna 26
  ['c26', 'e', 'e', '(e)', '5... exd5 6 cxd5 d6 7 e4 a6 8 a4 Be7 9 Bxf6 Bxf6 10 axb5 Bxb2 11 Ra2', { a: '⩲', r: 'Vaganian–Grigorian, Campeonato da URSS 1971', c: '5...exd5 6.cxd5 d6 7.e4 a6 8.a4 Be7 9.Bxf6 Bxf6 10.axb5 Bxb2 11.Ra2 é um pouco melhor para as brancas.' }],
  ['c26-e', '1', 'e', '(e) 6...Qa5+', '6... Qa5+ 7 Nc3 Ne4 8 Bd2 Nxd2 9 Nxd2 b4 10 Nce4', { a: '⩲', c: '6...Qa5+ 7.Nc3 Ne4 8.Bd2 Nxd2 9.Nxd2 b4 10.Nce4 é um pouco melhor para as brancas.' }],
  ['c26', 'f', 'f', '(f)', '7 Qc2 exd5 8 cxd5 Na6 9 Nc3 Rb8 10 e4 c4 11 e5 Qf4 12 d6 Bb7 13 Ne2 Qe4', { a: '=', r: 'Barus–Rodríguez, Jacarta 1993', c: '7.Qc2 exd5 8.cxd5 Na6 9.Nc3 Rb8 10.e4 c4 11.e5 Qf4 12.d6 Bb7 13.Ne2 Qe4 é igual.' }],
  ['c26', 'g-A', 'g', '(g) A', '10 a3 g4 11 Nd2 Qxb2 12 axb4 cxb4 13 Be2 Bb7', { a: '=', r: 'Vokáč–Rogers, Lázně Bohdaneč 1994', c: 'As pretas têm chances razoáveis aqui: 10.a3 g4 11.Nd2 Qxb2 12.axb4 cxb4 13.Be2 Bb7 é igual.' }],
  ['c26', 'g-B', 'g', '(g) B', '10 e5 Qf4 11 h3 Bb7 12 g3 Qe4+ 13 Kd2 g4', { a: '∞', r: 'Hertneck–Hergert, Alemanha 1991', c: '10.e5 Qf4 11.h3 Bb7 12.g3 Qe4+ 13.Kd2 g4 é obscuro.' }],
  ['c26', 'g-C', 'g', '(g) C', '10 Bd3 Bb7 11 O-O g4 12 e5 Qg7 13 Nd2 Qxe5 14 Re1 Qxb2 15 Ne4 exd5 16 Ned6 Bxd6 17 Nxd6 Kc7', { a: '=', r: 'Leitão–A. Rodriguez, Covas (rápidas) 2005', c: '10.Bd3 Bb7 11.O-O g4 12.e5 Qg7 13.Nd2 Qxe5 14.Re1 Qxb2 15.Ne4 exd5 16.Ned6 Bxd6 17.Nxd6 Kc7 é igual.' }],
  // Coluna 27
  ['c27', 'h', 'h', '(h)', '6 f4 O-O 7 Nf3', { c: '6.f4 O-O 7.Nf3 transpõe para o Ataque dos Quatro Peões da Índia do Rei.' }],
  ['c27', 'i-A', 'i', '(i) A', '7 Be2 e6 8 O-O Na6 9 Re1 Re8 10 Nd2 Nc7', { a: '=', c: '7.Be2 e6 8.O-O Na6 9.Re1 Re8 deixa as pretas aproveitarem o adiamento de ...e6 e ...exd5: depois de 10.Nd2 Nc7 as brancas ficam sem um plano forte.' }],
  ['c27', 'i-B', 'i', '(i) B', '7 Bf4 e5 8 Bg5 h6 9 Bd2 Nh7 10 Qc1 h5', { a: '⩲', r: 'Portisch–Hjartarson, Roterdã 1989', c: '7.Bf4 e5 8.Bg5 h6 9.Bd2 Nh7 10.Qc1 h5 é um pouco melhor para as brancas.' }],
  ['c27', 'j', 'j', '(j)', '8 h3 exd5 9 exd5 Re8+ 10 Be3 Bh6 11 O-O Bxe3 12 fxe3 Kg7 13 Qd2 Qe7 14 Rf2 Ng8 15 Raf1 f6', { a: '∞', r: 'Pinter–Andonov, Olimpíada de Dubai 1986', c: '8.h3 exd5 9.exd5 (9.cxd5 transpõe para a coluna 1) 9...Re8+ 10.Be3 Bh6 11.O-O Bxe3 12.fxe3 Kg7 13.Qd2 Qe7 14.Rf2 Ng8 15.Raf1 f6 é obscuro.' }],
  ['c27-j', '1', 'j', '(j) 9.cxd5', '9 cxd5', { c: '9.cxd5 transpõe para a coluna 1 (Linha Principal 7.h3).' }],
  ['c27-j', '2', 'j', '(j) 12...Rxe3', '12... Rxe3', { c: '12...Rxe3 dá às brancas vantagem demais em desenvolvimento.' }],
  ['c27', 'k', 'k', '(k)', '10 h3 Bxf3 11 Qxf3 Nfd7 12 Qd1 Ne5 13 Be2 f5 14 f4 Nf7 15 Bd2 Nd7 16 Bd3 Re8 17 Qf3', { a: '⩲', r: 'Cvitan–Barbero, Zurique 1992', c: '10.h3 Bxf3 11.Qxf3 Nfd7 12.Qd1 Ne5 13.Be2 f5 14.f4 Nf7 15.Bd2 Nd7 16.Bd3 Re8 17.Qf3 é um pouco melhor para as brancas.' }],
  // Coluna 28
  ['c28', 'l', 'l', '(l)', '7... Nbd7 8 Bd3 a6 9 a4 Nh5 10 Ne2 g6 11 g4 Ng7 12 Bh6 Nf6 13 Ng3', { a: '±', r: "L'Ami–Nisipeanu, Varsóvia 2005", c: '7...Nbd7 8.Bd3 a6 9.a4 Nh5 10.Ne2 g6 11.g4 Ng7 12.Bh6 Nf6 13.Ng3 deixa as brancas com claramente mais espaço.' }],
  ['c28', 'm', 'm', '(m)', '10 Nh2 a6 11 a4 b5 12 O-O bxc4 13 Bxc4 Rb8 14 b3 Nfe8 15 Qd2', { a: '⩲', r: 'Kaidanov–Ehlvest, Nova York 1993', c: '10.Nh2 a6 11.a4 b5 12.O-O bxc4 13.Bxc4 Rb8 14.b3 Nfe8 15.Qd2 é um pouco melhor para as brancas.' }],
  // Coluna 29
  ['c29', 'n', 'n', '(n)', '6 Bd3 O-O 7 Nge2 Ne8 8 O-O Bg5 9 a3 Nd7 10 g3 Bxc1 11 Nxc1 g6 12 Be2 Ng7', { a: '=', r: 'Hamann–Hort, Harrachov 1967', c: '6.Bd3 O-O 7.Nge2 Ne8 8.O-O Bg5 9.a3 Nd7 10.g3 Bxc1 11.Nxc1 g6 12.Be2 Ng7 é igual.' }],
  ['c29', 'o', 'o', '(o)', '7 Bh3 Bxh3 8 Nxh3 Qd7 9 Ng1 Na6 10 h3 Nc7 11 g4 b5', { r: 'Verduga–Miles, San Francisco 1987', c: '7.Bh3?! Bxh3 8.Nxh3 Qd7 9.Ng1 Na6 10.h3 Nc7 11.g4 b5 permite às pretas jogo na ala da dama.' }],
  ['c29', 'p', 'p', '(p)', '10 Qd2 Nd7 11 O-O Nf6 12 h3 Kh8 13 Be3 Nd7 14 Rad1 f5 15 Bh6 Nf6 16 f4', { a: '⩲', r: 'Topalov–Manolov, Elenite 1992', c: '10.Qd2 Nd7 11.O-O Nf6 12.h3 Kh8 13.Be3 Nd7 14.Rad1 f5 15.Bh6 Nf6 16.f4 é um pouco melhor para as brancas.' }],
  // Coluna 30
  ['c30', 'q-A', 'q', '(q) A', '2... g6 3 Nc3 Nf6 4 e4 d6 5 Nf3 Bg7 6 Bb5+ Bd7 7 a4 O-O 8 O-O Na6 9 Re1', { a: '⩲', r: 'Kasparov–Beliavsky, match 1983', c: '2...g6 3.Nc3 Nf6 4.e4 d6 5.Nf3 Bg7 6.Bb5+ Bd7 7.a4 O-O 8.O-O Na6 9.Re1 é um pouco melhor para as brancas, que aproveitam não ter jogado c4.' }],
  ['c30', 'q-B', 'q', '(q) B', '2... e6 3 e4 exd5 4 exd5 d6 5 Nc3 Nf6 6 Nf3 Be7 7 Be2 O-O 8 O-O Bg4 9 Bf4', { a: '⩲', c: '2...e6 3.e4 exd5 4.exd5 d6 5.Nc3 Nf6 6.Nf3 Be7 7.Be2 O-O 8.O-O Bg4 9.Bf4 é um pouco melhor para as brancas, que aproveitam não ter jogado c4.' }],
  ['c30', 'r', 'r', '(r)', '10 Nc4 Bxc1 11 Qxc1 Nd7 12 a5 g6 13 Na4 Qe7 14 Ra3', { a: '±', r: 'Porath–Ciocâltea, Netanya 1965 (até o 11º lance)', c: '10.Nc4 Bxc1 11.Qxc1 Nd7 12.a5 g6 13.Na4 Qe7 14.Ra3 é bom para as brancas.' }],
  ['c30-r', '1', 'r', '(r) 13...f5', '13... f5 14 exf5 gxf5 15 f4', { a: '±', c: '13...f5 14.exf5 gxf5 15.f4 é bom para as brancas.' }],
]

const capitulo = {
  id: 'benoni-e',
  arquivo: 'benoni-e',
  nome: 'Benonis incomuns (Blumenfeld e Benoni Tcheca)',
  fonte: 'Modern Chess Openings — Unusual Benoni Defenses, Including the Blumenfeld Counter Gambit and Czech Benoni (pp. 661–662), colunas 25–30',
  base: '1. d4',
  corPadrao: 'b',
  ordem: 661,
  grupos: [
    { id: 'blumenfeld', nome: '2.c4 e6 3.Nf3 c5 4.d5 b5 (Contragambito Blumenfeld)', colunas: [25, 26] },
    { id: 'g6', nome: '2.c4 c5 3.d5 g6 (...e6 adiado)', colunas: [27] },
    { id: 'tcheca', nome: '3.d5 e5 (Benoni Tcheca)', colunas: [28, 29] },
    { id: 'c5', nome: '1...c5 2.d5', colunas: [30] },
  ],
}

module.exports = { capitulo, colunas, notas }
