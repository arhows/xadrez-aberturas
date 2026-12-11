// Transcrição do MCO 15ª ed. — Índia do Rei, Sistema do Fianqueto, Variante Panno (pp. 622–623), colunas 67–72.
// Gerar: node scripts/mco/gerar.cjs india-rei-l
// Formato: ver gambito-do-rei.cjs. Dicas em india-rei-l-dicas.cjs.
//
// Só a coluna 68 traz avaliação no fim (⩲, conferido com zoom); as outras usam a da nota que as continua:
// 67 (g) ⩲, 69 (o) ±, 70 (p) =, 71 (t) ⩱, 72 (w) ±.
// Avaliações tiradas do texto: (c) A "as brancas ficaram melhor" ⩲ e 9...Bg4 "agradável para as brancas" ⩲;
// (c) B "um pouco melhor para as brancas" ⩲; (d) "muito ruim para as pretas" ±; (h) as brancas abandonaram −+;
// (i) "com contrajogo" =; (m) 13.Rae1 "está tudo bem" =; (n) "boa compensação pela qualidade" =; (o) "muito bom para as
// brancas" ±; (p) "mais ou menos igual" =; (r) "ganhando para as brancas" +−; (s) "o peão passado vai dar trabalho" ⩲;
// (t) "bom jogo para as pretas" ⩱; (u) A "leve vantagem" ⩲, 9.e4 "bem para as pretas" =, (u) B "bem para as pretas" =,
// (u) C "mais espaço" ⩲; (v) "vantagem de espaço acentuada" ±; (w) "com vantagem" ±.
// Sinais conferidos com zoom: col. 68 ⩲, (g) ⩲, (q) 13.Rc1 ⩲, (m) =, (q) =.
// Ambíguos no livro: col. 71 "15 Re1" → Rfe1 e (u) A "13 Rb1" → Rab1 (as duas torres alcançam a casa).
// Errata: (c) B 13...exf5 → gxf5 (o peão preto de e5 não alcança f5; o lance seguinte, 14.Nh4 e4, mostra que o
// cavalo de e7 ficou em casa).
// As notas (a) ("7.d5 ou 7.h3 podem transpor"), (k) ("hoje uma das linhas principais") e (p) ("Ivanchuk–Shirov,
// Linares 1995") foram para o resumo das colunas 67, 69 e 70.

const B = '1 d4 Nf6 2 c4 g6 3 g3 Bg7 4 Bg2 O-O 5 Nc3 d6 6 Nf3 Nc6 7 O-O'

