// Transcrição do MCO 15ª ed. — Defesa Benoni, outras variantes do 6º e 7º lances (pp. 657–658), colunas 13–18.
// Gerar: node scripts/mco/gerar.cjs benoni-c
// Formato: ver gambito-do-rei.cjs. Dicas em benoni-c-dicas.cjs.
//
// A tabela não traz avaliações; as colunas usam a da nota que as continua: 13 (d) =, 14 (g) =, 15 (k) =, 16 (p) =,
// 17 (r) "chances para os dois lados" ∞, 18 (w) =.
// Avaliações tiradas do texto: (b) "difícil quebrar o cravo" ⩲; (e) "ataque promissor" ±; (f) "chances iguais" =;
// (l) ∞; (o) "ganha" −+; (q) "posição agradável para as pretas" ∓; (u) ⩲.
// Sinais conferidos com zoom: (h) ± e ±, (j) ±, (s) ± e ⩲, (u) ⩲.
// Errata: (r) 18...fxe5 → 18...dxe5 (o peão f preto não alcança e5).

const B = '1 d4 Nf6 2 c4 c5 3 d5 e6 4 Nc3 exd5 5 cxd5 d6'
const G = `${B} 6 Nf3 g6 7 Bg5 h6 8 Bh4 Bg7`
const E = `${B} 6 e4 g6`

const colunas = {
  c13: [`${G} 9 e3 g5 10 Bg3 Nh5 11 Bd3 Nxg3 12 hxg3 Nd7 13 Qc2 a6`, 'bg5', '6.Nf3 g6 7.Bg5 h6 8.Bh4 Bg7 9.e3', '=',
    'Com 7.Bg5 as brancas cravam o cavalo de f6. Para quebrar o cravo as pretas precisam enfraquecer a ala do rei com ...h6 e ...g5, mas ganham o par de bispos e jogo ativo. Depois de 9.e3 g5 10.Bg3 Nh5 11.Bd3 Nxg3 12.hxg3 Nd7 13.Qc2 a6 14.a4 Qe7 15.Bf5 Rb8 16.a5 b5 17.axb6 Rxb6 18.Nd2 O-O 19.Nc4 Rb4 o jogo fica igual.'],
  c14: [`${G} 9 e4 a6 10 a4 g5 11 Bg3 Nh5 12 Be2 Nxg3 13 hxg3 Nd7`, 'bg5', '9.e4', '=',
    'Com 9.e4 as brancas ocupam o centro. As pretas fazem bem em jogar primeiro 9...a6! e só depois 10...g5: o imediato 9...g5 permite o golpe e5. Depois de 10.a4 g5 11.Bg3 Nh5 12.Be2 Nxg3 13.hxg3 Nd7 14.O-O O-O 15.Qc2 Rb8 16.a5 Qe7 o jogo fica igual.'],
  c15: [`${B} 6 Nf3 g6 7 Bf4 a6 8 a4 Qe7 9 h3 Nbd7 10 Nd2 Ne5 11 e4 Bg7 12 Be2 O-O 13 O-O Nfd7`, 'bf4', '7.Bf4', '=',
    'O 7.Bf4 cedo pressiona d6 e exige uma resposta precisa: 7...a6! 8.a4 Qe7! protege o peão. Depois de 9.h3 Nbd7 10.Nd2 Ne5 11.e4 Bg7 12.Be2 O-O 13.O-O Nfd7 14.Bh2 g5 15.f4 gxf4 16.Bxf4 Ng6 17.Bh2 Kh8 o jogo fica igual.'],
  c16: [`${B} 6 Nf3 g6 7 Nd2 Bg7 8 Nc4 O-O 9 Bf4 Ne8 10 Qd2 b6 11 e3 Ba6 12 a4 f5 13 h4 Bxc4`, 'nd2', '7.Nd2', '=',
    'Com 7.Nd2 as brancas fazem a manobra do cavalo para c4, de onde ele pressiona d6. Depois de 7...Bg7 8.Nc4 O-O 9.Bf4 Ne8 10.Qd2 b6 11.e3 Ba6 12.a4 f5 13.h4 Bxc4 14.Bxc4 a6 15.Be2 Nd7 as pretas trocaram o cavalo incômodo e o jogo fica igual.'],
  c17: [`${E} 7 Bd3 Bg7 8 Nge2 O-O 9 O-O a6 10 a4 Nbd7 11 h3 Qc7 12 Ng3 Re8 13 f4 Rb8`, 'e4', '6.e4 g6 7.Bd3', '∞',
    'Com 6.e4 as brancas evitam Nf3 para deixar o peão f livre. Depois de 6...g6 7.Bd3 Bg7 8.Nge2 O-O 9.O-O a6 10.a4 Nbd7 11.h3 Qc7 12.Ng3 Re8 13.f4 Rb8 as brancas preparam e5 e as pretas, ...c4 e ...b5. Depois de 14.Be3 c4 15.Bc2 Nc5 16.Qf3 b5 a posição fica aguda, com chances para os dois lados.'],
  c18: [`${E} 7 f3 Bg7 8 Bg5 h6 9 Be3 O-O 10 Qd2 Re8 11 Be2 h5 12 a4 a6 13 a5 b5`, 'e4', '7.f3', '=',
    'Com 7.f3 as brancas consolidam e4 e preparam Bg5 e Qd2. Depois de 7...Bg7 8.Bg5 h6 9.Be3 O-O 10.Qd2 Re8 11.Be2 h5 12.a4 a6 13.a5 b5 14.axb6 Qxb6 15.Bd1 Nbd7 16.Nge2 Ne5 17.b3 a5 18.O-O Ba6 o jogo fica igual.'],
}

