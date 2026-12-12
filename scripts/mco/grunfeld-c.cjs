// Transcrição do MCO 15ª ed. — Defesa Grünfeld, Variante Clássica 5.Qb3 (pp. 639–640), colunas 13–18.
// Gerar: node scripts/mco/gerar.cjs grunfeld-c
// Formato: ver gambito-do-rei.cjs. Dicas em grunfeld-c-dicas.cjs.
//
// Nenhuma coluna traz avaliação no fim; cada uma usa a da nota que a continua:
// 13 (f) =, 14 (i) ⩲, 15 (m) ∞, 16 (r) ∞, 17 (t) =, 18 (v) =.
// Avaliações tiradas do texto: (i) "vantagem para as pretas" ∓ e "o peão de d6 incomoda muito" ⩲; (m) "bom para as
// brancas" ± e "muito agudo" ∞; (o) "disposição mais harmoniosa" ⩲; (p) "provavelmente um pouco melhor para as pretas" ⩱;
// (r) "ataque mais sério para as brancas" ⩲, "deu vantagem às pretas" ⩱ e "não terá avaliação clara por muitos anos" ∞;
// (t) "boa atividade para as pretas" =; (v) "as brancas têm valor pleno pela dama" =.
// Sinais conferidos com zoom: (g) ⩲, (h) ±, (j) ∓, (k) ± e 16...Be6 ⩲, (l) ∓, (q) A e C ⩲, (s) ±.
// Erratas: (g) "16 d5" → 16.d6 (o peão já está em d5; d6 ataca a dama de c7, que volta para c8);
// (l) cortada em 15...Be6 (o livro segue com 16.Qh4 Qd8, mas a dama preta já está em d8, e 16.Qh4 perderia uma peça
// para 16...Nxe5; a linha terminava ∓);
// (q) A cortada em 12.h4 (12...Nf6 é impossível: os cavalos pretos estão em b6 e b8);
// (q) B cortada em 11.Rxa4 (11...Nd5 é impossível: os cavalos pretos estão em d7 e b8; a linha terminava =).
// (q) C 15...Rc8 cortada em 20...Qxd7 (o livro segue com 21.Ra7 Bg4 22.Rxe7, mas a dama em d7 bloqueia a torre
// e 21...Bg4 a deixaria cair).
// Capturas sem "x" no livro: (m) 21.Nxc5, (o) 12...Nxb6.
// As notas (a), (b), (d), (n) e (v) só têm texto e foram para os resumos das colunas 13, 16 e 18.

const B = '1 d4 Nf6 2 c4 g6 3 Nc3 d5 4 Nf3 Bg7 5 Qb3 dxc4 6 Qxc4 O-O 7 e4'
const N = `${B} Na6 8 Be2 c5 9 d5 e6 10 O-O exd5 11 exd5`
const A = `${B} a6 8 Be2 b5 9 Qb3`

