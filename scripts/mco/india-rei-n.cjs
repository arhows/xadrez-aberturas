// Transcrição do MCO 15ª ed. — Índia do Rei, 2.Nf3 g6 (pp. 626–627), colunas 79–84.
// Gerar: node scripts/mco/gerar.cjs india-rei-n
// Formato: ver gambito-do-rei.cjs. Dicas em india-rei-n-dicas.cjs.
//
// Só as colunas 83 e 84 trazem avaliação no fim (=); as outras usam a da nota que as continua:
// 79 (f) =, 80 (m) ⩲, 81 (p) =, 82 (u) =.
// Avaliações tiradas do texto: (a) "chances para os dois lados" ∞; (c) "bem para as pretas" =; (d) "razoável" =;
// (e) "jogo interessante" ∞; (f) "chances iguais" =; (i) B 7.g3 ⩲ e 6...Bxf6 =; (r) "dá ataque às brancas" ⩲;
// (y) A "as pretas ficam com leve vantagem" ⩱; (aa) "toma a iniciativa" ⩱.
// Sinais conferidos com zoom: (g), (l), (m) ⩲; (o) ⩱; (x) ⩲ e 19...a5 ⩱.
// Errata: (o) 9.a3 → 9.c3 (com 9.a3 o 10.cxb4 é impossível, e com 10.axb4 o 10...Ne4! deixaria a torre de a8
// indefesa; com 9.c3 a linha é legal e o Stockfish dá −0,07).
// As notas (b) ("5.Bg5 em vez de 5.e4 é o Sistema Smyslov: as brancas buscam um desenvolvimento lento, longe da
// teoria") e o fim da (aa) ("a coluna é Neu–Unzicker, Amsterdã 1954") foram para os resumos das colunas 79 e 84.

const B = '1 d4 Nf6 2 Nf3 g6'

const colunas = {
  c79: [`${B} 3 c4 Bg7 4 Nc3 O-O 5 Bg5 c5 6 d5 d6 7 e3 h6 8 Bh4 g5 9 Bg3 Nh5 10 Bd3 f5 11 O-O e5`, 'c4', '3.c4 (Smyslov)', '=',
    'Depois de 2.Nf3 g6 as brancas podem jogar 3.c4 e entrar nas linhas normais da Índia do Rei, ou escolher sistemas mais tranquilos. Com 4.Nc3 O-O 5.Bg5, o Sistema Smyslov, as brancas buscam um desenvolvimento lento e evitam muita teoria. Depois de 5...c5 6.d5 d6 7.e3 h6 8.Bh4 g5 9.Bg3 Nh5 10.Bd3 f5 11.O-O e5 12.dxe6 Bxe6 as chances são iguais.'],
  c80: [`${B} 3 Bg5 Bg7 4 c3 O-O 5 Nbd2 d6 6 e4 Nc6 7 Be2 e5 8 dxe5 dxe5 9 O-O Qe8 10 Qc2 h6 11 Bh4 Nh5`, 'bg5', '3.Bg5', '⩲',
    'Com 3.Bg5 as brancas jogam um Torre contra a Índia do Rei. Depois de 3...Bg7 4.c3 O-O 5.Nbd2 d6 6.e4 Nc6 7.Be2 e5 8.dxe5 dxe5 9.O-O Qe8 10.Qc2 h6 11.Bh4 Nh5 12.Rfe1 Nf4 13.Bf1 as brancas ficam um pouco melhor.'],
  c81: [`${B} 3 Bf4 Bg7 4 e3 O-O 5 h3 d5 6 Be2 c5 7 c3 Nc6 8 Nbd2 Nd7 9 O-O e5 10 dxe5 Ndxe5 11 Nxe5 Nxe5`, 'bf4', '3.Bf4', '=',
    'Com 3.Bf4 e 4.e3 as brancas montam um Sistema Londres; o 5.h3 guarda uma casa para o bispo. Depois de 5...d5 6.Be2 c5 7.c3 Nc6 8.Nbd2 Nd7 9.O-O e5 10.dxe5 Ndxe5 11.Nxe5 Nxe5 12.Nf3 a posição é igual.'],
  c82: [`${B} 3 Nc3 d5 4 Bf4 Bg7 5 e3 O-O 6 Be2 c5 7 Ne5 Nc6 8 O-O cxd4 9 exd4 Qb6 10 Nxc6 Qxc6 11 Re1 a6`, 'nc3', '3.Nc3 d5', '=',
    'Com 3.Nc3 as brancas convidam a um Veresov; as pretas respondem 3...d5. Depois de 4.Bf4 Bg7 5.e3 O-O 6.Be2 c5 7.Ne5 Nc6 8.O-O cxd4 9.exd4 Qb6! 10.Nxc6 Qxc6 11.Re1 a6 a posição é igual.'],
  c83: [`${B} 3 Nbd2 Bg7 4 e4 O-O 5 Bd3 d6 6 O-O Nh5 7 Re1 e5 8 c3 Nc6 9 dxe5 dxe5 10 Bf1 Be6 11 Bb5 Ne7`, 'nbd2', '3.Nbd2', '=',
    'Com 3.Nbd2 e 4.e4 as brancas montam um centro clássico sem c4. Depois de 4...O-O 5.Bd3 d6 6.O-O Nh5 7.Re1 e5 8.c3 Nc6 9.dxe5 dxe5 10.Bf1 Be6 11.Bb5 Ne7 a posição é igual.'],
  c84: [`${B} 3 c3 Bg7 4 Nbd2 d5 5 e3 O-O 6 Bd3 Nbd7 7 O-O c5 8 Re1 Qc7 9 e4 dxe4 10 Nxe4 Nxe4 11 Bxe4 cxd4`, 'c3', '3.c3', '=',
    'Com 3.c3 as brancas jogam um sistema sólido com Nbd2, e3 e Bd3. Depois de 3...Bg7 4.Nbd2 d5 5.e3 O-O 6.Bd3 Nbd7 7.O-O c5 8.Re1 Qc7 9.e4 dxe4 10.Nxe4 Nxe4 11.Bxe4 cxd4 a posição é igual (Neu–Unzicker, Amsterdã 1954).'],
}

