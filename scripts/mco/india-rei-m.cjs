// Transcrição do MCO 15ª ed. — Índia do Rei, Sistema do Fianqueto, linhas menores (pp. 624–625), colunas 73–78.
// Gerar: node scripts/mco/gerar.cjs india-rei-m
// Formato: ver gambito-do-rei.cjs. Dicas em india-rei-m-dicas.cjs.
//
// Nenhuma coluna traz avaliação no fim; cada uma usa a da nota que a continua:
// 73 (e) ⩲, 74 (h) =, 75 (m) ∓, 76 (q) ±, 77 (t) ±, 78 (v) =.
// Avaliações tiradas do texto: (b) "jogo mais livre para as brancas" ⩲ e 8...Nc6 "compensação duvidosa" ⩲;
// (d) "as brancas parecem melhor" ⩲; (f) A "leve vantagem" ⩲, 10.e3 "=!" =, (f) B "muito igual" =;
// (g) B "sacrifício de qualidade interessante" ∞; (h) "a posição é igual" =; (i) "chances para os dois lados" ∞;
// (j) "vantagem de espaço" ⩲; (l) "as pretas ficaram um pouco melhor" ⩱; (m) "posição tremenda das pretas" ∓;
// (n) "com atividade" ⩲; (o) "leve pressão" ⩲; (q) "um peão limpo a mais" ±; (r) A "dama mal colocada" ⩲,
// (r) B "bom para as brancas" ±; (s) "as pretas ficam pior" ⩲; (t) "as pretas tiveram problemas" ±;
// (u) "igual" =; (v) "chances iguais" =.
// Sinais conferidos com zoom: (e) ⩲, (g) A ⩲, (p) ±.
// Errata: (p) 13...exd5 → cxd5 (o peão preto de e7 não chega a d5; com 13...cxd5 o 14.Nf4! ataca o bispo e o peão
// e o Stockfish dá +1,3, enquanto com 13...Bxd5 dá 0,00).
// As notas (a) ("as brancas podem trocar a ordem de g3, Bg2, Nc3, Nf3 e O-O"), (h) e (k) ("pela qualidade as pretas
// têm um peão, bom desenvolvimento e um centro de peões enorme") foram para os resumos das colunas 73, 74 e 75.

const B = '1 d4 Nf6 2 c4 g6 3 g3 Bg7 4 Bg2 O-O 5 Nc3 d6'
const C = `${B} 6 Nf3 c6 7 O-O Qa5`

