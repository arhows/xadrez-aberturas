// Transcrição do MCO 15ª ed. — Defesa Grünfeld, Variante das Trocas 7.Nf3 (pp. 636–638), colunas 7–12.
// Gerar: node scripts/mco/gerar.cjs grunfeld-b
// Formato: ver gambito-do-rei.cjs. Dicas em grunfeld-b-dicas.cjs.
//
// Nenhuma coluna traz avaliação no fim; cada uma usa a da nota que a continua:
// 7 (e) =, 8 (h) ∓, 9 (i) =, 10 (n) A ⩲, 11 (s) =, 12 (w) =.
// Avaliações tiradas do texto: (b) e (k) "compensação pelo peão" ∞; (f) A "chances para os dois lados" ∞, B "igual" =;
// (g) "pretas um pouco melhor" ⩱; (i) "posição igual" =; (j) 11.d5 "boa compensação" ∞; (l) "bom para as brancas" ±;
// (n) A "chances de ataque" ⩲, B "compensação suficiente pela torre" ∞; (q) "jogo pelo peão" ∞;
// (r) "alguns problemas para as pretas" ⩲; (s) "chances iguais" =; (v) "bom para as pretas" ∓.
// Sinais conferidos com zoom: (a) e (d) ±; (j), (o), (p) A, (u) A e B ⩲; (h) ∓.
// Erratas: (q) "15...Nc3+" → Nc2+ (o cavalo de b4 não chega a c3; de c2 dá xeque e depois captura em e3);
// (s) "16...Rfc8" → Rdc8 (a torre de f8 já foi para d8 no 12º lance; Rdc8 é também a escolha do Stockfish).
// Ambíguos no livro: (d) e (j) "16...Re8" → Rfe8 (as duas torres alcançam e8).
// A nota (t) ("as pretas conseguem um jogo confortável sem dificuldade") foi para o resumo da coluna 12.

const B = '1 d4 Nf6 2 c4 g6 3 Nc3 d5 4 cxd5 Nxd5 5 e4 Nxc3 6 bxc3 Bg7 7 Nf3 c5'
const R = `${B} 8 Rb1 O-O 9 Be2`
const Q = `${R} cxd4 10 cxd4 Qa5+`

const colunas = {
  c07: [`${Q} 11 Bd2 Qxa2 12 O-O Bg4 13 Be3 Nc6 14 d5 Na5 15 Bg5 b6`, 'rb1', '9...cxd4 ... 12...Bg4', '=',
    'Com 7.Nf3 as brancas não temem a cravada ...Bg4 e desenvolvem o cavalo no lugar natural. Depois de 7...c5 8.Rb1 a torre sai da diagonal do bispo de g7 e pressiona b7. Com 9...cxd4 10.cxd4 Qa5+ 11.Bd2 Qxa2 as pretas pegam o peão de a2 e as brancas jogam pelo desenvolvimento e pelo centro. Depois de 12.O-O Bg4 13.Be3 Nc6 14.d5 Na5 15.Bg5 b6 16.Bxe7 Rfe8 17.d6 a partida acaba igual.'],
  c08: [`${Q} 11 Bd2 Qxa2 12 O-O Na6 13 Bg5 h6 14 Bh4 g5 15 Bg3 Bg4`, 'rb1', '12...Na6', '∓',
    'Com 12...Na6 o cavalo vai para c7 ou b4 pela borda. Depois de 13.Bg5 h6 14.Bh4 g5 15.Bg3 Bg4 16.Rxb7 Rfd8 17.d5 Nc5 as pretas ficam melhor.'],
  c09: [`${Q} 11 Qd2 Qxd2+ 12 Bxd2 b6 13 Be3 e6 14 Bd3 Bb7 15 Ke2 Nc6`, 'rb1', '11.Qd2 (troca de damas)', '=',
    'Com 11.Qd2 as brancas trocam as damas e defendem o peão de a2. Depois de 11...Qxd2+ 12.Bxd2 b6 13.Be3 e6 14.Bd3 Bb7 15.Ke2 Nc6 o final fica igual.'],
  c10: [`${R} Nc6 10 d5 Ne5 11 Nxe5 Bxe5 12 Qd2 e6 13 f4 Bg7 14 c4 b6 15 Bb2 Bxb2`, 'rb1', '9...Nc6 10.d5', '⩲',
    'Com 9...Nc6 as pretas adiam a troca em d4. O 10.d5 ganha espaço e empurra o cavalo para e5. Depois de 10...Ne5 11.Nxe5 Bxe5 12.Qd2 e6 13.f4 Bg7 14.c4 b6 15.Bb2 Bxb2 16.Rxb2 as brancas ficam com chances de ataque.'],
  c11: [`${B} 8 Be3 O-O 9 Rc1 Qa5 10 Qd2 cxd4 11 cxd4 Qxd2+ 12 Nxd2 Rd8 13 Nf3 Nc6 14 d5 Na5 15 Bg5 Bd7`, 'be3', '8.Be3', '=',
    'Com 8.Be3 o bispo apoia d4 e as brancas preparam Rc1. Depois de 8...O-O 9.Rc1 Qa5 10.Qd2 cxd4 as pretas precisam ter cuidado se quiserem evitar a troca de damas. Com 11.cxd4 Qxd2+ 12.Nxd2 Rd8 13.Nf3 Nc6 14.d5 Na5 15.Bg5 Bd7 16.Bd3 as chances são iguais.'],
  c12: [`${B} 8 Bb5+ Nc6 9 O-O cxd4 10 cxd4 O-O 11 Be3 Bg4 12 Bxc6 bxc6 13 Rc1 Qa5 14 Qd2 Qxd2 15 Nxd2 Rfd8`, 'bb5', '8.Bb5+', '=',
    'Com 8.Bb5+ as brancas forçam o cavalo a ir para c6, onde pode ser trocado. Nesta linha as pretas conseguem um jogo confortável sem dificuldade: 8...Nc6 9.O-O cxd4 10.cxd4 O-O 11.Be3 Bg4 12.Bxc6 bxc6 13.Rc1 Qa5 14.Qd2 Qxd2 15.Nxd2 Rfd8 leva a um final igual.'],
}

