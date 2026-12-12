// Transcrição do MCO 15ª ed. — Defesa Grünfeld, Variante das Trocas 7.Bc4 (pp. 634–635), colunas 1–6.
// Gerar: node scripts/mco/gerar.cjs grunfeld-a
// Formato: ver gambito-do-rei.cjs. Dicas em grunfeld-a-dicas.cjs.
//
// Nenhuma coluna traz avaliação no fim; cada uma usa a da nota que a continua:
// 1 (c) ⩲, 2 (f) ∓, 3 (i) =, 4 (l) ∞, 5 (n) =, 6 (r) ∞.
// Avaliações tiradas do texto: (a) "claramente por cima" ±; (b) "deu vantagem às brancas" ⩲;
// (c) "chances um pouco melhores" ⩲; (e) A "bom para as pretas" ∓, B "posição sólida" =; (f) "vantagem nítida" ∓
// e "posição ganha" −+; (i) "bom jogo para as pretas" =; (l) "mais ou menos igual" = e "iniciativa pelo peão" ∞;
// (q) B "favoreceu as pretas" ∓; (r) "chances para os dois lados" ∞. Sinais conferidos com zoom: (h) ⩲, (k) ±.
// Errata: (b) o livro pula o 13º lance ("12 cxd4 Qe7 14 Qd3 Re8 15 Bh6"); renumerado para 13.Qd3 Re8 14.Bh6.
// (e) B cortada em 14...h5: o livro segue com "15 Qd2", mas o bispo branco já está em d2 (a casa da dama é incerta).
// As notas (d), (j), (m), (o) e (p) só têm texto e foram para os resumos das colunas 2, 4, 5 e 6.

const B = '1 d4 Nf6 2 c4 g6 3 Nc3 d5 4 cxd5 Nxd5 5 e4 Nxc3 6 bxc3 Bg7 7 Bc4 O-O 8 Ne2'
const C = `${B} c5 9 O-O Nc6 10 Be3`
const D = `${C} cxd4 11 cxd4 Bg4 12 f3 Na5 13 Bd3 Be6`

const colunas = {
  c01: [`${B} Nc6 9 O-O b6 10 Bg5 Na5 11 Bd3 c5 12 Rc1 cxd4 13 cxd4 Bb7 14 Qa4 Qd6 15 Bd2 Rfc8`, 'nc6', '8...Nc6', '⩲',
    'Na Grünfeld as pretas entregam o centro às brancas para atacá-lo de longe, com o bispo de g7 e ...c5. Na Variante das Trocas as brancas montam o centro clássico com e4 e d4, e com 7.Bc4 e 8.Ne2 garantem que o cavalo não fique cravado e que os peões se mantenham. Com 8...Nc6 9.O-O b6 10.Bg5 Na5 11.Bd3 c5 as pretas pressionam d4; depois de 12.Rc1 cxd4 13.cxd4 Bb7 14.Qa4 Qd6 15.Bd2 Rfc8 16.Bb4 Qd8 17.d5 as brancas ficam com chances um pouco melhores.'],
  c02: [`${B} c5 9 Be3 Nc6 10 Rc1 cxd4 11 cxd4 Qa5+ 12 Kf1 Qa3 13 Qd2 Rd8 14 d5 Ne5 15 Bb5 b6`, 'be3', '9.Be3 Nc6 10.Rc1', '∓',
    'Com 9.Be3 e 10.Rc1 a torre sai da diagonal do bispo de g7 antes de o centro se abrir. Depois de 10...cxd4 11.cxd4 Qa5+ o 12.Kf1 é o lance mais difícil de enfrentar, mas não o melhor: 12...Qa3! 13.Qd2 Rd8 14.d5 Ne5 15.Bb5 b6 deixa as pretas com vantagem nítida.'],
  c03: [`${D} 14 d5 Bxa1 15 Qxa1 f6`, 'oo', '14.d5 (sacrifício de qualidade)', '=',
    'Com 9.O-O Nc6 10.Be3 cxd4 11.cxd4 Bg4 12.f3 Na5 13.Bd3 Be6 as pretas atacam d4 e c4. O 14.d5 entrega a torre de a1 (sacrifício de qualidade) para ganhar tempo e atacar com o bispo das casas escuras. Durante muitos anos foi a continuação mais popular, mas as pretas acharam boas defesas: 14...Bxa1 15.Qxa1 f6 16.Rb1 Bf7 17.Bh6 Qd6 dá bom jogo às pretas.'],
  c04: [`${D} 14 Rc1 Bxa2 15 Qa4 Bb3`, 'oo', '14.Rc1 (sacrifício de peão)', '∞',
    'Com 14.Rc1 as brancas sacrificam o peão de a2 para ganhar espaço e tempo e manter a iniciativa. Depois de 14...Bxa2 15.Qa4 Bb3 16.Qb4 b6 17.Bg5 f6 18.Bh4 Qd6 19.Qxd6 exd6 20.d5 as brancas têm iniciativa pelo peão.'],
  c05: [`${D} 14 Qa4 a6 15 d5 b5`, 'oo', '14.Qa4', '=',
    'Com 14.Qa4 as brancas seguem um plano menos comum para sacrificar a qualidade, mas a posição preta continua sólida. Depois de 14...a6! 15.d5 b5 16.Qb4 Bxa1 17.Rxa1 Bd7 18.Qd4 a partida fica igual.'],
  c06: [`${C} Bg4 11 f3 Na5 12 Bxf7+ Rxf7 13 fxg4 Rxf1+ 14 Kxf1 Qd6 15 e5 Qd5`, 'oo', '10...Bg4 (Karpov 12.Bxf7+)', '∞',
    'Com 10...Bg4!? as pretas adiam a troca em d4, o que lhes dá outras opções. O 12.Bxf7+ ganha um peão; a linha ficou popular depois do Mundial de 1987, em que Karpov a jogou várias vezes contra Kasparov, com bons resultados, mas depois as pretas acharam continuações satisfatórias. Depois de 12...Rxf7 13.fxg4 Rxf1+ 14.Kxf1 Qd6 15.e5 Qd5 16.g5 Qe4 a posição é aguda, com chances para os dois lados.'],
}

