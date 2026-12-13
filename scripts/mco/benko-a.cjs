// Transcrição do MCO 15ª ed. — Gambito Benko, gambito aceito 4.cxb5 a6 5.bxa6 g6 (pp. 665–666), colunas 1–6.
// Gerar: node scripts/mco/gerar.cjs benko-a
// Formato: ver gambito-do-rei.cjs. Dicas em benko-a-dicas.cjs.
//
// A tabela não traz avaliações; as colunas usam a da nota que as continua: 1 (d) "jogo excelente para as pretas" ∓,
// 2 (j) "chances razoáveis para as pretas" =, 3 (l) "jogo razoável pelo peão" =, 4 (o) =, 5 (r) "ataque perigoso" ±,
// 6 (v) "bom jogo para as pretas" =.
// Avaliações tiradas do texto: (a) "contrajogo pequeno demais pelo peão" ⩲; (c) "ganha" −+; (d) 15.Qxd5? "ganha" −+;
// (u) "bom para as pretas" ∓.
// Erratas:
// - colunas 5–6: a tabela dá "7 f4 g6" e, na coluna 5, "8 Nf3 Bg7". O 5...g6 já está no cabeçalho, e a coluna 6 roca
//   (9...O-O) sem o bispo ter saído de f8; a nota (r) usa ...dxe5. O coerente é 7...Bg7 e, na coluna 5, 8...d6.
// - (t): "9 Qd2 Bg7" → 9...d6, pela mesma razão (o bispo já está em g7; o 10...d6 da coluna 6 confirma).
// - (j): "19 Bxe5 Rxe5 20 Nb4" → 19.Bxe5 Bxe5 20.Rxe5 Nb4 (nenhuma torre preta alcança e5 e o cavalo branco de c3
//   não vai a b4; o cavalo preto de a6 vai).
// As notas (b), (f), (i), (m), (p) e (s) só têm texto e foram para os resumos; (e), (g) e (q) viraram notas curtas.

const B = '1 d4 Nf6 2 c4 c5 3 d5 b5 4 cxb5 a6 5 bxa6 g6'
const K = `${B} 6 Nc3 Bxa6 7 e4 Bxf1 8 Kxf1 d6`
const F = `${B} 6 Nc3 Bxa6 7 f4 Bg7 8 Nf3`

