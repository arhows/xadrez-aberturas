// Transcrição do MCO 15ª ed. — Defesa Grünfeld, linhas com Bf4 (pp. 643–644), colunas 25–30.
// Gerar: node scripts/mco/gerar.cjs grunfeld-e
// Formato: ver gambito-do-rei.cjs. Dicas em grunfeld-e-dicas.cjs.
//
// Nenhuma coluna traz avaliação no fim; cada uma usa a da nota que a continua:
// 25 (f) ∞, 26 (j) ⩲, 27 (l) =, 28 (o) =, 29 (s) =, 30 (w) ⩲.
// Avaliações tiradas do texto: (a) "bom para as pretas" =; (c) B "sem problemas para as pretas" =;
// (f) "jogo ativo que compensa o peão" ∞; (g) A as pretas abandonaram +−; (n) e (t) empate =; (o) "chances iguais" =;
// (r) as pretas abandonaram +−; (s) "chances razoáveis para as pretas" =. Sinais conferidos com zoom: (d) ±;
// (g) B, (h), (i), (j), (m), (w) ⩲.
// Erratas: (f) cortada em 14...Rfd8 (o livro segue com "15 Qa5", que a dama de b7 não alcança);
// (i) cortada em 9.Bg5 (o livro segue com 9...Bxf3, mas não há bispo preto que chegue a f3; terminava ⩲);
// (t) "15 Kc2" → 15.Ke2 (o rei de f3 não chega a c2; com Ke2 Qc2+ a posição se repete e é empate).
// As notas (b) ("cria ameaças na diagonal a1–h8 e planeja recuperar o peão de c5") e (k) ("contragolpe agudo
// descoberto pelo grande mestre húngaro Peter Lékó") foram para os resumos das colunas 25 e 27.

const B = '1 d4 Nf6 2 c4 g6 3 Nc3 d5'
const F = `${B} 4 Nf3 Bg7 5 Bf4`
const R = `${F} O-O 6 Rc1 dxc4 7 e4`
const E = `${B} 4 Bf4 Bg7 5 e3 c5 6 dxc5 Qa5`

