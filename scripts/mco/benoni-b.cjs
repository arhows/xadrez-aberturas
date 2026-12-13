// Transcrição do MCO 15ª ed. — Defesa Benoni, Velha Linha Principal (pp. 655–656), colunas 7–12.
// Gerar: node scripts/mco/gerar.cjs benoni-b
// Formato: ver gambito-do-rei.cjs. Dicas em benoni-b-dicas.cjs.
//
// A tabela não traz avaliações; as colunas usam a da nota que as continua: 7 (g) =, 8 (j) ⩲, 9 (n) =,
// 10 (q) "perspectivas de ataque" ⩲, 11 (s) "compensação só parcial pelo peão" ⩲, 12 (v) ⩲.
// Avaliações tiradas do texto: (b) A "pretas sob pressão" ⩲, B "brancas põem todas as peças em boas casas" ⩲;
// (i) "com um peão a mais" ∓; (t) A "pretas pelo menos iguais" =; (u) "boas chances para as pretas" =.
// Sinais conferidos com zoom: (a) ⩲, (d) ⩲, (e) ∓, (f) A ±, (h) ±, (j) ⩲, (m) ⩲, (o) ⩲, (p) ± e ±, (r) ⩲, (v) ⩲.
// Errata: (m) cortada em 13...gxh5 (o livro segue com 14.Nd1, mas a dama branca está em d1, e 15.Ra3, mas a torre
// já foi para a3 no 12º lance da coluna 9).
// A nota (k) (10.Qc2 "faz pouco pela posição branca") virou uma nota curta 10.Qc2 Na6.

const B = '1 d4 Nf6 2 c4 c5 3 d5 e6 4 Nc3 exd5 5 cxd5 d6 6 Nf3 g6 7 e4 Bg7 8 Be2 O-O 9 O-O'
const A = `${B} a6 10 a4 Bg4 11 Bf4`
const R = `${B} Re8 10 Nd2`