const colunas = {
  c1: [`${B} 6 b3 Bg7 7 Bb2 O-O 8 g3 Nxa6 9 Bg2 Bb7 10 Nh3 e6 11 Nf4 Nxd5 12 Bxg7 Kxg7 13 Nxd5 Bxd5`, '6b3', '6.b3?! (fianqueto duplo)', '∓',
    'O Gambito Benko é um sacrifício posicional de peão: as pretas tiram o peão c4 que apoia d5 e abrem as colunas a e b para pressionar a ala da dama, com desenvolvimento rápido e uma estrutura de peões mais compacta. A ordem 5...g6! é a mais precisa, porque às vezes as pretas querem recapturar em a6 com o cavalo. É o caso contra o fianqueto duplo 6.b3?!: depois de 6...Bg7 7.Bb2 O-O 8.g3 Nxa6! as pretas têm jogo excelente, e 9.Bg2 Bb7 10.Nh3 e6 11.Nf4 Nxd5 12.Bxg7 Kxg7 13.Nxd5 Bxd5 deixa as pretas melhor.'],
  c2: [`${K} 9 Nf3 Bg7 10 g3 O-O 11 Kg2 Qb6 12 h3 Na6 13 Re1 Nd7`, 'kxf1', '6.Nc3 Bxa6 7.e4 Bxf1 8.Kxf1', '=',
    'Com 6.Nc3 Bxa6 7.e4 Bxf1 8.Kxf1 as brancas abrem mão do roque ao permitir a troca do bispo em f1; o tempo ganho ajuda as pretas a igualar as chances. O rei branco vai para g2 depois de g3. Com 12.h3 as brancas ganham espaço e impedem que o cavalo preto vá a e5 via g4. Depois de 12...Na6 13.Re1 Nd7 as pretas pressionam a ala da dama com ...Qb7, ...c4 e as torres nas colunas abertas, e têm chances razoáveis.'],
  c3: [`${K} 9 Nf3 Bg7 10 g3 O-O 11 Kg2 Nbd7 12 h3 Ra6 13 Re1 Qa8`, 'kxf1', '11...Nbd7', '=',
    'Com 11...Nbd7 12.h3 Ra6 13.Re1 Qa8 as pretas combinam o jogo na ala da dama com pressão na diagonal a8–h1. Depois de 14.Re2 e6 15.Bf4 exd5 16.exd5 Rb8 17.Rc1 Ne8 18.Rcc2 Ndf6 19.Kh2 Nc7 as pretas têm jogo razoável pelo peão.'],
  c4: [`${K} 9 g4 Bg7 10 Kg2 O-O 11 g5 Nh5 12 Nge2 e5 13 h4 f6`, 'kxf1', '9.g4', '=',
    'Com 9.g4 o plano branco não é necessariamente expulsar o cavalo de f6, mas ganhar espaço na ala do rei. Depois de 9...Bg7 10.Kg2 O-O 11.g5 Nh5 12.Nge2 e5 13.h4 f6 14.Qd3 Ra7 15.Qh3 Raf7 o jogo fica igual.'],
  c5: [`${F} d6 9 e4 Bxf1 10 Rxf1 O-O 11 Kf2 Qb6 12 Kg1 Na6 13 Qe2 Rfb8`, 'f4', '7.f4 Bg7 8.Nf3 d6', '±',
    'Com 7.f4 as brancas jogam com grande ambição: ficam com o peão do gambito e ainda montam um grande centro de peões para um ataque rápido. Depois de 7...Bg7 8.Nf3 d6 (8.e4?! Bxf1 9.Kxf1 deixaria o rei mais exposto que na coluna 2) 9.e4 Bxf1 10.Rxf1 O-O 11.Kf2 Qb6 12.Kg1 Na6 13.Qe2 Rfb8 14.Kh1 Ne8 15.e5 Nec7 16.f5 dxe5 17.Nxe5 as brancas têm um ataque perigoso.'],
  c6: [`${F} Qa5 9 Bd2 O-O 10 e4 d6 11 Bxa6 Qxa6 12 Qe2 Nbd7 13 Qxa6 Rxa6`, 'f4', '8...Qa5!', '=',
    'O 8...Qa5! atrasa o avanço e4 e dá boas chances às pretas. Depois de 9.Bd2 O-O 10.e4 d6 11.Bxa6 Qxa6! 12.Qe2 Nbd7 13.Qxa6 Rxa6 14.O-O Rb8 15.b3 Ne8 16.Rfe1 Nc7 17.h3 Nb5 as pretas têm bom jogo no final.'],
}

