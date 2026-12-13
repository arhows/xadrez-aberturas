// Transcrição do MCO 15ª ed. — Defesa Benoni, Linha Principal 7.h3 (e 7.g3) (pp. 653–654), colunas 1–6.
// Gerar: node scripts/mco/gerar.cjs benoni-a
// Formato: ver gambito-do-rei.cjs. Dicas em benoni-a-dicas.cjs.
//
// Avaliações das colunas, todas tiradas da nota que as continua: 1 (d) =, 2 (h) =, 3 (k) ⩲, 4 (n) ⩲, 5 (r) =, 6 (u) ∞.
// Avaliações tiradas do texto: (a) "um final melhor" ⩲; (b) "perto da igualdade" =; (d) "posição de empate" =;
// (e) "as pretas ficam bem no final" =; (l) "pequena vantagem das brancas" ⩲; (m) "também favorável às brancas" ⩲;
// (o) "mais ou menos igual" =; (s) B "atividade pelo peão" ∞; (u) 14...Ng4 "bom jogo pelo peão" ∞.

const B = '1 d4 Nf6 2 c4 c5 3 d5 e6 4 Nc3 exd5 5 cxd5 d6 6 Nf3 g6'
const H = `${B} 7 h3 Bg7 8 e4 O-O 9 Bd3`
const G = `${B} 7 g3 Bg7 8 Bg2 O-O 9 O-O Nbd7`

const colunas = {
  c1: [`${H} b5 10 Bxb5 Nxe4 11 Nxe4 Qa5+ 12 Nfd2 Qxb5 13 Nxd6 Qa6 14 N2c4 Nd7`, 'h3', '7.h3 ... 9...b5 10.Bxb5', '=',
    'A linha principal moderna: com 7.h3 as brancas tiram das pretas a casa g4 e limitam o jogo na ala do rei, para depois se desenvolver de forma clássica. As pretas aproveitam o tempo gasto em h3 com ação imediata na ala da dama: 9...b5!. Depois de 10.Bxb5 Nxe4 11.Nxe4 Qa5+ 12.Nfd2 Qxb5 13.Nxd6 Qa6 14.N2c4 Nd7 as pretas recuperam o peão d com jogo preciso e caminham para o empate.'],
  c2: [`${H} b5 10 Nxb5 Re8 11 O-O Nxe4 12 Re1 a6 13 Na3 Nf6 14 Rxe8+ Nxe8`, 'h3', '10.Nxb5', '=',
    'Com 10.Nxb5 as brancas tomam o peão com o cavalo. As pretas pressionam e4 com 10...Re8 e, depois de 11.O-O Nxe4 12.Re1 a6! 13.Na3 Nf6 14.Rxe8+ Nxe8, o jogo fica igual: a atividade das pretas compensa o peão de d6 fraco.'],
  c3: [`${H} a6 10 a4 Re8 11 O-O c4 12 Bc2 Nbd7 13 Be3 Qc7 14 Qe2 Rb8`, 'h3', '9...a6', '⩲',
    'Com 9...a6 as pretas preparam ...b5, mas 10.a4 impede a expansão. Depois de 10...Re8 11.O-O c4 12.Bc2 Nbd7 13.Be3 Qc7 14.Qe2 Rb8 as pretas ganharam a casa c5 para o cavalo, mas as brancas ficam um pouco melhor.'],
  c4: [`${H} Nbd7 10 O-O Nh5 11 Bg5 Bf6 12 Be3 Re8 13 Nd2 Bd4 14 Re1 Bxe3`, 'h3', '9...Nd7', '⩲',
    'Com 9...Nd7 as pretas liberam a diagonal do bispo de g7 e preparam ...Ne5. Depois de 10.O-O Nh5 11.Bg5 Bf6 12.Be3 Re8 13.Nd2 Bd4 14.Re1 Bxe3 15.Rxe3 as pretas trocaram o bispo de casas escuras, mas as brancas mantêm uma pequena vantagem.'],
  c5: [`${G} 10 Nd2 a6 11 a4 Re8 12 Nc4 Ne5 13 Nxe5 Rxe5 14 e4 Re8`, 'g3', '7.g3 ... 10.Nd2', '=',
    'Com 7.g3 as brancas fazem o fianqueto do bispo do rei: uma continuação sólida, mais posicional, em que os dois lados podem agir em qualquer ala. Depois de 7...Bg7 8.Bg2 O-O 9.O-O Nbd7 10.Nd2 a6 11.a4 Re8 12.Nc4 Ne5 13.Nxe5 Rxe5 14.e4 Re8 15.Rb1 b5! as pretas igualam.'],
  c6: [`${G} 10 Re1 a6 11 a4 Rb8 12 e4 b5 13 axb5 axb5 14 Bf1 Ng4`, 'g3', '10.Re1', '∞',
    'Com 10.Re1 as brancas preparam e4. Depois de 10...a6 11.a4 Rb8 12.e4 b5! 13.axb5 axb5 14.Bf1 Ng4! as pretas entregam o peão de b5 em troca de jogo ativo: 15.Nxb5 Nde5 16.Nxe5 Nxe5 17.Be2 Qb6 18.Nc3 Bh3 dá às pretas bom jogo pelo peão.'],
}

