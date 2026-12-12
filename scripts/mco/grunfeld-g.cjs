// Transcrição do MCO 15ª ed. — Defesa Grünfeld, Neo-Grünfeld (pp. 647–648), colunas 37–42.
// Gerar: node scripts/mco/gerar.cjs grunfeld-g
// Formato: ver gambito-do-rei.cjs. Dicas em grunfeld-g-dicas.cjs.
//
// Avaliações das colunas: 39 traz "=" na tabela; as outras usam a da nota que as continua:
// 37 (e) ∓, 38 (g) =, 40 (n) =, 41 (s) =, 42 (v) ∞.
// Avaliações tiradas do texto: (d) B 8.Be3? "terrível para as brancas" ∓ e 13...exd5 "com vantagem" ⩲; (e) "bom para
// as pretas" ∓ e 16.Be3 "brancas um pouquinho melhor" ⩲; (i) "as pretas têm jogo fácil" = (só texto, foi para o resumo
// da coluna 39); (o) "melhor estrutura de peões" ⩲; (p) "suficiente para as pretas" = e 11...Nb4? "12.Qa4 ganha" +−;
// (r) A "as pretas ficam melhor" ∓, B 12...Bxc3 e 13...Qxd5 "iniciativa forte" ±, 13...Nxb2 "as peças valem mais que a
// dama" ⩲; (t) "jogo muito ativo para as pretas" ∞; (u) B "satisfatório para as pretas" =; (v) "chances para os dois
// lados" ∞. Sinais conferidos com zoom: (d) A ⩲, B ±; (m) B ⩲; (r) B ⩲; (u) A ⩲.
// Errata: (g) cortada em 16.Bf4 (o livro segue com "16...Bd7", lance repetido; o bispo preto já está em d7).
// As notas (f) ("forçado: não há como defender o peão d"), (h) ("contraria o propósito do esquema branco"), (i),
// (j) ("introduz a linha principal da Neo-Grünfeld") e (l) ("lance de espera útil") foram para os resumos.

const B = '1 d4 Nf6 2 c4 g6 3 g3 Bg7 4 Bg2 d5'
const X = `${B} 5 cxd5 Nxd5`
const F = `${X} 6 Nf3 O-O 7 O-O Nb6 8 Nc3 Nc6`

