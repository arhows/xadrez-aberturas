// Transcrição do MCO 15ª ed. — Gambito Benko, variantes recusadas (pp. 669–671), colunas 13–18.
// Gerar: node scripts/mco/gerar.cjs benko-c
// Formato: ver gambito-do-rei.cjs. Dicas em benko-c-dicas.cjs.
//
// Avaliações das colunas: 16 traz "=" na tabela; as outras usam a da nota que as continua: 13 (e) =, 14 (i) ∓,
// 15 (n) =, 17 (t) =, 18 (z) "chances para os dois lados" ∞.
// Avaliações tiradas do texto: (a) A "mais ou menos igual" =; (f) A "o cavalo de a4 está fora de jogo" =, B =;
// (g) "vantagem simples" ⩲; (h) =; (k) 7.b4 "faca de dois gumes" ∞; (l) e (z) "chances para os dois lados" ∞;
// (m) "excelente compensação pela dama" ∞; (u) ∞; (w) "mais ou menos igual" = e 10...Qa5 "favorece as brancas" ⩲;
// (y) "obscuro" ∞. Sinais conferidos com zoom: (a) B ⩲, (k) ⩲ e ±.
// A linha 6...Qa5+ da nota (k) parte de 5...axb5 6.e4 (por isso o 7...b4 é possível).
// SAN: (q) A "8 Nge2" → 8.Ne2 (o cavalo de c3 está cravado).
// As notas (j), (s) e (x) só têm texto e foram para os resumos.

const B = '1 d4 Nf6 2 c4 c5 3 d5 b5'
const A = `${B} 4 cxb5 a6`

const colunas = {
  c13: [`${B} 4 Nf3 b4 5 a3 g6 6 axb4 cxb4 7 e4 Nxe4 8 Qd4 Nf6 9 Rxa7 Rxa7 10 Qxa7 Na6 11 Be3 d6 12 Be2 Bg7`, 'nf3', '4.Nf3 b4 5.a3', '=',
    'Recusar o gambito leva a um jogo totalmente diferente. Sem capturar em c4, as brancas ficam numa defesa indiana mais tradicional, com estrutura de Índia do Rei ou de Benoni. Com 4.Nf3 b4 5.a3 as brancas atacam a corrente de peões. Depois de 5...g6 6.axb4 cxb4 7.e4 Nxe4 8.Qd4 Nf6 9.Rxa7 Rxa7 10.Qxa7 Na6 11.Be3 d6 12.Be2 Bg7 13.Nbd2 Qd7 14.Qb6 Qb7 o jogo fica igual.'],
  c14: [`${B} 4 a4 b4 5 Nd2 g6 6 e4 d6 7 Ngf3 Bg7 8 g3 e6 9 Bh3 exd5 10 Bxc8 Qxc8 11 cxd5 O-O 12 O-O c4`, 'a4', '4.a4 b4 5.Nd2', '∓',
    'Com 4.a4 as brancas fixam o peão em b4 sem capturar. O natural 4...bxc4?! 5.Nc3, seguido de e4 e da captura em c4, dá às brancas uma vantagem simples. Depois de 4...b4 5.Nd2 g6 6.e4 d6 7.Ngf3 Bg7 8.g3 e6 9.Bh3 exd5 10.Bxc8 Qxc8 11.cxd5?! (mais seguro era 11.exd5) O-O 12.O-O c4! as pretas tomam a iniciativa: 13.Qc2 c3 14.bxc3 bxc3 15.Nb3 Qg4! (Schmidt–Kasparov) é melhor para elas.'],
  c15: [`${A} 5 f3 e6 6 e4 exd5 7 exd5 Bd6 8 Qe2+ Kf8 9 Nc3 axb5 10 Be3 c4 11 Nxb5 Qa5+ 12 Nc3 Nxd5`, 'cxb5', '4.cxb5 a6 5.f3!?', '=',
    'As colunas 15, 16 e 18 começam com 4.cxb5, mas depois de 4...a6 as brancas não tentam segurar o peão. O 5.f3!? é a linha mais aguda e tática contra o Benko: as brancas montam o centro enquanto as pretas recuperam o peão. Depois de 5...e6 6.e4 exd5 7.exd5 Bd6 8.Qe2+ Kf8 9.Nc3 axb5 10.Be3 c4 11.Nxb5 Qa5+ 12.Nc3 Nxd5 13.Qxc4 Nxc3 14.bxc3 Nc6 15.Kf2 Ba6 16.Qb3 Bxf1 17.Kxf1 Re8 o jogo fica igual.'],
  c16: [`${A} 5 b6 d6 6 Nc3 g6 7 Nf3 Bg7 8 e4 O-O 9 Be2 Nbd7 10 a4 a5 11 O-O Nxb6 12 Bf4 Ne8`, 'cxb5', '5.b6', '=',
    'Com 5.b6 as brancas querem se desenvolver e deixar as pretas congestionadas na ala da dama, o que pode funcionar se as pretas não estiverem atentas. Não há pressa em capturar em b6. Depois de 5...d6 6.Nc3 g6 7.Nf3 Bg7 8.e4 O-O 9.Be2 Nbd7 10.a4 a5 11.O-O Nxb6 12.Bf4 Ne8 o jogo fica igual (Shaked–Shirov, Tilburg 1997).'],
  c17: [`${A} 5 e3 g6 6 Nc3 Bg7 7 a4 O-O 8 Ra3 d6 9 Nge2 Nbd7 10 Nf4 Ne8 11 h4 axb5 12 Nxb5 Nc7`, 'cxb5', '5.e3', '=',
    'Com 5.e3 as brancas tentam segurar o peão sem perder o direito de rocar. As pretas buscam o contrajogo normal do Benko, trocando em b5 em algum momento. Depois de 5...g6 6.Nc3 Bg7 7.a4 O-O 8.Ra3 d6 9.Nge2 Nbd7 10.Nf4 Ne8! 11.h4 axb5 12.Nxb5 Nc7 13.h5 Nxb5 14.Bxb5 Ba6 15.hxg6 hxg6 16.Be2 Qb6 17.O-O Bxe2 18.Nxe2 Rfb8 o jogo fica igual.'],
  c18: [`${A} 5 Nc3 axb5 6 e4 b4 7 Nb5 d6 8 Bf4 Nbd7 9 Nf3 Nxe4 10 Qe2 f5 11 Ng5 Ndf6 12 f3 Nxd5`, 'nc3', '5.Nc3 axb5 6.e4', '∞',
    'Com 5.Nc3 axb5 6.e4 as brancas sacrificam um peão por chances de ataque e oportunidades táticas. Depois de 6...b4 7.Nb5 d6 8.Bf4! Nbd7 9.Nf3 Nxe4 o jogo fica muito estranho e a posição preta parece frágil, mas isso é normal nesta linha. Depois de 10.Qe2 f5 11.Ng5 Ndf6 12.f3 Nxd5 13.Nxe4! Nxf4 14.Nexd6+ Kd7 15.Qe5 exd6 16.O-O-O Qf6 17.Qxc5 Ne6 há chances para os dois lados numa posição aguda e divertida.'],
}