const colunas = {
  c67: [`${B} e5 8 d5 Ne7 9 c5 Ne8 10 cxd6 cxd6 11 e4 f5 12 exf5 gxf5 13 Qb3 h6 14 Nh4 Nf6 15 f4 e4 16 Rd1 Qa5`, 'e5', '7...e5', '⩲',
    'Na Variante Panno as pretas jogam ...Nc6 e esperam o roque branco (7.d5 ou 7.h3 podem transpor). Com 7...e5 8.d5 Ne7 o centro fica fechado; o 9.c5!? é a continuação mais agressiva. Depois de 9...Ne8 10.cxd6 cxd6 11.e4 f5 12.exf5 gxf5 13.Qb3 h6 14.Nh4 Nf6 15.f4 e4 16.Rd1 Qa5 17.Bh3 as pretas ficam engarrafadas.'],
  c68: [`${B} Rb8 8 h3 a6 9 e4 Nd7 10 Be3 Na5 11 b3 b5 12 cxb5 axb5 13 Qd2 b4 14 Nd5 c5 15 Bh6 e6 16 Bxg7 Kxg7`, 'rb8', '7...Rb8', '⩲',
    'Com 7...Rb8 as pretas preparam ...b5 antes de ...a6. O 8.h3 tira g4 das peças pretas e prepara e4. Depois de 8...a6 9.e4 Nd7 10.Be3 Na5 11.b3 b5 12.cxb5 axb5 13.Qd2 b4 14.Nd5 c5 15.Bh6 e6 16.Bxg7 Kxg7 as brancas trocam o bispo forte das pretas e ficam um pouco melhor.'],
  c69: [`${B} a6 8 d5 Na5 9 Nd2 c5 10 Qc2 Rb8 11 b3 b5 12 Bb2 Bh6 13 f4 bxc4 14 bxc4 e5 15 dxe6 Bxe6 16 Nd5 Rxb2`, 'a6', '7...a6 8.d5', '±',
    'Com 7...a6 as pretas preparam ...Rb8 e ...b5. A longa variante com 8.d5 Na5 9.Nd2 c5 10.Qc2 Rb8 11.b3 b5 12.Bb2 Bh6 13.f4 bxc4 14.bxc4 e5 15.dxe6 Bxe6 16.Nd5 Rxb2 é hoje considerada uma das linhas principais; depois de 17.Qxb2 a partida citada foi muito boa para as brancas.'],
  c70: [`${B} a6 8 Bg5 Rb8 9 Rc1 Bd7 10 e4 Bg4 11 h3 Bxf3 12 Bxf3 e5 13 dxe5 Nxe5 14 Be2 h6 15 Be3 b5 16 cxb5 axb5`, 'a6', '7...a6 8.Bg5', '=',
    'Com 8.Bg5 as brancas cravam o cavalo de f6 e só depois jogam e4. Depois de 8...Rb8 9.Rc1 Bd7 10.e4 Bg4 11.h3 Bxf3 12.Bxf3 e5 13.dxe5 Nxe5 14.Be2 h6 15.Be3 b5 16.cxb5 axb5 a posição fica mais ou menos igual (Ivanchuk–Shirov, Linares 1995).'],
  c71: [`${B} a6 8 h3 Rb8 9 Be3 b5 10 cxb5 axb5 11 Rc1 Na5 12 b3 b4 13 Na4 Bd7 14 Qc2 Bb5 15 Rfe1 c6 16 Nb2 Nd5`, 'a6', '7...a6 8.h3', '⩱',
    'Com 8.h3 as brancas tiram g4 das peças pretas. Depois de 8...Rb8 9.Be3 b5 10.cxb5 axb5 11.Rc1 Na5 12.b3 b4 13.Na4 Bd7 14.Qc2 Bb5 15.Rfe1 c6 16.Nb2 Nd5 17.Bd2 c5 as pretas ficam com bom jogo na ala da dama.'],
  c72: [`${B} Bf5 8 Ne1 Qc8 9 e4 Bh3 10 Nc2 Bxg2 11 Kxg2 e5 12 d5 Ne7 13 f3 Nd7 14 b4 a5 15 a3 axb4 16 axb4 Rxa1`, 'bf5', '7...Bf5', '±',
    'Com 7...Bf5 as pretas preparam ...Qc8 e ...Bh3 para trocar o bispo do fianqueto. O 8.Ne1 leva o cavalo a c2. Depois de 8...Qc8 9.e4 Bh3 10.Nc2 Bxg2 11.Kxg2 e5 12.d5 Ne7 13.f3 Nd7 14.b4 a5 15.a3 axb4 16.axb4 Rxa1 17.Nxa1 as brancas ficam com vantagem na ala da dama.'],
}