const colunas = {
  c13: [`${N} Bf5 12 Bf4 Qb6 13 Be5 Rfe8 14 d6 Nd7 15 Bxg7 Kxg7`, 'na6', '7...Na6 ... 12.Bf4', '=',
    'Na Variante Clássica as brancas se contentam com a dupla de peões centrais e um desenvolvimento clássico. Com 5.Qb3 forçam 5...dxc4 (5...c6 e 5...e6 são sólidos, mas passivos) e com 6.Qxc4 O-O 7.e4 ocupam o centro. O 7...Na6 fez muito sucesso no fim dos anos 80 e início dos 90, mas hoje está menos na moda. Depois de 8.Be2 c5 9.d5 e6 as pretas precisam golpear o centro o mais rápido possível: 10.O-O exd5 11.exd5 Bf5 12.Bf4 Qb6 13.Be5 Rfe8 14.d6 Nd7 15.Bxg7 Kxg7 16.Ng5 Ne5 17.Qh4 h6 leva à igualdade.'],
  c14: [`${N} Bf5 12 Be3 Re8 13 Rad1 Qb6 14 d6 Be6 15 Qb5 h6`, 'na6', '12.Be3', '⩲',
    'Com 12.Be3 o bispo vai para e3, de olho em c5 e a7. Depois de 12...Re8 13.Rad1 Qb6 14.d6!? Be6 15.Qb5 h6 16.Ne5 Red8 17.Nc4 Qxb5 18.Nxb5 o peão de d6 incomoda muito as pretas.'],
  c15: [`${N} Re8 12 Rd1 Bf5 13 d6 h6 14 Bf4 Nd7 15 Rd2 Nb4`, 'na6', '11...Re8 12.Rd1', '∞',
    'Com 11...Re8 a torre ocupa a coluna e antes do bispo sair. Depois de 12.Rd1 Bf5 13.d6 h6 14.Bf4 Nd7 15.Rd2 Nb4 16.Qb3 Be6 17.Bc4 Nb6 18.Bxe6 Rxe6 19.Na4 a jogada certa é 19...Nxa4 20.Qxa4 Qf6, numa posição muito aguda.'],
  c16: [`${B} a6 8 Qb3 b5 9 e5 Nfd7 10 h4 c5 11 e6 c4 12 exf7+ Rxf7 13 Qd1 Nb6 14 h5 Nc6 15 hxg6 hxg6`, 'a6', '7...a6 8.Qb3 (Variante Húngara)', '∞',
    'O 7...a6 é a Variante Húngara: as pretas preparam ...b5 e buscam atividade na ala da dama. Com 8.Qb3 b5 9.e5 Nfd7 10.h4!? as brancas atacam a ala do rei. Depois de 10...c5 11.e6 c4 12.exf7+ Rxf7 13.Qd1 Nb6 14.h5 Nc6 15.hxg6 hxg6 a variante é complicada e ainda não tem avaliação clara.'],
  c17: [`${A} c5 10 dxc5 Nbd7 11 e5 Nxc5 12 Qb4 Nfd7 13 Be3 a5 14 Qh4 e6 15 Qxd8 Rxd8`, 'a6', '8.Be2 b5 9.Qb3 c5', '=',
    'Com 8.Be2 b5 9.Qb3 c5 as pretas golpeiam d4 na hora. Depois de 10.dxc5 Nbd7 11.e5 Nxc5 12.Qb4 Nfd7 13.Be3 a5 14.Qh4 e6 15.Qxd8 Rxd8 16.Bxb5 Bb7 as pretas têm boa atividade pelo peão.'],
  c18: [`${A} Nc6 10 e5 Be6 11 exf6 Bxb3 12 fxg7 Kxg7 13 axb3 Nxd4 14 Nxd4 Qxd4 15 O-O Qb4`, 'a6', '9...Nc6 (sacrifício da dama)', '=',
    'Com 9...Nc6 10.e5 Be6!? as pretas entregam a dama por três peças menores. Depois de 11.exf6 Bxb3 12.fxg7 Kxg7 13.axb3 Nxd4 14.Nxd4 Qxd4 15.O-O Qb4 as brancas têm valor pleno pela dama.'],
}