const notas = [
  // Coluna 13 (e o tronco)
  ['c13', 'a-A', 'a', '(a) A', '4... Bb7 5 a4 b4 6 Nbd2 d6 7 e4 g6 8 b3 Bg7 9 Bb2 O-O 10 g3 e5 11 Bg2 Nbd7 12 O-O Qe7 13 Ne1 Rfe8 14 Nd3 Bc8', { a: '=', c: '4...Bb7!? 5.a4 b4 6.Nbd2 d6 7.e4 g6 8.b3 Bg7 9.Bb2 O-O 10.g3 e5 11.Bg2 Nbd7 12.O-O Qe7 13.Ne1 Rfe8 14.Nd3 Bc8 é uma posição mais ou menos igual.' }],
  ['c13', 'a-B', 'a', '(a) B', '4... bxc4 5 Nc3', { a: '⩲', c: '4...bxc4 5.Nc3 e 6.e4 é um pouco melhor para as brancas.' }],
  ['c13', 'b-A', 'b', '(b) A', '5 Nbd2 g6 6 e4 Bg7 7 Bd3 d6 8 O-O O-O 9 Re1 Nbd7 10 h3 Nb6 11 Nf1 Re8', { a: '=', r: 'Krupoder–Afromeev, Tula 2001', c: '5.Nbd2 g6 6.e4 Bg7 7.Bd3 d6 8.O-O O-O 9.Re1 Nbd7 10.h3 Nb6 11.Nf1 Re8 é igual.' }],
  ['c13', 'b-B', 'b', '(b) B', '5 Bg5 d6 6 Nbd2 g6 7 e4 Bg7 8 Bd3 O-O 9 h3 a5 10 O-O a4 11 a3 Qa5 12 e5 dxe5 13 Nxe5 e6 14 Re1 Ra7 15 Qf3 Nfd7', { a: '=', r: 'Chekov–Fishbein, Moscou 1989', c: '5.Bg5 d6 6.Nbd2 (6.Bxf6!?) 6...g6 7.e4 Bg7 8.Bd3 O-O 9.h3 a5 10.O-O a4 11.a3 Qa5 12.e5 dxe5 13.Nxe5 e6 14.Re1 Ra7 15.Qf3 Nfd7 é igual.' }],
  ['c13-b-B', '1', 'b', '(b) B 6.Bxf6', '6 Bxf6', { c: '6.Bxf6!? é uma alternativa.' }],
  ['c13', 'c', 'c', '(c)', '5... Na6 6 axb4 Nxb4 7 Nc3 d6 8 e4 g6 9 Be2 Bg7 10 O-O O-O 11 Bf4 Bg4 12 h3', { a: '⩲', r: 'I. Sokolov–Kir. Georgiev, Sarajevo 1998', c: '5...Na6 6.axb4 Nxb4 7.Nc3 d6 8.e4 g6 9.Be2 Bg7 10.O-O O-O 11.Bf4 Bg4 12.h3 é um pouco melhor para as brancas.' }],
  ['c13', 'd', 'd', '(d)', '7 Be3 a5 8 g3 Bg7 9 Bg2 O-O 10 O-O Bb7 11 Nbd2 d6 12 Bd4 Nbd7 13 Re1 Qc7 14 e4 Nc5 15 Qc2 e5 16 Bxc5 dxc5', { a: '=', r: 'I. Sokolov–Wilder, Preston 1989', c: '7.Be3 a5 8.g3 Bg7 9.Bg2 O-O 10.O-O Bb7 11.Nbd2 d6 12.Bd4 Nbd7 13.Re1 Qc7 14.e4 Nc5 15.Qc2 e5 16.Bxc5 dxc5 é igual.' }],
  ['c13', 'e', 'e', '(e)', '13 Nbd2 Qd7 14 Qb6 Qb7', { a: '=', r: 'I. Sokolov–van Wely, Wijk aan Zee 2004', c: '13.Nbd2 Qd7 14.Qb6 Qb7 é igual.' }],
  // Coluna 14
  ['c14', 'f-A', 'f', '(f) A', '4 Nc3 b4 5 Na4 d6', { a: '=', c: '4.Nc3?! b4! 5.Na4 d6 é igual: o cavalo de a4 está fora de jogo.' }],
  ['c14', 'f-B', 'f', '(f) B', '4 e3 bxc4', { a: '=', c: 'Contra 4.e3 quase tudo serve às pretas: 4...bxc4 ou 4...g6 é igual.' }],
  ['c14-f-B', '1', 'f', '(f) B 4...g6', '4... g6', { a: '=', c: '4...g6 também é igual.' }],
  ['c14', 'g', 'g', '(g)', '4... bxc4 5 Nc3', { a: '⩲', c: 'Contra o natural 4...bxc4?! 5.Nc3, seguido de e4 e da captura em c4, dá às brancas uma vantagem simples.' }],
  ['c14', 'h', 'h', '(h)', '11 exd5 O-O 12 O-O', { a: '=', c: 'As brancas ficam seguras com 11.exd5 O-O 12.O-O, igual. O lance jogado permite às pretas tomar a iniciativa.' }],
  ['c14', 'i', 'i', '(i)', '13 Qc2 c3 14 bxc3 bxc3 15 Nb3 Qg4', { a: '∓', r: 'Schmidt–Kasparov, Olimpíada de Dubai 1986', c: '13.Qc2 c3 14.bxc3 bxc3 15.Nb3 Qg4! é melhor para as pretas.' }],
  // Coluna 15
  ['c15', 'k-A', 'k', '(k) 5...axb5', '5... axb5 6 e4 d6 7 Bxb5+ Bd7', { c: 'Se as pretas querem uma posição normal de Benko, devem jogar 5...axb5 6.e4 d6 7.Bxb5+ Bd7.' }],
  ['c15-k-A', '1', 'k', '(k) 6...Qa5+', '6... Qa5+ 7 Bd2 b4 8 Na3 d6 9 Nc4 Qd8 10 Bd3 e6 11 dxe6 Bxe6 12 Ne2 d5 13 exd5 Nxd5 14 O-O Be7 15 Qc2 h6 16 Bf5', { a: '⩲', r: 'Gabriel–Fedorowicz, Nova York 1995', c: 'Contra 5...axb5 6.e4 Qa5+ as brancas podem jogar 7.Bd2 b4 8.Na3! d6 9.Nc4 Qd8 10.Bd3 e6 11.dxe6 Bxe6 12.Ne2 d5 13.exd5 Nxd5 14.O-O Be7 15.Qc2 h6 16.Bf5, um pouco melhor para elas.' }],
  ['c15-k-A-1', '1', 'k', '(k) 7.b4', '7 b4 cxb4 8 Nd2 b3 9 Qxb3 e6 10 Bxb5 Ba6', { a: '∞', c: '7.b4 cxb4 8.Nd2 b3!? 9.Qxb3 e6 10.Bxb5 Ba6 é uma faca de dois gumes.' }],
  ['c15-k-A-1', '2', 'k', '(k) 9...Qc7', '9... Qc7 10 a3', { a: '±', c: '9...Qc7 10.a3! é bom para as brancas.' }],
  ['c15', 'l', 'l', '(l)', '6... c4 7 Bxc4 Bc5 8 Ne2 Qb6 9 Nbc3 axb5 10 Bxb5 O-O 11 Bg5 Ne8 12 Qd2 Bf2+ 13 Kf1 Bc5 14 Nd1 Na6 15 Be3 d6', { a: '∞', r: 'Shipov–Nesterov, Moscou 1994', c: 'Aqui há muitos gambitos possíveis. Uma tentativa é 6...c4!? 7.Bxc4 Bc5 8.Ne2 Qb6 9.Nbc3 axb5 10.Bxb5 O-O 11.Bg5 Ne8 12.Qd2 Bf2+ 13.Kf1 Bc5 14.Nd1 Na6 15.Be3 d6, com chances para os dois lados.' }],
  ['c15-l', '1', 'l', '(l) 7.Nc3', '7 Nc3 axb5 8 dxe6 fxe6 9 e5 b4', { a: '∓', r: 'Gabriel–Sagalchik, Nova York 1995', c: '7.Nc3 axb5 8.dxe6 fxe6 9.e5 b4! é melhor para as pretas.' }],
  ['c15', 'm', 'm', '(m)', '7 e5 Qe7 8 Qe2 Ng8 9 Nc3 Bb7 10 Nh3 c4 11 Be3 axb5 12 O-O-O Qb4 13 Nf4 Ne7 14 Bb6 Na6 15 Rxd5 Qxc3+ 16 bxc3 Nxd5 17 Qe4 Ba3+ 18 Kd2 Nc5 19 Bxc5 Bxc5 20 Nxd5 Rxa2+', { a: '∞', r: 'Adianto–Mariano, Malásia 2005', c: '7.e5 Qe7 8.Qe2 Ng8 9.Nc3 Bb7 10.Nh3 c4 11.Be3 axb5 12.O-O-O Qb4 13.Nf4 Ne7 14.Bb6 Na6 15.Rxd5 Qxc3+?! 16.bxc3 Nxd5 17.Qe4 Ba3+ 18.Kd2 Nc5 19.Bxc5 Bxc5 20.Nxd5 Rxa2+, com excelente compensação pela dama.' }],
  ['c15', 'n', 'n', '(n)', '13 Qxc4 Nxc3 14 bxc3 Nc6 15 Kf2 Ba6 16 Qb3 Bxf1 17 Kxf1 Re8', { a: '=', r: 'Siskin–Krivoseja, Kiev 1997', c: '13.Qxc4 Nxc3 14.bxc3 Nc6 15.Kf2 Ba6 16.Qb3 Bxf1 17.Kxf1 Re8 é igual.' }],
  // Coluna 16
  ['c16', 'o', 'o', '(o)', '5... e6 6 Nc3 exd5 7 Nxd5 Nxd5 8 Qxd5 Nc6 9 Nf3 Be7 10 e4 Rb8 11 Bc4 O-O 12 O-O Rxb6 13 Qh5 d6 14 Ng5 Bxg5 15 Bxg5', { a: '⩲', r: 'Lautier–Richter, Alemanha 1998', c: 'Não há pressa em capturar em b6. Uma alternativa aguda é 5...e6 6.Nc3 exd5 7.Nxd5 Nxd5 8.Qxd5 Nc6 9.Nf3 Be7 10.e4 Rb8 11.Bc4 O-O 12.O-O Rxb6 13.Qh5 d6 14.Ng5 Bxg5 15.Bxg5, um pouco melhor para as brancas.' }],
  ['c16-o', '1', 'o', '(o) 10...Bb7', '10... Bb7 11 Bc4 O-O 12 Qf5 Qxb6 13 O-O d6 14 Bd2', { a: '⩲', r: 'Salov–Lautier, Enghien-les-Bains 1999', c: '10...Bb7 11.Bc4 O-O 12.Qf5 Qxb6 13.O-O d6 14.Bd2 é um pouco melhor para as brancas.' }],
  ['c16-o', '2', 'o', '(o) 12...Na5', '12... Na5', { c: '12...Na5 merece atenção.' }],
  ['c16', 'p', 'p', '(p)', '9 a4 Qxb6 10 a5 Qc7 11 Be2 Nbd7 12 O-O Rb8 13 h3 Ne8 14 Qc2 Qb7 15 Ra2 Nc7', { a: '=', r: 'Shipov–Mecking, ACP Blitz 2004', c: '9.a4 Qxb6 10.a5 Qc7 11.Be2 Nbd7 12.O-O Rb8 13.h3 Ne8 14.Qc2 Qb7 15.Ra2 Nc7 é igual.' }],
  // Coluna 17
  ['c17', 'q-A', 'q', '(q) A', '5... axb5 6 Bxb5 Qa5+ 7 Nc3 Bb7 8 Ne2 Nxd5 9 O-O Nxc3 10 Nxc3 e6 11 a4 Nc6 12 e4 Be7 13 Bf4 Qd8 14 Qd3 O-O 15 Rad1 Nd4 16 Be5 Bf6 17 Bd6 Be7', { a: '=', r: 'Shirov–Adams, Dortmund 1992', c: '5...axb5 6.Bxb5 Qa5+ 7.Nc3 Bb7 8.Ne2 Nxd5 9.O-O Nxc3 10.Nxc3 e6 11.a4 Nc6 12.e4 Be7 13.Bf4 Qd8 14.Qd3 O-O 15.Rad1 Nd4 16.Be5 Bf6 17.Bd6 Be7 é igual.' }],
  ['c17-q-A', '1', 'q', '(q) A 8...Bxd5', '8... Bxd5 9 O-O Bc6 10 a4 e6', { a: '∞', r: 'Khenkin–Claesen, Antuérpia 1995', c: '8...Bxd5!? 9.O-O Bc6 10.a4 e6 é obscuro.' }],
  ['c17-q-A', '2', 'q', '(q) A 9...Nf6', '9... Nf6', { c: '9...Nf6 perde tempo.' }],
  ['c17', 'q-B', 'q', '(q) B', '5... Bb7 6 Nc3 Qa5 7 bxa6 Bxd5 8 Bd2 Bc6 9 Nf3 Qc7 10 Bd3', { a: '⩲', c: '5...Bb7 6.Nc3 Qa5 7.bxa6 Bxd5 8.Bd2 Bc6 9.Nf3 Qc7 10.Bd3 é um pouco melhor para as brancas.' }],
  ['c17', 'r', 'r', '(r)', '8... Bb7 9 Nf3 axb5 10 Bxb5 e6 11 dxe6 fxe6 12 Qd6 Bxf3 13 gxf3 Qc8 14 O-O Ne8 15 Qg3 Nc6', { a: '=', r: 'Petursson–Fedorowicz, Reykjavik 1990', c: 'A resposta mais aguda é 8...Bb7!?, preparando o golpe ...e6 no centro. Depois de 9.Nf3 e6 10.dxe6 fxe6 11.Qd6 Qc8 12.Be2 axb5 13.axb5! as pretas têm problemas de desenvolvimento; por isso devem jogar 9...axb5 10.Bxb5 e6 11.dxe6 fxe6 12.Qd6 Bxf3 13.gxf3 Qc8 14.O-O Ne8 15.Qg3 Nc6, igual.' }],
  ['c17-r', '1', 'r', '(r) 9...e6', '9... e6 10 dxe6 fxe6 11 Qd6 Qc8 12 Be2 axb5 13 axb5', { a: '⩲', c: '9...e6 10.dxe6 fxe6 11.Qd6 Qc8 12.Be2 axb5 13.axb5! deixa as pretas com problemas de desenvolvimento.' }],
  ['c17', 't', 't', '(t)', '13 h5 Nxb5 14 Bxb5 Ba6 15 hxg6 hxg6 16 Be2 Qb6 17 O-O Bxe2 18 Nxe2 Rfb8', { a: '=', r: 'Azmaiparashvili–Topalov, Burgas 1994', c: '13.h5 Nxb5 14.Bxb5 Ba6 15.hxg6 hxg6 16.Be2 Qb6 17.O-O Bxe2 18.Nxe2 Rfb8 é igual.' }],
  // Coluna 18
  ['c18', 'u', 'u', '(u)', '5... Qa5 6 b6 Bb7 7 Bd2 Qxb6 8 e4 e6', { a: '∞', c: 'As pretas têm um jeito razoável de evitar a linha principal: 5...Qa5!? 6.b6 Bb7! 7.Bd2 Qxb6 8.e4 e6, com chances para os dois lados.' }],
  ['c18-u', '1', 'u', '(u) 6.bxa6', '6 bxa6 g6', { c: 'Contra 6.bxa6 g6 a posição da dama em a5 não prejudica as pretas.' }],
  ['c18', 'v', 'v', '(v)', '6 Nxb5 Ba6 7 Nc3', { c: '6.Nxb5 Ba6 7.Nc3 transpõe para as linhas normais do gambito aceito.' }],
  ['c18', 'w', 'w', '(w)', '8... Nxe4 9 Bd3 g5 10 Be3 Bd7 11 Qe2 Qa5 12 Nf3 Bg7 13 O-O h6 14 a3 O-O 15 h4 g4 16 Nd2 Nf6 17 Nb3 Qd8', { a: '=', r: 'Kepjokin–Pervn, Pavlograd 1997', c: 'Uma alternativa séria é 8...Nxe4 9.Bd3 g5 10.Be3 Bd7 11.Qe2 Qa5 12.Nf3 Bg7 13.O-O h6!? 14.a3 O-O 15.h4 g4 16.Nd2 Nf6 17.Nb3 Qd8, com complicações numa posição mais ou menos igual.' }],
  ['c18-w', '1', 'w', '(w) 9.Qe2', '9 Qe2 g5', { c: '9.Qe2? g5!.' }],
  ['c18-w', '2', 'w', '(w) 10...Qa5', '10... Qa5 11 Ne2 f5 12 O-O f4 13 Bc1 Nf6 14 Re1 Kf7 15 b3 Nbd7 16 Bb2 Ne5 17 Bxe5 dxe5 18 f3 Bb7 19 Bc4', { a: '⩲', r: 'I. Sokolov–Hendriks, Campeonato Holandês 1996', c: '10...Qa5 11.Ne2 f5 12.O-O f4 13.Bc1 Nf6 14.Re1 Kf7 15.b3 Nbd7 16.Bb2 Ne5 17.Bxe5 dxe5 18.f3 Bb7 19.Bc4 favorece as brancas.' }],
  ['c18', 'y', 'y', '(y)', '10 Bd3 f5 11 Nh4 Qa5 12 O-O Ba6 13 Qe2 g5', { a: '∞', c: '10.Bd3 f5 11.Nh4 Qa5 12.O-O Ba6 13.Qe2 g5 é obscuro.' }],
  ['c18', 'z', 'z', '(z)', '13 Nxe4 Nxf4 14 Nexd6+ Kd7 15 Qe5 exd6 16 O-O-O Qf6 17 Qxc5 Ne6', { a: '∞', c: '13.Nxe4! Nxf4 14.Nexd6+ Kd7 15.Qe5 exd6 16.O-O-O Qf6 17.Qxc5 Ne6, com chances para os dois lados numa posição aguda e divertida.' }],
  ['c18-z', '1', 'z', '(z) 13.fxe4', '13 fxe4 Nxf4', { a: '∓', c: '13.fxe4 Nxf4 é melhor para as pretas.' }],
]

const capitulo = {
  id: 'benko-c',
  arquivo: 'benko-c',
  nome: 'Gambito Benko — Recusado',
  fonte: 'Modern Chess Openings — Benko Gambit, Declined Variations (pp. 669–671), colunas 13–18',
  base: '1. d4 Nf6 2. c4 c5 3. d5 b5',
  corPadrao: 'b',
  ordem: 669,
  grupos: [
    { id: 'nf3', nome: '4.Nf3', colunas: [13] },
    { id: 'a4', nome: '4.a4', colunas: [14] },
    { id: 'cxb5', nome: '4.cxb5 a6 (5.f3, 5.b6, 5.e3)', colunas: [15, 16, 17] },
    { id: 'nc3', nome: '5.Nc3 axb5 6.e4', colunas: [18] },
  ],
}

module.exports = { capitulo, colunas, notas }