const colunas = {
  c73: [`${B} 6 Nf3 c5 7 O-O Nc6 8 d5 Na5 9 Nd2 e5 10 a3 b6 11 e4 Ne8 12 b3 f5 13 exf5 gxf5 14 Bb2 Nb7`, 'c5', '6...c5 7.O-O Nc6 8.d5', '⩲',
    'Nestas linhas menores do Fianqueto as brancas podem trocar a ordem de g3, Bg2, Nc3, Nf3 e O-O. Com 6...c5 7.O-O Nc6 8.d5 Na5 9.Nd2 e5 o centro fica fechado; depois de 10.a3 b6 11.e4 Ne8 12.b3 f5 13.exf5 gxf5 14.Bb2 Nb7 15.Qe2 Nf6 16.Rae1 as peças brancas ficam mais bem colocadas e a ala da dama preta é sempre um problema.'],
  c74: [`${B} 6 Nf3 c5 7 O-O Nc6 8 dxc5 dxc5 9 Be3 Nd7 10 Qd2 Nb6 11 b3 Qxd2 12 Bxd2 Bf5 13 Rac1 Rad8 14 Be3 Nd4`, 'c5', '6...c5 7.O-O Nc6 8.dxc5', '=',
    'Com 8.dxc5 dxc5 as brancas abrem a coluna d e trocam as damas cedo. Depois de 9.Be3 Nd7 10.Qd2 Nb6 11.b3 Qxd2 12.Bxd2 Bf5 13.Rac1 Rad8 14.Be3 Nd4 a posição é igual: as brancas não podem esperar vantagem real depois de 8.dxc5.'],
  c75: [`${C} 8 h3 Be6 9 d5 cxd5 10 Nd4 dxc4 11 Nxe6 fxe6 12 Bxb7 Nbd7 13 Bxa8 Rxa8 14 Bd2 d5`, 'c6', 'Kavalek 8.h3 Be6 9.d5', '∓',
    'O Sistema Kavalek começa com 6...c6 e 7...Qa5. Depois de 8.h3 Be6 9.d5 cxd5 10.Nd4 dxc4!? 11.Nxe6 fxe6 12.Bxb7 Nbd7 13.Bxa8 Rxa8 14.Bd2 d5 as pretas têm, pela qualidade, um peão, bom desenvolvimento e um centro de peões enorme.'],
  c76: [`${C} 8 h3 Be6 9 Qd3 Qa6 10 b3 d5 11 Ne5 Nbd7 12 cxd5 Qxd3 13 Nxd3 Nxd5 14 Bb2 Nxc3`, 'c6', 'Kavalek 8.h3 Be6 9.Qd3', '±',
    'Com 9.Qd3 as brancas propõem a troca das damas. Depois de 9...Qa6 10.b3 d5 11.Ne5 Nbd7 12.cxd5 Qxd3 13.Nxd3 Nxd5 14.Bb2 Nxc3 15.Bxc3 c5 16.d5! as brancas ganham um peão no final.'],
  c77: [`${C} 8 e4 Bg4 9 h3 Bxf3 10 Bxf3 Nbd7 11 Qe2 Ne8 12 Rd1 c5 13 dxc5 Bxc3 14 cxd6 Nxd6`, 'c6', 'Kavalek 8.e4', '±',
    'Com 8.e4 as brancas ocupam o centro. Depois de 8...Bg4 9.h3 Bxf3 10.Bxf3 Nbd7 11.Qe2 Ne8 12.Rd1 c5 13.dxc5 Bxc3 14.cxd6 Nxd6 15.bxc3 o par de bispos dá às brancas uma posição melhor.'],
  c78: [`${B} 6 e3 Nbd7 7 Nge2 e5 8 O-O Re8 9 h3 Nf8 10 b3 Ne6 11 d5 Nf8 12 e4 Nh5 13 Be3 f5 14 exf5 gxf5`, 'e3', '6.e3', '=',
    'Com 6.e3 e 7.Nge2 as brancas evitam a cravada e mantêm o bispo de g2 livre. Depois de 6...Nbd7 7.Nge2 e5 8.O-O Re8 9.h3 Nf8 10.b3 Ne6 11.d5 Nf8 12.e4 Nh5 13.Be3 f5 14.exf5 gxf5 15.Qc2 Ng6 as chances ficam iguais.'],
}