const colunas = {
  c37: [`${X} 6 e4 Nb6 7 Ne2 e5 8 d5 O-O 9 O-O c6 10 Nbc3 cxd5 11 exd5 Bf5 12 Ne4 Bxe4 13 Bxe4 Nc4`, 'e4', '5.cxd5 Nxd5 6.e4 Nb6', '∓',
    'A Neo-Grünfeld tem temas parecidos com os da Grünfeld, mas o bispo branco em fianqueto dá ao jogo um sabor de Catalã. A primeira partida foi Alekhine–Mikėnas, Kemeri 1937, em que as pretas igualaram. Com 5.cxd5 Nxd5 6.e4, a resposta mais agressiva, as brancas expulsam o cavalo e montam o centro. Depois de 6...Nb6 7.Ne2 e5 8.d5 O-O 9.O-O c6 10.Nbc3 cxd5 11.exd5 Bf5 12.Ne4 Bxe4 13.Bxe4 Nc4 o cavalo se instala em c4 e as pretas ficam bem.'],
  c38: [`${X} 6 e4 Nb4 7 d5 c6 8 a3 N4a6 9 Nc3 O-O 10 Nge2 cxd5 11 exd5 Nd7 12 O-O Ne5 13 h3 Nc4`, 'e4', '6...Nb4', '=',
    'Com 6...Nb4 o cavalo ataca d5 e c2. O 7.d5 é forçado, porque não há como defender o peão d (7.a3?! N4c6 8.d5 Nd4 deixa as brancas correndo o risco de se estender demais). Depois de 7...c6 8.a3 N4a6 9.Nc3 O-O 10.Nge2 cxd5 11.exd5 Nd7 12.O-O Ne5 13.h3 Nc4 14.b3 Nd6 a partida fica igual.'],
  c39: [`${X} 6 Nc3 Nxc3 7 bxc3 c5 8 e3 Qa5 9 Bd2 O-O 10 Ne2 Nc6 11 O-O Rd8 12 Nc1 Qc7 13 Nb3 b6`, 'nc3', '6.Nc3?!', '=',
    'O 6.Nc3?! contraria o propósito do esquema branco: depois de 6...Nxc3 7.bxc3 c5 as pretas pressionam o centro como na Grünfeld, sem que as brancas tenham o peão em e4. Com 8.e3 Qa5 9.Bd2 O-O 10.Ne2 Nc6 11.O-O Rd8 12.Nc1 Qc7 13.Nb3 b6 as pretas têm jogo fácil (Guliev–Mikhalevski, Biel 2001).'],
  c40: [`${F} 9 e3 Re8 10 Ne1 e5 11 d5 Na5 12 e4 c6 13 a4 cxd5`, 'nf3', '6.Nf3 ... 9.e3 Re8', '=',
    'O 6.Nf3 introduz a linha principal da Neo-Grünfeld: as brancas jogam pela vantagem com pouco risco. Depois de 6...O-O 7.O-O Nb6 8.Nc3 Nc6 9.e3 o 9...Re8 é um lance de espera útil, que prepara ...e5. Com 10.Ne1 e5 11.d5 Na5 12.e4 c6 13.a4 cxd5 14.exd5 Bd7 15.Ne4 Bf5! a partida fica mais ou menos igual.'],
  c41: [`${F} 9 d5 Na5 10 e4 c6 11 Bg5 h6 12 Bf4 cxd5 13 exd5 Nac4`, 'nf3', '9.d5', '=',
    'Com 9.d5 Na5 10.e4 as brancas ganham espaço no centro. Depois de 10...c6 (10...e6?! 11.Bg5! cria problemas) 11.Bg5!? h6 12.Bf4 cxd5 13.exd5 Nac4 a posição é parecida com a de 11.Bf4, só que o peão preto de h6 fica pendurado em algumas variantes; 14.Qe2 Bg4 15.Rac1 Rc8 leva à igualdade.'],
  c42: [`${B} 5 Nf3 O-O 6 O-O dxc4 7 Na3 c3 8 bxc3 c5 9 e3 Nc6 10 Qe2 Bf5 11 Rd1 Qb6 12 Bb2 Rfd8 13 Nc4 Qa6`, '5nf3', '5.Nf3 O-O 6.O-O dxc4', '∞',
    'Com 5.Nf3 O-O 6.O-O as brancas deixam as pretas capturarem em c4 e recuperam o peão com o cavalo. Depois de 6...dxc4 7.Na3 c3 8.bxc3 c5 9.e3 Nc6 10.Qe2 Bf5 11.Rd1 Qb6 12.Bb2 Rfd8 13.Nc4 Qa6 14.Bf1 Rac8 há chances para os dois lados.'],
}