const notas = [
  // Coluna 13 (e o tronco)
  ['c13', 'a', 'a', '(a)', '8... g5 9 Bg3 Nh5 10 Qa4+ Nd7 11 Qe4+ Qe7 12 Bxd6 Qxe4 13 Nxe4 f5 14 Bxf8 fxe4 15 Bxh6 Rxh6 16 Nxg5 e3', { a: '∓', c: 'As pretas também podem perseguir o bispo de imediato com 8...g5 9.Bg3 Nh5 10.Qa4+ Nd7 11.Qe4+ Qe7 12.Bxd6 Qxe4 13.Nxe4 f5 14.Bxf8 fxe4 15.Bxh6 Rxh6 16.Nxg5 e3!, melhor para as pretas.' }],
  ['c13-a', '1', 'a', '(a) 10.e3', '10 e3 Nxg3 11 hxg3 Bg7', { c: '10.e3 Nxg3 11.hxg3 Bg7 volta à coluna.' }],
  ['c13', 'b', 'b', '(b)', '9... O-O 10 Nd2', { a: '⩲', c: '9...O-O?! 10.Nd2 torna difícil quebrar o cravo.' }],
  ['c13', 'c-A', 'c', '(c) A', '11 Nd2 Nxg3 12 hxg3 Nd7 13 Nc4 Ne5 14 Nxe5 Bxe5', { a: '=', r: 'Bagirov–Savon, URSS 1973', c: '11.Nd2 Nxg3 12.hxg3 Nd7 13.Nc4 Ne5 14.Nxe5 Bxe5 é igual.' }],
  ['c13', 'c-B', 'c', '(c) B', '11 Bb5+ Kf8 12 Bd3 Nxg3 13 hxg3 Nd7 14 Qc2 Qe7 15 O-O h5', { a: '=', r: 'Deze–Velimirović, Sambor 1972', c: '11.Bb5+ Kf8 12.Bd3 Nxg3 13.hxg3 Nd7 14.Qc2 Qe7 15.O-O h5 é totalmente igual.' }],
  ['c13', 'd', 'd', '(d)', '14 a4 Qe7 15 Bf5 Rb8 16 a5 b5 17 axb6 Rxb6 18 Nd2 O-O 19 Nc4 Rb4', { a: '=', r: 'Engqvist–Wedberg, Estocolmo 1989', c: '14.a4 Qe7 15.Bf5 Rb8 16.a5 b5 17.axb6 Rxb6 18.Nd2 O-O 19.Nc4 Rb4 é igual.' }],
  // Coluna 14
  ['c14', 'e', 'e', '(e)', '9... g5 10 Bg3 Nh5 11 Bb5+ Kf8 12 e5 Nxg3 13 fxg3 dxe5 14 O-O a6 15 Bd3', { a: '±', r: 'Miles–Hernández, Biel 1977', c: 'As pretas devem evitar 9...g5 10.Bg3 Nh5 11.Bb5+ Kf8 12.e5! Nxg3 13.fxg3! dxe5 14.O-O a6 15.Bd3, com um ataque promissor para as brancas.' }],
  ['c14', 'f', 'f', '(f)', '10 Nd2 b5 11 Be2 Nbd7 12 O-O O-O 13 a4 b4 14 Ncb1 Re8 15 f4 Qc7 16 Bf3 c4 17 e5 c3', { a: '=', r: 'Mikhalevski–Psakhis, Campeonato Israelense 1996', c: '10.Nd2 b5 11.Be2 Nbd7 12.O-O O-O 13.a4 b4 14.Ncb1 Re8 15.f4 Qc7 16.Bf3 c4 17.e5! c3!, com chances iguais.' }],
  ['c14', 'g', 'g', '(g)', '14 O-O O-O 15 Qc2 Rb8 16 a5 Qe7', { a: '=', r: 'Martinez–de Firmian, Las Vegas 1993', c: '14.O-O O-O 15.Qc2 Rb8 16.a5 Qe7 é igual.' }],
  // Coluna 15
  ['c15', 'h', 'h', '(h)', '7... Bg7 8 Qa4+ Bd7 9 Qb3 Qc7 10 e4 O-O 11 Nd2 Nh5 12 Be3 f5 13 exf5 gxf5 14 Be2 f4 15 Bxc5', { a: '±', r: 'Korchnoi–Nunn, Londres 1984', c: '7...Bg7 8.Qa4+! Bd7 9.Qb3 Qc7 10.e4 O-O 11.Nd2 Nh5 12.Be3 f5 13.exf5 gxf5 14.Be2 f4 15.Bxc5! é bom para as brancas.' }],
  ['c15-h', '1', 'h', '(h) 9...b5', '9... b5 10 Bxd6 Qb6 11 Be5 O-O 12 e3 c4 13 Qd1', { a: '±', c: '9...b5 10.Bxd6 Qb6 11.Be5 O-O 12.e3 c4 13.Qd1 é bom para as brancas.' }],
  ['c15', 'i', 'i', '(i)', '8 e4 b5 9 Qe2 Be7 10 e5 dxe5 11 Bxe5 Nbd7 12 O-O-O Nxe5', { a: '=', r: 'Benjamin–de Firmian, Campeonato dos EUA 2002', c: '8.e4 b5 9.Qe2 Be7 10.e5 dxe5 11.Bxe5 Nbd7 12.O-O-O Nxe5 é igual.' }],
  ['c15-i', '1', 'i', '(i) 9.e5', '9 e5 dxe5 10 Nxe5 Bd6', { a: '∓', c: '9.e5 dxe5 10.Nxe5 Bd6 é melhor para as pretas.' }],
  ['c15', 'j', 'j', '(j)', '9... Bg7 10 Nd2', { a: '±', c: 'O natural 9...Bg7?! falha diante de 10.Nd2! e 11.Nc4, bom para as brancas.' }],
  ['c15', 'k', 'k', '(k)', '14 Bh2 g5 15 f4 gxf4 16 Bxf4 Ng6 17 Bh2 Kh8', { a: '=', r: 'Timoshenko–de Firmian, Olimpíada de Yerevan 1996', c: '14.Bh2 g5 15.f4 gxf4 16.Bxf4 Ng6 17.Bh2 Kh8 é igual.' }],
  // Coluna 16
  ['c16', 'l', 'l', '(l)', '8 e4 O-O 9 Be2 Re8 10 O-O Na6 11 f3 Nc7 12 a4 Nd7 13 Kh1 f5 14 exf5 gxf5 15 Nc4 Ne5', { a: '∞', r: 'van der Sterren–de Firmian, Antuérpia 1994', c: '8.e4 O-O 9.Be2 transpõe para a coluna 10 depois de 9...Re8 10.O-O. As pretas também podem escolher 9...Re8 10.O-O Na6 11.f3 Nc7 12.a4 Nd7 13.Kh1 f5 14.exf5 gxf5 15.Nc4 Ne5, obscuro.' }],
  ['c16', 'm', 'm', '(m)', '9 Bg5 Qe7 10 e3 Nbd7 11 Be2 Ne5 12 Nxe5 Qxe5 13 Bf4 Qe7 14 O-O Bf5 15 Rc1 a6 16 a4 Rfb8', { a: '=', r: 'Gulko–Wahls, Groningen 1990', c: '9.Bg5 Qe7 10.e3 Nbd7 11.Be2 Ne5 12.Nxe5 Qxe5 13.Bf4 Qe7 14.O-O Bf5 15.Rc1 a6 16.a4 Rfb8 é igual.' }],
  ['c16', 'n', 'n', '(n)', '10... Bxc3 11 bxc3 b5 12 Nb2 f5 13 e3 g5 14 Bg3 Qe7 15 Be2 Nf6', { a: '∞', r: 'Seirawan–D. Gurevich, Hollywood 1985', c: 'Agudo e arriscado é 10...Bxc3!? 11.bxc3 b5 12.Nb2 f5 13.e3 g5 14.Bg3 Qe7 15.Be2 Nf6, obscuro.' }],
  ['c16-n', '1', 'n', '(n) 11.Qxc3', '11 Qxc3 b5', { c: '11.Qxc3 b5, seguido de 12...b4.' }],
  ['c16', 'o', 'o', '(o)', '11 Nb5 Ba6 12 Nbxd6 Nxd6 13 Nxd6 g5 14 Bg3 f5', { a: '−+', c: '11.Nb5 Ba6 12.Nbxd6? Nxd6 13.Nxd6 g5! 14.Bg3 f5 ganha (Nunn).' }],
  ['c16', 'p', 'p', '(p)', '14 Bxc4 a6 15 Be2 Nd7', { a: '=', r: 'Farago–Velimirović, Amsterdã 1976', c: '14.Bxc4 a6 15.Be2 Nd7 é igual.' }],
  // Coluna 17
  ['c17', 'q', 'q', '(q)', '9... Re8 10 Ng3 Nbd7 11 h3 a6 12 a4 Qc7 13 Kh1 h5 14 f4 h4 15 Nge2 c4 16 Bc2 Nc5', { a: '∓', r: 'Hopman–Nijboer, Amsterdã 2006', c: '9...Re8 10.Ng3 Nbd7 11.h3 a6 12.a4 Qc7 13.Kh1 h5! é um bom plano. Depois de 14.f4 h4 15.Nge2 c4 16.Bc2 Nc5 as pretas tinham uma posição agradável.' }],
  ['c17-q', '1', 'q', '(q) 10.h3', '10 h3 c4', { c: '10.h3 c4!?.' }],
  ['c17', 'r', 'r', '(r)', '14 Be3 c4 15 Bc2 Nc5 16 Qf3 b5 17 axb5 axb5 18 e5 dxe5 19 fxe5 Rxe5 20 Bd4 Rg5 21 Nge2', { a: '∞', r: 'Akesson–Nataf, Rilton Cup 2005', c: '14.Be3 c4 15.Bc2 Nc5 16.Qf3 b5 17.axb5 axb5 18.e5 dxe5 19.fxe5 Rxe5 20.Bd4 Rg5 (ou 20...b4) 21.Nge2 dá chances aos dois lados nesta posição aguda. As pretas provavelmente deviam jogar 21...Nh5 aqui.' }],
  ['c17-r', '1', 'r', '(r) 20...b4', '20... b4', { c: '20...b4 também é possível.' }],
  // Coluna 18
  ['c18', 's', 's', '(s)', '8... O-O 9 Qd2 a6 10 a4 h6 11 Bxh6 Nxe4 12 Nxe4 Qh4+ 13 g3 Qxh6 14 Qxh6 Bxh6 15 Nxd6', { a: '⩲', r: 'Novikov–van Wely, Antuérpia 1997', c: '8...O-O 9.Qd2 a6 10.a4 h6 11.Bxh6 Nxe4 12.Nxe4 Qh4+ 13.g3 Qxh6 14.Qxh6 Bxh6 15.Nxd6 é um pouco melhor para as brancas.' }],
  ['c18-s', '1', 's', '(s) 10...Re8', '10... Re8 11 Be2 Qa5 12 Bf4 Qc7 13 a5', { a: '±', c: '10...Re8 11.Be2 Qa5 12.Bf4 Qc7 13.a5 é bom para as brancas.' }],
  ['c18', 't', 't', '(t)', '10 Nge2 Nbd7 11 Ng3 h5 12 Be2 a6 13 a4 h4 14 Nf1 Re8 15 Nd2 Nh5 16 Nc4 Ne5', { a: '=', r: 'Dao–Smirin, Las Palmas 1993', c: '10.Nge2 Nbd7 11.Ng3 h5 12.Be2 a6 13.a4 h4 14.Nf1 Re8 15.Nd2 Nh5 16.Nc4 Ne5 é igual.' }],
  ['c18', 'u', 'u', '(u)', '10... a6 11 a4 Nbd7 12 Nh3 Kh7 13 Nf2', { a: '⩲', c: '10...a6 11.a4 Nbd7 permite 12.Nh3 Kh7 13.Nf2 e 14.Be2, e as brancas têm boas casas para todas as peças.' }],
  ['c18', 'v', 'v', '(v)', '11 Bxh6 Nxe4 12 Nxe4 Qh4+ 13 g3 Qxh6', { a: '∓', c: 'Agora não 11.Bxh6?! Nxe4 12.Nxe4 Qh4+ 13.g3 Qxh6, melhor para as pretas.' }],
  ['c18', 'w', 'w', '(w)', '14 axb6 Qxb6 15 Bd1 Nbd7 16 Nge2 Ne5 17 b3 a5 18 O-O Ba6', { a: '=', r: 'Christiansen–Marin, Szirák 1987', c: '14.axb6 Qxb6 15.Bd1 Nbd7 16.Nge2 Ne5 17.b3 a5 18.O-O Ba6 é igual.' }],
]

const capitulo = {
  id: 'benoni-c',
  arquivo: 'benoni-c',
  nome: 'Benoni — Outros 6º e 7º lances',
  fonte: 'Modern Chess Openings — Benoni Defense, Other Sixth- and Seventh-Move Variations (pp. 657–658), colunas 13–18',
  base: '1. d4 Nf6 2. c4 c5 3. d5 e6 4. Nc3 exd5 5. cxd5 d6',
  corPadrao: 'b',
  ordem: 657,
  grupos: [
    { id: 'bg5', nome: '6.Nf3 g6 7.Bg5', colunas: [13, 14] },
    { id: 'bf4', nome: '7.Bf4', colunas: [15] },
    { id: 'nd2', nome: '7.Nd2', colunas: [16] },
    { id: 'e4', nome: '6.e4 g6 (sem Nf3)', colunas: [17, 18] },
  ],
}

module.exports = { capitulo, colunas, notas }
