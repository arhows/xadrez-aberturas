// Transcrição do MCO 15ª ed. — Defesa Grünfeld, Variante Clássica 5.Qb3, 7...Nc6/Bg4/c6/b6 (pp. 641–642), colunas 19–24.
// Gerar: node scripts/mco/gerar.cjs grunfeld-d
// Formato: ver gambito-do-rei.cjs. Dicas em grunfeld-d-dicas.cjs.
//
// Nenhuma coluna traz avaliação no fim; cada uma usa a da nota que a continua:
// 19 (c) =, 20 (i) ⩲, 21 (n) ∞, 22 (q) =, 23 (u) ⩲, 24 (x) ∞.
// Avaliações tiradas do texto: (e) "bom jogo" para as pretas ⩱; (i) e (u) "as brancas têm vantagem" ⩲ (notas só com
// texto, foram para os resumos das colunas 20 e 23); (j) B "pretas muito ativas" ∞; (n) "chances para os dois lados" ∞
// (só texto, foi para o resumo da coluna 21); (q) "chances iguais" =; (s) "chances mais ou menos iguais" =;
// (x) "pouco claro" ∞. Sinais conferidos com zoom: (m), (p), (t) A e B, (v) ±; (r) 8...b5 ⩲.
// Erratas: (c) "19...Nf6" → Nd6 (nenhum cavalo preto chega a f6; o de c4 vai a d6, e o Stockfish dá igualdade, como o
// livro); (h) "15 Nd6" → Nxd6; (o) "13 Nxe2" → Ngxe2 (os dois cavalos alcançam e2) e "14...Rd8" → Rfd8;
// (s) "12...Na5" → Na6 (o cavalo de b8 não chega a a5).
// A nota (a) ("talvez a melhor opção das pretas contra o sistema das brancas: elas desmontam o centro branco com o
// jogo das peças") foi para o resumo da coluna 19.

const B = '1 d4 Nf6 2 c4 g6 3 Nc3 d5 4 Nf3 Bg7 5 Qb3 dxc4 6 Qxc4 O-O 7 e4'
const N = `${B} Nc6 8 Be2 Bg4`

