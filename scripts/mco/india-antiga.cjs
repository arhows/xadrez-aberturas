// Transcrição do MCO 15ª ed. — Defesa Índia Antiga (pp. 628–630), colunas 1–6.
// Gerar: node scripts/mco/gerar.cjs india-antiga
// Formato: ver gambito-do-rei.cjs. Dicas em india-antiga-dicas.cjs.
//
// Nenhuma coluna traz avaliação no fim; cada uma usa a da nota que a continua:
// 1 (d) ⩲, 2 (g) ±, 3 (k) ⩲, 4 (o) ⩲, 5 (t) ∓, 6 (w) ⩲.
// Avaliações tiradas do texto: (c) "posição ganha" +− e 13...bxc6 "14.Nd5 ganha" +−; (d) "vantagem de espaço" ⩲;
// (i) "a vantagem de espaço que as brancas buscam" ⩲; (q) "mais ou menos igual" =; (t) "bom para as pretas" ∓.
// Sinais conferidos com zoom: (a), (b), (e), (f) ⩲; (g) ±.
// Erratas: col. 1 "11...Bg5" → Bxg5 (o bispo branco já está em g5) e, por isso, (d) "12 Ng5" → Nxg5;
// col. 4 "10...Qe7" → Qxe7 (o bispo branco capturou em e7); (d) "16 Rfd1" → Rad1 (a torre de f1 já foi para d1
// no 9º lance); (f) cortada em 11.b4 (o livro segue com 11...b6, mas o peão já está em b5, e 12...Nf8 com a torre
// em f8).
// As notas (h) ("as pretas ameaçavam ...e4 seguido de ...d5"), (j) ("impede saídas do bispo ou do cavalo para g4")
// e (r) ("as brancas querem trocar um peão de ala por um peão central") foram para os resumos das colunas 3 e 5.

const B = '1 d4 Nf6 2 c4 d6'
const C = `${B} 3 Nc3 Nbd7 4 Nf3 e5`

const colunas = {
  c01: [`${C} 5 e4 Be7 6 Be2 O-O 7 O-O c6 8 Qc2 a6 9 Rd1 Qc7 10 Be3 Ng4 11 Bg5 Bxg5`, 'nbd7', '5.e4 Be7 ... 8.Qc2', '⩲',
    'A Índia Antiga parece a Índia do Rei, mas é mais passiva: o bispo do rei preto vai para e7 em vez de g7. As brancas ocupam o centro e as pretas respondem com ...e5, se desenvolvem atrás das linhas e mantêm a posição sólida. Depois de 5.e4 Be7 6.Be2 O-O 7.O-O c6 8.Qc2 a6 9.Rd1 Qc7 10.Be3 Ng4 11.Bg5 Bxg5 12.Nxg5 Ngf6 13.Nf3 as brancas ficam com vantagem de espaço.'],
  c02: [`${C} 5 e4 Be7 6 Be2 O-O 7 O-O c6 8 Re1 a6 9 Bf1 b5 10 a3 Bb7 11 Bg5 h6`, 'nbd7', '5.e4 Be7 ... 8.Re1', '±',
    'Com 8.Re1 e 9.Bf1 as brancas reforçam e4. Depois de 8...a6 9.Bf1 b5 10.a3 Bb7 11.Bg5 h6 12.Bh4 Re8 13.Rc1 Qa5 14.c5! a posição preta fica por um fio.'],
  c03: [`${C} 5 g3 Be7 6 Bg2 O-O 7 O-O c6 8 e4 Re8 9 Re1 Bf8 10 h3 Qc7 11 Be3 a6`, 'nbd7', '5.g3', '⩲',
    'Com 5.g3 as brancas fazem o fianqueto. O 8.e4 é necessário, porque as pretas ameaçavam ...e4 seguido de ...d5, montando um centro forte. O 10.h3 impede saídas do bispo ou do cavalo pretos para g4. Depois de 10...Qc7 11.Be3 a6 12.Qc2 as brancas ficam um pouco melhor.'],
  c04: [`${C} 5 Bg5 h6 6 Bh4 Be7 7 e3 O-O 8 Be2 c6 9 Qc2 Nh5 10 Bxe7 Qxe7 11 g4 Nhf6`, 'nbd7', '5.Bg5', '⩲',
    'Com 5.Bg5 o bispo pressiona o cavalo de f6. Depois de 5...h6 6.Bh4 Be7 7.e3 O-O 8.Be2 c6 9.Qc2 Nh5 10.Bxe7 Qxe7 11.g4 Nhf6 12.g5 hxg5 13.Nxg5 as brancas abrem a coluna g e ficam um pouco melhor.'],
  c05: [`${B} 3 Nc3 e5 4 Nf3 e4 5 Ng5 Bf5 6 g4 Bxg4 7 Bg2 Nc6 8 Ngxe4 Nxe4 9 Bxe4 g6 10 Qd3 f5 11 Qe3 Be7`, 'e5', '3...e5 4.Nf3 e4', '∓',
    'Com 3...e5 4.Nf3 e4 as pretas expulsam o cavalo. Depois de 5.Ng5 Bf5 6.g4!? as brancas querem trocar um peão de ala por um peão central: 6...Bxg4 7.Bg2 Nc6 8.Ngxe4 Nxe4 9.Bxe4 g6 10.Qd3 f5 11.Qe3 Be7 12.h3 Bh5 13.Bd5 Nb4! é bom para as pretas.'],
  c06: [`${B} 3 Nf3 Bg4 4 Qb3 Qc8 5 g3 e6 6 Bg2 c6 7 O-O Be7 8 Nc3 Nbd7 9 e4 e5 10 Be3 O-O 11 h3 Bxf3`, 'nf3', '3.Nf3 Bg4', '⩲',
    'Com 3.Nf3 Bg4 as pretas desenvolvem o bispo antes de ...e5. Depois de 4.Qb3 Qc8 5.g3 e6 6.Bg2 c6 7.O-O Be7 8.Nc3 Nbd7 9.e4 e5 10.Be3 O-O 11.h3 Bxf3 12.Bxf3 a posição preta fica sem perspectivas ativas.'],
}

