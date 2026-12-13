// Transcrição do MCO 15ª ed. — Gambito Benko, fianqueto do rei pelas brancas (pp. 667–668), colunas 7–12.
// Gerar: node scripts/mco/gerar.cjs benko-b
// Formato: ver gambito-do-rei.cjs. Dicas em benko-b-dicas.cjs.
//
// Avaliações das colunas: 9 traz "=" na tabela; as outras usam a da nota que as continua: 7 (c) "alguma pressão na
// ala da dama pelo peão" =, 8 (f) =, 10 (i) "compensação pelos dois peões" ∞, 11 (k) "grande vantagem" −+,
// 12 (m) "as pretas ficam melhor" ⩱.
// Avaliações tiradas do texto: (e) "mais ou menos igual" =; (g) "provavelmente bom para as pretas" =;
// (l) "jogo perfeitamente bom" =. Sinal conferido: (b) ⩲.
// As notas (a), (d), (h) e (j) só têm texto e foram para os resumos.

const B = '1 d4 Nf6 2 c4 c5 3 d5 b5 4 cxb5 a6 5 bxa6 g6 6 Nc3 Bxa6 7 g3 d6'
const F = `${B} 8 Bg2 Bg7 9 Nf3 Nbd7 10 O-O`
const H = `${B} 8 Bg2 Bg7 9 Nh3 Nbd7`

const colunas = {
  c7: [`${F} O-O 11 Bf4 Qb6 12 Rb1 Rfb8 13 b3 Ng4 14 Bd2 Qa7 15 h3 Nge5`, 'nf3', '8.Bg2 Bg7 9.Nf3 Nbd7 10.O-O O-O', '=',
    'A Variante do Fianqueto é uma resposta sólida e bem estabelecida ao Benko: as brancas rocam e completam o desenvolvimento sem se preocupar com o rei, e as pretas seguem com a iniciativa na ala da dama, devendo manter o equilíbrio se jogarem com precisão. O 7...d6 é necessário: o avanço d5–d6 estava virando uma ameaça posicional. Depois de 8.Bg2 Bg7 9.Nf3 Nbd7 10.O-O O-O 11.Bf4 Qb6!? 12.Rb1 Rfb8 13.b3 Ng4 14.Bd2 Qa7 15.h3 Nge5 16.Nxe5 Nxe5 17.a4 Rb7 18.Kh2 Qb8 as pretas têm alguma pressão na ala da dama pelo peão.'],
  c8: [`${F} Nb6 11 Re1 O-O 12 Bf4 Nh5 13 Bg5 h6 14 Bc1 Nf6 15 Rb1 Bc4`, 'nf3', '10...Nb6!', '=',
    'O 10...Nb6! é um lance importante: pressiona d5 e dá às pretas a opção de ...Nc4 ou ...Na4 mais tarde. Depois de 11.Re1 O-O 12.Bf4 Nh5 13.Bg5 h6 14.Bc1 Nf6 15.Rb1 Bc4 16.e4 Nfd7 17.a3 Ba6 18.Qc2 Nc4 19.b4 cxb4 20.axb4 Nce5 21.Nxe5 Nxe5 22.b5 Bb7 23.Ne2 Qc8! o jogo fica igual.'],
  c9: [`${H} 10 O-O O-O 11 Rb1 Qa5 12 Qc2 Rfb8 13 b3 Ne8 14 Bb2 c4 15 Ba1 Nc5`, 'nh3', '9.Nh3 ... 11.Rb1!?', '=',
    'Com 9.Nh3 o cavalo vai para f4, de onde protege d5 e mira a ala do rei. Depois de 9...Nbd7 10.O-O O-O 11.Rb1!? Qa5 12.Qc2 Rfb8 13.b3 Ne8 14.Bb2 c4! as pretas atacam a ala da dama sem desvantagens posicionais, porque as brancas não têm a manobra Nd4–Nc6. Com 15.Ba1 Nc5 o jogo fica igual.'],
  c10: [`${H} 10 O-O O-O 11 Rb1 Qa5 12 Qc2 Rfb8 13 Bd2 Ne8 14 Rfc1 Nc7 15 Qe4 Ne5`, 'nh3', '13.Bd2', '∞',
    'Com 13.Bd2 Ne8 14.Rfc1 Nc7 15.Qe4 as brancas atacam e7. Depois de 15...Ne5 16.Qh4 Nb5 17.Qxe7 Re8 18.Qh4 Nd4 as pretas entregaram dois peões, mas têm compensação.'],
  c11: [`${H} 10 Nf4 O-O 11 h4 Qc7 12 h5 Rfb8 13 hxg6 hxg6 14 Qc2 Ne5 15 Be4 Ra7`, 'nh3', '10.Nf4', '−+',
    'Com 10.Nf4 O-O 11.h4 as brancas atacam na ala do rei, mas o ataque não é perigoso demais: as pretas têm vários bons lances, como 11...Qc7, 11...Qa5, 11...h5 ou 11...Ne5. Depois de 12.h5?! Rfb8 13.hxg6 hxg6 14.Qc2 Ne5 15.Be4?! Ra7 16.Kf1 Rb4 17.a3 Nxe4 18.Nxe4 Rc4 19.Nc3 Bc8 as pretas têm uma grande vantagem.'],
  c12: [`${B} 8 Nf3 Bg7 9 h4 O-O 10 h5 Nbd7 11 hxg6 hxg6 12 Bh6 Bxh6 13 Rxh6 Kg7 14 Qd2 Qa5 15 Rh1 Rh8`, 'h4', '8.Nf3 Bg7 9.h4!?', '⩱',
    'Com 8.Nf3 Bg7 9.h4!? as brancas querem abrir a coluna h antes de rocar. As pretas podem jogar 9...h5 com jogo perfeitamente bom, mas há pouco a temer da abertura da coluna h. Depois de 9...O-O 10.h5 Nbd7 11.hxg6 hxg6 12.Bh6 Bxh6 13.Rxh6 Kg7 14.Qd2 Qa5 15.Rh1 Rh8 16.Rxh8 Rxh8 17.O-O-O Ng4! as pretas ficam melhor (análise de Fedorowicz).'],
}