const colunas = {
  c19: [`${N} 9 d5 Na5 10 Qb4 Bxf3 11 Bxf3 c6 12 O-O Qb6 13 Qa4 Nd7 14 Rd1 Nc5 15 Qc2 Nc4`, 'nc6', '7...Nc6 8.Be2 Bg4 9.d5', '=',
    'O 7...Nc6 talvez seja a melhor opção das pretas contra o sistema das brancas: elas desmontam o centro branco com o jogo das peças. Com 8.Be2 Bg4 9.d5 Na5 10.Qb4 Bxf3 11.Bxf3 c6 as pretas golpeiam o peão de d5. Depois de 12.O-O Qb6 13.Qa4 Nd7 14.Rd1 Nc5 15.Qc2 Nc4 16.Be2 Qb4 17.a3 Qb3 18.Qxb3 Nxb3 a partida fica igual.'],
  c20: [`${N} 9 Be3 Bxf3 10 Bxf3 e5 11 d5 Nd4 12 Bd1 b5 13 Nxb5 Nxe4 14 O-O a6 15 Nc3 Nd6`, 'nc6', '9.Be3', '⩲',
    'Com 9.Be3 Bxf3 10.Bxf3 (10.gxf3?! deixa o rei branco sem abrigo) 10...e5 11.d5 Nd4 o cavalo se instala em d4. Depois de 12.Bd1 b5 13.Nxb5 Nxe4 14.O-O a6?! 15.Nc3 Nd6 as brancas ficam um pouco melhor (Karpov–Kamsky, Campeonato Mundial da FIDE 1996).'],
  c21: [`${B} Nc6 8 Bf4 Nh5 9 Be3 Bg4 10 O-O-O Bxf3 11 gxf3 e5 12 d5 Nd4 13 f4 Nf3 14 f5 Qh4 15 fxg6 hxg6`, 'nc6', '8.Bf4', '∞',
    'Com 8.Bf4 o bispo vai para f4 antes de Be2. Depois de 8...Nh5 9.Be3 Bg4 10.O-O-O Bxf3 11.gxf3 e5 12.d5 Nd4 13.f4 Nf3 14.f5 Qh4 15.fxg6 hxg6 a posição é complexa, com chances para os dois lados (Lebredo–Jansa, Hradec Králové 1981).'],
  c22: [`${B} Bg4 8 Be3 Nfd7 9 O-O-O Nb6 10 Qc5 N8d7 11 Qa3 e6 12 h4 Re8 13 Kb1 Qe7 14 Qxe7 Rxe7 15 Rc1 Bxf3`, 'bg4', '7...Bg4 (Smyslov)', '=',
    'O 7...Bg4 era o favorito de Smyslov: o bispo pressiona d4 pelo cavalo de f3. Depois de 8.Be3 Nfd7 as brancas escolhem o agressivo 9.O-O-O. Com 9...Nb6 10.Qc5 N8d7 11.Qa3 e6 12.h4 Re8 13.Kb1 Qe7 14.Qxe7 Rxe7 15.Rc1 Bxf3 16.gxf3 Nf6 as chances são iguais.'],
  c23: [`${B} c6 8 Qb3 e5 9 dxe5 Ng4 10 Be2 Qb6 11 O-O Nxe5 12 Nxe5 Bxe5 13 Be3 Qxb3 14 axb3 Na6 15 b4 b5`, 'c6', '7...c6', '⩲',
    'O 7...c6 é uma defesa experimental. Depois de 8.Qb3 e5!? 9.dxe5 Ng4 10.Be2 Qb6 11.O-O Nxe5 12.Nxe5 Bxe5 13.Be3 Qxb3 14.axb3 Na6 15.b4 b5 as brancas ficam um pouco melhor (Babula–David, Lázně Bohdaneč 1995).'],
  c24: [`${B} b6 8 Bf4 c5 9 d5 Ba6 10 Qa4 Bxf1 11 Kxf1 Nbd7 12 Re1 Nh5 13 Bd2 Ne5 14 Nxe5 Bxe5 15 g3 Qc8`, 'b6', '7...b6', '∞',
    'O 7...b6!? também é experimental: as pretas preparam ...Ba6 para trocar o bispo das casas brancas. Depois de 8.Bf4 c5 9.d5 Ba6 10.Qa4 Bxf1 11.Kxf1 Nbd7 12.Re1 Nh5 13.Bd2 Ne5 14.Nxe5 Bxe5 15.g3 Qc8 16.Kg2 a6 17.Qd1 a posição é pouco clara. Em resumo, as colunas 19–22 têm a melhor reputação, as 13–18 são muito táticas e pouco claras, e as 23–24 são um tanto experimentais.'],
}