const colunas = {
  c7: [`${A} Bxf3 12 Bxf3 Qe7 13 Re1 Nbd7 14 Qd2 Rfe8 15 a5 h5 16 Be2 Nh7`, 'a6', '9...a6 10.a4 Bg4 11.Bf4 Bxf3', '=',
    'A Velha Linha Principal: as brancas desenvolvem as peças de forma clássica e preparam o avanço no centro e na ala do rei, muitas vezes com a manobra Nd2–Nc4. Com 9...a6 e 10...Bg4 as pretas trocam o bispo de casas claras e aliviam a posição apertada. Depois de 11.Bf4 Bxf3 12.Bxf3 Qe7 13.Re1 Nbd7 14.Qd2 Rfe8 15.a5 h5 16.Be2 Nh7 17.Bf1 g5 18.Be3 Qf6 19.f3 h4 o jogo fica igual.'],
  c8: [`${A} Re8 12 Nd2 Bxe2 13 Qxe2 Nh5 14 Be3 Nd7 15 g4 Nhf6 16 f3 Nb6`, 'a6', '11...Re8', '⩲',
    'Com 11...Re8 as pretas pressionam e4 antes de trocar o bispo. Depois de 12.Nd2 Bxe2 13.Qxe2 Nh5 14.Be3 Nd7 15.g4 Nhf6 16.f3 Nb6 17.Kh1 Nfd7 18.a5 Nc8 19.Bf2 Ne5 20.Bg3 Na7 21.f4 as brancas ficam um pouco melhor, mas as pretas têm contrachances.'],
  c9: [`${R} Nbd7 11 a4 Ne5 12 Ra3 g5 13 Re1 Ng6 14 Bb5 Re7 15 Nf1 a6 16 Bc4 h6`, 're8', '9...Re8 10.Nd2 Nbd7 11.a4 Ne5 12.Ra3', '=',
    'Com 9...Re8 10.Nd2 Nbd7 as pretas lutam pelas casas da ala do rei e apostam num cavalo forte e centralizado em e5. Para manter o controle de e5 muitas vezes precisam enfraquecer os peões da ala do rei com ...g5, o que dá chances de ataque às brancas. Depois de 11.a4 Ne5 12.Ra3 g5 13.Re1 Ng6 14.Bb5 Re7 15.Nf1 a6 16.Bc4 h6 17.Ng3 Bd7 18.a5 Ng4 19.Be2 N4e5 o jogo fica igual.'],
  c10: [`${R} Nbd7 11 a4 Ne5 12 Re1 g5 13 Bb5 Re7 14 Nf1 h6 15 Ng3 Ng6 16 Bd2 Ng4`, 're8', '12.Re1', '⩲',
    'Com 12.Re1 g5 13.Bb5 Re7 14.Nf1 as pretas não têm uma continuação inteiramente satisfatória. Depois de 14...h6 15.Ng3 Ng6 16.Bd2 Ng4 17.h3 N4e5 18.Nh5 Bh8 19.f4 gxf4 20.Nxf4 as brancas têm perspectivas de ataque contra a ala do rei enfraquecida.'],
  c11: [`${R} a6 11 a4 Nbd7 12 Qc2 h5 13 h3 Qe7 14 Re1 g5 15 Qd1 Ne5 16 Bxh5 g4`, 're8', '10...a6', '⩲',
    'Com 10...a6 11.a4 Nbd7 12.Qc2 h5 as pretas tentam o ataque na ala do rei. Depois de 13.h3 Qe7 14.Re1 g5 15.Qd1 Ne5 16.Bxh5 g4 17.hxg4 Bxg4 18.Bxg4 Nfxg4 19.Nf3 Nxf3+ 20.Qxf3 Qh4 21.Bf4 Be5 22.Nd1 as pretas têm só uma compensação parcial pelo peão.'],
  c12: [`${R} Na6 11 f3 Nc7 12 a4 b6 13 Nc4 Ba6 14 Bg5 h6 15 Bh4 Qd7 16 Kh1 Bxc4`, 're8', '10...Na6', '⩲',
    'Com 10...Na6 e ...Nc7 as pretas se desenvolvem pensando em mobilizar a maioria da ala da dama. Depois de 11.f3 Nc7 12.a4 b6 13.Nc4 Ba6 14.Bg5 h6 15.Bh4 Qd7 16.Kh1 Bxc4 17.Bxc4 a6 18.Qd3 Nh5 19.Rfe1 Bd4 20.Qf1! g5 21.Bf2 Bxf2 22.Qxf2 b5 23.Bf1 as brancas ficam um pouco melhor.'],
}