const notas = [
  // Coluna 67
  ['c67', 'b', 'b', '(b)', '8 dxe5 dxe5 9 Qxd8 Rxd8 10 Bg5 Be6', { a: '=', c: '8.dxe5 dxe5 9.Qxd8 Rxd8 10.Bg5 Be6 é igual.' }],
  ['c67', 'c-A', 'c', '(c) A', '9 e4 Ne8 10 Ne1 f5 11 Nd3 Nf6 12 Bg5 h6 13 Bxf6 Rxf6 14 f4 exf4 15 Nxf4 Kh7 16 Qd3 Rf8 17 Rae1', { a: '⩲', r: 'Kasparov–Ivanchuk, Riga 1995', c: 'A principal alternativa é 9.e4!?: depois de 9...Ne8 10.Ne1 f5 11.Nd3 Nf6 12.Bg5 h6 13.Bxf6 Rxf6 14.f4 exf4 15.Nxf4 Kh7 16.Qd3 Rf8 17.Rae1 as brancas ficaram melhor.' }],
  ['c67-c-A', '1', 'c', '(c) A 9...Bg4', '9... Bg4 10 h3 Bd7 11 c5 Ne8 12 cxd6 Nxd6 13 Re1', { a: '⩲', c: '9...Bg4?! 10.h3 Bd7 11.c5! Ne8 12.cxd6 Nxd6 13.Re1 é agradável para as brancas: as pretas costumam precisar do bispo das casas brancas para ajudar no ataque na ala do rei.' }],
  ['c67-c-A', '2', 'c', '(c) A 9...Nd7', '9... Nd7', { c: '9...Nd7 é inferior a 9...Ne8, porque deixa e6 muito fraca.' }],
  ['c67', 'c-B', 'c', '(c) B', '9 b4 Nd7 10 Rb1 a5 11 a3 h6 12 e4 f5 13 exf5 gxf5 14 Nh4 e4 15 Qb3 Ne5 16 f3', { a: '⩲', r: 'Karpov–J. Polgar, Dos Hermanas 1993', c: '9.b4!? Nd7 10.Rb1 a5 11.a3 h6 12.e4 f5 13.exf5 (necessário, senão o avanço ...f4 na ala do rei fica perigoso) 13...gxf5 14.Nh4 e4 15.Qb3 Ne5 16.f3 foi um pouco melhor para as brancas.' }],
  ['c67', 'd', 'd', '(d)', '9... dxc5 10 Nxe5', { a: '±', c: '9...dxc5? 10.Nxe5 é muito ruim para as pretas.' }],
  ['c67', 'e', 'e', '(e)', '10... Nxd6', { c: '10...Nxd6 é possível, mas não é tão confiável quanto 10...cxd6.' }],
  ['c67', 'f', 'f', '(f)', '11 a4', { c: '11.a4!? é uma alternativa interessante para as brancas.' }],
  ['c67', 'g', 'g', '(g)', '17 Bh3 Bd7 18 Be3 h5 19 a4', { a: '⩲', r: 'M. Horvath–Valach, Trenčín 1995', c: '17.Bh3 Bd7 18.Be3 h5 19.a4 deixa as pretas engarrafadas.' }],
  // Coluna 68
  ['c68', 'h', 'h', '(h)', '8 d5 Na5 9 Nd2 Nd7 10 Qc2 Ne5 11 b3 c6 12 Bb2 b5 13 dxc6 bxc4 14 Nxc4 Naxc4 15 bxc4 Bf5 16 Qc1 Rb4 17 c7 Qd7 18 Nd5 Rxb2', { a: '−+', r: 'Timman–Nijboer, Campeonato Holandês por Equipes 1997', c: '8.d5?! expõe as brancas a um jogo rápido na ala da dama, em que as pretas aproveitam ter jogado ...Rb8 em vez de ...a6: 8...Na5 9.Nd2 Nd7 10.Qc2 Ne5 11.b3 c6 12.Bb2 b5 13.dxc6 bxc4 14.Nxc4 Naxc4 15.bxc4 Bf5 16.Qc1 Rb4 17.c7 Qd7 18.Nd5 Rxb2 e as brancas abandonaram.' }],
  ['c68', 'i', 'i', '(i)', '9... b5 10 e5 Nd7 11 e6 fxe6 12 d5 exd5 13 cxd5 Na7 14 Nd4 Nf6 15 Re1 b4 16 Nce2 c5', { a: '=', r: 'Partenheimer–Nunn, Bundesliga 2001', c: '9...b5 é a principal alternativa: 10.e5 Nd7 11.e6 fxe6 12.d5 exd5 13.cxd5 Na7 14.Nd4 Nf6 15.Re1 b4! 16.Nce2 c5 dá contrajogo às pretas.' }],
  ['c68', 'j', 'j', '(j)', '10... e5 11 d5 Ne7 12 Qd2 Kh8 13 Ne1', { a: '⩲', c: '10...e5 11.d5 Ne7 12.Qd2 Kh8 13.Ne1 é um pouco melhor para as brancas, segundo Hübner.' }],
  // Coluna 69
  ['c69', 'l', 'l', '(l)', '10... e5', { c: '10...e5 é uma maneira jogável de evitar a variante principal.' }],
  ['c69', 'm', 'm', '(m)', '12... h5 13 h3 bxc4 14 bxc4 e5', { a: '=', r: 'Rogazenko–Magal, Istambul 2000', c: '12...h5!? 13.h3 bxc4 14.bxc4 e5 leva à igualdade.' }],
  ['c69-m', '1', 'm', '(m) 13.Rae1', '13 Rae1 bxc4 14 bxc4 h4', { a: '=', c: '13.Rae1 bxc4 14.bxc4 h4 está tudo bem para as pretas.' }],
  ['c69', 'n', 'n', '(n)', '14... Ng4 15 Nd1 Rxb2 16 Qxb2 Bg7 17 Qc1 e5 18 dxe6 Bxe6 19 Rb1 Bd4+ 20 Kh1 Re8', { a: '=', r: 'Khalifman–Radjabov, Moscou 2002', c: '14...Ng4!? 15.Nd1 Rxb2 16.Qxb2 Bg7 17.Qc1 e5! 18.dxe6 Bxe6 19.Rb1 Bd4+ 20.Kh1 Re8 dá às pretas boa compensação pela qualidade.' }],
  ['c69', 'o', 'o', '(o)', '17 Qxb2 Bg7 18 Qa3 Nxc4 19 Nxc4 Nxd5 20 Rac1 Nb4 21 Rfd1 d5 22 Kh1 dxc4 23 Rxd8 Rxd8 24 Qa5 Rd2 25 Qxc5 Nxa2 26 Rb1 Bb2 27 Qe3', { a: '±', r: 'Baburin–Polzin, Gifhorn 1992', c: '17.Qxb2 Bg7 18.Qa3 Nxc4 19.Nxc4 Nxd5 20.Rac1 Nb4 21.Rfd1 d5 22.Kh1 dxc4 23.Rxd8 Rxd8 24.Qa5 Rd2 25.Qxc5 Nxa2 26.Rb1 Bb2 27.Qe3! foi muito bom para as brancas.' }],
  // Coluna 71
  ['c71', 'q', 'q', '(q)', '8 e4 Bg4 9 Be3 Nd7 10 Ne2 Na5 11 Rc1 c5 12 b3 Nc6 13 d5 Nb4 14 a3 Bxf3 15 Bxf3 Nd3', { a: '=', r: 'Avrukh–Bologan, Istambul 2003', c: '8.e4 Bg4 9.Be3 Nd7 10.Ne2 Na5! 11.Rc1 c5 12.b3 Nc6 13.d5 Nb4 14.a3 Bxf3 15.Bxf3 Nd3! leva à igualdade.' }],
  ['c71-q', '1', 'q', '(q) 10...e5', '10... e5 11 d5 Ne7 12 Ne1 Nb6 13 Rc1', { a: '⩲', c: '10...e5 11.d5 Ne7 12.Ne1 Nb6 13.Rc1 é um pouco melhor para as brancas.' }],
  ['c71', 'r', 'r', '(r)', '9 a4 Na5 10 b3 c5 11 Bd2 Qb6 12 dxc5 Qxb3 13 Nd5 Nxd5 14 Bxa5 Qxc4 15 Rc1 Qa2 16 Ng5 e6 17 e4 b6 18 cxd6', { a: '+−', r: 'Sturua–Atalık, Atenas 1993', c: '9.a4!? Na5 10.b3 c5 11.Bd2 Qb6 12.dxc5 Qxb3? 13.Nd5 Nxd5 14.Bxa5 Qxc4 15.Rc1 Qa2 16.Ng5 e6 17.e4 b6 18.cxd6 estava ganhando para as brancas.' }],
  ['c71', 's', 's', '(s)', '10 Nd2 Na5 11 cxb5 axb5 12 b4 Nc4 13 Nxc4 bxc4 14 b5', { a: '⩲', c: '10.Nd2 merece atenção: depois de 10...Na5 11.cxb5 axb5 12.b4 Nc4 13.Nxc4 bxc4 14.b5 o peão passado das brancas na ala da dama vai dar trabalho.' }],
  ['c71', 't', 't', '(t)', '17 Bd2 c5', { a: '⩱', r: 'Voskanian–Zaitsev, Budapeste 1995', c: '17.Bd2 c5 deu bom jogo às pretas.' }],
  // Coluna 72
  ['c72', 'u-A', 'u', '(u) A', '8 Nh4 Bd7 9 h3 Ne8 10 d5 Na5 11 Qd3 c5 12 Bd2 a6 13 Rab1 b5 14 b3 Rb8 15 Ne4', { a: '⩲', r: 'I. Ivanov–Remlinger, Reno 1991', c: '8.Nh4 costuma ser inferior a 8.Ne1, porque de h4 o cavalo só pode voltar a f3, enquanto de e1 ele vai a c2. Depois de 8...Bd7 9.h3!? Ne8 10.d5 Na5 11.Qd3 c5 12.Bd2 a6 13.Rab1 b5 14.b3 Rb8 15.Ne4 as brancas ficaram com leve vantagem.' }],
  ['c72-u-A', '1', 'u', '(u) A 9.e4', '9 e4 e5 10 d5 Nd4 11 Be3 c5 12 dxc6 bxc6 13 Bxd4 exd4 14 Qxd4 Nd5', { a: '=', c: '9.e4 e5 10.d5 Nd4 11.Be3 c5 12.dxc6 bxc6 13.Bxd4 exd4 14.Qxd4 Nd5 está bem para as pretas.' }],
  ['c72', 'u-B', 'u', '(u) B', '8 b3 Ne4 9 Bb2 Nxc3 10 Bxc3 Be4 11 Qd2 d5', { a: '=', c: '8.b3 Ne4 9.Bb2 Nxc3 10.Bxc3 Be4 11.Qd2 d5 está bem para as pretas; 8.b3 é uma abordagem sem graça.' }],
  ['c72', 'u-C', 'u', '(u) C', '8 d5 Na5 9 Nd2 c6 10 e4 Bg4 11 f3 Bd7 12 Kh1 cxd5 13 cxd5 b5 14 Nb3', { a: '⩲', c: '8.d5!? Na5 9.Nd2 c6 10.e4 Bg4 11.f3 Bd7 12.Kh1 cxd5 13.cxd5 b5 14.Nb3 deixa as brancas com mais espaço.' }],
  ['c72', 'v', 'v', '(v)', '8... Na5 9 e4 Bg4 10 f3 Bd7 11 Qd3 c5 12 d5 a6 13 b3 b5 14 Rb1 e6 15 g4', { a: '±', r: 'Wojtkiewicz–Rasik, Budapeste 1993', c: '8...Na5 9.e4 Bg4 10.f3 Bd7 11.Qd3 c5 12.d5 a6 13.b3 b5 14.Rb1 e6 15.g4 deu às brancas uma vantagem de espaço acentuada.' }],
  ['c72', 'w', 'w', '(w)', '17 Nxa1 f5 18 Nb3 b6 19 Bg5', { a: '±', r: 'Maiwald–Vogt, Alemanha 1995', c: '17.Nxa1 f5 18.Nb3 b6 19.Bg5 deixa as brancas com vantagem.' }],
]

const capitulo = {
  id: 'india-rei-l',
  arquivo: 'india-rei-l',
  nome: 'Índia do Rei — Fianqueto, Variante Panno',
  fonte: "Modern Chess Openings — King's Indian Defense (pp. 622–623), colunas 67–72",
  base: '1. d4 Nf6 2. c4 g6 3. g3 Bg7 4. Bg2 O-O 5. Nc3 d6 6. Nf3 Nc6 7. O-O',
  corPadrao: 'b',
  ordem: 622,
  grupos: [
    { id: 'e5', nome: '7...e5', colunas: [67] },
    { id: 'rb8', nome: '7...Rb8', colunas: [68] },
    { id: 'a6', nome: '7...a6', colunas: [69, 70, 71] },
    { id: 'bf5', nome: '7...Bf5', colunas: [72] },
  ],
}

module.exports = { capitulo, colunas, notas }