const notas = [
  // Coluna 19
  ['c19', 'b', 'b', '(b)', '10... c6 11 e5', { c: '10...c6? 11.e5 deixa o bispo de g4 pendurado.' }],
  ['c19', 'c', 'c', '(c)', '16 Be2 Qb4 17 a3 Qb3 18 Qxb3 Nxb3 19 Rb1 Nd6', { a: '=', r: 'Kasimdzhanov–Sutovsky, Europa × Ásia 2001', c: '16.Be2 Qb4 17.a3 Qb3 18.Qxb3 Nxb3 19.Rb1 Nd6 leva à igualdade.' }],
  // Coluna 20
  ['c20', 'd', 'd', '(d)', '10 gxf3', { c: '10.gxf3?! deixa o rei branco sem abrigo seguro.' }],
  ['c20', 'e', 'e', '(e)', '12 Bxd4 exd4 13 Qxd4 Nxe4', { a: '⩱', c: '12.Bxd4? exd4 13.Qxd4 Nxe4! dá bom jogo às pretas.' }],
  ['c20-e', '1', 'e', '(e) 13.Ne2', '13 Ne2 Nd7', { a: '⩱', c: '13.Ne2 Nd7! também dá bom jogo às pretas.' }],
  ['c20', 'f', 'f', '(f)', '12... Nd7', { c: 'Outras possibilidades atraentes para as pretas são 12...Nd7!? e 12...c6!?.' }],
  ['c20-f', '1', 'f', '(f) 12...c6', '12... c6', { c: '12...c6!? também é atraente.' }],
  ['c20', 'g', 'g', '(g)', '13... Qb8', { c: 'É interessante 13...Qb8!?.' }],
  ['c20', 'h', 'h', '(h)', '14... Nd6 15 Nxd6 cxd6', { a: '=', c: '14...Nd6!? 15.Nxd6 cxd6 leva à igualdade.' }],
  // Coluna 21
  ['c21', 'j-A', 'j', '(j) A', '8 h3 e5 9 dxe5 Nd7 10 e6 fxe6 11 Qxe6+ Kh8 12 Qd5 Rxf3 13 gxf3 Nd4 14 Be3 Nc2+ 15 Kd2 Nxa1 16 Bd3 Qe8 17 f4 Nb6', { a: '=', r: 'Portisch–Korchnoi, Candidatos 1983', c: '8.h3 e5 9.dxe5 Nd7 10.e6 fxe6 11.Qxe6+ Kh8 12.Qd5 Rxf3 13.gxf3 Nd4 14.Be3 Nc2+ 15.Kd2 Nxa1 16.Bd3 Qe8 17.f4 Nb6 leva à igualdade.' }],
  ['c21', 'j-B', 'j', '(j) B', '8 e5 Nd7 9 e6 fxe6 10 Qxe6+ Kh8', { a: '∞', c: '8.e5 Nd7 9.e6 fxe6 10.Qxe6+ Kh8 deixa as pretas muito ativas.' }],
  ['c21', 'k', 'k', '(k)', '10 e5 Bxf3 11 gxf3 e6 12 h4 Qe7 13 f4 Qb4 14 Qxb4 Nxb4 15 Rc1 Bh6', { a: '∞', r: 'M. Gurevich–Zagorskis, Bad Godesberg 1996', c: '10.e5 Bxf3 11.gxf3 e6 12.h4 Qe7 13.f4 Qb4 14.Qxb4 Nxb4 15.Rc1 Bh6 dá uma posição pouco clara.' }],
  ['c21', 'l', 'l', '(l)', '10... e5 11 d5 Nd4 12 Nxd4 Bxd1 13 Ndb5 Bg4 14 h3 Bd7 15 Nxc7 Rc8 16 d6 Bc6 17 Bc5 Nf6', { a: '∞', r: 'Nogueiras–H. Olafsson, Wijk aan Zee 1987', c: '10...e5 11.d5 Nd4 12.Nxd4 Bxd1 13.Ndb5 Bg4 14.h3 Bd7 15.Nxc7 Rc8 16.d6 Bc6 17.Bc5 Nf6 dá uma posição pouco clara.' }],
  ['c21', 'm', 'm', '(m)', '13... Qh4 14 fxe5 Nf3 15 e6', { a: '±', r: 'Tukmakov–Kotkov, URSS 1971', c: '13...Qh4 14.fxe5 Nf3 15.e6 é bom para as brancas.' }],
  // Coluna 22
  ['c22', 'o', 'o', '(o)', '9 Rd1 Nb6 10 Qb3 e6 11 Be2 Nc6 12 Ng1 Bxe2 13 Ngxe2 Qe7 14 O-O Rfd8 15 a3 Na5 16 Qc2 Nac4 17 Bc1 c5 18 d5 exd5 19 exd5 Nd6', { a: '=', r: 'Bologan–Eljanov, Liga Russa 2005', c: '9.Rd1 Nb6 10.Qb3 e6 11.Be2 Nc6 12.Ng1 Bxe2 13.Ngxe2 Qe7 14.O-O Rfd8 15.a3 Na5 16.Qc2 Nac4 17.Bc1 c5 18.d5 exd5 19.exd5 Nd6 leva à igualdade.' }],
  ['c22', 'p', 'p', '(p)', '9... c6 10 h3 Bxf3 11 gxf3 b5 12 Qd3 Qa5 13 Kb1', { a: '±', r: 'Piket–Shirov, Wijk aan Zee 1995', c: '9...c6 10.h3 Bxf3 11.gxf3 b5 12.Qd3 Qa5 13.Kb1 é bom para as brancas.' }],
  ['c22', 'q', 'q', '(q)', '16 gxf3 Nf6', { a: '=', r: 'Sasikiran–Ftáčnik, Hastings 2000', c: '16.gxf3 Nf6 dá chances iguais.' }],
  // Coluna 23
  ['c23', 'r', 'r', '(r)', '8 Be2 Be6 9 Qd3 Bg4 10 Be3 Qa5 11 O-O Rd8 12 Qc2 Nbd7 13 h3 Bxf3 14 Bxf3 e5', { a: '=', r: 'Belov–Shandemizov, Sochi 2007', c: '8.Be2 Be6 9.Qd3 Bg4 10.Be3 Qa5 11.O-O Rd8 12.Qc2 Nbd7 13.h3 Bxf3 14.Bxf3 e5 leva à igualdade.' }],
  ['c23-r', '1', 'r', '(r) 8...b5', '8... b5 9 Qb3 Qa5 10 Bd2 b4 11 Na4 Nxe4 12 Bxb4', { a: '⩲', r: 'Epishin–Eljanov, Marselha 2003', c: '8...b5 9.Qb3 Qa5 10.Bd2 b4 11.Na4 Nxe4 12.Bxb4 é um pouco melhor para as brancas.' }],
  ['c23', 's', 's', '(s)', '8... a5 9 Be2 b5 10 Qc2 a4 11 a3 Be6 12 Bf4 Na6 13 O-O Bb3', { a: '=', r: 'Beliavsky–Tošić, Vrnjačka Banja 1999', c: 'As pretas provavelmente se saem melhor com 8...a5 9.Be2 b5 10.Qc2 a4 11.a3 Be6 12.Bf4 Na6 13.O-O Bb3, com chances mais ou menos iguais.' }],
  ['c23', 't-A', 't', '(t) A', '11... Re8 12 Bf4 Qxb3 13 axb3 Nxe5 14 Nxe5 Bxe5 15 Bxe5 Rxe5 16 f4', { a: '±', r: 'Sosonko–Ree, Wijk aan Zee', c: '11...Re8 12.Bf4! Qxb3?! 13.axb3 Nxe5 14.Nxe5 Bxe5 15.Bxe5 Rxe5 16.f4 é bom para as brancas.' }],
  ['c23-t-A', '1', 't', '(t) A 12...Nxe5', '12... Nxe5', { c: '12...Nxe5 é melhor que 12...Qxb3?!.' }],
  ['c23', 't-B', 't', '(t) B', '11... Qxb3 12 axb3 Nd7 13 Nd2 Ndxe5 14 f4 Ne3 15 fxe5 Nxf1 16 Bxf1 Bxe5 17 Nf3', { a: '±', c: '11...Qxb3 12.axb3 Nd7 13.Nd2 Ndxe5 14.f4 Ne3 15.fxe5 Nxf1 16.Bxf1 Bxe5 17.Nf3 é bom para as brancas.' }],
  // Coluna 24
  ['c24', 'v', 'v', '(v)', '8 e5 Nfd7 9 Qd5 c6 10 Qe4 Bb7 11 h4 f5 12 Bc4+', { a: '±', r: 'Bronstein–Bogatyrchev, Campeonato de Moscou 1947', c: '8.e5 Nfd7 9.Qd5 c6 10.Qe4 Bb7 11.h4 f5?! 12.Bc4+ é bom para as brancas.' }],
  ['c24', 'w', 'w', '(w)', '9 dxc5 Ba6 10 Qb3 Bxf1 11 Rd1 Qc8 12 Kxf1 bxc5', { a: '=', r: 'Ståhlberg–Najdorf, Mar del Plata 1943', c: '9.dxc5 Ba6 10.Qb3 Bxf1 11.Rd1 Qc8 12.Kxf1 bxc5 leva à igualdade. Esta posição também já surgiu via 9.Rd1.' }],
  ['c24', 'x', 'x', '(x)', '16 Kg2 a6 17 Qd1', { a: '∞', r: 'Pásztor–Bordos, Hungria 1992', c: '16.Kg2 a6 17.Qd1 é pouco claro.' }],
]

const capitulo = {
  id: 'grunfeld-d',
  arquivo: 'grunfeld-d',
  nome: 'Grünfeld — Clássica, 5.Qb3 (7...Nc6, Bg4, c6, b6)',
  fonte: 'Modern Chess Openings — Grünfeld Defense (pp. 641–642), colunas 19–24',
  base: '1. d4 Nf6 2. c4 g6 3. Nc3 d5',
  corPadrao: 'b',
  ordem: 641,
  grupos: [
    { id: 'nc6', nome: '7...Nc6', colunas: [19, 20, 21] },
    { id: 'bg4', nome: '7...Bg4 (Smyslov)', colunas: [22] },
    { id: 'c6', nome: '7...c6', colunas: [23] },
    { id: 'b6', nome: '7...b6', colunas: [24] },
  ],
}

module.exports = { capitulo, colunas, notas }