const colunas = {
  c25: [`${F} c5 6 dxc5 Qa5 7 cxd5 Nxd5 8 Qxd5 Bxc3+ 9 Bd2 Be6 10 Qxb7 Bxd2+ 11 Nxd2 O-O 12 b4 Qa4`, 'nf3', '4.Nf3 Bg7 5.Bf4 c5', '∞',
    'Com Bf4 as brancas simplesmente desenvolvem as peças e buscam a iniciativa na ala da dama; o plano seguro ganhou atenção depois do Mundial de 1990 entre Karpov e Kasparov. O contragolpe agressivo 5...c5 leva a uma posição tática complexa. Com 6.dxc5 Qa5 a dama cria ameaças na diagonal a1–h8 e planeja recuperar o peão de c5. Depois de 7.cxd5 Nxd5 8.Qxd5 Bxc3+ 9.Bd2 Be6 10.Qxb7 Bxd2+ 11.Nxd2 O-O 12.b4 Qa4 as pretas têm jogo ativo que compensa o peão.'],
  c26: [`${R} c5 8 dxc5 Qa5 9 e5 Rd8 10 Bd2 Ng4 11 Bxc4 Nc6 12 Nb5 Rxd2`, 'nf3', '5...O-O 6.Rc1 dxc4 7.e4 c5', '⩲',
    'Com 5...O-O 6.Rc1 as brancas ocupam a coluna c antes de desenvolver o bispo do rei. Depois de 6...dxc4 7.e4 c5 8.dxc5 Qa5 9.e5 Rd8 10.Bd2 Ng4 11.Bxc4 Nc6 12.Nb5 Rxd2 13.Qxd2 Qxd2+ 14.Kxd2 as brancas ficam um pouco melhor no final.'],
  c27: [`${R} b5 8 Nxb5 Nxe4 9 Bxc7 Qd7 10 Bxc4 a6 11 Na3 Nc6 12 O-O Bb7`, 'nf3', '7...b5!? (Lékó)', '=',
    'O 7...b5!? é um contragolpe agudo descoberto pelo grande mestre húngaro Peter Lékó: as pretas devolvem o peão para abrir linhas. Depois de 8.Nxb5 Nxe4 9.Bxc7 Qd7 10.Bxc4 a6 11.Na3 Nc6 12.O-O Bb7 a partida fica igual.'],
  c28: [`${F} O-O 6 e3 c5 7 dxc5 Qa5 8 Rc1 dxc4 9 Bxc4 Qxc5 10 Bb3 Nc6 11 O-O Qa5 12 h3 Bf5`, 'nf3', '6.e3 c5', '=',
    'Com 6.e3 as brancas reforçam d4 e desenvolvem o bispo do rei com calma. Depois de 6...c5 7.dxc5 Qa5 8.Rc1 dxc4 9.Bxc4 Qxc5 10.Bb3 Nc6 11.O-O Qa5 12.h3 Bf5 as chances são iguais.'],
  c29: [`${E} 7 Rc1 Ne4 8 cxd5 Nxc3 9 Qd2 Qxa2 10 Rxc3 O-O 11 Bc4 Qa1+ 12 Rc1 Qxb2`, 'bf4', '4.Bf4 Bg7 5.e3 c5 ... 7.Rc1', '=',
    'Com 4.Bf4 as brancas desenvolvem o bispo antes do cavalo do rei. Depois de 4...Bg7 5.e3 c5 6.dxc5 Qa5 7.Rc1 Ne4 8.cxd5 Nxc3 9.Qd2 Qxa2 10.Rxc3 O-O 11.Bc4 Qa1+ 12.Rc1 Qxb2 as pretas têm chances razoáveis.'],
  c30: [`${E} 7 Qa4+ Qxa4 8 Nxa4 Ne4 9 cxd5 Bd7 10 Bd3 Bxa4 11 Bxe4 Nd7 12 Ne2 Nxc5`, 'bf4', '7.Qa4+', '⩲',
    'Com 7.Qa4+ as brancas trocam as damas. Depois de 7...Qxa4 8.Nxa4 Ne4 9.cxd5 Bd7 10.Bd3 Bxa4 11.Bxe4 Nd7 12.Ne2 Nxc5 13.Bf3 Bxb2 14.Rb1 o peão de d5 deixa as brancas um pouco melhor.'],
}

