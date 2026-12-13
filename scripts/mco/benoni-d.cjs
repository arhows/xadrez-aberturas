// Transcrição do MCO 15ª ed. — Defesa Benoni, Ataque dos Quatro Peões e Variante Taimanov (pp. 659–660), colunas 19–24.
// Gerar: node scripts/mco/gerar.cjs benoni-d
// Formato: ver gambito-do-rei.cjs. Dicas em benoni-d-dicas.cjs.
//
// Avaliações das colunas: 24 traz ⩲ na tabela; as outras usam a da nota que as continua: 19 (e) ∓, 20 (i) =,
// 21 (l) =, 22 (n) ±, 23 (r) ±.
// Avaliações tiradas do texto: (d) as brancas abandonaram −+; (o) "as pretas estão bem" =; (t) "acaba com o
// contrajogo das pretas" ⩲.
// Sinais conferidos com zoom: (b) ⩲, (c) ⩲, (m) ±, (n) ±, (p) ± e ±, (q) ⩲, (r) ±, (s) ⩲, (t) 10...Qe7 ⩲, col. 24 ⩲.
// A coluna 24 é Schiffer–Nunn, Amsterdã 1976.

const B = '1 d4 Nf6 2 c4 c5 3 d5 e6 4 Nc3 exd5 5 cxd5 d6 6 e4 g6 7 f4 Bg7'
const Q = `${B} 8 Nf3 O-O 9 Be2`
const T = `${B} 8 Bb5+ Nfd7`

const colunas = {
  c19: [`${Q} Re8 10 e5 dxe5 11 fxe5 Ng4 12 Bg5 Qb6 13 O-O Nxe5 14 d6 Qxb2`, 'quatro', '8.Nf3 O-O 9.Be2 Re8 10.e5', '∓',
    'O Ataque dos Quatro Peões: as brancas montam um grande centro de peões, e as pretas precisam atacá-lo ou contê-lo, senão ficam em apuros. Com 9...Re8 as pretas pressionam e4. O 10.e5 é a tentativa mais direta, mas depois de 10...dxe5 11.fxe5 Ng4 12.Bg5 Qb6 13.O-O Nxe5 14.d6 Qxb2 15.Nd5 Bf5! 16.Ne7+ Rxe7 17.dxe7 Nbc6 18.Rc1 Re8 as pretas ficam melhor.'],
  c20: [`${Q} Re8 10 Nd2 Nbd7 11 O-O c4 12 Kh1 Nc5 13 e5 dxe5 14 fxe5 Rxe5`, 'quatro', '10.Nd2', '=',
    'Com 10.Nd2 as brancas protegem e4 e preparam Nxc4. Depois de 10...Nbd7 11.O-O c4 12.Kh1 Nc5 13.e5 dxe5 14.fxe5 Rxe5 15.Nxc4 Re8 16.Bg5 h6 17.Bxf6 Bxf6 18.d6 Bxc3 19.bxc3 Bf5 o jogo fica igual.'],
  c21: [`${Q} Bg4 10 O-O Nbd7 11 h3 Bxf3 12 Bxf3 Re8 13 Re1 Qa5 14 Be3 b5`, 'quatro', '9...Bg4', '=',
    'Com 9...Bg4 as pretas trocam o bispo pelo cavalo que apoia e5. Depois de 10.O-O Nbd7 11.h3 Bxf3 12.Bxf3 Re8 13.Re1 Qa5 14.Be3 b5 15.a3 Nb6 16.Bf2 Nc4 17.Qc2 Nd7 o jogo fica igual.'],
  c22: [`${Q} b5 10 e5 dxe5 11 fxe5 Ng4 12 Bg5 Qb6 13 O-O c4+ 14 Kh1 Nf2+`, 'quatro', '9...b5?!', '±',
    'O 9...b5?! é um gambito arriscado. Depois de 10.e5 dxe5 11.fxe5 Ng4 12.Bg5 Qb6 13.O-O c4+ 14.Kh1 Nf2+ 15.Rxf2 Qxf2 16.Nxb5 Qc5 17.Nd6 Qc7 18.Nxc4 as brancas ficam bem melhor.'],
  c23: [`${T} 9 a4 O-O 10 Nf3 Na6 11 O-O Nc7 12 Bc4 Nb6 13 Ba2 Bg4 14 h3 Bxf3`, 'taimanov', '8.Bb5+ Nfd7 9.a4', '±',
    'A Variante Taimanov, 8.Bb5+!, é a mais difícil de enfrentar: na teoria as pretas não conseguem igualar e precisam buscar complicações. Por isso muitos jogadores chegam à Benoni pela ordem 1.d4 Nf6 2.c4 e6 3.Nf3 c5 4.d5 exd5 5.cxd5 d6, que a evita. Depois de 8...Nfd7 9.a4 O-O 10.Nf3 Na6 11.O-O Nc7 12.Bc4! Nb6 13.Ba2 Bg4 14.h3 Bxf3 15.Qxf3 Nd7 16.e5! dxe5 17.f5 Ne8 18.Ne4 as brancas ficam bem melhor.'],
  c24: [`${T} 9 Bd3 O-O 10 Nf3 Na6 11 O-O Rb8 12 Be3 Nf6 13 h3 Nc7 14 a4`, 'taimanov', '9.Bd3', '⩲',
    'Com 9.Bd3 o bispo recua e protege e4. Depois de 9...O-O 10.Nf3 Na6 11.O-O Rb8 12.Be3 Nf6 13.h3 Nc7 14.a4 as brancas ficam um pouco melhor (Schiffer–Nunn, Amsterdã 1976).'],
}