const notas = [
  // Coluna 1 (e o tronco)
  ['c1', 'a', 'a', '(a)', '5... Bxa6 6 g3 d6 7 Bg2 g6 8 b3 Bg7 9 Bb2 O-O 10 Nh3 Nbd7 11 O-O Qb6 12 Bc3', { a: '⩲', r: 'Gheorghiu–Pavlović, Lugano 1983', c: 'A ordem 5...g6! é a mais precisa, porque às vezes as pretas querem recapturar em a6 com o cavalo, sobretudo contra o fianqueto duplo. Contra 5...Bxa6 6.g3 d6 7.Bg2 g6 8.b3! Bg7 9.Bb2 O-O 10.Nh3 Nbd7 11.O-O Qb6 12.Bc3! as pretas têm contrajogo pequeno demais pelo peão.' }],
  ['c1', 'c', 'c', '(c)', '10 e4 Qa5+ 11 Bc3 Nb4 12 Ne2 Qb5 13 a4 Nd3+ 14 Kf1 Qa6 15 Bf3 e6', { a: '∓', r: 'Nussbaumer–Claesen, Áustria 1993', c: '10.e4 Qa5+! 11.Bc3 Nb4! 12.Ne2 Qb5 13.a4 Nd3+ 14.Kf1 Qa6 15.Bf3 e6! é melhor para as pretas.' }],
  ['c1-c', '1', 'c', '(c) 12.a3', '12 a3 Nxe4 13 Bxe4 Bxc3+ 14 Nxc3 Nxd5', { a: '−+', c: '12.a3?! Nxe4 13.Bxe4 Bxc3+ 14.Nxc3 Nxd5 ganha.' }],
  ['c1', 'd', 'd', '(d)', '14 Bxd5 exd5 15 O-O d4 16 a3 h5 17 Qd3 h4 18 Nd2 hxg3 19 hxg3 Qg5', { a: '∓', r: 'Csom–Alburt, Nova York 1987', c: '14.Bxd5 exd5 15.O-O d4 16.a3 h5 17.Qd3 h4 18.Nd2 hxg3 19.hxg3 Qg5, com jogo excelente para as pretas.' }],
  ['c1-d', '1', 'd', '(d) 15.Qxd5', '15 Qxd5 Qf6', { a: '−+', c: '15.Qxd5? Qf6 ganha.' }],
  // Coluna 2
  ['c2', 'e', 'e', '(e)', '6 a7 Rxa7', { c: '6.a7?! Rxa7 só ajuda as pretas.' }],
  ['c2', 'g', 'g', '(g)', '7 Nf3', { c: '7.Nf3 é muito jogado, mas não tem importância própria: as brancas logo jogam e4, como na coluna, ou g3, como na Variante do Fianqueto (colunas 7–12).' }],
  ['c2', 'h', 'h', '(h)', '10 h3 Nbd7 11 Kg1 O-O 12 Kh2 Ne8 13 Re1 Qb6 14 Re2 Nc7 15 Bg5 Rfe8 16 Rc1 Qa6 17 Qd2 Bxc3 18 bxc3 f6 19 Bf4 Qc4', { a: '=', r: 'Krelling–Milov, Dotzheim 2002', c: '10.h3 Nbd7 11.Kg1 O-O 12.Kh2 Ne8 13.Re1 Qb6 14.Re2 Nc7 15.Bg5 Rfe8 16.Rc1 Qa6 17.Qd2 Bxc3 18.bxc3 f6 19.Bf4 Qc4 é igual.' }],
  ['c2', 'j', 'j', '(j)', '14 Re2 Qb7 15 Bf4 c4 16 Qd2 Rfb8 17 e5 dxe5 18 Nxe5 Nxe5 19 Bxe5 Bxe5 20 Rxe5 Nb4', { a: '=', r: 'Kaidanov–Bradford, Las Vegas 1995', c: '14.Re2 Qb7 15.Bf4 c4 16.Qd2 Rfb8 17.e5 dxe5 18.Nxe5 Nxe5 19.Bxe5 Bxe5 20.Rxe5 Nb4, com chances razoáveis para as pretas. (O livro imprime "19 Bxe5 Rxe5 20 Nb4".)' }],
  // Coluna 3
  ['c3', 'k', 'k', '(k)', '12... Qa5 13 Qc2 Nb6 14 Rb1 Na4 15 Nd1 Nb6 16 a3 Rfb8 17 Re1 Nfd7 18 Bd2 Qa4 19 Qxa4 Nxa4', { a: '=', r: 'Chernikov–Tolstikh, České Budějovice 1995', c: '12...Qa5 13.Qc2 Nb6 14.Rb1 Na4! 15.Nd1 Nb6 16.a3 Rfb8 17.Re1 Nfd7 18.Bd2 Qa4 19.Qxa4 Nxa4 é igual.' }],
  ['c3', 'l', 'l', '(l)', '14 Re2 e6 15 Bf4 exd5 16 exd5 Rb8 17 Rc1 Ne8 18 Rcc2 Ndf6 19 Kh2 Nc7', { a: '=', r: 'Bernasek–Guidarelli, Torneio "Amizade" 2002', c: 'As pretas combinam o jogo na ala da dama com pressão na diagonal a8–h1. Depois de 14.Re2 e6 15.Bf4 exd5 16.exd5 Rb8 17.Rc1 Ne8 18.Rcc2 Ndf6 19.Kh2 Nc7 as pretas tinham jogo razoável pelo peão.' }],
  // Coluna 4
  ['c4', 'n', 'n', '(n)', '9... Qc8 10 h3 Bg7 11 Kg2 O-O 12 Nge2 Na6 13 Be3', { a: '⩲', r: 'Seirawan–D. Gurevich, Campeonato dos EUA 1987', c: '9...Qc8 10.h3 Bg7 11.Kg2 O-O 12.Nge2 Na6 13.Be3 é um pouco melhor para as brancas.' }],
  ['c4', 'o', 'o', '(o)', '14 Qd3 Ra7 15 Qh3 Raf7', { a: '=', r: 'Vlasenko–Solozhenkin, Memorial Chigorin 2005', c: '14.Qd3 Ra7 15.Qh3 Raf7 é igual.' }],
  // Coluna 5
  ['c5', 'q', 'q', '(q)', '8 e4 Bxf1 9 Kxf1', { c: 'Não 8.e4?! Bxf1 9.Kxf1, porque o rei branco ficaria mais exposto que na coluna 2.' }],
  ['c5', 'r', 'r', '(r)', '14 Kh1 Ne8 15 e5 Nec7 16 f5 dxe5 17 Nxe5', { a: '±', r: 'Ellers–Klemper, Aberto de Dortmund 1993', c: '14.Kh1 Ne8 15.e5 Nec7 16.f5 dxe5 17.Nxe5 e as brancas têm um ataque perigoso.' }],
  // Coluna 6
  ['c6', 't', 't', '(t)', '9 Qd2 d6 10 e4 Bxf1 11 Rxf1 O-O 12 Kf2 Qxc3 13 bxc3 Nxe4+ 14 Ke2 Nxd2 15 Kxd2 Nd7 16 Kc2 Nb6', { a: '∓', r: 'Gurdez–Wilder, França 1989', c: '9.Qd2 d6 10.e4 Bxf1 11.Rxf1 O-O 12.Kf2 Qxc3! 13.bxc3 Nxe4+ 14.Ke2 Nxd2 15.Kxd2 Nd7 16.Kc2 Nb6 é melhor para as pretas. (O livro imprime "9 Qd2 Bg7", mas o bispo já está em g7.)' }],
  ['c6', 'u', 'u', '(u)', '12 Kf2 Nbd7 13 Re1 Qb6 14 b3 c4+', { a: '∓', c: '12.Kf2 Nbd7 13.Re1 Qb6 14.b3 c4+ é bom para as pretas.' }],
  ['c6', 'v', 'v', '(v)', '14 O-O Rb8 15 b3 Ne8 16 Rfe1 Nc7 17 h3 Nb5', { a: '=', r: 'Mancini–LeConte, Liga Francesa 2002', c: '14.O-O Rb8 15.b3 Ne8 16.Rfe1 Nc7 17.h3, e agora 17...Nb5 dá bom jogo às pretas.' }],
  ['c6-v', '1', 'v', '(v) 14.O-O-O', '14 O-O-O Ng4', { c: '14.O-O-O Ng4!.' }],
]

const capitulo = {
  id: 'benko-a',
  arquivo: 'benko-a',
  nome: 'Gambito Benko — Gambito aceito',
  fonte: 'Modern Chess Openings — Benko Gambit, 4 cxb5 a6 5 bxa6 g6 (pp. 665–666), colunas 1–6',
  base: '1. d4 Nf6 2. c4 c5 3. d5 b5 4. cxb5 a6 5. bxa6 g6',
  corPadrao: 'b',
  ordem: 665,
  grupos: [
    { id: '6b3', nome: '6.b3 (fianqueto duplo)', colunas: [1] },
    { id: 'kxf1', nome: '6.Nc3 Bxa6 7.e4 Bxf1 8.Kxf1', colunas: [2, 3, 4] },
    { id: 'f4', nome: '7.f4', colunas: [5, 6] },
  ],
}

module.exports = { capitulo, colunas, notas }