const notas = [
  // Coluna 1
  ['c01', 'a', 'a', '(a)', '8... Re8 9 d5', { a: '⩲', c: '8...Re8 9.d5! deixa as brancas simplesmente com mais espaço.' }],
  ['c01', 'b', 'b', '(b)', '10... Re8 11 Rac1 Qb8 12 d5 cxd5 13 cxd5 b5 14 Nd2 Nb6 15 a4', { a: '⩲', r: 'P. Cramling–Krnan, CMA Futurity 2003', c: '10...Re8 11.Rac1 Qb8 12.d5 cxd5 13.cxd5 b5 14.Nd2 Nb6 15.a4 é um pouco melhor para as brancas.' }],
  ['c01', 'c', 'c', '(c)', '11 Bd2 d5 12 cxd5 exd4 13 dxc6 dxc3 14 cxd7 Bxd7 15 Bxc3 Bc6 16 h3 Nf6 17 Bd3', { a: '+−', r: 'Sosonko–Larsen, Tilburg 1982', c: '11.Bd2 d5? 12.cxd5 exd4 13.dxc6! dxc3 14.cxd7 Bxd7 15.Bxc3 Bc6 16.h3 Nf6 17.Bd3 deixa as brancas com posição ganha.' }],
  ['c01-c', '1', 'c', '(c) 11...Re8', '11... Re8 12 h3 Ngf6 13 Be3', { a: '⩲', c: '11...Re8 12.h3 Ngf6 13.Be3 é um pouco melhor para as brancas.' }],
  ['c01-c', '2', 'c', '(c) 13...bxc6', '13... bxc6 14 Nd5', { a: '+−', c: '13...bxc6 14.Nd5 ganha.' }],
  ['c01', 'd', 'd', '(d)', '12 Nxg5 Ngf6 13 Nf3 Re8 14 h3 b6 15 Rd2 Bb7 16 Rad1', { a: '⩲', r: 'Ljubojević–Ivanović, Belgrado 1987', c: '12.Nxg5 Ngf6 13.Nf3 Re8 14.h3 b6 15.Rd2 Bb7 16.Rad1 dá às brancas vantagem de espaço.' }],
  // Coluna 2
  ['c02', 'e', 'e', '(e)', '9 Rb1 b5 10 b4 Bb7 11 Bf1 Re8 12 a4 bxa4 13 Qxa4 exd4 14 Nxd4 Bf8 15 Nxc6 Qc8 16 Na5 Nxe4 17 Bb2 Nxc3 18 Bxc3 Be4 19 Rbc1', { a: '⩲', r: 'Lerner–Gulko, Tallinn 1983', c: '9.Rb1 b5 10.b4 Bb7 11.Bf1 Re8 12.a4 bxa4 13.Qxa4 exd4 14.Nxd4 Bf8 15.Nxc6 Qc8 16.Na5 Nxe4 17.Bb2 Nxc3 18.Bxc3 Be4 19.Rbc1 é um pouco melhor para as brancas.' }],
  ['c02', 'f', 'f', '(f)', '10... Qc7 11 b4', { a: '⩲', c: '10...Qc7 11.b4 é um pouco melhor para as brancas.' }],
  ['c02', 'g', 'g', '(g)', '12 Bh4 Re8 13 Rc1 Qa5 14 c5 exd4 15 Nxd4 Qc7 16 Nf5', { a: '±', r: 'Kasparov–Trepp, Suíça × Kasparov 1987', c: '12.Bh4 Re8 13.Rc1 Qa5 14.c5! exd4 15.Nxd4 Qc7 16.Nf5: as pretas ficam por um fio.' }],
  ['c02-g', '1', 'g', '(g) 15...dxc5', '15... dxc5 16 Nf5', { a: '±', c: '15...dxc5 16.Nf5 também é melhor para as brancas.' }],
  // Coluna 3
  ['c03', 'h', 'h', '(h)', '8 Rb1 e4 9 Ne1 d5 10 b4 Nb6 11 cxd5 cxd5', { a: '∓', c: 'As pretas ameaçavam ...e4 seguido de ...d5, montando um centro de peões forte: 8.Rb1 e4 9.Ne1 d5 10.b4 Nb6! 11.cxd5 cxd5 deixa as pretas com as melhores chances.' }],
  ['c03', 'i', 'i', '(i)', '9 Qc2 Bf8 10 b3 Qc7 11 h3 a6 12 Be3 Qd8 13 Rfd1', { a: '⩲', c: 'Uma alternativa é 9.Qc2 Bf8 10.b3 Qc7 11.h3 a6 12.Be3 Qd8 13.Rfd1, e as brancas ficam com a vantagem de espaço que buscam.' }],
  ['c03', 'k', 'k', '(k)', '12 Qc2', { a: '⩲', c: '12.Qc2 é um pouco melhor para as brancas.' }],
  // Coluna 4
  ['c04', 'l', 'l', '(l)', '5... Be7 6 e3 Ng8 7 Bxe7 Nxe7 8 Be2 O-O 9 O-O exd4 10 Nxd4 Nc6 11 Nd5 Nxd4 12 Qxd4 a5 13 f4 Re8 14 Bf3 Nc5 15 e4', { a: '⩲', r: 'Gulko–Kochiev, Lvov 1978', c: '5...Be7 6.e3 Ng8 7.Bxe7 Nxe7 8.Be2 O-O 9.O-O exd4 10.Nxd4 Nc6 11.Nd5 Nxd4 12.Qxd4 a5 13.f4 Re8 14.Bf3 Nc5 15.e4 é um pouco melhor para as brancas.' }],
  ['c04', 'm', 'm', '(m)', '8 Qc2 exd4 9 exd4 Nh5 10 Bxe7 Qxe7+ 11 Be2 Nf4', { a: '=', r: 'Tarrasch–Chigorin, Nuremberg 1906', c: '8.Qc2 exd4 9.exd4 Nh5 10.Bxe7 Qxe7+ 11.Be2 Nf4 leva à igualdade.' }],
  ['c04', 'n', 'n', '(n)', '9 O-O Nh7 10 Bg3 Ng5 11 Nxg5 hxg5 12 c5 d5 13 b4', { a: '⩲', r: 'Dautov–Tseitlin, Aberto de Kuşadası 1990', c: '9.O-O Nh7 10.Bg3 Ng5 11.Nxg5 hxg5 12.c5 d5 13.b4 é um pouco melhor para as brancas.' }],
  ['c04', 'o', 'o', '(o)', '12 g5 hxg5 13 Nxg5 exd4 14 exd4 Re8 15 O-O-O', { a: '⩲', r: 'Ubilava–Strikovic, Elgoibar 1994', c: '12.g5 hxg5 13.Nxg5 exd4 14.exd4 Re8 15.O-O-O é um pouco melhor para as brancas.' }],
  // Coluna 5
  ['c05', 'p', 'p', '(p)', '4 dxe5 dxe5 5 Qxd8+ Kxd8 6 Bg5 Nd7 7 Nf3 c6 8 O-O-O Kc7', { a: '=', c: '4.dxe5 dxe5 5.Qxd8+ Kxd8 6.Bg5 Nbd7 7.Nf3 c6 8.O-O-O Kc7 leva à igualdade.' }],
  ['c05', 'q', 'q', '(q)', '5... Qe7 6 Nh3 h6 7 Nf4 c6 8 h4 g6 9 e3 Na6', { a: '=', r: 'Conquest–Ivanišević, Halkidiki 2002', c: 'Merece teste 5...Qe7!?: depois de 6.Nh3 h6 7.Nf4 c6 8.h4 g6 9.e3 Na6 a partida ficou mais ou menos igual.' }],
  ['c05', 's', 's', '(s)', '6... Bg6 7 Bg2', { c: '6...Bg6? 7.Bg2 não faz sentido para as pretas.' }],
  ['c05', 't', 't', '(t)', '12 h3 Bh5 13 Bd5 Nb4', { a: '∓', c: '12.h3 Bh5 13.Bd5 Nb4! é bom para as pretas.' }],
  // Coluna 6
  ['c06', 'u', 'u', '(u)', '4... Bxf3 5 Qxf3 Nc6 6 d5 Ne5 7 Qb3 Qc8 8 Nc3 g6 9 e4 Bg7 10 Be2 O-O 11 O-O', { a: '⩲', r: 'Butnorius–Johannessen, Oslo 1992', c: '4...Bxf3 5.Qxf3 Nc6 6.d5 Ne5 7.Qb3 Qc8 8.Nc3 g6 9.e4 Bg7 10.Be2 O-O 11.O-O é um pouco melhor para as brancas.' }],
  ['c06-u', '1', 'u', '(u) 5.exf3', '5 exf3 Qc8 6 Be3 e6 7 Nc3 Be7 8 Be2 O-O 9 O-O', { a: '⩲', c: '5.exf3 Qc8 6.Be3 e6 7.Nc3 Be7 8.Be2 O-O 9.O-O também é um pouco melhor para as brancas.' }],
  ['c06', 'v', 'v', '(v)', '5... Nbd7 6 Bg2 c6 7 h3 Bxf3 8 Bxf3 e5 9 Be3 Be7 10 Nc3', { a: '⩲', r: 'Smejkal–Andersson, Praga 1970', c: '5...Nbd7 6.Bg2 c6 7.h3 Bxf3 8.Bxf3 e5 9.Be3 Be7 10.Nc3 é um pouco melhor para as brancas.' }],
  ['c06', 'w', 'w', '(w)', '12 Bxf3 Bd8 13 Bg2 Bb6 14 Rad1', { a: '⩲', r: 'Hjartarson–Adams, Paris (rápidas) 1994', c: '12.Bxf3 Bd8 13.Bg2 Bb6 14.Rad1: a posição preta fica sem perspectivas ativas.' }],
]

const capitulo = {
  id: 'india-antiga',
  arquivo: 'india-antiga',
  nome: 'Índia Antiga',
  fonte: 'Modern Chess Openings — Old Indian Defense (pp. 628–630), colunas 1–6',
  base: '1. d4 Nf6 2. c4 d6',
  corPadrao: 'b',
  ordem: 628,
  grupos: [
    { id: 'nbd7', nome: '3.Nc3 Nbd7 4.Nf3 e5', colunas: [1, 2, 3, 4] },
    { id: 'e5', nome: '3.Nc3 e5', colunas: [5] },
    { id: 'nf3', nome: '3.Nf3 Bg4', colunas: [6] },
  ],
}

module.exports = { capitulo, colunas, notas }