const notas = [
  // Coluna 25
  ['c25', 'a', 'a', '(a)', '6 e3 cxd4 7 exd4 O-O 8 c5 Ne4', { a: '=', c: '6.e3 cxd4 7.exd4 O-O 8.c5 Ne4 está bom para as pretas.' }],
  ['c25', 'c-A', 'c', '(c) A', '7 Rc1 dxc4 8 e3 Qxc5 9 Qa4+ Nc6 10 Bxc4 O-O 11 O-O Bd7 12 Qb5 Qxb5', { a: '=', r: 'Karpov–Kasparov, Campeonato Mundial 1986', c: '7.Rc1 dxc4 8.e3 Qxc5 9.Qa4+ Nc6 10.Bxc4 O-O 11.O-O Bd7 12.Qb5 Qxb5 leva à igualdade.' }],
  ['c25', 'c-B', 'c', '(c) B', '7 e3 Nc6 8 Nd2 dxc4 9 Bxc4 Qxc5 10 O-O O-O 11 Rc1 Rd8 12 Bb3 Qa5', { a: '=', r: 'Avshalumov–Ehlvest, URSS 1986', c: '7.e3 Nc6 8.Nd2 dxc4 9.Bxc4 Qxc5 10.O-O O-O 11.Rc1 Rd8 12.Bb3 Qa5: as pretas não têm problemas.' }],
  ['c25', 'd', 'd', '(d)', '7... Ne4 8 Rc1 Nxc3 9 bxc3 Na6 10 Qb3 Nxc5 11 Qb4 Qxb4 12 cxb4 Na6 13 Bd2 Bf5 14 b5', { a: '±', r: 'Wessman–Menghi, Mundial Júnior 1987', c: '7...Ne4?! 8.Rc1 Nxc3 9.bxc3 Na6 10.Qb3 Nxc5 11.Qb4 Qxb4 12.cxb4 Na6 13.Bd2 Bf5 14.b5 é bom para as brancas.' }],
  ['c25', 'e', 'e', '(e)', '10 Bxc3 Qxc3+ 11 Qd2 Qxd2+ 12 Nxd2 Na6 13 e3 Nxc5', { a: '=', r: 'Golod–Nakamura, Chicago 2004', c: '10.Bxc3 Qxc3+ 11.Qd2 Qxd2+ 12.Nxd2 Na6 13.e3 Nxc5 leva à igualdade.' }],
  ['c25', 'f', 'f', '(f)', '13 e3 Nd7 14 a3 Rfd8', { a: '∞', r: 'Riazantsev–Macieja, Moscou 2002', c: '13.e3 Nd7 14.a3 Rfd8, e as pretas têm jogo ativo que compensa o peão.' }],
  ['c25-f', '1', 'f', '(f) 13.Qxa8', '13 Qxa8 Nc6', { c: '13.Qxa8? Nc6 dá às pretas um ataque forte contra a posição branca sem desenvolvimento.' }],
  // Coluna 26
  ['c26', 'g-A', 'g', '(g) A', '6... c5 7 dxc5 dxc4 8 e4 Qa5 9 e5 Rd8 10 Bd2 Ng4 11 Bxc4 Qxc5 12 Ne4 Qb6 13 Bxf7+ Kxf7 14 Nfg5+ Ke8 15 Rxc8 Rxc8 16 Qxg4 Nd7 17 Nd6+', { a: '+−', r: 'Gershon–Shabalov, Bermudas 2003', c: '6...c5?! 7.dxc5 dxc4 8.e4! Qa5 9.e5 Rd8 10.Bd2 Ng4 11.Bxc4 Qxc5 12.Ne4 Qb6 13.Bxf7+ Kxf7 14.Nfg5+ Ke8 15.Rxc8 Rxc8 16.Qxg4 Nd7 17.Nd6+, e as pretas abandonaram.' }],
  ['c26', 'g-B', 'g', '(g) B', '6... c6 7 e3 Bg4 8 Qb3 Qb6 9 cxd5 Qxb3 10 axb3 Bxf3 11 gxf3 cxd5 12 Bb5 Rc8 13 Kd2', { a: '⩲', r: 'Atalik–Arakhamia, Grécia 1998', c: '6...c6 7.e3 Bg4 8.Qb3 Qb6 9.cxd5 Qxb3 10.axb3 Bxf3 11.gxf3 cxd5 12.Bb5 Rc8 13.Kd2 é um pouco melhor para as brancas.' }],
  ['c26', 'h', 'h', '(h)', '7... Bg4 8 Bxc4 Bxf3 9 gxf3 Nfd7 10 Be3 e6 11 h4 Nc6 12 e5 Na5 13 Be2 c5 14 f4 cxd4 15 Qxd4 Nc6 16 Qe4', { a: '⩲', r: 'Zafra–López 2007', c: '7...Bg4!? 8.Bxc4 Bxf3 9.gxf3 Nfd7 10.Be3 e6 11.h4 Nc6 12.e5 Na5 13.Be2 c5 14.f4 cxd4 15.Qxd4 Nc6 16.Qe4 é um pouco melhor para as brancas.' }],
  ['c26', 'i', 'i', '(i)', '8... Nh5 9 Bg5', { r: 'Dreev–Svidler, ACP Blitz 2004', c: '8...Nh5 9.Bg5, e o livro dá as brancas um pouco melhor (Dreev–Svidler).' }],
  ['c26', 'j', 'j', '(j)', '13 Qxd2 Qxd2+ 14 Kxd2 Ngxe5 15 Nxe5 Bxe5 16 Ke3 Bf5 17 Nc3', { a: '⩲', r: 'Dreev–Khalifman, Elista 1998', c: '13.Qxd2 Qxd2+ 14.Kxd2 Ngxe5 15.Nxe5 Bxe5 16.Ke3 Bf5 17.Nc3 é um pouco melhor para as brancas.' }],
  // Coluna 27
  ['c27', 'l', 'l', '(l)', '13 Bb6 Nd6 14 Bb3 Rab8 15 Re1 Ba8 16 Bc5 Na5 17 Ba4 Bxf3 18 Bxd7 Bxd1 19 Rxe7 Nc8', { a: '=', r: 'Bareev–Lputian, Sarajevo 1998', c: '13.Bb6 Nd6 14.Bb3 Rab8 15.Re1 Ba8 16.Bc5 Na5 17.Ba4 Bxf3 18.Bxd7 Bxd1 19.Rxe7 Nc8 leva à igualdade.' }],
  // Coluna 28
  ['c28', 'm', 'm', '(m)', '6... c6 7 Be2 Nbd7 8 cxd5 Nxd5 9 Nxd5 cxd5 10 O-O Qb6 11 Qb3 Qxb3 12 axb3', { a: '⩲', c: '6...c6 7.Be2 Nbd7 8.cxd5 Nxd5 9.Nxd5 cxd5 10.O-O Qb6 11.Qb3 Qxb3 12.axb3 é um pouco melhor para as brancas.' }],
  ['c28', 'n', 'n', '(n)', '7 Be2 cxd4 8 exd4 Nc6 9 O-O Be6 10 c5 Ne4 11 h3 Qa5 12 Rc1 Nxc3 13 Rxc3 Qxa2 14 Ra3 Qxb2 15 Bc1 Qb4 16 Ra4 Qc3 17 Bd2 Qb2', { a: '=', r: 'Ladshagua–Gelfand, URSS 1986', c: '7.Be2 cxd4 8.exd4 Nc6 9.O-O Be6 10.c5 Ne4 11.h3 Qa5 12.Rc1 Nxc3 13.Rxc3 Qxa2 14.Ra3 Qxb2 15.Bc1 Qb4 16.Ra4 Qc3 17.Bd2 Qb2, empate.' }],
  ['c28', 'o', 'o', '(o)', '13 Qe2 Ne4 14 Nd5 e5 15 Rxc6 bxc6 16 Ne7+ Kh8 17 Nxc6 Qb6 18 Ncxe5 Be6', { a: '=', r: 'Iljushin–Sasikiran, Copa do Mundo da FIDE 2005', c: '13.Qe2 Ne4 14.Nd5 e5 15.Rxc6 bxc6 16.Ne7+ Kh8 17.Nxc6 Qb6 18.Ncxe5 Be6 dá chances iguais.' }],
  // Coluna 29
  ['c29', 'p', 'p', '(p)', '5 Rc1 Nh5 6 Bg5 h6 7 Bh4 dxc4 8 e3 Be6 9 Be2 Nf6 10 Nf3 c6 11 Ne5 b5 12 f4 Nd5 13 Qd2 Nxc3 14 bxc3 Bd5', { a: '=', r: 'Dreev–Lékó, Wijk aan Zee 1996', c: '5.Rc1 Nh5 6.Bg5 h6 7.Bh4 dxc4 8.e3 Be6 9.Be2 Nf6 10.Nf3 c6 11.Ne5 b5 12.f4 Nd5 13.Qd2 Nxc3 14.bxc3 Bd5 leva à igualdade.' }],
  ['c29', 'q', 'q', '(q)', '8 Ne2 Nxc3 9 Qd2 dxc4 10 Nxc3 Be6 11 e4 Qxc5 12 Nd5 Bxd5 13 exd5 b5 14 Be3 Qd6 15 b3 Qa3', { a: '=', r: 'Barlov–Korchnoi, Haninge 1988', c: '8.Ne2 Nxc3 9.Qd2 dxc4 10.Nxc3 Be6 11.e4 Qxc5 12.Nd5 Bxd5 13.exd5 b5 14.Be3 Qd6 15.b3 Qa3 é mais ou menos igual.' }],
  ['c29', 'r', 'r', '(r)', '10... Bxc3 11 Qxc3 Qb1+ 12 Kd2 Qxf1 13 Qxh8+ Kd7 14 Nf3 Qxf2+ 15 Kc1 f6 16 Rd1 Qxg2 17 c6+', { a: '+−', r: 'Lenič–Gajsin, Champions Challenge 2006', c: '10...Bxc3? 11.Qxc3 Qb1+ 12.Kd2 Qxf1 13.Qxh8+ Kd7 14.Nf3 Qxf2+ 15.Kc1 f6 16.Rd1 Qxg2 17.c6+, e as pretas abandonaram.' }],
  ['c29', 's', 's', '(s)', '13 e4 a5 14 Ne2 a4 15 Rc2 Qa1+', { a: '=', r: 'Seirawan–Nakamura, Campeonato dos EUA 2003', c: '13.e4 a5 14.Ne2 a4 15.Rc2 Qa1+ dá chances razoáveis às pretas.' }],
  // Coluna 30
  ['c30', 't', 't', '(t)', '7 cxd5 Nxd5 8 Qxd5 Bxc3+ 9 bxc3 Qxc3+ 10 Ke2 Qxa1 11 Be5 Qc1 12 Bxh8 Be6 13 Qxb7 Qc2+ 14 Kf3 Qf5+ 15 Ke2 Qc2+', { a: '=', r: 'Faragó–Adorján, Hungria 1993', c: '7.cxd5 Nxd5 8.Qxd5 Bxc3+ 9.bxc3 Qxc3+ 10.Ke2 Qxa1 11.Be5 Qc1 12.Bxh8 Be6 13.Qxb7 Qc2+ 14.Kf3 Qf5+ 15.Ke2 Qc2+, empate.' }],
  ['c30', 'u', 'u', '(u)', '8... O-O 9 Nf3 Ne4 10 Be5 Bd7 11 Nc3 Nxc3 12 bxc3 dxc4 13 Bxc4 Rc8 14 Bd5 Bc6', { a: '=', r: 'Timman–Kasparov, Amsterdã 1992', c: 'Provavelmente é melhor 8...O-O 9.Nf3 Ne4 10.Be5 Bd7 11.Nc3 Nxc3 12.bxc3 dxc4 13.Bxc4 Rc8 14.Bd5 Bc6, que leva à igualdade.' }],
  ['c30', 'v', 'v', '(v)', '9 f3 Bd7 10 fxe4 Bxa4 11 cxd5 Bxb2 12 Rb1 Bc3+ 13 Kf2 Nd7 14 Rc1 Nxc5 15 Kf3 Bb4', { a: '=', r: 'Hedman–Hellers, Liga Sueca 2001', c: '9.f3 Bd7 10.fxe4 Bxa4 11.cxd5 Bxb2 12.Rb1 Bc3+ 13.Kf2 Nd7 14.Rc1 Nxc5 15.Kf3 Bb4 leva à igualdade.' }],
  ['c30', 'w', 'w', '(w)', '13 Bf3 Bxb2 14 Rb1 Ba3 15 Kd2 Rc8 16 Nc3 Bd7 17 d6', { a: '⩲', r: 'Åkesson–Welin, Suécia 1986', c: '13.Bf3 Bxb2 14.Rb1 Ba3 15.Kd2 Rc8 16.Nc3 Bd7 17.d6 é um pouco melhor para as brancas.' }],
]

const capitulo = {
  id: 'grunfeld-e',
  arquivo: 'grunfeld-e',
  nome: 'Grünfeld — Linhas com Bf4',
  fonte: 'Modern Chess Openings — Grünfeld Defense (pp. 643–644), colunas 25–30',
  base: '1. d4 Nf6 2. c4 g6 3. Nc3 d5',
  corPadrao: 'b',
  ordem: 643,
  grupos: [
    { id: 'nf3', nome: '4.Nf3 Bg7 5.Bf4', colunas: [25, 26, 27, 28] },
    { id: 'bf4', nome: '4.Bf4', colunas: [29, 30] },
  ],
}

module.exports = { capitulo, colunas, notas }