const notas = [
  // Coluna 73
  ['c73', 'b', 'b', '(b)', '7... cxd4 8 Nxd4 Nbd7', { a: '⩲', c: '7...cxd4?! 8.Nxd4 Nbd7 deixa as brancas com o jogo mais livre.' }],
  ['c73-b', '1', 'b', '(b) 8...Nc6', '8... Nc6 9 Nxc6 bxc6 10 Bxc6 Bh3 11 Bxa8 Qxa8 12 f3 Bxf1 13 Kxf1', { a: '⩲', c: 'Em vez de 8...Nbd7, as pretas podem sacrificar um peão com 8...Nc6 9.Nxc6 bxc6 10.Bxc6 Bh3 11.Bxa8 Qxa8 12.f3 Bxf1 13.Kxf1, mas a compensação é duvidosa.' }],
  ['c73', 'c', 'c', '(c)', '9... a6', { c: '9...a6 transpõe para a Variante Panno.' }],
  ['c73', 'd', 'd', '(d)', '10 dxe6 Bxe6 11 Nd5 Rb8 12 a4 Ng4 13 Ra3 Ne5 14 b3 f5', { a: '⩲', r: 'Fernandes–Silva, Portugal 1994', c: '10.dxe6 Bxe6 11.Nd5 Rb8 12.a4 Ng4 13.Ra3 Ne5 14.b3 f5: as brancas parecem melhor, apesar da torre em a3.' }],
  ['c73', 'e', 'e', '(e)', '15 Qe2 Nf6 16 Rae1', { a: '⩲', r: 'Sideif-Zade–Shevelev, Polônia 1991', c: '15.Qe2 Nf6 16.Rae1: as peças brancas estão mais bem colocadas e a ala da dama preta é sempre um problema.' }],
  // Coluna 74
  ['c74', 'f-A', 'f', '(f) A', '9 Bf4 Nd4 10 Be5 Nc6 11 Qxd8 Rxd8 12 Bc7 Rd7 13 Bf4', { a: '⩲', c: 'A principal alternativa é 9.Bf4: 9...Nd4 10.Be5 Nc6 11.Qxd8 Rxd8 12.Bc7 Rd7 13.Bf4 dá só uma leve vantagem às brancas.' }],
  ['c74-f-A', '1', 'f', '(f) A 10.e3', '10 e3 Nxf3+ 11 Bxf3 Nd7', { a: '=', c: '10.e3 Nxf3+ 11.Bxf3 Nd7! leva à igualdade.' }],
  ['c74', 'f-B', 'f', '(f) B', '9 Qb3 Qa5 10 Bd2 Nd4 11 Nxd4 cxd4 12 Qb5 Qd8 13 Nd5 Nxd5 14 Bxd5 Rb8', { a: '=', r: 'Nogueiras–Sorin, St. Martin 1995', c: '9.Qb3 Qa5 10.Bd2 Nd4 11.Nxd4 cxd4 12.Qb5 Qd8 13.Nd5 Nxd5 14.Bxd5 Rb8 é muito igual.' }],
  ['c74', 'g-A', 'g', '(g) A', '9... Be6 10 Qa4 Nd4 11 Rac1 Nd7 12 b3 Qc8 13 Rfd1', { a: '⩲', r: 'Khalifman–Yrjölä, Esmirna 2004', c: 'O mais comum é 9...Be6, e as brancas têm 10.Qa4 Nd4 11.Rac1! Nd7 12.b3 Qc8 13.Rfd1, um pouco melhor para elas.' }],
  ['c74', 'g-B', 'g', '(g) B', '9... b6 10 Ne5 Nxe5 11 Bxa8 Nxc4', { a: '∞', c: '9...b6!? 10.Ne5 Nxe5 11.Bxa8 Nxc4 é um sacrifício de qualidade interessante.' }],
  // Coluna 75
  ['c75', 'i', 'i', '(i)', '8... Qa6 9 b3 b5 10 Nd2 Bb7 11 Bb2 Nbd7 12 e4 bxc4 13 Nxc4 Nb6 14 Ne3 Rac8', { a: '∞', r: 'Veličković–Topalov, Pula 2001', c: 'Aqui as pretas também podem tentar 8...Qa6 9.b3 b5 10.Nd2 Bb7 11.Bb2 Nbd7 12.e4 bxc4 13.Nxc4 Nb6 14.Ne3 Rac8, com chances para os dois lados.' }],
  ['c75', 'j', 'j', '(j)', '10... Bd7 11 cxd5', { a: '⩲', c: '10...Bd7 11.cxd5 dá às brancas vantagem de espaço.' }],
  ['c75', 'l', 'l', '(l)', '14 Qa4 Qxa4 15 Nxa4 Ne4 16 Be3 d5 17 Rac1 Nb6', { a: '⩱', r: 'Schöne–Muse, Alemanha 1991', c: '14.Qa4!? Qxa4 15.Nxa4 Ne4! 16.Be3 d5 17.Rac1 Nb6 deixou as pretas um pouco melhor.' }],
  ['c75', 'm', 'm', '(m)', '15 Be1 Qa6 16 Rb1 Rc8 17 f3 Qc6 18 g4 Nb6 19 a4 a6 20 a5 Nbd7 21 Na4 Rb8 22 b3 Ne8', { a: '∓', r: 'Portisch–P. Cramling, Praga 1995', c: '15.Be1 Qa6 16.Rb1 Rc8 17.f3 Qc6 18.g4 Nb6 19.a4 a6 20.a5 Nbd7 21.Na4 Rb8 22.b3 Ne8! deixou as pretas com uma posição tremenda.' }],
  // Coluna 76
  ['c76', 'n', 'n', '(n)', '9... d5 10 cxd5 cxd5 11 Qb5 Qxb5 12 Nxb5 Rc8 13 Bf4', { a: '⩲', c: '9...d5 10.cxd5 cxd5 11.Qb5 Qxb5 12.Nxb5 Rc8 13.Bf4 deixa as peças brancas ativas.' }],
  ['c76', 'o', 'o', '(o)', '11... Rd8 12 Rd1 dxc4 13 Nxc4 Nd5 14 Ne4 Bf5 15 Bb2 Nd7 16 Qd2 b5 17 Na5', { a: '⩲', c: '11...Rd8 12.Rd1 dxc4 13.Nxc4 Nd5 14.Ne4 Bf5 15.Bb2 Nd7 16.Qd2 b5 17.Na5 dá às brancas leve pressão.' }],
  ['c76', 'p', 'p', '(p)', '13... cxd5 14 Nf4', { a: '±', c: '13...cxd5? é respondido por 14.Nf4!, que ataca o bispo de e6 e o peão de d5.' }],
  ['c76', 'q', 'q', '(q)', '15 Bxc3 c5 16 d5 Bxd5 17 Bxd5 Bxc3 18 Rac1 Bf6 19 Bxb7 Rab8 20 Bc6 Ne5 21 Nxe5 Bxe5 22 Rxc5', { a: '±', r: 'Karpov–van der Wiel, Amsterdã 1988', c: '15.Bxc3 c5 16.d5! Bxd5 17.Bxd5 Bxc3 18.Rac1 Bf6 19.Bxb7 Rab8 20.Bc6 Ne5 21.Nxe5 Bxe5 22.Rxc5 deixou as brancas com um peão limpo a mais.' }],
  // Coluna 77
  ['c77', 'r-A', 'r', '(r) A', '8... e5 9 d5 cxd5 10 cxd5 Nbd7 11 Nd2', { a: '⩲', c: '8...e5 9.d5 cxd5 10.cxd5 Nbd7 11.Nd2 deixa a dama preta mal colocada.' }],
  ['c77', 'r-B', 'r', '(r) B', '8... Qh5 9 e5 dxe5 10 Nxe5 Ng4 11 Nf3 Rd8 12 h3 Nh6 13 Ne2', { a: '±', c: '8...Qh5!? 9.e5 dxe5 10.Nxe5 Ng4 11.Nf3 Rd8 12.h3 Nh6 13.Ne2! é bom para as brancas.' }],
  ['c77-r-B', '1', 'r', '(r) B 9.Re1', '9 Re1 Bg4 10 Qd3', { c: '9.Re1!? Bg4 10.Qd3 tenta aproveitar a posição da dama preta.' }],
  ['c77', 's', 's', '(s)', '11... e5 12 d5', { a: '⩲', c: '11...e5 12.d5 deixa as pretas sem jogo ativo e pior.' }],
  ['c77', 't', 't', '(t)', '15 bxc3 Ne5 16 Bg2 Nexc4 17 Bf4 e5 18 Bh6 Rfc8', { a: '±', r: 'Baburin–L. Kaufman, Nova York 1997', c: '15.bxc3 Ne5 16.Bg2 Nexc4 17.Bf4 e5 18.Bh6 Rfc8: as pretas tiveram problemas.' }],
  // Coluna 78
  ['c78', 'u', 'u', '(u)', '6... c6 7 Nge2 a5 8 b3 Na6 9 O-O e5 10 Bb2 Re8 11 a3 Rb8 12 h3 h5 13 Qc2 Be6', { a: '=', r: 'Petrosian–Larsen, Santa Monica 1966', c: '6...c6 7.Nge2 a5 8.b3 Na6 9.O-O e5 10.Bb2 Re8 11.a3 Rb8 12.h3 h5 13.Qc2 Be6 foi igual.' }],
  ['c78', 'v', 'v', '(v)', '15 Qc2 Ng6', { a: '=', c: '15.Qc2 Ng6 e as chances são iguais.' }],
]

const capitulo = {
  id: 'india-rei-m',
  arquivo: 'india-rei-m',
  nome: 'Índia do Rei — Fianqueto, linhas menores',
  fonte: "Modern Chess Openings — King's Indian Defense (pp. 624–625), colunas 73–78",
  base: '1. d4 Nf6 2. c4 g6 3. g3 Bg7 4. Bg2 O-O 5. Nc3 d6',
  corPadrao: 'b',
  ordem: 624,
  grupos: [
    { id: 'c5', nome: '6.Nf3 c5', colunas: [73, 74] },
    { id: 'c6', nome: '6.Nf3 c6 7.O-O Qa5 (Kavalek)', colunas: [75, 76, 77] },
    { id: 'e3', nome: '6.e3', colunas: [78] },
  ],
}

module.exports = { capitulo, colunas, notas }