const notas = [
  // Coluna 7 (e o tronco)
  ['c7', 'b', 'b', '(b)', '11... Ng4 12 Qc2 Qa5 13 Rfc1 Rfb8 14 Bd2 Nge5 15 Nxe5 Nxe5 16 b3 c4 17 h3', { a: '⩲', r: 'Gavrikov–Popov, Berlim Ocidental 1989', c: '11...Ng4?! 12.Qc2 Qa5 13.Rfc1 Rfb8 14.Bd2 Nge5 15.Nxe5 Nxe5 16.b3 c4 17.h3 é um pouco melhor para as brancas.' }],
  ['c7', 'c', 'c', '(c)', '16 Nxe5 Nxe5 17 a4 Rb7 18 Kh2 Qb8', { a: '=', r: 'Obukhov–Versinin, Oryol 1997', c: '16.Nxe5 Nxe5 17.a4 Rb7 18.Kh2 Qb8, com alguma pressão na ala da dama pelo peão.' }],
  // Coluna 8
  ['c8', 'e', 'e', '(e)', '12 e4 Nfd7 13 Qc2 Nc4 14 Bf1 Nde5 15 Nxe5 Nxe5 16 Kg2 Bxf1+', { a: '=', r: 'Korenek–Taborsky, Praga 2005', c: '12.e4 Nfd7 13.Qc2 Nc4 14.Bf1 Nde5 15.Nxe5 Nxe5 16.Kg2 Bxf1+ é mais ou menos igual.' }],
  ['c8', 'f', 'f', '(f)', '16 e4 Nfd7 17 a3 Ba6 18 Qc2 Nc4 19 b4 cxb4 20 axb4 Nce5 21 Nxe5 Nxe5 22 b5 Bb7 23 Ne2 Qc8', { a: '=', r: 'Baburin–Rogers, 4NCL 2000', c: '16.e4 Nfd7 17.a3 Ba6 18.Qc2 Nc4 19.b4 cxb4 20.axb4 Nce5 21.Nxe5 Nxe5 22.b5 Bb7 23.Ne2 Qc8! é igual.' }],
  // Coluna 9
  ['c9', 'g', 'g', '(g)', '11... Nb6 12 b3 Bc8 13 Nf4 Bf5 14 e4 Bg4', { a: '=', c: '11...Nb6!? 12.b3 Bc8 13.Nf4 Bf5 14.e4 Bg4 é provocativo, mas provavelmente bom para as pretas.' }],
  // Coluna 10
  ['c10', 'i', 'i', '(i)', '16 Qh4 Nb5 17 Qxe7 Re8 18 Qh4 Nd4', { a: '∞', r: 'Koneru–Neelotpal, Índia 2003', c: '16.Qh4 Nb5 17.Qxe7 Re8 18.Qh4 Nd4, com compensação pelos dois peões.' }],
  // Coluna 11
  ['c11', 'k', 'k', '(k)', '16 Kf1 Rb4 17 a3 Nxe4 18 Nxe4 Rc4 19 Nc3 Bc8', { a: '−+', r: 'Pohlers–Molinaroli, Alemanha 1995', c: '16.Kf1 Rb4 17.a3 Nxe4 18.Nxe4 Rc4 19.Nc3 Bc8, com grande vantagem para as pretas.' }],
  // Coluna 12
  ['c12', 'l', 'l', '(l)', '9... h5', { a: '=', c: 'As pretas podem jogar 9...h5 com jogo perfeitamente bom, mas há pouco a temer da abertura da coluna h.' }],
  ['c12', 'm', 'm', '(m)', '16 Rxh8 Rxh8 17 O-O-O Ng4', { a: '⩱', c: '16.Rxh8 Rxh8 17.O-O-O Ng4! e as pretas ficam melhor (análise de Fedorowicz).' }],
]

const capitulo = {
  id: 'benko-b',
  arquivo: 'benko-b',
  nome: 'Gambito Benko — Variante do Fianqueto',
  fonte: 'Modern Chess Openings — Benko Gambit, Kingside Fianchetto by White (pp. 667–668), colunas 7–12',
  base: '1. d4 Nf6 2. c4 c5 3. d5 b5 4. cxb5 a6 5. bxa6 g6 6. Nc3 Bxa6 7. g3 d6',
  corPadrao: 'b',
  ordem: 667,
  grupos: [
    { id: 'nf3', nome: '8.Bg2 Bg7 9.Nf3', colunas: [7, 8] },
    { id: 'nh3', nome: '9.Nh3', colunas: [9, 10, 11] },
    { id: 'h4', nome: '8.Nf3 Bg7 9.h4!?', colunas: [12] },
  ],
}

module.exports = { capitulo, colunas, notas }