const notas = [
  // Coluna 1 (e o tronco)
  ['c1', 'a', 'a', '(a)', '7 e4 a6 8 Qe2 Qe7 9 e5 dxe5 10 Nxe5 Nbd7 11 Bf4 Nh5 12 Nxd7 Bxd7 13 Bc7 Rc8 14 d6', { a: '⩲', r: 'Onischuk–Pantsulaia, Olimpíada de Turim 2006', c: 'Alguns jogadores usam a ordem 7.e4 Bg7 8.h3, que evita a nota (b). Contra ela as pretas podem tentar 7...a6, mas 8.Qe2! Qe7 9.e5 dxe5 10.Nxe5 Nbd7 11.Bf4 Nh5 12.Nxd7 Bxd7 13.Bc7! Rc8 14.d6 força um final melhor para as brancas. Se as pretas querem desviar cedo, devem pensar em 6...a6.' }],
  ['c1-a', '1', 'a', '(a) 8.a4', '8 a4 Bg4 9 Be2 Bxf3 10 Bxf3 Bg7 11 O-O O-O 12 Bf4 Qe7', { c: 'O plano das pretas é 8.a4 Bg4 9.Be2 Bxf3 10.Bxf3 Bg7 11.O-O O-O 12.Bf4 Qe7, trocando o bispo de casas claras.' }],
  ['c1', 'b', 'b', '(b)', '7... a6 8 a4 Qe7 9 Bg5 Nbd7 10 e3 Bg7 11 Be2 O-O 12 O-O h6 13 Bh4 Ne5', { a: '=', r: 'Karpov–de Firmian, Biel 1990', c: 'As pretas podem evitar a continuação da coluna com 7...a6 8.a4 Qe7!? 9.Bg5 Nbd7 10.e3 Bg7 11.Be2 O-O 12.O-O h6 13.Bh4 Ne5, perto da igualdade.' }],
  ['c1', 'c', 'c', '(c)', '13... Qd3 14 N2c4 Qxd1+ 15 Kxd1 Ba6 16 Kc2 Nd7 17 Bg5 Rfb8 18 Rad1 Ne5 19 b3 Nxc4 20 Nxc4 Bxc4 21 bxc4 Rb2+ 22 Kd3', { a: '±', r: 'Atalik–Gdanski, Iraklion 1993', c: '13...Qd3 14.N2c4 Qxd1+ 15.Kxd1 Ba6 16.Kc2 Nd7 17.Bg5 Rfb8 18.Rad1! Ne5 19.b3 Nxc4 20.Nxc4 Bxc4 21.bxc4 Rb2+ 22.Kd3 é bom para as brancas.' }],
  ['c1', 'd', 'd', '(d)', '15 O-O Nb6 16 Nxb6 Qxb6 17 Nxc8 Raxc8 18 Re1 Rfe8 19 Rxe8+ Rxe8 20 Rb1 Qd6 21 Bg5 Re4', { a: '=', r: 'Golod–Bromberger, Bad Wiessee 2004', c: '15.O-O Nb6 16.Nxb6 Qxb6! 17.Nxc8 Raxc8 18.Re1 Rfe8 19.Rxe8+ Rxe8 20.Rb1 Qd6 21.Bg5 Re4 e as pretas recuperam o peão d, chegando a uma posição de empate. Na teoria a linha pode estar boa, mas na prática as pretas precisam jogar com precisão só para empatar.' }],
  ['c1-d', '1', 'd', '(d) 17.Nc4', '17 Nc4 Qa6', { a: '=', c: '17.Nc4 Qa6 é igual.' }],
  // Coluna 2
  ['c2', 'e', 'e', '(e)', '10... Nxe4 11 Bxe4 Re8 12 Ng5 h6 13 Ne6 Qa5+ 14 Nc3 Bxc3+ 15 bxc3 Qxc3+ 16 Bd2 Qc4 17 Qe2 Qxe2+ 18 Kxe2 Na6', { a: '=', r: 'Loeffler–Hoffman, Bundesliga 2006', c: 'Uma boa alternativa é 10...Nxe4 11.Bxe4 Re8 12.Ng5 h6 13.Ne6 Qa5+ 14.Nc3 Bxc3+ 15.bxc3 Qxc3+ 16.Bd2 Qc4 17.Qe2 Qxe2+ 18.Kxe2 Na6!, e as pretas ficam bem no final.' }],
  ['c2', 'f-A', 'f', '(f) A', '11 Nd2 Nxd5 12 Nc4 Nb4 13 Be2 Ba6 14 Nbxd6 Re6 15 Bf4 Nd7 16 O-O Ne5 17 Bxe5 Bxe5 18 a3 Rxd6 19 Nxd6 Qxd6 20 axb4 Qxd1 21 Bxd1 Bxf1 22 Kxf1 cxb4', { a: '=', r: 'Hillarp Persson–Gdanski, Gotemburgo 1997', c: '11.Nd2 Nxd5 12.Nc4 Nb4 13.Be2 Ba6 14.Nbxd6 Re6 15.Bf4 Nd7 16.O-O Ne5 17.Bxe5 Bxe5 18.a3 Rxd6 19.Nxd6 Qxd6 20.axb4 Qxd1 21.Bxd1 Bxf1 22.Kxf1 cxb4 é igual.' }],
  ['c2', 'f-B', 'f', '(f) B', '11 Bg5 c4 12 Bxc4 Rxe4+ 13 Be2 Qa5+ 14 Nd2 Ba6', { a: '∞', r: 'Krasenkow–Gdanski, Varsóvia 1997', c: '11.Bg5 c4! 12.Bxc4 Rxe4+ 13.Be2 Qa5+ 14.Nd2 Ba6 é obscuro.' }],
  ['c2', 'g', 'g', '(g)', '12 Qa4 a6 13 Bxe4 Bd7 14 Bd3 Qb6', { a: '=', c: '12.Qa4 a6!? 13.Bxe4 Bd7 14.Bd3 Qb6 é igual.' }],
  ['c2', 'h', 'h', '(h)', '15 Nc4 Bb7 16 Bf4 Qc7 17 Nfd2 Nd7', { a: '=', r: 'Savchenko–Abdeinabbi, Misr 2006', c: '15.Nc4 Bb7 16.Bf4 Qc7 17.Nfd2 Nd7 é igual.' }],
  // Coluna 3
  ['c3', 'i', 'i', '(i)', '9... Re8 10 O-O c4 11 Bxc4 Nxe4 12 Nxe4 Rxe4 13 Bg5 Bf6 14 Bd3 Re8 15 Qa4 Nd7 16 Qh4', { a: '⩲', r: 'Khalifman–Masiak, Aeroflot Open 2007', c: '9...Re8 10.O-O c4 11.Bxc4 Nxe4 12.Nxe4 Rxe4 13.Bg5 Bf6 14.Bd3 Re8 15.Qa4 Nd7 16.Qh4 é um pouco melhor para as brancas.' }],
  ['c3-i', '1', 'i', '(i) 11.Bc2', '11 Bc2 b5 12 Nxb5 Nxe4 13 Re1 Nxf2', { a: '=', c: '11.Bc2 b5 12.Nxb5 Nxe4 13.Re1 Nxf2! é igual.' }],
  ['c3', 'j', 'j', '(j)', '10 O-O b5 11 Bf4 Re8 12 Re1 Qb6 13 a3 Nbd7 14 Qd2 Bb7 15 b4 Rac8', { a: '=', r: 'Kallo–de Firmian, Gausdal 2003', c: '10.O-O b5 11.Bf4 Re8 12.Re1 Qb6 13.a3 Nbd7 14.Qd2 Bb7 15.b4 Rac8 é igual.' }],
  ['c3', 'k', 'k', '(k)', '15 a5 b5 16 axb6 Nxb6 17 Nd2 Nfd7 18 Ra2', { a: '⩲', r: 'Vescovi–Peptan, Bermuda 1998', c: '15.a5 b5 16.axb6 Nxb6 17.Nd2 Nfd7 18.Ra2 é um pouco melhor para as brancas.' }],
  // Coluna 4
  ['c4', 'l', 'l', '(l)', '10... a6 11 a4 Nh5 12 Re1 Re8 13 Bg5 Bf6 14 Bd2 Ne5 15 Be2 Nxf3+ 16 Bxf3 Ng7 17 Rb1 Be5 18 b4', { a: '⩲', r: 'Sjödahl–Agrest, Liga Sueca 2005', c: 'As pretas também podem intercalar 10...a6 11.a4 e só então 11...Nh5. Depois de 12.Re1 Re8 13.Bg5 Bf6 14.Bd2 Ne5 15.Be2 Nxf3+ 16.Bxf3 Ng7 17.Rb1 Be5 18.b4 as brancas têm uma pequena vantagem.' }],
  ['c4', 'm', 'm', '(m)', '11 Re1 Re8 12 g4 Nhf6 13 Bf4 Ne5 14 Nxe5 dxe5 15 Be3', { a: '⩲', r: 'Golod–Krush, Montreal 2005', c: '11.Re1 Re8 12.g4 Nhf6 13.Bf4 Ne5 14.Nxe5 dxe5 15.Be3 também é favorável às brancas.' }],
  ['c4', 'n', 'n', '(n)', '15 Rxe3 a6 16 a4 Rb8 17 Bf1', { a: '⩲', r: 'Ibragimov–J. Watson, Las Vegas 2002', c: '15.Rxe3 a6 16.a4 Rb8 17.Bf1 é um pouco melhor para as brancas.' }],
  // Coluna 5
  ['c5', 'o', 'o', '(o)', '9... Na6 10 Nd2 Nc7 11 Nc4 Nfe8 12 a4 b6 13 Qc2 f5 14 Bd2 Bd7 15 Rad1 Rb8 16 Rfe1 b5 17 axb5 Nxb5', { a: '=', r: 'Akesson–Wedberg, Campeonato Sueco 2004', c: '9...Na6 10.Nd2 Nc7 11.Nc4 Nfe8 12.a4 b6 13.Qc2 f5 14.Bd2 Bd7 15.Rad1 Rb8 16.Rfe1 b5!? 17.axb5 Nxb5 é mais ou menos igual.' }],
  ['c5', 'p', 'p', '(p)', '10... Nh5 11 Nde4 Ndf6 12 Bg5 h6 13 Nxf6+ Nxf6 14 Bd2 Re8 15 h3 Bf5', { a: '=', r: 'Djurić–de Firmian, Nova York 1986', c: 'As pretas têm uma alternativa respeitável em 10...Nh5 11.Nde4 Ndf6 12.Bg5 h6 13.Nxf6+ Nxf6 14.Bd2 Re8 15.h3 Bf5, igual.' }],
  ['c5', 'q', 'q', '(q)', '12 h3 Rb8 13 Nc4 Nb6 14 Na3 Bd7 15 e4 Qc7 16 Be3 Nc8 17 Qd3 Na7 18 Nc4 b5 19 axb5 Nxb5', { a: '=', r: 'Tkachiev–Cebalo, Liga Croata 2004', c: '12.h3 Rb8 13.Nc4 Nb6 14.Na3 Bd7 15.e4 Qc7 16.Be3 Nc8 17.Qd3 Na7 18.Nc4 b5 19.axb5 Nxb5! é igual.' }],
  ['c5', 'r', 'r', '(r)', '15 Rb1 b5 16 axb5 axb5 17 b4 c4 18 h3 Bd7', { a: '=', r: 'Karpov–Adianto, Jacarta 1997', c: '15.Rb1 b5! 16.axb5 axb5 17.b4 c4 18.h3 Bd7 é igual.' }],
  // Coluna 6
  ['c6', 's-A', 's', '(s) A', '10 Bf4 Qe7 11 h3 a6 12 a4 Rb8 13 e4 b5 14 axb5 axb5 15 Re1 Ne8 16 Qe2 Rb6 17 Nxb5 Ba6 18 Rxa6 Rxa6 19 Nbd4 Nb8 20 Nc6 Rxc6 21 dxc6 Nxc6', { a: '=', r: 'Razuvaev–Psakhis, Irkutsk 1986', c: '10.Bf4 Qe7 11.h3 a6 12.a4 Rb8 13.e4 b5 14.axb5 axb5 15.Re1 Ne8 16.Qe2 Rb6! 17.Nxb5 Ba6 18.Rxa6 Rxa6 19.Nbd4 Nb8 20.Nc6 Rxc6 21.dxc6 Nxc6 é igual.' }],
  ['c6-s-A', '1', 's', '(s) A 11.e4', '11 e4 Ng4', { a: '=', c: '11.e4 Ng4 é igual.' }],
  ['c6-s-A', '2', 's', '(s) A 11.Nb5', '11 Nb5 Ne8', { c: '11.Nb5 Ne8.' }],
  ['c6', 's-B', 's', '(s) B', '10 e4 Re8 11 Re1 a6 12 a4 c4 13 Bf1 Nc5 14 Nd2 Qc7 15 Bxc4 Bh3', { a: '∞', r: 'Alburt–de Firmian, Campeonato dos EUA 1985', c: '10.e4 Re8 11.Re1 a6 12.a4 c4 13.Bf1 Nc5 14.Nd2 Qc7 15.Bxc4 Bh3: as pretas têm atividade pelo peão.' }],
  ['c6', 't', 't', '(t)', '12 a5 b5 13 axb6 Rxb6 14 Bf1 Re8 15 Nd2 Rb4 16 e4 Ne5', { a: '=', r: 'Kouatly–Lautier, Marselha 1988', c: '12.a5 b5 13.axb6 Rxb6 14.Bf1 Re8 15.Nd2 Rb4 16.e4 Ne5 é igual.' }],
  ['c6', 'u-A', 'u', '(u) 14...b4', '14... b4 15 Nb5', { a: '⩲', c: 'Com 14...b4 15.Nb5 as brancas ficam um pouco melhor.' }],
  ['c6', 'u-B', 'u', '(u) 14...Ng4', '15 Nxb5 Nde5 16 Nxe5 Nxe5 17 Be2 Qb6 18 Nc3 Bh3', { a: '∞', r: 'Scheeren–van der Wiel, Campeonato Holandês 1987', c: 'Depois de 14...Ng4 15.Nxb5 Nde5 16.Nxe5 Nxe5 17.Be2 Qb6 18.Nc3 Bh3, as pretas têm bom jogo pelo peão.' }],
]

const capitulo = {
  id: 'benoni-a',
  arquivo: 'benoni-a',
  nome: 'Benoni — Linha Principal 7.h3 (e 7.g3)',
  fonte: 'Modern Chess Openings — Benoni Defense, Main Line 7 h3 (and 7 g3) (pp. 653–654), colunas 1–6',
  base: '1. d4 Nf6 2. c4 c5 3. d5 e6 4. Nc3 exd5 5. cxd5 d6 6. Nf3 g6',
  corPadrao: 'b',
  ordem: 653,
  grupos: [
    { id: 'h3', nome: '7.h3', colunas: [1, 2, 3, 4] },
    { id: 'g3', nome: '7.g3', colunas: [5, 6] },
  ],
}

module.exports = { capitulo, colunas, notas }