const notas = [
  // Coluna 1 (e o tronco)
  ['c01', 'a', 'a', '(a)', '5... Nb6 6 Be3 Bg7 7 h3 O-O 8 Nf3', { a: '±', c: '5...Nb6?! é claramente inferior, porque as pretas têm problemas para atacar os peões centrais brancos. Depois de 6.Be3 Bg7 7.h3! O-O 8.Nf3 as brancas ficam claramente por cima.' }],
  ['c01', 'b', 'b', '(b)', '8... b6 9 h4 e5 10 h5 exd4 11 hxg6 hxg6 12 cxd4 Qe7 13 Qd3 Re8 14 Bh6', { a: '⩲', r: 'Cheparinov–A. Petrosian, Dresden 2007', c: 'Contra 8...b6 o agudo 9.h4!? e5 10.h5 exd4 11.hxg6 hxg6 12.cxd4 Qe7 13.Qd3 Re8 14.Bh6 deu vantagem às brancas.' }],
  ['c01', 'c', 'c', '(c)', '16 Bb4 Qd8 17 d5 e6 18 Bxa5 bxa5 19 Qb3', { a: '⩲', r: 'Gligorić–Uhlmann, Sarajevo 1969', c: '16.Bb4 Qd8 17.d5 e6 18.Bxa5 bxa5 19.Qb3 dá às brancas chances um pouco melhores.' }],
  // Coluna 2
  ['c02', 'e-A', 'e', '(e) A', '12 Qd2 Qxd2+ 13 Kxd2 Rd8', { a: '∓', c: '12.Kf1 é o lance mais difícil de enfrentar, mas não o melhor. 12.Qd2? Qxd2+ 13.Kxd2 Rd8 é bom para as pretas.' }],
  ['c02', 'e-B', 'e', '(e) B', '12 Bd2 Qa3 13 Rc3 Qd6 14 h4 h5', { a: '=', r: 'Eisness–Predojević, Pula 2005', c: 'A continuação mais segura é 12.Bd2 Qa3! 13.Rc3 Qd6 14.h4 h5, e depois de ...e5, ...Na5 e ...b6 a posição preta continua sólida.' }],
  ['c02', 'f', 'f', '(f)', '16 f4 Ng4 17 Bd4 e5 18 Bb2 Qxa2 19 Ra1 Qb3 20 Bc6 Rb8 21 Rxa7 Ne3+ 22 Kf2 Nc4', { a: '−+', r: 'Ftáčnik–I. Gurevich, Biel 1993', c: 'As pretas têm vantagem nítida. A partida seguiu 16.f4?! Ng4 17.Bd4 e5! 18.Bb2 Qxa2 19.Ra1 Qb3 20.Bc6 Rb8 21.Rxa7 Ne3+ 22.Kf2 Nc4, com posição ganha para as pretas.' }],
  // Coluna 3
  ['c03', 'g', 'g', '(g)', '13 Bd5 Bd7 14 Rb1 a6 15 Bxb7 Ra7 16 Bd5 Bb5 17 a4 Bxe2 18 Qxe2 e6 19 Bc4 Bxd4 20 Rfd1 Bxe3+ 21 Qxe3 Rd7', { a: '=', r: 'Beliavsky–Mikhalchishin, Memorial Vidmar 2001', c: '13.Bd5 Bd7 14.Rb1 a6 15.Bxb7 Ra7 16.Bd5 Bb5 17.a4 Bxe2 18.Qxe2 e6 19.Bc4 Bxd4 20.Rfd1 Bxe3+ 21.Qxe3 Rd7 leva à igualdade.' }],
  ['c03', 'h', 'h', '(h)', '13... Bd7 14 Qd2 Rc8 15 Rac1 Rxc1 16 Rxc1 b5 17 Nc3', { a: '⩲', r: 'Guseva–Zhang, Mundial Sub-20 2005', c: '13...Bd7?! é passivo demais: 14.Qd2 Rc8 15.Rac1 Rxc1 16.Rxc1 b5 17.Nc3 é um pouco melhor para as brancas.' }],
  ['c03', 'i', 'i', '(i)', '16 Rb1 Bf7 17 Bh6 Qd6', { a: '=', c: '16.Rb1 Bf7 17.Bh6 Qd6 dá bom jogo às pretas. Durante muitos anos este sacrifício de qualidade foi a continuação mais popular das brancas, mas nos últimos anos as pretas acharam boas ideias de defesa.' }],
  // Coluna 4
  ['c04', 'k', 'k', '(k)', '14... b6 15 d5 Bd7 16 Nd4', { a: '±', r: 'Dubinka–Löffler, České Budějovice 1995', c: 'Se as pretas recusam a oferta, as brancas ficam claramente por cima: 14...b6 15.d5 Bd7 16.Nd4.' }],
  ['c04', 'l', 'l', '(l)', '15... Be6 16 d5 Bd7 17 Qb4 e6 18 Nc3 exd5 19 Nxd5 Be6', { a: '=', r: 'Yusupov–Leko, Olimpíada de Istambul 2000', c: 'Também serve 15...Be6 16.d5 Bd7 17.Qb4 e6 18.Nc3 exd5 19.Nxd5 Be6, mais ou menos igual.' }],
  ['c04-l', '1', 'l', '(l) 16.Qb4', '16 Qb4 b6 17 Bg5 f6 18 Bh4 Qd6 19 Qxd6 exd6 20 d5 Rac8 21 Nd4 Bh6', { a: '∞', r: 'Yusupov–Ruck, Campeonato Europeu 2001', c: 'Depois de 15...Bb3 16.Qb4 b6 17.Bg5 f6 18.Bh4 Qd6 19.Qxd6 exd6 20.d5 Rac8 21.Nd4 Bh6 as brancas têm iniciativa pelo peão.' }],
  // Coluna 5
  ['c05', 'n', 'n', '(n)', '16 Qb4 Bxa1 17 Rxa1 Bd7 18 Qd4 Rc8 19 Bh6 f6 20 Bxf8 Kxf8', { a: '=', r: 'Piket–van Wely, Campeonato Holandês 2000', c: '16.Qb4 Bxa1 17.Rxa1 Bd7 18.Qd4 Rc8 19.Bh6 f6 20.Bxf8 Kxf8 leva à igualdade.' }],
  // Coluna 6
  ['c06', 'q-A', 'q', '(q) A', '14... cxd4 15 cxd4 e5 16 Kg1 exd4 17 Bxd4 Rc8 18 Bxg7 Kxg7 19 Nf4 Qxd1+ 20 Rxd1 Kf6', { a: '=', r: 'Onischuk–Carlsen, Wijk aan Zee B 2005', c: '14...cxd4 15.cxd4 e5 16.Kg1 exd4 17.Bxd4 Rc8 18.Bxg7 Kxg7 19.Nf4 Qxd1+ 20.Rxd1 Kf6 leva à igualdade.' }],
  ['c06', 'q-B', 'q', '(q) B', '14... Qd7 15 h3 Nc4 16 Bf2 cxd4 17 cxd4 e5 18 Qb3 Qf7 19 Kg1 Rf8 20 Kh1 Nd2', { a: '∓', r: 'van Wely–Dreev, Dordrecht 2004', c: '14...Qd7 15.h3!? (15.g5 é mais ou menos igual) 15...Nc4 16.Bf2 cxd4 17.cxd4 e5 18.Qb3 Qf7 19.Kg1 Rf8 20.Kh1 Nd2 favoreceu as pretas.' }],
  ['c06-q-B', '1', 'q', '(q) B 15.g5', '15 g5', { a: '=', c: '15.g5 é mais ou menos igual.' }],
  ['c06', 'r', 'r', '(r)', '16 g5 Qe4 17 Bf2 Rf8 18 Ng1 Nc4 19 Nf3 Ne3+ 20 Bxe3 Qxe3 21 Qb3+ Kh8 22 Re1 Qxg5 23 Qxb7 Qd2', { a: '∞', r: 'Onischuk–Grischuk, Poikovsky 2005', c: '16.g5 Qe4 17.Bf2 Rf8 18.Ng1 Nc4 19.Nf3 Ne3+ 20.Bxe3 Qxe3 21.Qb3+ Kh8 22.Re1 Qxg5 23.Qxb7 Qd2: posição aguda, com chances para os dois lados.' }],
]

const capitulo = {
  id: 'grunfeld-a',
  arquivo: 'grunfeld-a',
  nome: 'Grünfeld — Trocas, 7.Bc4',
  fonte: 'Modern Chess Openings — Grünfeld Defense (pp. 634–635), colunas 1–6',
  base: '1. d4 Nf6 2. c4 g6 3. Nc3 d5',
  corPadrao: 'b',
  ordem: 634,
  grupos: [
    { id: 'nc6', nome: '8...Nc6', colunas: [1] },
    { id: 'be3', nome: '8...c5 9.Be3', colunas: [2] },
    { id: 'oo', nome: '8...c5 9.O-O', colunas: [3, 4, 5, 6] },
  ],
}

module.exports = { capitulo, colunas, notas }