const notas = [
  // Coluna 19 (e o tronco)
  ['c19', 'a', 'a', '(a)', '9 Bd3 Bg4 10 O-O a6 11 a4 Nbd7 12 Kh1 Rb8 13 Qb3 Bxf3 14 Rxf3 Re8', { a: '=', r: 'Jaroslav–Martin, Praga 1995', c: '9.Bd3 Bg4 10.O-O a6 11.a4 Nbd7 12.Kh1 Rb8 13.Qb3 Bxf3 14.Rxf3 Re8 é igual.' }],
  ['c19', 'b', 'b', '(b)', '12 e6 fxe6 13 Bg5 Nf6 14 d6 h6 15 Bxf6 Qxf6 16 Nb5', { a: '⩲', r: 'Jobava–Bologan, Olimpíada de Turim 2006', c: '12.e6 fxe6 13.Bg5 Nf6 (ou 13...Qb6!?) 14.d6 h6 15.Bxf6 Qxf6 (15...Bxf6 talvez seja melhor) 16.Nb5 é um pouco melhor para as brancas.' }],
  ['c19-b', '1', 'b', '(b) 13...Qb6', '13... Qb6', { c: '13...Qb6!? é uma alternativa.' }],
  ['c19-b', '2', 'b', '(b) 15...Bxf6', '15... Bxf6', { c: '15...Bxf6 talvez seja melhor.' }],
  ['c19', 'c', 'c', '(c)', '12... f6 13 exf6 Bxf6 14 Qd2 Bxg5 15 Qxg5 Qxg5 16 Nxg5', { a: '⩲', r: 'Torres–Romero Holmes, Palma de Mallorca 1992', c: '12...f6 13.exf6 Bxf6 14.Qd2 Bxg5 15.Qxg5 Qxg5 16.Nxg5 é um pouco melhor para as brancas.' }],
  ['c19', 'd', 'd', '(d)', '14 Nxe5 Bxe5 15 Bc4 Qxb2 16 d6 Rf8 17 Bxf7+ Kg7', { a: '−+', r: 'Semkov–Marin, Berga 1990', c: '14.Nxe5?! Bxe5 15.Bc4 Qxb2! 16.d6 Rf8! 17.Bxf7+?! Kg7! e as brancas abandonaram.' }],
  ['c19', 'e', 'e', '(e)', '15 Nd5 Bf5 16 Ne7+ Rxe7 17 dxe7 Nbc6 18 Rc1 Re8', { a: '∓', r: 'Barsov–Marin, Budapeste 1990', c: '15.Nd5 Bf5! 16.Ne7+ Rxe7 17.dxe7 Nbc6 18.Rc1 Re8 é melhor para as pretas.' }],
  // Coluna 20
  ['c20', 'f', 'f', '(f)', '10... Na6 11 O-O Nc7 12 a4 Rb8 13 Kh1 a6 14 a5 Bd7 15 e5 dxe5 16 Nc4 Bb5 17 d6 Ne6 18 fxe5 Nd7', { a: '=', r: 'Vaiser–Ibragimov, Berna 1992', c: 'Também razoável é 10...Na6 11.O-O Nc7 12.a4 Rb8 13.Kh1 a6 14.a5 Bd7 15.e5 dxe5 16.Nc4 Bb5 17.d6 Ne6 18.fxe5 Nd7, igual.' }],
  ['c20-f', '1', 'f', '(f) 15.Bf3', '15 Bf3 Nb5', { a: '∓', c: '15.Bf3 Nb5 é melhor para as pretas.' }],
  ['c20', 'g-A', 'g', '(g) A', '12 Bxc4 Nc5', { a: '=', c: '12.Bxc4 Nc5 é igual.' }],
  ['c20', 'g-B', 'g', '(g) B', '12 Bf3 b5 13 Kh1 a6', { a: '∓', r: 'Pomar–Fischer, Havana 1966', c: '12.Bf3?! b5! 13.Kh1 a6 é melhor para as pretas.' }],
  ['c20', 'h', 'h', '(h)', '14 Nxc4 exf4 15 Bxf4 Nce4 16 Bf3 Nxc3 17 bxc3 Ne4 18 Qb3 b6 19 d6 Ba6 20 Bxe4 Rxe4', { a: '∓', r: 'Dlugy–Vaiser, Havana 1985', c: '14.Nxc4 exf4 15.Bxf4 Nce4 16.Bf3 Nxc3 17.bxc3 Ne4 18.Qb3 b6 19.d6 Ba6 20.Bxe4 Rxe4 é melhor para as pretas.' }],
  ['c20', 'i', 'i', '(i)', '15 Nxc4 Re8 16 Bg5 h6 17 Bxf6 Bxf6 18 d6 Bxc3 19 bxc3 Bf5', { a: '=', r: 'Tegubov–Grunfeld, Córsega (rápidas) 2003', c: '15.Nxc4 Re8 16.Bg5 h6 17.Bxf6 Bxf6 18.d6 Bxc3 19.bxc3 Bf5 é igual.' }],
  // Coluna 21
  ['c21', 'j', 'j', '(j)', '10 e5 Bxf3 11 Bxf3 dxe5 12 fxe5 Nfd7 13 e6 Ne5 14 O-O fxe6 15 Be3 Nxf3+ 16 Rxf3 Rxf3 17 Qxf3 exd5 18 Nxd5 Nc6', { a: '=', c: '10.e5 Bxf3 11.Bxf3 dxe5 12.fxe5 Nfd7 13.e6 Ne5 14.O-O fxe6 15.Be3 Nxf3+ 16.Rxf3 Rxf3 17.Qxf3 exd5 18.Nxd5 Nc6 é igual.' }],
  ['c21', 'k', 'k', '(k)', '11 a4 Re8 12 h3 Bxf3 13 Bxf3 c4 14 Be3 Qa5', { a: '=', r: 'Peev–Velimirović, Sófia 1972', c: '11.a4 Re8 12.h3 Bxf3 13.Bxf3 c4 14.Be3 Qa5 é igual.' }],
  ['c21', 'l', 'l', '(l)', '15 a3 Nb6 16 Bf2 Nc4 17 Qc2 Nd7', { a: '=', r: 'Cebalo–Mohr, Liga Croata 2003', c: '15.a3 Nb6 16.Bf2 Nc4 17.Qc2 Nd7 é igual.' }],
  // Coluna 22
  ['c22', 'm', 'm', '(m)', '12... f6 13 exf6 Bxf6 14 Qd2 Bf5 15 Nxb5 Nd7 16 O-O Qb6 17 Bc4 Nde5 18 Nxe5 Nxe5 19 d6+ Nxc4 20 Qd5+ Kg7 21 Bxf6+ Rxf6 22 Qxc4', { a: '±', r: 'Sosonko–Reshevsky, Holanda 1977', c: '12...f6 13.exf6 Bxf6 14.Qd2 Bf5 15.Nxb5 Nd7 16.O-O Qb6 17.Bc4 Nde5 18.Nxe5 Nxe5 19.d6+! Nxc4 20.Qd5+ Kg7 21.Bxf6+ Rxf6 22.Qxc4 é bom para as brancas.' }],
  ['c22', 'n', 'n', '(n)', '15 Rxf2 Qxf2 16 Nxb5 Qc5 17 Nd6 Qc7 18 Nxc4', { a: '±', r: 'Palao–Xu Yaping, Olimpíada de Istambul 2000', c: '15.Rxf2 Qxf2 16.Nxb5 Qc5 17.Nd6 Qc7 18.Nxc4 é bom para as brancas.' }],
  // Coluna 23
  ['c23', 'o', 'o', '(o)', '8 e5 Nfd7 9 Nb5 dxe5 10 Nd6+ Ke7 11 Nxc8+ Qxc8 12 Nf3 Re8 13 fxe5 Nxe5 14 Bb5 Nbd7 15 O-O Kf8 16 Nxe5 Rxe5 17 Bf4 c4', { a: '=', r: 'Janković–Simić, Mitropa Cup 2006', c: 'O 8.e5 Nfd7! 9.Nb5 dxe5 10.Nd6+ Ke7 11.Nxc8+ Qxc8 de Mikėnas é agudo e perigoso, mas depois de 12.Nf3 Re8 13.fxe5 Nxe5 14.Bb5 Nbd7 15.O-O Kf8 16.Nxe5 Rxe5 17.Bf4 c4! as pretas estão bem.' }],
  ['c23-o', '1', 'o', '(o) 12.d6+', '12 d6+ Kf8 13 Nf3 e4', { a: '∓', c: '12.d6+ Kf8 13.Nf3 e4 é melhor para as pretas.' }],
  ['c23', 'p', 'p', '(p)', '8... Nbd7 9 e5 dxe5 10 fxe5 Nh5 11 e6 Qh4+ 12 g3 Nxg3 13 hxg3 Qxh1 14 Be3 Bxc3+ 15 bxc3 a6 16 exd7+ Bxd7 17 Bxd7+ Kxd7 18 Qb3', { a: '±', r: 'I. Sokolov–Topalov, Wijk aan Zee 1996', c: 'As pretas se dão mal com 8...Nbd7?! 9.e5 dxe5 10.fxe5 Nh5 11.e6 Qh4+ 12.g3 Nxg3 13.hxg3 Qxh1 14.Be3 Bxc3+ 15.bxc3 a6 16.exd7+ Bxd7 17.Bxd7+ Kxd7 18.Qb3, bom para as brancas.' }],
  ['c23-p', '1', 'p', '(p) 18.Qf3', '18 Qf3', { a: '±', c: '18.Qf3 também é bom para as brancas.' }],
  ['c23', 'q', 'q', '(q)', '9... Qh4+ 10 g3 Qd8 11 Nf3 O-O 12 O-O a6 13 Bd3 Nf6 14 Kg2 Bg4 15 h3 Bxf3+ 16 Qxf3', { a: '⩲', r: 'Neuman–Šimáček, Aberto Tcheco 2006', c: 'As pretas provavelmente deviam tentar 9...Qh4+ 10.g3 Qd8 11.Nf3 O-O 12.O-O a6 13.Bd3 Nf6 14.Kg2 Bg4 15.h3 Bxf3+ 16.Qxf3, um pouco melhor para as brancas. Ao menos assim as pretas desenvolvem todas as peças.' }],
  ['c23', 'r', 'r', '(r)', '15 Qxf3 Nd7 16 e5 dxe5 17 f5 Ne8 18 Ne4', { a: '±', r: 'Jelen–Skembris, Cannes 1995', c: '15.Qxf3 Nd7 16.e5! dxe5 17.f5 Ne8 18.Ne4 é bom para as brancas.' }],
  // Coluna 24
  ['c24', 's', 's', '(s)', '9 Be2 O-O 10 Nf3 Na6 11 O-O Nc7 12 Nd2 Re8 13 Bf3 Rb8 14 a4', { a: '⩲', r: 'Hort–Bellon, Olimpíada de Manila 1992', c: 'As brancas também têm 9.Be2 O-O 10.Nf3 Na6 11.O-O Nc7 12.Nd2 Re8 13.Bf3 Rb8 14.a4, um pouco melhor para elas.' }],
  ['c24', 't', 't', '(t)', '9... Qh4+ 10 g3 Qd8 11 Nf3 O-O 12 O-O Re8 13 Kg2 a6 14 a4 Nf8 15 h3', { a: '⩲', r: 'Yrjölä–Santamaria, Olimpíada de Salônica 1984', c: '9...Qh4+ 10.g3 Qd8 11.Nf3 O-O 12.O-O Re8 13.Kg2 a6 14.a4 Nf8 15.h3 acaba com o contrajogo das pretas.' }],
  ['c24-t', '1', 't', '(t) 10...Qe7', '10... Qe7 11 Nf3', { a: '⩲', c: '10...Qe7 11.Nf3 é um pouco melhor para as brancas.' }],
]

const capitulo = {
  id: 'benoni-d',
  arquivo: 'benoni-d',
  nome: 'Benoni — Quatro Peões e Taimanov',
  fonte: "Modern Chess Openings — Benoni Defense, Four Pawns' Attack and Taimanov Variation (pp. 659–660), colunas 19–24",
  base: '1. d4 Nf6 2. c4 c5 3. d5 e6 4. Nc3 exd5 5. cxd5 d6 6. e4 g6 7. f4 Bg7',
  corPadrao: 'b',
  ordem: 659,
  grupos: [
    { id: 'quatro', nome: '8.Nf3 (Ataque dos Quatro Peões)', colunas: [19, 20, 21, 22] },
    { id: 'taimanov', nome: '8.Bb5+ (Variante Taimanov)', colunas: [23, 24] },
  ],
}

module.exports = { capitulo, colunas, notas }