const notas = [
  // Coluna 7 (e o tronco)
  ['c7', 'a', 'a', '(a)', '9... Bg4 10 h3 Bxf3 11 Bxf3 a6 12 Bf4 b5 13 e5', { a: '⩲', c: 'O imediato 9...Bg4 é menos preciso: 10.h3 Bxf3 11.Bxf3 a6 12.Bf4! b5 13.e5 é um pouco melhor para as brancas.' }],
  ['c7', 'b-A', 'b', '(b) A', '10... b6 11 Bf4 Ra7 12 Nd2 Re7 13 Bf3 Ne8 14 Nc4', { a: '⩲', r: 'Smyslov–Ragozin, URSS 1953', c: '10...b6 11.Bf4 Ra7 12.Nd2 Re7 13.Bf3 Ne8 14.Nc4 deixa as pretas sob pressão.' }],
  ['c7', 'b-B', 'b', '(b) B', '10... Nbd7 11 Bg5 h6 12 Bh4 Qe7 13 Nd2', { a: '⩲', c: '10...Nbd7?! 11.Bg5 h6 12.Bh4 Qe7 13.Nd2 permite às brancas pôr todas as peças em boas casas.' }],
  ['c7', 'c-A', 'c', '(c) A', '11 h3 Bxf3 12 Bxf3 Nbd7 13 Bf4 Qe7 14 Re1 Rfe8', { c: 'As alternativas prometem pouco: 11.h3 Bxf3 12.Bxf3 Nbd7 13.Bf4 Qe7 14.Re1 Rfe8 é parecido com a coluna, mas o h3 das brancas não é imprescindível.' }],
  ['c7', 'c-B', 'c', '(c) B', '11 Nd2 Bxe2 12 Qxe2 Nbd7 13 Nc4 Nb6 14 Ne3 Re8 15 a5 Nc8', { a: '=', c: '11.Nd2 Bxe2 12.Qxe2 Nbd7 13.Nc4 Nb6 14.Ne3 Re8 15.a5 Nc8! é igual.' }],
  ['c7', 'c-C', 'c', '(c) C', '11 Bg5 h6 12 Bh4 Bxf3 13 Bxf3 Nbd7 14 Qc2 Re8 15 Be2 Qa5', { a: '=', c: '11.Bg5 h6 12.Bh4 Bxf3 13.Bxf3 Nbd7 14.Qc2 Re8 15.Be2 Qa5 é igual.' }],
  ['c7', 'd', 'd', '(d)', '12... Ne8 13 a5 Nd7 14 Qd2 Rb8 15 Be2 b5 16 axb6 Qxb6 17 Ra2', { a: '⩲', r: 'Gajewski–Friedel, Capelle-la-Grande 2007', c: '12...Ne8 13.a5 Nd7 14.Qd2 Rb8 15.Be2 b5 16.axb6 Qxb6 17.Ra2 é um pouco melhor para as brancas.' }],
  ['c7', 'e', 'e', '(e)', '13 e5 dxe5 14 d6 Qe6 15 Re1 Nbd7 16 Bxb7 Ra7 17 Bf3 Rb8', { a: '∓', r: 'Sherwin–Povah, 4NCL 2006', c: '13.e5 dxe5 14.d6 Qe6 15.Re1 Nbd7 16.Bxb7 Ra7 17.Bf3 Rb8! (ameaçando ...Rb6) é melhor para as pretas.' }],
  ['c7', 'f-A', 'f', '(f) 14...Ne8', '14 a5 Ne8 15 Na4 Nc7 16 Bg4 Ne5 17 Nb6 Rad8 18 Bh3', { a: '±', r: 'Ehlvest–Minasian, Nova York 1993', c: 'Contra 14.a5 as pretas devem evitar 14...Ne8?! 15.Na4! Nc7 16.Bg4 Ne5 17.Nb6 Rad8 18.Bh3, bom para as brancas.' }],
  ['c7', 'f-B', 'f', '(f) 14...Ne5', '14 a5 Ne5 15 Be2 Rfe8 16 Bg3 g5 17 Ra4 Nfd7', { a: '=', r: 'Barlov–de Firmian, Olimpíada de Novi Sad 1990', c: 'O correto contra 14.a5 é 14...Ne5 15.Be2 Rfe8 16.Bg3 g5 17.Ra4 Nfd7, igual.' }],
  ['c7', 'g', 'g', '(g)', '17 Bf1 g5 18 Be3 Qf6 19 f3 h4', { a: '=', r: 'Korotylev–Akopian, Aeroflot Open 2006', c: '17.Bf1 g5 18.Be3 Qf6 19.f3 h4 é igual.' }],
  // Coluna 8
  ['c8', 'h', 'h', '(h)', '11... Qe7 12 Nd2 Bxe2 13 Qxe2 Nh5 14 Be3 Nd7 15 Rae1 b5 16 axb5 axb5 17 Nxb5 Rfb8 18 Rb1 Ra2 19 b4', { a: '±', r: 'Anand–Illescas, match 1997', c: '11...Qe7 12.Nd2 Bxe2 13.Qxe2 Nh5 14.Be3 Nd7 15.Rae1 b5?! 16.axb5 axb5 17.Nxb5 Rfb8 18.Rb1 Ra2 19.b4 é bom para as brancas.' }],
  ['c8', 'i', 'i', '(i)', '12 h3 Nxe4 13 Nxe4 Rxe4 14 Bg5 Qe8 15 Bd3 Bxf3 16 Qxf3 Rb4', { a: '∓', r: 'Uhlmann–Fischer, Palma de Mallorca 1970', c: '12.h3? Nxe4! 13.Nxe4 Rxe4 14.Bg5 Qe8 15.Bd3 Bxf3 16.Qxf3 Rb4 e as pretas ficam com um peão a mais.' }],
  ['c8-i', '1', 'i', '(i) 13.hxg4', '13 hxg4 Bxc3', { c: '13.hxg4 Bxc3.' }],
  ['c8', 'j', 'j', '(j)', '17 Kh1 Nfd7 18 a5 Nc8 19 Bf2 Ne5 20 Bg3 Na7 21 f4', { a: '⩲', r: 'Milos–Martinez, Itaú Cup 2004', c: '17.Kh1 Nfd7 18.a5 Nc8 19.Bf2 Ne5 20.Bg3 Na7 21.f4: as brancas têm uma pequena vantagem, mas as pretas têm contrachances.' }],
  // Coluna 9
  ['c9', 'k', 'k', '(k)', '10 Qc2 Na6', { c: '10.Qc2 era jogado décadas atrás, mas faz pouco pela posição branca. As pretas podem responder 10...Na6, 10...Bg4 ou 10...Nbd7 com boas chances.' }],
  ['c9', 'l', 'l', '(l)', '11 h3 g5 12 Nc4 Nxe4 13 Nxe4 Rxe4 14 Nxd6 Rd4 15 Qc2 Nb6 16 Nxc8 Rxc8 17 Be3 Rb4', { a: '=', r: 'Lahav–Psakhis, 1990', c: '11.h3 g5 12.Nc4 Nxe4 13.Nxe4 Rxe4 14.Nxd6 Rd4 15.Qc2 Nb6 16.Nxc8 Rxc8 17.Be3 Rb4 é igual.' }],
  ['c9', 'm', 'm', '(m)', '12... Nh5 13 Bxh5 gxh5', { a: '⩲', r: 'Dlugy–Wedberg, Nova York 1986', c: '12...Nh5 13.Bxh5 gxh5 é um pouco melhor para as brancas. (O livro segue com 14.Nd1 Qh4 15.Ra3 Bd7 16.h3, impossível nesta posição.)' }],
  ['c9', 'n', 'n', '(n)', '17 Ng3 Bd7 18 a5 Ng4 19 Be2 N4e5', { a: '=', r: 'Xu Jun–Bu Xiangzhi, Hei Bei 2001', c: '17.Ng3 Bd7 18.a5 Ng4 19.Be2 N4e5 é igual.' }],
  // Coluna 10
  ['c10', 'o', 'o', '(o)', '12 Qc2 g5 13 b3 g4 14 Bb2 Nh5 15 g3', { a: '⩲', r: 'G. Garcia–Browne, Las Palmas 1974', c: 'As brancas também podem escolher 12.Qc2 g5 13.b3 g4 14.Bb2 Nh5 15.g3!, um pouco melhor para elas.' }],
  ['c10', 'p-A', 'p', '(p) 12...Nh5', '12... Nh5 13 Bxh5 gxh5 14 Nf1 f5 15 Ng3', { a: '±', r: 'Fominykh–Moiseev, Hatberg 1991', c: 'As pretas não têm uma continuação inteiramente satisfatória. Contra 12...Nh5?! 13.Bxh5 gxh5 14.Nf1 f5 15.Ng3! as brancas ficam bem melhor.' }],
  ['c10', 'p-B', 'p', '(p) 12...Nfg4', '12... Nfg4 13 h3 Nxf2 14 Kxf2 Qh4+ 15 Kg1 Bxh3 16 Nf1', { a: '±', c: 'Depois de 12...Nfg4?! 13.h3 Nxf2 14.Kxf2 Qh4+ 15.Kg1 Bxh3 16.Nf1 as brancas se defendem do ataque.' }],
  ['c10', 'q', 'q', '(q)', '17 h3 N4e5 18 Nh5 Bh8 19 f4 gxf4 20 Nxf4', { a: '⩲', r: 'Ftáčnik–Womacka, Bundesliga 1990', c: '17.h3 N4e5 18.Nh5 Bh8 19.f4 gxf4 20.Nxf4, com perspectivas de ataque contra a ala do rei enfraquecida das pretas.' }],
  // Coluna 11
  ['c11', 'r', 'r', '(r)', '12 Ra3 Rb8 13 h3 Qe7 14 a5 h6 15 f4 b5 16 axb6 Rxb6 17 Kh1', { a: '⩲', r: 'Atalik–Pantsulaia, Olimpíada de Turim 2006', c: '12.Ra3 Rb8 13.h3 Qe7 14.a5 h6 15.f4 b5 16.axb6 Rxb6 17.Kh1 é um pouco melhor para as brancas.' }],
  ['c11', 's', 's', '(s)', '17 hxg4 Bxg4 18 Bxg4 Nfxg4 19 Nf3 Nxf3+ 20 Qxf3 Qh4 21 Bf4 Be5 22 Nd1', { a: '⩲', r: 'Timoshenko–Gallego, Capelle-la-Grande 1998', c: '17.hxg4 Bxg4 18.Bxg4 Nfxg4 19.Nf3 Nxf3+ 20.Qxf3 Qh4 21.Bf4 Be5 22.Nd1 deixa às pretas só uma compensação parcial pelo peão.' }],
  // Coluna 12
  ['c12', 't-A', 't', '(t) A', '11 Bxa6 bxa6', { a: '=', c: '11.Bxa6 bxa6 deixa as pretas pelo menos iguais: o par de bispos e a coluna b aberta dão bom jogo.' }],
  ['c12', 't-B', 't', '(t) B', '11 Re1 Nc7 12 a4 b6 13 Qc2 Rb8 14 Nc4 Ba6 15 Bf4 Bxc4 16 Bxc4 Nh5 17 Be3 a6', { a: '=', r: 'Reshevsky–Tarjan, Campeonato dos EUA 1977', c: '11.Re1 Nc7 12.a4 b6 13.Qc2 Rb8 14.Nc4 Ba6 15.Bf4 Bxc4 16.Bxc4 Nh5 17.Be3 a6 é igual.' }],
  ['c12', 'u', 'u', '(u)', '12... Nd7 13 Nc4 Ne5 14 Ne3 f5 15 exf5 gxf5 16 f4 Ng6 17 Kh1 Rf8 18 Bd3 Qf6 19 Qc2 Bd7', { a: '=', r: 'Lukas–Kurman, Liga Austríaca 2001', c: 'Não é ruim 12...Nd7 13.Nc4 Ne5 14.Ne3 f5 15.exf5 gxf5 16.f4 Ng6 (ou 16...Nf7) 17.Kh1 Rf8 18.Bd3 Qf6 19.Qc2 Bd7, com boas chances para as pretas.' }],
  ['c12-u', '1', 'u', '(u) 16...Nf7', '16... Nf7', { c: '16...Nf7 também é possível.' }],
  ['c12', 'v', 'v', '(v)', '17 Bxc4 a6 18 Qd3 Nh5 19 Rfe1 Bd4 20 Qf1 g5 21 Bf2 Bxf2 22 Qxf2 b5 23 Bf1', { a: '⩲', r: 'Ehlvest–Shliperman, Nova York 1998', c: '17.Bxc4 a6 18.Qd3 Nh5 19.Rfe1 Bd4 20.Qf1! g5 21.Bf2 Bxf2 22.Qxf2 b5 23.Bf1 é um pouco melhor para as brancas.' }],
]

const capitulo = {
  id: 'benoni-b',
  arquivo: 'benoni-b',
  nome: 'Benoni — Velha Linha Principal',
  fonte: 'Modern Chess Openings — Benoni Defense, Old Main Line (pp. 655–656), colunas 7–12',
  base: '1. d4 Nf6 2. c4 c5 3. d5 e6 4. Nc3 exd5 5. cxd5 d6 6. Nf3 g6 7. e4 Bg7 8. Be2 O-O 9. O-O',
  corPadrao: 'b',
  ordem: 655,
  grupos: [
    { id: 'a6', nome: '9...a6 10.a4 Bg4', colunas: [7, 8] },
    { id: 're8', nome: '9...Re8 10.Nd2', colunas: [9, 10, 11, 12] },
  ],
}

module.exports = { capitulo, colunas, notas }