const notas = [
  // Coluna 13
  ['c13', 'c', 'c', '(c)', '9 dxc5 Be6 10 Qb5 Rc8 11 c6 Rxc6 12 Qxb7 Rxc3 13 Qxa6 Nxe4 14 O-O Rc7 15 Bf4 Nd6', { a: '=', r: 'Gurevich–Gavrikov, Moscou 1990', c: '9.dxc5!? Be6 10.Qb5 Rc8 11.c6 Rxc6 12.Qxb7 Rxc3 13.Qxa6 Nxe4 14.O-O Rc7 15.Bf4 Nd6 leva à igualdade.' }],
  ['c13', 'e', 'e', '(e)', '12... Re8 13 Rad1 Ne4 14 Nb5 Qf6 15 d6 Bd7 16 g3 g5', { a: '∞', r: 'Beliavsky–Kasparov, Moscou (TV) 1987', c: '12...Re8 13.Rad1 Ne4 14.Nb5 Qf6 15.d6!? Bd7 16.g3 g5 dá uma posição pouco clara.' }],
  ['c13', 'f', 'f', '(f)', '16 Ng5 Ne5 17 Qh4 h6', { a: '=', r: 'Babula–Ftáčnik, Liga Eslovaca 2003', c: '16.Ng5 Ne5 17.Qh4 h6 leva à igualdade.' }],
  // Coluna 14
  ['c14', 'g', 'g', '(g)', '14 b3 Rad8 15 Na4 Qc7 16 d6 Qc8 17 Ng5 Rd7 18 Qc1', { a: '⩲', r: 'Gyimesi–Ni Hua, Bled 2002', c: '14.b3 Rad8 15.Na4 Qc7 16.d6 Qc8 17.Ng5 Rd7 18.Qc1 é um pouco melhor para as brancas.' }],
  ['c14', 'h', 'h', '(h)', '14... Qxb2 15 Ng5 Rf8 16 Rb1 Bxb1 17 Rxb1 b5 18 Qxf7+ Rxf7 19 Rxb2 Rd7 20 Rxb5 Rxd6 21 Bc4+ Kf8 22 Rb7', { a: '±', c: '14...Qxb2 15.Ng5 Rf8 16.Rb1 Bxb1 17.Rxb1 b5 18.Qxf7+ Rxf7 19.Rxb2 Rd7 20.Rxb5 Rxd6 21.Bc4+ Kf8 22.Rb7 é bom para as brancas.' }],
  ['c14-h', '1', 'h', '(h) 17...Qa3', '17... Qa3 18 Rxb7', { a: '±', c: '17...Qa3 18.Rxb7 também é bom para as brancas.' }],
  ['c14', 'i', 'i', '(i)', '15... Bd7 16 Qxb6 axb6 17 Nd2 Bc6 18 Nc4 Nd7 19 Nd5 Bxd5 20 Rxd5 Nb4', { a: '∓', r: 'Gulko–Horvath, Nova Gorica 1997', c: '15...Bd7!? é melhor: 16.Qxb6 axb6 17.Nd2 Bc6 18.Nc4 Nd7 19.Nd5 Bxd5 20.Rxd5 Nb4 deu vantagem às pretas.' }],
  ['c14-i', '1', 'i', '(i) 16.Ne5', '16 Ne5 Red8 17 Nc4 Qxb5 18 Nxb5 Nd5 19 Bc1 Ndb4 20 a3', { a: '⩲', c: 'Depois de 15...h6 16.Ne5 Red8 17.Nc4 Qxb5 18.Nxb5 Nd5 19.Bc1 Ndb4 20.a3 o peão branco de d6 incomoda muito.' }],
  // Coluna 15
  ['c15', 'j', 'j', '(j)', '12 Bg5 h6 13 Bxf6 Qxf6 14 Rad1 Bd7 15 Rfe1 Qb6 16 Rd2 Rad8 17 a3 Qa5', { a: '∓', r: 'Oll–Gavrikov, Tallinn 1985', c: '12.Bg5 h6 13.Bxf6 Qxf6 14.Rad1 Bd7 15.Rfe1 Qb6 16.Rd2 Rad8 17.a3 Qa5 é melhor para as pretas.' }],
  ['c15', 'k', 'k', '(k)', '13... Ne4 14 Nb5 Bd7 15 a4 Nb4 16 Qb3 Qb6 17 Be3 Bxb5 18 Bxb5', { a: '±', r: 'Piket–Gulko, Groningen 1990', c: '13...Ne4?! 14.Nb5 Bd7 15.a4 Nb4 16.Qb3! Qb6 17.Be3 Bxb5 18.Bxb5 é bom para as brancas.' }],
  ['c15-k', '1', 'k', '(k) 14.d7', '14 d7', { c: '14.d7! é a sugestão de Piket.' }],
  ['c15-k', '2', 'k', '(k) 15...Qf6', '15... Qf6 16 Ra3', { c: '15...Qf6 16.Ra3!? também foi considerado.' }],
  ['c15-k', '3', 'k', '(k) 16...Be6', '16... Be6 17 Bc4 Bxc4 18 Qxc4 a6 19 Nc3', { a: '⩲', c: '16...Be6 17.Bc4 Bxc4 18.Qxc4 a6 19.Nc3! é um pouco melhor para as brancas.' }],
  ['c15', 'l', 'l', '(l)', '15 Be5 Be6', { a: '∓', r: 'Anand–Schnitzspan, Chess Classic 1994', c: '15.Be5 Be6 e, depois de uma longa sequência, as pretas acabaram melhor (Anand–Schnitzspan).' }],
  ['c15', 'm', 'm', '(m)', '16 Qb3 Be6 17 Bc4 Nb6 18 Bxe6 Rxe6 19 Na4 Re4 20 Bg3 Nc4 21 Nxc5', { a: '±', r: 'Piket–Kasparov, Amsterdã 1995', c: '16.Qb3 Be6 17.Bc4 Nb6 18.Bxe6 Rxe6 19.Na4 Re4? 20.Bg3 Nc4 21.Nxc5 foi bom para as brancas.' }],
  ['c15-m', '1', 'm', '(m) 19...Nxa4', '19... Nxa4 20 Qxa4 Qf6 21 Bg3 a6', { a: '∞', c: 'É possível 19...Nxa4 20.Qxa4 Qf6 21.Bg3 a6, numa posição muito aguda.' }],
  // Coluna 16
  ['c16', 'o', 'o', '(o)', '8... c5 9 dxc5 Qa5 10 Qb6 Qxb6 11 cxb6 Nbd7 12 h3 Nxb6 13 Be3', { a: '⩲', r: 'Ftáčnik–Baramidze, Liga Austríaca 2006', c: '8...c5?! 9.dxc5 Qa5 10.Qb6 Qxb6 11.cxb6 Nbd7 12.h3 Nxb6 13.Be3: as brancas ficam com a disposição mais harmoniosa.' }],
  ['c16', 'p', 'p', '(p)', '9... Ng4 10 Be2 c5 11 dxc5 Be6 12 Qc2 Bf5 13 Qd1 Qxd1+ 14 Bxd1 Nc6', { a: '⩱', r: 'Gyimesi–Mamedyarov, Saint Vincent 2005', c: '9...Ng4 10.Be2 c5 11.dxc5 Be6 12.Qc2 Bf5 13.Qd1 Qxd1+ 14.Bxd1 Nc6 é provavelmente um pouco melhor para as pretas.' }],
  ['c16-p', '1', 'p', '(p) 10.h3', '10 h3 Nh6 11 Bf4 c5 12 dxc5 Nc6 13 Be2 Be6 14 Qc2 Qa5 15 O-O', { a: '∞', r: 'Azmaiparashvili–De La Villa García, San Roque 1996', c: '10.h3 Nh6 11.Bf4 c5 12.dxc5 Nc6 13.Be2 Be6 14.Qc2 Qa5 15.O-O dá uma posição pouco clara.' }],
  ['c16', 'q-A', 'q', '(q) A', '10 e6 fxe6 11 Be3 Nb6 12 h4', { c: 'Também são perigosos: 10.e6 fxe6 11.Be3 Nb6 12.h4.' }],
  ['c16-q-A', '1', 'q', '(q) A 12...Nc6', '12... Nc6 13 h5 Rxf3 14 gxf3 Nxd4 15 Rd1', { a: '⩲', r: 'Kasparov–Svidler, Wijk aan Zee 1999', c: '12...Nc6 13.h5 Rxf3 14.gxf3 Nxd4 15.Rd1! é um pouco melhor para as brancas.' }],
  ['c16', 'q-B', 'q', '(q) B', '10 a4 bxa4 11 Rxa4', { r: 'Beliavsky–Harikrishna, Pula 2004', c: '10.a4 bxa4 11.Rxa4, e as pretas igualaram (Beliavsky–Harikrishna).' }],
  ['c16', 'q-C', 'q', '(q) C', '10 Be3 Nb6 11 a4 Be6 12 Qd1 c6 13 Bd3 f6 14 O-O N8d7 15 Be4 Nd5 16 axb5 axb5 17 Nxd5 cxd5 18 Rxa8 Qxa8 19 exf6 exf6 20 Bd3 Qb7 21 Bd2', { a: '⩲', r: 'Bareev–Leko, Wijk aan Zee 1995', c: '10.Be3 Nb6 11.a4 Be6 12.Qd1 c6 13.Bd3 f6 14.O-O N8d7 15.Be4 Nd5 16.axb5 axb5 17.Nxd5! cxd5 18.Rxa8 Qxa8 19.exf6 exf6 20.Bd3 Qb7 21.Bd2 é um pouco melhor para as brancas.' }],
  ['c16-q-C', '1', 'q', '(q) C 12...b4', '12... b4 13 Ne4 Bd5 14 Bd3 f5 15 exf6 exf6 16 O-O a5', { a: '=', r: 'Gulko–Epishin, Reggio Emilia 1991', c: '12...b4 13.Ne4 Bd5 14.Bd3 f5 15.exf6 exf6 16.O-O a5 leva à igualdade.' }],
  ['c16-q-C', '2', 'q', '(q) C 13.Be2', '13 Be2 f6 14 exf6 exf6 15 axb5 cxb5 16 O-O Nc6 17 Ne4 Nc4 18 Nc5', { a: '=', r: 'Bareev–Khuzman, Lyon 1994', c: '13.Be2 f6 14.exf6 exf6 15.axb5 cxb5 16.O-O Nc6 17.Ne4 Nc4 18.Nc5 e os jogadores combinaram o empate.' }],
  ['c16-q-C', '3', 'q', '(q) C 15...Rc8', '15... Rc8 16 axb5 axb5 17 d5 cxd5 18 Nxd5 Rc4 19 Nxb6 Rxe4 20 Nxd7 Qxd7', { a: '=', c: '15...Rc8 16.axb5 axb5 17.d5 cxd5 18.Nxd5 Rc4 19.Nxb6 Rxe4 20.Nxd7 Qxd7 leva à igualdade.' }],
  ['c16', 'r', 'r', '(r)', '16 Be3 Bf5 17 Ng5 Rf6 18 g4 Be6 19 Nce4 Bd5 20 Qd2 Rd6 21 f3', { a: '⩲', r: 'Anand–Svidler, Linares 1999', c: '16.Be3 Bf5 17.Ng5 Rf6 18.g4 Be6 19.Nce4 Bd5 20.Qd2 Rd6 21.f3! dá às brancas o ataque mais sério. A variante é complicada e não terá avaliação clara por muitos anos.' }],
  ['c16-r', '1', 'r', '(r) 20.f3', '20 f3 e5 21 dxe5 Nxe5 22 Be2 Bxe4 23 Nxe4 Re6', { a: '⩱', r: 'Kasimdzhanov–Khalifman, Wijk aan Zee 2002', c: 'Em vez disso, 20.f3 e5 21.dxe5 Nxe5 22.Be2 Bxe4 23.Nxe4 Re6 deu vantagem às pretas; os jogadores divergem sobre esta linha.' }],
  // Coluna 17
  ['c17', 's', 's', '(s)', '10... Bb7 11 O-O Nxe4 12 Nxe4 Bxe4 13 Bf4 Bd5 14 Qe3 Nc6 15 Rad1', { a: '±', r: 'Onischuk–Sutovsky, Poikovsky 2007', c: '10...Bb7 11.O-O Nxe4 12.Nxe4 Bxe4 13.Bf4 Bd5 14.Qe3 Nc6 15.Rad1 é bom para as brancas.' }],
  ['c17', 't', 't', '(t)', '16 Bxb5 Bb7 17 Rd1 h6 18 Ke2 Bf8', { a: '=', r: 'Bareev–Sakaev, Campeonato Russo 1998', c: '16.Bxb5 Bb7 17.Rd1 h6 18.Ke2 Bf8: as pretas têm boa atividade.' }],
  // Coluna 18
  ['c18', 'u', 'u', '(u)', '9... Bb7 10 e5 Nd5 11 O-O c5 12 dxc5 Nd7 13 Nxd5 Nxc5 14 Nxe7+ Qxe7 15 Qb4 Rac8 16 Be3 Bxf3 17 Bxf3 Qxe5', { a: '=', r: 'Piket–I. Sokolov, Wijk aan Zee 1999', c: '9...Bb7 10.e5 Nd5 11.O-O c5 12.dxc5 Nd7 13.Nxd5 Nxc5 14.Nxe7+ Qxe7 15.Qb4 Rac8 16.Be3 Bxf3 17.Bxf3 Qxe5 leva à igualdade.' }],
]

const capitulo = {
  id: 'grunfeld-c',
  arquivo: 'grunfeld-c',
  nome: 'Grünfeld — Clássica, 5.Qb3 (7...Na6 e 7...a6)',
  fonte: 'Modern Chess Openings — Grünfeld Defense (pp. 639–640), colunas 13–18',
  base: '1. d4 Nf6 2. c4 g6 3. Nc3 d5',
  corPadrao: 'b',
  ordem: 639,
  grupos: [
    { id: 'na6', nome: '7...Na6', colunas: [13, 14, 15] },
    { id: 'a6', nome: '7...a6 (Húngara)', colunas: [16, 17, 18] },
  ],
}

module.exports = { capitulo, colunas, notas }