const notas = [
  // Coluna 79
  ['c79', 'a', 'a', '(a)', '4... d6 5 Bg5 h6 6 Bh4 g5 7 Bg3 Nh5 8 e3 Nd7 9 Nd2 Nxg3 10 hxg3 c5', { a: '∞', r: 'Summerscale–Habibi, Scuol 2001', c: '4...d6 5.Bg5 h6 6.Bh4 g5 7.Bg3 Nh5 8.e3 Nd7 9.Nd2 Nxg3 10.hxg3 c5 dá chances para os dois lados.' }],
  ['c79', 'c', 'c', '(c)', '6 e3 cxd4 7 exd4 d5', { a: '=', c: '6.e3 cxd4 7.exd4 d5! está bem para as pretas.' }],
  ['c79', 'd', 'd', '(d)', '7... Bf5 8 Nd2 h6 9 Bh4 Qb6', { a: '=', r: 'Efimenkov–Nataf, Montreal 2005', c: '7...Bf5 8.Nd2 h6 9.Bh4 Qb6!? é razoável.' }],
  ['c79', 'e', 'e', '(e)', '8... b5 9 cxb5 a6 10 Nd2 e6 11 dxe6 Bxe6 12 Be2 axb5', { a: '∞', c: '8...b5!? é uma opção no estilo do Gambito Benko: 9.cxb5 a6 10.Nd2 e6 11.dxe6 Bxe6 12.Be2 axb5, com jogo interessante.' }],
  ['c79', 'f', 'f', '(f)', '12 dxe6 Bxe6', { a: '=', r: 'Speelman–Nataf, Esbjerg 2001', c: '12.dxe6 Bxe6, com chances iguais.' }],
  // Coluna 80
  ['c80', 'g', 'g', '(g)', '3... d6 4 Bxf6 exf6 5 e3', { a: '⩲', c: '3...d6 4.Bxf6 exf6 5.e3 é um pouco melhor para as brancas.' }],
  ['c80', 'h', 'h', '(h)', '4... Ne4 5 Bh4 O-O 6 e3 d5 7 Bd3 Bf5', { a: '=', c: '4...Ne4 5.Bh4 O-O 6.e3 d5 7.Bd3 Bf5 leva à igualdade.' }],
  ['c80-h', '1', 'h', '(h) 6.Nbd2', '6 Nbd2', { c: '6.Nbd2!? também é possível.' }],
  ['c80', 'i-A', 'i', '(i) A', '5... d5 6 e3 Nbd7 7 Bd3 c5 8 O-O b6 9 Re1 Bb7', { a: '=', c: 'Sólido é 5...d5 6.e3 Nbd7 7.Bd3 c5 8.O-O b6 9.Re1 Bb7, com igualdade.' }],
  ['c80', 'i-B', 'i', '(i) B', '5... h6 6 Bxf6 exf6 7 g3 f5 8 Bg2 d6 9 O-O Nd7 10 Qc2', { a: '⩲', r: 'Speelman–Kasparov, Moscou (rápidas) 1995', c: '5...h6 6.Bxf6 exf6 7.g3 f5 8.Bg2 d6 9.O-O Nd7 10.Qc2 é um pouco melhor para as brancas.' }],
  ['c80-i-B', '1', 'i', '(i) B 6...Bxf6', '6... Bxf6 7 e4 d6 8 Bc4 Bg7 9 Qe2 c5 10 dxc5 dxc5 11 O-O Nc6 12 h3 Qc7', { a: '=', r: 'Speelman–Topalov, Moscou (rápidas) 1995', c: '6...Bxf6 7.e4 d6 8.Bc4 Bg7 9.Qe2 c5 10.dxc5 dxc5 11.O-O Nc6 12.h3 Qc7 leva à igualdade.' }],
  ['c80', 'j', 'j', '(j)', '6 e3 Nc6 7 Be2 h6 8 Bh4 e5 9 dxe5 dxe5 10 O-O Qe7 11 b4 a6', { a: '=', c: '6.e3 Nc6 7.Be2 h6 8.Bh4 e5 9.dxe5 dxe5 10.O-O Qe7 11.b4 a6 leva à igualdade.' }],
  ['c80-j', '1', 'j', '(j) 6...Nbd7', '6... Nbd7 7 Be2 b6 8 O-O Bb7 9 b4 c5 10 Qa4 Qc7 11 Rac1 Rac8', { a: '=', c: '6...Nbd7 7.Be2 b6 8.O-O Bb7 9.b4 c5 10.Qa4 Qc7 11.Rac1 Rac8 também leva à igualdade.' }],
  ['c80', 'k', 'k', '(k)', '8 O-O exd4 9 cxd4 h6 10 Bh4 Re8', { a: '=', c: '8.O-O exd4 9.cxd4 h6 10.Bh4 Re8 leva à igualdade.' }],
  ['c80', 'l', 'l', '(l)', '8... Nxe5 9 Nxe5 dxe5 10 O-O h6 11 Bh4', { a: '⩲', c: '8...Nxe5 9.Nxe5 dxe5 10.O-O h6 11.Bh4 é um pouco melhor para as brancas.' }],
  ['c80', 'm', 'm', '(m)', '12 Rfe1 Nf4 13 Bf1 Bg4 14 h3 Be6 15 Nc4 f6 16 Ne3', { a: '⩲', r: 'Schirbel–Bastian, Alemanha 1994', c: '12.Rfe1 Nf4 13.Bf1 Bg4 14.h3 Be6 15.Nc4 f6 16.Ne3 é um pouco melhor para as brancas.' }],
  // Coluna 81
  ['c81', 'n', 'n', '(n)', '5... d6 6 Be2 Nc6 7 O-O Nd7 8 Bh2 e5 9 c4 f5 10 dxe5 dxe5 11 Nc3 Kh8', { a: '=', c: '5...d6 6.Be2 Nc6 7.O-O Nd7 8.Bh2 e5 9.c4 f5 10.dxe5 dxe5 11.Nc3 Kh8 leva à igualdade.' }],
  ['c81', 'o', 'o', '(o)', '7 dxc5 Nbd7 8 b4 a5 9 c3 axb4 10 cxb4 Ne4', { a: '⩱', c: '7.dxc5 Nbd7 8.b4 a5 9.c3 axb4 10.cxb4 Ne4! deixa as pretas muito ativas.' }],
  ['c81', 'p', 'p', '(p)', '12 Nf3', { a: '=', r: 'Oblitas–Geenen, Olimpíada de Moscou 1994', c: '12.Nf3 leva à igualdade.' }],
  // Coluna 82
  ['c82', 'q', 'q', '(q)', '4 Bg5 Bg7 5 e3 O-O 6 Ne5 b6 7 Be2 Bb7 8 O-O c5 9 Bf3 Ne4', { a: '=', c: 'Depois de 4.Bg5 Bg7 5.e3 O-O 6.Ne5 b6 7.Be2 Bb7 8.O-O c5 9.Bf3 Ne4 as pretas igualam com facilidade.' }],
  ['c82', 'r', 'r', '(r)', '6... c6 7 h4 Bg4 8 Ne5 Bxe2 9 Qxe2 Nbd7 10 O-O-O Rc8 11 h5', { a: '⩲', r: 'Hebden–A. Fox, Hastings 1995', c: '6...c6 7.h4 Bg4 8.Ne5 Bxe2 9.Qxe2 Nbd7 10.O-O-O Rc8 11.h5 dá ataque às brancas.' }],
  ['c82', 's', 's', '(s)', '7 dxc5 Nbd7 8 O-O Nxc5 9 Be5 Bg4', { a: '=', r: 'Fierro–Arakhamia, Wroxham 2002', c: '7.dxc5 Nbd7 8.O-O Nxc5 9.Be5 Bg4 leva à igualdade.' }],
  ['c82', 't', 't', '(t)', '8... Bf5 9 Na4 cxd4 10 Nxc6 bxc6 11 exd4 Nd7', { a: '=', r: 'Hebden–Gormally, Millfield 2000', c: 'Também 8...Bf5 9.Na4 cxd4 10.Nxc6 bxc6 11.exd4 Nd7 leva à igualdade.' }],
  ['c82', 'u', 'u', '(u)', '12 a4 Bf5 13 a5 Rad8 14 Qc1 Rfe8', { a: '=', r: 'Hebden–Kedger, Birmingham 2001', c: '12.a4 Bf5 13.a5 Rad8 14.Qc1 Rfe8 leva à igualdade.' }],
  // Coluna 83
  ['c83', 'v', 'v', '(v)', '4... d5 5 Bd3 O-O 6 c3 c5 7 e5 Nh5 8 O-O Nf4 9 Bc2 cxd4 10 cxd4 Nc6 11 Nb3 Ne6', { a: '=', r: 'Jakobsen–Gutman, Olimpíada de Salônica 1984', c: '4...d5 5.Bd3 O-O 6.c3 c5 7.e5 Nh5 8.O-O Nf4 9.Bc2 cxd4 10.cxd4 Nc6 11.Nb3 Ne6 leva à igualdade.' }],
  ['c83', 'w', 'w', '(w)', '6 h3 Nc6 7 c3 e5 8 dxe5 Nxe5 9 Nxe5 dxe5 10 Qe2 Qe7', { a: '=', r: 'Tröger–Tal, Porz 1982', c: '6.h3 Nc6 7.c3 e5 8.dxe5 Nxe5 9.Nxe5 dxe5 10.Qe2 Qe7 leva à igualdade.' }],
  ['c83', 'x', 'x', '(x)', '11 Qc2 Qe7 12 b4 a6 13 a4 Rfb8 14 a5 h6 15 Ba3 Qe8 16 Nb3 b6 17 axb6 cxb6 18 Bc1 Rc8 19 Qb2 b5 20 Nc5', { a: '⩲', r: 'Tauber–Hauschild, Aberto de Munique 1985', c: '11.Qc2 Qe7 12.b4 a6 13.a4 Rfb8 14.a5 h6 15.Ba3 Qe8 16.Nb3 b6 17.axb6 cxb6 18.Bc1 Rc8 19.Qb2 b5? 20.Nc5 é um pouco melhor para as brancas.' }],
  ['c83-x', '1', 'x', '(x) 19...a5', '19... a5', { a: '⩱', c: '19...a5 seria um pouco melhor para as pretas.' }],
  // Coluna 84
  ['c84', 'y-A', 'y', '(y) A', '3 b3 Bg7 4 Bb2 O-O 5 g3 d5 6 Bg2 c5 7 dxc5 Qa5+ 8 Nbd2 Nc6 9 O-O Rd8 10 a3 Qxc5 11 b4 Qb6 12 c4 dxc4 13 Qc2 Bf5 14 Qxc4 Rac8', { a: '⩱', r: 'Smyslov–Spassky, Moscou 1971', c: '3.b3 Bg7 4.Bb2 O-O 5.g3 d5 6.Bg2 c5 7.dxc5 Qa5+ 8.Nbd2 Nc6 9.O-O Rd8 10.a3 Qxc5 11.b4 Qb6 12.c4 dxc4 13.Qc2, e agora 13...Bf5 14.Qxc4 Rac8 deixa as pretas com leve vantagem.' }],
  ['c84-y-A', '1', 'y', '(y) A 5.Nbd2', '5 Nbd2 d6 6 e4 Nbd7 7 h3 c6 8 Bd3 Qc7 9 O-O Nh5 10 Re1 c5', { a: '=', r: 'Norwood–Roos, Bundesliga 1994', c: '5.Nbd2 d6 6.e4 Nbd7 7.h3 c6 8.Bd3 Qc7 9.O-O Nh5 10.Re1 c5 leva à igualdade.' }],
  ['c84', 'y-B', 'y', '(y) B', '3 e3 Bg7 4 Be2 O-O 5 O-O d6 6 b3 Nc6 7 Bb2 Nd7 8 c4 e5', { a: '=', r: 'Jørgensen–Larsen, Hedehusene 1992', c: '3.e3 Bg7 4.Be2 O-O 5.O-O d6 6.b3 Nc6 7.Bb2 Nd7 8.c4 e5 leva à igualdade.' }],
  ['c84', 'y-C', 'y', '(y) C', '3 d5 c6 4 c4 Bg7 5 Nc3 cxd5 6 cxd5 Qa5 7 Qd2 b5', { a: '=', r: 'Guimard–Bolbochan, Mar del Plata 1947', c: '3.d5 c6 4.c4 Bg7 5.Nc3 cxd5 6.cxd5 Qa5 7.Qd2 b5!? leva à igualdade.' }],
  ['c84', 'z', 'z', '(z)', '4 Qc2 O-O 5 e4 d6 6 Bd3 Nc6 7 Nbd2 Nd7 8 Nc4 e5 9 Bg5 Qe8', { a: '=', r: 'Ed. Lasker–Yates, Nova York 1924', c: '4.Qc2 O-O 5.e4 d6 6.Bd3 Nc6 7.Nbd2 Nd7 8.Nc4 e5 9.Bg5 Qe8 leva à igualdade.' }],
  ['c84', 'aa', 'aa', '(aa)', '6... c5 7 dxc5 a5 8 Rb1 Nfd7 9 O-O Nxc5 10 Bc2 a4 11 e4 dxe4 12 Nxe4 Qxd1 13 Rxd1 Bf5', { a: '⩱', r: 'Malaniuk–Tseshkovsky, Tashkent 1987', c: '6...c5 7.dxc5 a5 8.Rb1?! Nfd7 9.O-O Nxc5 10.Bc2 a4 11.e4, e agora 11...dxe4 12.Nxe4 Qxd1 13.Rxd1 Bf5! toma a iniciativa.' }],
]

const capitulo = {
  id: 'india-rei-n',
  arquivo: 'india-rei-n',
  nome: 'Índia do Rei — 2.Nf3 g6',
  fonte: "Modern Chess Openings — King's Indian Defense (pp. 626–627), colunas 79–84",
  base: '1. d4 Nf6 2. Nf3 g6',
  corPadrao: 'b',
  ordem: 626,
  grupos: [
    { id: 'c4', nome: '3.c4 (Smyslov)', colunas: [79] },
    { id: 'bg5', nome: '3.Bg5', colunas: [80] },
    { id: 'bf4', nome: '3.Bf4', colunas: [81] },
    { id: 'nc3', nome: '3.Nc3', colunas: [82] },
    { id: 'nbd2', nome: '3.Nbd2', colunas: [83] },
    { id: 'c3', nome: '3.c3', colunas: [84] },
  ],
}

module.exports = { capitulo, colunas, notas }