const notas = [
  // Coluna 37 (e o tronco)
  ['c37', 'a', 'a', '(a)', '4 Nf3', { c: 'As brancas também podem transpor com 4.Nf3.' }],
  ['c37', 'b', 'b', '(b)', '4... O-O 5 Nc3 Nc6 6 Nf3 d5', { c: 'Para ficar numa Grünfeld depois de 4...O-O 5.Nc3, as pretas precisam tentar 5...Nc6 e responder 6.Nf3 com 6...d5.' }],
  ['c37-b', '1', 'b', '(b) 6.d5', '6 d5 Ne5', { c: '6.d5!? Ne5 ainda não foi testado.' }],
  ['c37', 'c', 'c', '(c)', '7 Nf3 Bg4 8 d5 c6', { a: '=', c: '7.Nf3!? Bg4 8.d5 c6 é igual.' }],
  ['c37', 'd-A', 'd', '(d) A', '7... c5 8 d5 e6 9 O-O O-O 10 Nbc3 Na6 11 Nf4 e5 12 Nd3 c4 13 Ne1 Bd7 14 Be3', { a: '⩲', r: 'Zhu Chen–Sutovsky, Gibraltar 2006', c: 'A melhor continuação das pretas provavelmente é 7...e5 ou 7...O-O e 8...e5. Outras: 7...c5 8.d5 e6 9.O-O O-O 10.Nbc3 Na6 11.Nf4 e5 12.Nd3 c4 13.Ne1 Bd7 14.Be3 é um pouco melhor para as brancas.' }],
  ['c37', 'd-B', 'd', '(d) B', '7... Nc6 8 d5 Na5 9 O-O c6 10 Nbc3 cxd5 11 exd5 O-O 12 Re1 e6 13 Nf4 e5 14 Nd3 Nac4 15 b3 e4 16 Nxe4 Bxa1 17 bxc4 Bg7 18 Qb3', { a: '±', r: 'Akopian–Shmuter, São Petersburgo 1993', c: '7...Nc6 8.d5 Na5 9.O-O c6 10.Nbc3 cxd5 11.exd5 O-O 12.Re1 e6 13.Nf4 e5!? 14.Nd3 Nac4 15.b3 e4 16.Nxe4 Bxa1 17.bxc4 Bg7 18.Qb3 é bom para as brancas. As pretas mantêm essas escolhas se rocarem no 7º lance.' }],
  ['c37-d-B', '1', 'd', '(d) B 8.Be3', '8 Be3 Nc4', { a: '∓', c: '8.Be3? Nc4! é terrível para as brancas.' }],
  ['c37-d-B', '2', 'd', '(d) B 13...exd5', '13... exd5 14 Nfxd5', { a: '⩲', c: 'Melhor era 13...exd5 14.Nfxd5, com vantagem para as brancas.' }],
  ['c37', 'e', 'e', '(e)', '14 Qb3 Nd6 15 Bg2 Nd7 16 Bd2 Nc5 17 Qa3 Nce4 18 Bb4 a5 19 Be1 Nc4 20 Qd3 Ned6', { a: '∓', r: 'Romanishin–Anand, match 1994', c: '14.Qb3 Nd6 15.Bg2 Nd7 16.Bd2 Nc5 17.Qa3 Nce4 18.Bb4 a5! 19.Be1 Nc4 20.Qd3 Ned6 foi bom para as pretas.' }],
  ['c37-e', '1', 'e', '(e) 16.Be3', '16 Be3 Qa5 17 Rfc1 Rfc8', { a: '⩲', c: '16.Be3 Qa5 17.Rfc1 Rfc8 deixa as brancas um pouquinho melhor.' }],
  ['c37-e', '2', 'e', '(e) 19.Bxe4', '19 Bxe4 axb4 20 Qxb4', { c: 'Segundo Anand, 19.Bxe4!? axb4 20.Qxb4 era uma tentativa melhor.' }],
  // Coluna 38
  ['c38', 'f', 'f', '(f)', '7 a3 N4c6 8 d5 Nd4', { c: '7.a3?! N4c6 8.d5 Nd4 deixa as brancas correndo o risco de se estender demais.' }],
  ['c38', 'g', 'g', '(g)', '14 b3 Nd6 15 Be3 Bd7 16 Bf4', { a: '=', r: 'Hefka–Nimtz, Mundial Sub-18 2003', c: '14.b3 Nd6 15.Be3 Bd7 16.Bf4 leva à igualdade.' }],
  // Coluna 40
  ['c40', 'k', 'k', '(k)', '7... c5 8 dxc5 Na6 9 Ng5 e6 10 Ne4 Bd7 11 Nbc3 Bc6 12 Nxd5 exd5', { a: '=', r: 'Wojtkiewicz–Nakamura, Virginia Beach 2004', c: '7...c5 8.dxc5 Na6 9.Ng5 e6 10.Ne4 Bd7 11.Nbc3 Bc6 12.Nxd5 exd5 leva à igualdade.' }],
  ['c40', 'm-A', 'm', '(m) A', '10 d5 Na5 11 Nd4 Bd7 12 Nb3 Nxb3 13 axb3 c6 14 e4 cxd5 15 exd5', { a: '=', r: 'Mikhalchishin–Janković, Liga Croata 2007', c: '10.d5 Na5 11.Nd4 Bd7 12.Nb3 Nxb3 13.axb3 c6 14.e4 cxd5 15.exd5 leva à igualdade.' }],
  ['c40', 'm-B', 'm', '(m) B', '10 Re1 e5 11 d5 Na5 12 e4 c6 13 b3 cxd5 14 exd5 Bg4 15 Ba3 e4 16 Nxe4 Qxd5 17 Qxd5 Nxd5 18 Rac1', { a: '⩲', r: 'Tkachiev–Iordachescu, Dresden 2007', c: '10.Re1 e5 11.d5 Na5 12.e4 c6 13.b3 cxd5 14.exd5 Bg4 15.Ba3 e4 16.Nxe4 Qxd5 17.Qxd5 Nxd5 18.Rac1 é um pouco melhor para as brancas.' }],
  ['c40', 'n', 'n', '(n)', '14 exd5 Bd7 15 Ne4 Bf5 16 Bg5 f6 17 Bd2 Nac4 18 Bc3 Bxe4 19 Bxe4 f5 20 Bd3 e4 21 Bxc4 Nxc4', { a: '=', r: 'Loginov–Mikhalevski, Beersheba × São Petersburgo 1998', c: '14.exd5 Bd7 15.Ne4 Bf5! 16.Bg5 f6 17.Bd2 Nac4 18.Bc3 Bxe4 19.Bxe4 f5 20.Bd3 e4 21.Bxc4 Nxc4 foi mais ou menos igual.' }],
  // Coluna 41
  ['c41', 'o', 'o', '(o)', '9... Bxc3 10 dxc6 Bg7 11 cxb7 Bxb7', { a: '⩲', c: '9...Bxc3?! 10.dxc6 Bg7 11.cxb7 Bxb7 deixa as brancas com a melhor estrutura de peões.' }],
  ['c41', 'p', 'p', '(p)', '10 Qc2 Nxd5 11 Rd1 c6 12 Ne1 Bd7 13 Nxd5 cxd5 14 Rxd5 e6', { a: '=', c: '10.Qc2 Nxd5 11.Rd1 c6 12.Ne1 Bd7 13.Nxd5 cxd5 14.Rxd5 e6 é suficiente para as pretas.' }],
  ['c41-p', '1', 'p', '(p) 11...Nb4', '11... Nb4 12 Qa4', { a: '+−', c: '11...Nb4? 12.Qa4 ganha.' }],
  ['c41', 'q', 'q', '(q)', '10... e6 11 Bg5', { c: 'Se 10...e6?!, então 11.Bg5! cria problemas.' }],
  ['c41', 'r-A', 'r', '(r) A', '11 dxc6 Nxc6 12 Qe2 Bg4', { a: '∓', c: '11.dxc6?! Nxc6 12.Qe2 Bg4! e as pretas ficam melhor.' }],
  ['c41', 'r-B', 'r', '(r) B', '11 Bf4 cxd5 12 exd5 Nac4 13 Qe2 Bg4 14 h3 Bxf3 15 Bxf3 Rc8 16 Rac1 Nd6 17 Rfe1 Re8 18 Nb5', { a: '⩲', r: 'Greenfeld–Neverov, Berlim 1995', c: '11.Bf4!? é uma alternativa decente: 11...cxd5 12.exd5 Nac4 13.Qe2 Bg4 14.h3 Bxf3 15.Bxf3 Rc8 16.Rac1 Nd6 17.Rfe1 Re8 18.Nb5 é um pouco melhor para as brancas.' }],
  ['c41-r-B', '1', 'r', '(r) B 12...Bxc3', '12... Bxc3 13 bxc3 Nxd5 14 Bh6 Re8 15 Qd4', { a: '±', c: '12...Bxc3 13.bxc3 Nxd5 14.Bh6 Re8 15.Qd4 dá às brancas uma iniciativa forte.' }],
  ['c41-r-B-1', '1', 'r', '(r) B 13...Qxd5', '13... Qxd5 14 Re1 Re8 15 Qc1', { a: '±', c: '13...Qxd5 14.Re1 Re8 15.Qc1 também dá às brancas uma iniciativa forte.' }],
  ['c41-r-B', '2', 'r', '(r) B 13...Nxb2', '13... Nxb2 14 Qxb2 Na4 15 Nxa4 Bxb2 16 Nxb2', { a: '⩲', c: '13...Nxb2 14.Qxb2 Na4 15.Nxa4 Bxb2 16.Nxb2: as peças valem mais que a dama.' }],
  ['c41', 's', 's', '(s)', '14 Qe2 Bg4 15 Rac1 Rc8 16 b3 Nd6 17 Be5 Bxf3 18 Bxf3 Re8 19 Rfe1', { a: '=', r: 'Navara–Miroshnichenko, Campeonato Europeu 2004', c: 'É parecido com 11.Bf4, só que o peão preto de h6 fica pendurado em algumas variantes. 14.Qe2 Bg4 15.Rac1 Rc8 16.b3 Nd6 17.Be5 Bxf3 18.Bxf3 Re8 19.Rfe1 leva à igualdade.' }],
  // Coluna 42
  ['c42', 't', 't', '(t)', '7 Ne5 Nc6 8 Nxc6 bxc6 9 Bxc6 Bh3', { a: '∞', c: '7.Ne5 Nc6! 8.Nxc6 bxc6 9.Bxc6 Bh3 dá às pretas um jogo muito ativo.' }],
  ['c42', 'u-A', 'u', '(u) A', '7... Nc6 8 Nxc4 Be6 9 b3 a5 10 a4 Bd5 11 Bb2 Nb4 12 e3 Be4 13 Nfe5 Bxg2 14 Kxg2 Nd7 15 Nd3 Nxd3 16 Qxd3', { a: '⩲', r: 'Georgiev–Rogers, Alemanha 1997', c: '7...Nc6 8.Nxc4 Be6 9.b3 a5 10.a4 Bd5 11.Bb2 Nb4 12.e3 Be4 13.Nfe5 Bxg2 14.Kxg2 Nd7 15.Nd3 Nxd3 16.Qxd3 é um pouco melhor para as brancas.' }],
  ['c42', 'u-B', 'u', '(u) B', '7... Na6 8 Nxc4 c5 9 dxc5 Be6 10 Nfe5 Nxc5 11 Be3 Rc8 12 Rc1 Nd5 13 Bd4 b6', { a: '=', r: 'Dydyshko–Ftáčnik, República Tcheca 1998', c: '7...Na6 8.Nxc4 c5 9.dxc5 Be6 10.Nfe5 Nxc5 11.Be3 Rc8 12.Rc1 Nd5 13.Bd4 b6 foi satisfatório para as pretas.' }],
  ['c42', 'u-C', 'u', '(u) C', '7... Ne8', { c: '7...Ne8!? também é possível.' }],
  ['c42', 'v', 'v', '(v)', '14 Bf1 Rac8', { a: '∞', r: 'Georgiev–Areshchenko, Aberto de Coventry 2005', c: '14.Bf1 Rac8 dá chances para os dois lados.' }],
]

const capitulo = {
  id: 'grunfeld-g',
  arquivo: 'grunfeld-g',
  nome: 'Neo-Grünfeld',
  fonte: 'Modern Chess Openings — Grünfeld Defense, Neo-Grünfeld (pp. 647–648), colunas 37–42',
  base: '1. d4 Nf6 2. c4 g6 3. g3 Bg7 4. Bg2 d5',
  corPadrao: 'b',
  ordem: 647,
  grupos: [
    { id: 'e4', nome: '5.cxd5 Nxd5 6.e4', colunas: [37, 38] },
    { id: 'nc3', nome: '6.Nc3', colunas: [39] },
    { id: 'nf3', nome: '6.Nf3 (linha principal)', colunas: [40, 41] },
    { id: '5nf3', nome: '5.Nf3', colunas: [42] },
  ],
}

module.exports = { capitulo, colunas, notas }