const notas = [
  // Coluna 7 (e o tronco)
  ['c07', 'a', 'a', '(a)', '5... Nb6 6 Be3 Bg7 7 h3 O-O 8 Nf3 N8d7 9 a4 a5 10 Qb3', { a: '±', r: 'Karpov–Kessler, Wolfsburg 2007', c: '5...Nb6?! deixa as brancas com o controle total do centro depois de 6.Be3 Bg7 7.h3! O-O 8.Nf3 N8d7 9.a4 a5 10.Qb3.' }],
  ['c07', 'b', 'b', '(b)', '13 Bg5 h6 14 Be3 Nc6 15 d5 Na5 16 Bc5', { a: '∞', r: 'Aleksandrov–Shirov, Olimpíada de Turim 2006', c: '13.Bg5!? h6 14.Be3 Nc6 15.d5 Na5 16.Bc5 dá às brancas compensação pelo peão.' }],
  ['c07', 'c', 'c', '(c)', '14 Rxb7 Rab8 15 Rxb8 Rxb8 16 h3 Bxf3 17 Bxf3 e6 18 d5 Ne5', { a: '=', r: 'Wells–Rowson, Londres 1998', c: '14.Rxb7!? Rab8 15.Rxb8 Rxb8 16.h3 Bxf3 17.Bxf3 e6 18.d5 Ne5 leva à igualdade.' }],
  ['c07', 'd', 'd', '(d)', '14... Bxf3 15 Bxf3 Na5 16 Bg5 Rfe8 17 e5 Nc4 18 d6 Nxe5 19 Bd5', { a: '±', r: 'Kramnik–Svidler, Linares 1999', c: '14...Bxf3 15.Bxf3 Na5 16.Bg5 Rfe8 17.e5! Nc4 18.d6 Nxe5 19.Bd5 é bom para as brancas (na partida a ordem foi 14...Na5 15.Bg5 Bxf3 16.Bxf3).' }],
  ['c07-d', '1', 'd', '(d) 15...Ne5', '15... Ne5', { c: 'Em vez de 15...Na5, talvez 15...Ne5 seja melhor.' }],
  ['c07', 'e', 'e', '(e)', '16 Bxe7 Rfe8 17 d6 Nc6 18 Bb5 Nxe7 19 Bxe8 Rxe8 20 dxe7 Qa3 21 h3 Bxf3 22 Qxf3 Qxf3 23 gxf3 Rxe7 24 Rfd1 Be5', { a: '=', r: 'Gelfand–van Wely, Wijk aan Zee 2007', c: '16.Bxe7 Rfe8 17.d6 Nc6 18.Bb5 Nxe7 19.Bxe8 Rxe8 20.dxe7 Qa3 21.h3 Bxf3 22.Qxf3 Qxf3 23.gxf3 Rxe7 24.Rfd1 Be5 leva à igualdade.' }],
  // Coluna 8
  ['c08', 'f-A', 'f', '(f) A', '12... b6 13 Qc1 Qe6 14 Re1 Qxe4 15 Ne5 Bf5 16 Qb2 Nd7 17 Bf3 Qh4 18 Nxd7 Bxd7 19 Bxa8 Rxa8', { a: '∞', r: 'Malakhatko–Wang Yue, Balagne 2007', c: '12...b6 13.Qc1 Qe6 14.Re1 Qxe4 15.Ne5 Bf5 16.Qb2 Nd7 17.Bf3 Qh4 18.Nxd7 Bxd7 19.Bxa8 Rxa8 dá chances aos dois lados.' }],
  ['c08', 'f-B', 'f', '(f) B', '12... Qe6 13 Qc2 Qd6 14 d5 Na6', { a: '=', c: '12...Qe6 13.Qc2 Qd6 14.d5 Na6 é igual.' }],
  ['c08', 'g', 'g', '(g)', '14 Bxe7 Re8 15 Ra1 Qe6 16 Bh4 Qxe4 17 Bxa6 bxa6 18 Re1 Qc6', { a: '⩱', r: 'Atalik', c: '14.Bxe7 Re8 15.Ra1 Qe6 16.Bh4 Qxe4 17.Bxa6 bxa6 18.Re1 Qc6 deixa as pretas um pouco melhor.' }],
  ['c08', 'h', 'h', '(h)', '16 Rxb7 Rfd8 17 d5 Nc5 18 Rxe7 Bf6 19 Rc7 Nxe4', { a: '∓', c: '16.Rxb7 Rfd8 17.d5 Nc5 18.Rxe7 Bf6 19.Rc7 Nxe4 é melhor para as pretas.' }],
  // Coluna 9
  ['c09', 'i', 'i', '(i)', '16 Rhc1 Rfc8 17 Rc4', { a: '=', r: 'Dao Thien Hai–Sasikiran, Liga Asiática 2007', c: '16.Rhc1 Rfc8 17.Rc4, e nesta posição igual os jogadores combinaram o empate.' }],
  // Coluna 10
  ['c10', 'j', 'j', '(j)', '9... b6 10 O-O Bb7 11 Qd3 Ba6 12 Qe3 e6 13 Bxa6 Nxa6 14 Rd1 Qd7 15 Qe2 Qa4 16 Bg5 Rfe8 17 Qd2 f6 18 Bh6', { a: '⩲', r: 'Ftáčnik–Banas, Passau 1994', c: '9...b6 10.O-O Bb7 11.Qd3 Ba6 12.Qe3 e6 13.Bxa6 Nxa6 14.Rd1 Qd7 15.Qe2 Qa4 16.Bg5 Rfe8 17.Qd2 f6 18.Bh6: as brancas têm boas chances de ataque.' }],
  ['c10-j', '1', 'j', '(j) 11.d5', '11 d5 Bxc3 12 Bc4 Bg7 13 Qd3 Qc8 14 Bg5 Re8 15 e5', { a: '∞', r: 'Haba–Banas, Áustria 1997', c: '11.d5 Bxc3 12.Bc4 Bg7 13.Qd3 Qc8 14.Bg5 Re8 15.e5 dá às brancas boa compensação pelo peão.' }],
  ['c10', 'k', 'k', '(k)', '10 Be3 cxd4 11 cxd4 Qa5+ 12 Bd2 Qxa2 13 d5 Ne5 14 Nxe5 Bxe5 15 O-O', { a: '∞', r: 'Alzate–Clavijo, EUA 1998', c: '10.Be3 cxd4 11.cxd4 Qa5+ 12.Bd2 Qxa2 13.d5 Ne5 14.Nxe5 Bxe5 15.O-O dá compensação suficiente pelo peão.' }],
  ['c10', 'l', 'l', '(l)', '10... Bxc3+ 11 Bd2 Bxd2+ 12 Qxd2 Na5 13 h4 Bg4 14 Ng5 Bxe2 15 Kxe2 e6 16 h5 Nc4 17 Qc1 exd5 18 hxg6 fxg6 19 Rxh7 Qf6 20 f4 b6 21 Rb3 Rae8 22 Rbh3', { a: '±', r: 'Avrukh–Sutovsky, Ashdod 2004', c: '10...Bxc3+?! 11.Bd2 Bxd2+ 12.Qxd2 Na5 13.h4! Bg4 14.Ng5 Bxe2 15.Kxe2 e6 16.h5 Nc4 17.Qc1 exd5 18.hxg6 fxg6 19.Rxh7 Qf6 20.f4 b6 21.Rb3 Rae8 22.Rbh3 foi bom para as brancas.' }],
  ['c10', 'm', 'm', '(m)', '13... Bc7 14 O-O exd5 15 exd5 Ba5 16 f5 Bxf5 17 Rxb7 Qd6 18 Bc4 Rfb8 19 Rxb8+ Rxb8 20 Qg5 Rb1 21 Bf4 Rxf1+ 22 Kxf1 Qb6 23 Be5 Qb1+ 24 Kf2 Qc2+', { a: '=', r: 'Bacrot–Sutovsky, Copa do Mundo da FIDE 2005', c: '13...Bc7 14.O-O exd5 15.exd5 Ba5 16.f5 Bxf5 17.Rxb7 Qd6 18.Bc4 Rfb8 19.Rxb8+ Rxb8 20.Qg5 Rb1 21.Bf4 Rxf1+ 22.Kxf1 Qb6 23.Be5 Qb1+ 24.Kf2 Qc2+ leva à igualdade.' }],
  ['c10', 'n-A', 'n', '(n) A', '16 Rxb2 Re8 17 Bf3 e5 18 f5 Qd6 19 Qg5 Kg7 20 Rf2', { a: '⩲', r: 'Sasikiran–Predojević, Sarajevo 2006', c: '16.Rxb2 Re8 17.Bf3 e5 18.f5 Qd6 19.Qg5 Kg7 20.Rf2 dá às brancas chances de ataque.' }],
  ['c10', 'n-B', 'n', '(n) B', '16 Qxb2 exd5 17 cxd5 Re8 18 e5 Qxd5 19 Bf3 Qc4 20 Bxa8 Qxf4 21 Bf3 Rxe5+ 22 Kf1', { a: '∞', r: 'Huzman–Sutovsky, Tel Aviv 1998', c: '16.Qxb2 exd5 17.cxd5 Re8 18.e5 Qxd5 19.Bf3 Qc4 20.Bxa8 Qxf4 21.Bf3 Rxe5+ 22.Kf1 dá às pretas compensação suficiente pela torre.' }],
  // Coluna 11
  ['c11', 'o', 'o', '(o)', '8... Bg4 9 Qd2 cxd4 10 cxd4 Nc6 11 Rd1 O-O 12 Be2 Qa5 13 O-O Rfc8 14 h3 Bxf3 15 Bxf3 Qxd2 16 Rxd2 Na5 17 Bg5 Nc4 18 Rd3', { a: '⩲', r: 'I. Sokolov–Mamedyarov, Gotemburgo 2005', c: '8...Bg4 9.Qd2 cxd4 10.cxd4 Nc6 11.Rd1 O-O 12.Be2 Qa5 13.O-O Rfc8 14.h3 Bxf3 15.Bxf3 Qxd2 16.Rxd2 Na5 17.Bg5 Nc4 18.Rd3 é um pouco melhor para as brancas.' }],
  ['c11-o', '1', 'o', '(o) 9...O-O', '9... O-O 10 Ng5 cxd4 11 cxd4 Nc6 12 h3 Bd7 13 Rb1 Rc8 14 Nf3', { a: '⩲', r: 'Karpov–Kasparov, Campeonato Mundial 1990', c: '9...O-O 10.Ng5! cxd4 11.cxd4 Nc6 12.h3 Bd7 13.Rb1 Rc8 14.Nf3: as brancas ficaram um pouco melhor, com o centro intocável.' }],
  ['c11', 'p-A', 'p', '(p) A', '10... e6 11 Bh6 Rd8 12 h4 cxd4 13 Bxg7 Kxg7 14 cxd4 Qxd2+ 15 Kxd2 Nc6 16 Ke3', { a: '⩲', r: 'Karpov, simultânea', c: 'Se quiserem evitar a troca de damas, as pretas precisam ter cuidado. 10...e6?! 11.Bh6 Rd8 12.h4 cxd4 13.Bxg7 Kxg7 14.cxd4 Qxd2+ 15.Kxd2 Nc6 16.Ke3 é um pouco melhor para as brancas.' }],
  ['c11', 'p-B', 'p', '(p) B', '10... Rd8 11 Be2 Nc6 12 d5 e6 13 O-O exd5 14 exd5 Ne7 15 c4 Qxd2 16 Nxd2 b6 17 Bg5', { a: '⩲', r: 'Yermolinsky–Fedorowicz, Aberto de Nova York 1996', c: '10...Rd8!? 11.Be2 Nc6 12.d5 e6 13.O-O exd5 14.exd5 Ne7 15.c4 Qxd2 16.Nxd2 b6 17.Bg5 deixou as brancas um pouco melhor.' }],
  ['c11', 'q', 'q', '(q)', '12... Nc6 13 d5 Nb4 14 Bc4 Bb2 15 Rb1 Nc2+ 16 Ke2 Nxe3 17 Rxb2 Nxg2 18 Rc1 g5 19 Rb3 Nf4+ 20 Ke3', { a: '∞', r: 'Portisch–Adorján, Hungria 1991', c: '12...Nc6 13.d5 Nb4 14.Bc4 Bb2 15.Rb1 Nc2+ 16.Ke2 Nxe3 17.Rxb2 Nxg2 18.Rc1 g5 19.Rb3 Nf4+ 20.Ke3: as brancas têm jogo pelo peão.' }],
  ['c11', 'r', 'r', '(r)', '13 Nb3 e6 14 Bg5 f6 15 Be3 f5 16 exf5 gxf5 17 Bg5 Rf8 18 Bb5', { a: '⩲', r: 'Kobalia–Najer, Sochi 2005', c: '13.Nb3 e6 14.Bg5 f6 15.Be3 f5 16.exf5 gxf5 17.Bg5 Rf8 18.Bb5 deu alguns problemas às pretas.' }],
  ['c11', 's', 's', '(s)', '16 Bd3 Rdc8 17 O-O e6 18 Bd2 b6', { a: '=', r: 'Kramnik–Svidler, Dortmund 2004', c: '16.Bd3 Rdc8 17.O-O e6 18.Bd2 b6 dá chances iguais.' }],
  // Coluna 12
  ['c12', 'u-A', 'u', '(u) A', '8... Nd7 9 O-O O-O 10 Bg5 h6 11 Bf4 Qa5 12 Qb3 g5 13 Bxd7 Bxd7 14 Be5', { a: '⩲', r: 'Huzman–Sutovsky, Pula 2000', c: '8...Nd7 9.O-O O-O 10.Bg5 h6 11.Bf4 Qa5 12.Qb3 g5 13.Bxd7 Bxd7 14.Be5 é um pouco melhor para as brancas.' }],
  ['c12', 'u-B', 'u', '(u) B', '8... Bd7 9 Be2 cxd4 10 cxd4 Bc6 11 Qd3 O-O 12 O-O e6 13 Bg5', { a: '⩲', c: '8...Bd7 9.Be2 cxd4 10.cxd4 Bc6 11.Qd3 O-O 12.O-O e6 13.Bg5 é um pouco melhor para as brancas.' }],
  ['c12', 'v', 'v', '(v)', '9 d5 a6 10 Ba4 b5 11 dxc6 Qxd1+ 12 Kxd1 bxa4 13 Kc2 f5 14 e5 Be6 15 Be3 Bd5 16 Bxc5 Bxc6', { a: '∓', r: 'Khermlin–Veingold, URSS 1982', c: '9.d5 a6 10.Ba4 b5 11.dxc6 Qxd1+ 12.Kxd1 bxa4 13.Kc2 f5 14.e5 Be6 15.Be3 Bd5 16.Bxc5 Bxc6 foi bom para as pretas.' }],
  ['c12', 'w', 'w', '(w)', '16 Nb3 a5 17 Rxc6 a4 18 Nc5 Bxd4 19 Bxd4 Rxd4 20 f3 Rc8', { a: '=', r: 'Kramnik–Svidler, Melody Amber 2007', c: '16.Nb3 a5 17.Rxc6 a4 18.Nc5 Bxd4 19.Bxd4 Rxd4 20.f3 Rc8 leva à igualdade.' }],
]

const capitulo = {
  id: 'grunfeld-b',
  arquivo: 'grunfeld-b',
  nome: 'Grünfeld — Trocas, 7.Nf3',
  fonte: 'Modern Chess Openings — Grünfeld Defense (pp. 636–638), colunas 7–12',
  base: '1. d4 Nf6 2. c4 g6 3. Nc3 d5',
  corPadrao: 'b',
  ordem: 636,
  grupos: [
    { id: 'rb1', nome: '8.Rb1', colunas: [7, 8, 9, 10] },
    { id: 'be3', nome: '8.Be3', colunas: [11] },
    { id: 'bb5', nome: '8.Bb5+', colunas: [12] },
  ],
}

module.exports = { capitulo, colunas, notas }
