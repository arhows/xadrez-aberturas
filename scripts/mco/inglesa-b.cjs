// Transcrição do MCO 15ª ed. — Abertura Inglesa, Variante dos Quatro Cavalos (pp. 682–683), colunas 7–12.
// Gerar: node scripts/mco/gerar.cjs inglesa-b
// Formato: ver gambito-do-rei.cjs. Dicas em inglesa-b-dicas.cjs.
//
// Avaliações das colunas: 11 (=) vem da tabela; as outras usam a da nota que as continua: 7 (d) =, 8 (f) =,
// 9 (j) =, 10 (l) ∓, 12 (q) "as pretas mantêm facilmente o controle de e4" =.
// Avaliações tiradas do texto: (g) "um domínio poderoso pelo material sacrificado" ∞ e 6.Nxb4 "não deu nada às
// brancas" =; (i) "contrajogo suficiente para segurar" =; (q) 12.Rxf5? "ganha" −+.
// Sinais conferidos com zoom: (a) ±, (c) ⩲ e ⩲, (e) ⩲, (k) ⩲, (l) ∓, (m) C ⩲, (o) ∓.
// Erratas:
// - (i) "11...exe3" → 11...exd3 (o peão de e4 toma o bispo; segue 12.dxc6 bxc6).
// - (l) "15 Ne1" → 15.Nd1 (o único cavalo branco está em c3; Nd1 é também o lance do Stockfish).
// - (n) cortada em 9.Nxc6: o livro segue com "9...dxc6! 10 Qxd8 Rxd8", mas o peão preto já está em d6 (8...d6)
//   e as pretas ainda não rocaram.

const B = '1 c4 e5 2 Nc3 Nf6 3 Nf3 Nc6'
const G7 = `${B} 4 g3 d5 5 cxd5 Nxd5 6 Bg2 Nb6 7 O-O Be7`
const E9 = `${B} 4 e3 Bb4 5 Qc2 O-O`
const E10 = `${B} 4 e3 Be7 5 d4 exd4 6 Nxd4 O-O 7 Be2 d5 8 Nxc6 bxc6 9 O-O Bd6 10 b3 Qe7 11 Bb2 dxc4`
const D12 = `${B} 4 d4 e4 5 Nd2 Bb4 6 e3 O-O 7 Be2 Re8 8 O-O Bxc3 9 bxc3 d6 10 f3 Bf5 11 fxe4`

const colunas = {
  c7: [`${G7} 8 d3 O-O 9 a3 Be6 10 b4 Nd4 11 Bb2 Nxf3+`, 'g3', '4.g3 d5 5.cxd5 Nxd5 6.Bg2 Nb6 7.O-O Be7 8.d3', '=',
    'Com 4...d5 as pretas saem da estratégia segura da Nimzo-Índia para jogar uma Siciliana Dragão autêntica com as cores invertidas. Parece arriscado jogar uma variante aguda com um tempo a menos, mas uma agressividade saudável dá às pretas chances quase iguais. Depois de 5.cxd5 Nxd5 6.Bg2 Nb6 7.O-O Be7 8.d3 O-O 9.a3 Be6 10.b4 Nd4 11.Bb2 Nxf3+ 12.Bxf3 c6 13.Ne4 Nd7 14.Qc2 Bd5 15.Nd2 Rc8 o jogo fica igual.'],
  c8: [`${G7} 8 a3 O-O 9 b4 Be6 10 Rb1 f6 11 d3 Nd4`, 'g3', '8.a3', '=',
    'Com 8.a3 as brancas avançam logo na ala da dama, como na Dragão. Depois de 8...O-O 9.b4 Be6 10.Rb1 f6 11.d3 Nd4 12.Be3 Nxf3+ 13.Bxf3 c6 14.Bc5 Nd5 o jogo fica igual (van Wely–Tiviakov, Wijk aan Zee 2007).'],
  c9: [`${E9} 6 Nd5 Re8 7 Qf5 d6 8 Nxf6+ Qxf6 9 Qxf6 gxf6 10 a3 Bc5 11 b4 Bb6`, 'e3', '4.e3 Bb4 5.Qc2', '=',
    'Com 4.e3 as brancas preparam d4. Depois de 4...Bb4 5.Qc2 O-O 6.Nd5 Re8 7.Qf5 d6 8.Nxf6+ Qxf6 9.Qxf6 gxf6 10.a3 Bc5 11.b4 Bb6 12.Bb2 a5 13.b5 Ne7 14.d4 Ng6 15.h3 c6 16.bxc6 bxc6 o jogo fica igual.'],
  c10: [E10, 'e3', '4...Be7', '∓',
    'Com 4...Be7 as pretas respondem a 5.d4 abrindo o centro. Depois de 5...exd4 6.Nxd4 O-O 7.Be2 d5 8.Nxc6 bxc6 9.O-O Bd6 10.b3 Qe7 11.Bb2 dxc4! 12.bxc4 Rb8 as pretas ficam melhor (Timman–Karpov, Montreal 1979); 10.cxd5! testaria melhor o sistema das pretas.'],
  c11: [`${B} 4 d4 exd4 5 Nxd4 Bb4 6 Bg5 h6 7 Bh4 Bxc3+ 8 bxc3 d6 9 f3 Ne5 10 e4 Ng6 11 Bf2 O-O`, 'd4', '4.d4 exd4', '=',
    'Com 4.d4 as brancas abrem o centro imediatamente. Depois de 4...exd4 5.Nxd4 Bb4 6.Bg5 h6 7.Bh4 Bxc3+ 8.bxc3 d6 9.f3 Ne5 10.e4 Ng6 11.Bf2 O-O o jogo fica igual (Lengyel–Spassky, Interzonal de Amsterdã 1964).'],
  c12: [`${D12} Nxe4`, 'd4', '4...e4', '=',
    'Com 4...e4 as pretas expulsam o cavalo de f3. Depois de 5.Nd2 Bb4 6.e3 O-O 7.Be2 Re8 8.O-O Bxc3 9.bxc3 d6 10.f3 Bf5 11.fxe4 Nxe4! as pretas mantêm facilmente o controle de e4 (Lonoff–Frankle, Massachusetts 1974).'],
}

const notas = [
  // Coluna 7
  ['c7', 'a', 'a', '(a)', '6... Be6 7 O-O Be7 8 d4 exd4 9 Nxd4 Nxd4 10 Qxd4', { a: '±', r: 'Marin–Skjoldborg, Rilton Cup 2001', c: '6...Be6 7.O-O Be7 8.d4! exd4 9.Nxd4 Nxd4 10.Qxd4 é bom para as brancas.' }],
  ['c7', 'b', 'b', '(b)', '9 Be3 Be6 10 Qc1 f5 11 Rd1 Nd5', { a: '=', r: 'Andersson–Chernin, Reggio Emilia 1986', c: 'O antigo 9.Be3 não tem força: 9...Be6 10.Qc1 f5 11.Rd1 Nd5 é igual.' }],
  ['c7-b', '1', 'b', '(b) 9...f5', '9... f5 10 b4', { c: 'Mas não 9...f5 10.b4!.' }],
  ['c7', 'c', 'c', '(c)', '10... f5 11 Be3 Bf6 12 Rc1 Nd4 13 Bxd4 exd4 14 Na4 Bd5 15 Nc5 Qe7 16 Qd2 Rae8 17 a4', { a: '⩲', r: 'Ljubojević–Hjartarson, Reykjavik 1991', c: '10...f5 11.Be3 Bf6 12.Rc1 Nd4 13.Bxd4 exd4 14.Na4 Bd5 15.Nc5 Qe7 16.Qd2 Rae8 17.a4! é um pouco melhor para as brancas: não é fácil aliviar a pressão na ala da dama das pretas.' }],
  ['c7-c', '1', 'c', '(c) 14...Nxa4', '14... Nxa4 15 Qxa4 c6 16 Nd2 Bd5 17 Rc5', { a: '⩲', c: '14...Nxa4 15.Qxa4 c6 16.Nd2 Bd5 17.Rc5 é um pouco melhor para as brancas (Schwarz).' }],
  ['c7', 'd', 'd', '(d)', '12 Bxf3 c6 13 Ne4 Nd7 14 Qc2 Bd5 15 Nd2 Rc8', { a: '=', r: 'Hjartarson–Lobron, Debrecen 1992', c: '12.Bxf3 c6 13.Ne4 Nd7 14.Qc2 Bd5 15.Nd2 Rc8 é igual.' }],
  // Coluna 8
  ['c8', 'e', 'e', '(e)', '9... Re8 10 Rb1 Bf8 11 d3 a5 12 b5 Nd4 13 Nd2 a4 14 e3 Ne6 15 Nf3 Nc5 16 d4', { a: '⩲', r: 'Kir. Georgiev–Gelfand, Interzonal de Manila 1990', c: '9...Re8 também é possível e pode ficar complexo: 10.Rb1 Bf8 11.d3 a5 12.b5 Nd4 13.Nd2 a4 14.e3 Ne6 15.Nf3 Nc5 16.d4 é um pouco melhor para as brancas.' }],
  ['c8', 'f', 'f', '(f)', '12 Be3 Nxf3+ 13 Bxf3 c6 14 Bc5 Nd5', { a: '=', r: 'van Wely–Tiviakov, Wijk aan Zee 2007', c: '12.Be3 Nxf3+ 13.Bxf3 c6 14.Bc5 Nd5 é igual.' }],
  // Coluna 9
  ['c9', 'g', 'g', '(g)', '5 Nd5 e4 6 Ng1 O-O 7 Qc2 Re8 8 Ne2 Bd6 9 a3 b5', { a: '∞', r: 'Salov–Gelfand, Linares 1992', c: '5.Nd5 e4 6.Ng1 O-O 7.Qc2 Re8 8.Ne2 Bd6! 9.a3 b5! deu às pretas um domínio poderoso pelo material sacrificado.' }],
  ['c9-g', '1', 'g', '(g) 6.Nxb4', '6 Nxb4 Nxb4 7 Nd4 O-O 8 a3 Na6', { a: '=', r: 'Swiderski–Marshall, Nuremberg 1906', c: 'O antigo 6.Nxb4 Nxb4 7.Nd4 O-O 8.a3 Na6 não deu nada às brancas.' }],
  ['c9', 'h', 'h', '(h)', '5... Bxc3 6 Qxc3 Qe7 7 a3 d5 8 cxd5 Nxd5 9 Qb3 Nb6 10 d3', { a: '=', c: 'A principal alternativa é 5...Bxc3, que leva a posições em que as brancas têm tido dificuldade para demonstrar alguma vantagem com o par de bispos: 6.Qxc3 Qe7 7.a3 d5 8.cxd5 Nxd5 9.Qb3 Nb6 10.d3 é igual.' }],
  ['c9-h', '1', 'h', '(h) 8.d4', '8 d4 exd4 9 Nxd4 Nxd4 10 Qxd4 c5 11 Qf4 dxc4 12 Bxc4 O-O 13 O-O Be6', { a: '=', r: 'Timman–Balashov, Wijk aan Zee 1983', c: '8.d4 exd4 9.Nxd4 Nxd4 10.Qxd4 c5 11.Qf4 dxc4 12.Bxc4 O-O 13.O-O Be6 é igual.' }],
  ['c9', 'i', 'i', '(i)', '8... gxf6 9 Qh5 d5 10 Bd3 e4 11 cxd5 exd3 12 dxc6 bxc6', { a: '=', c: '8...gxf6 9.Qh5 d5 10.Bd3! e4 11.cxd5 exd3 12.dxc6 bxc6: os peões pretos são frágeis, mas talvez haja contrajogo suficiente para segurar a posição. (O livro imprime "11...exe3".)' }],
  ['c9', 'j', 'j', '(j)', '12 Bb2 a5 13 b5 Ne7 14 d4 Ng6 15 h3 c6 16 bxc6 bxc6', { a: '=', r: 'Gretarsson–Stefansson, Reykjavik 2004', c: '12.Bb2 a5 13.b5 Ne7 14.d4 Ng6 15.h3 c6 16.bxc6 bxc6 é igual.' }],
  // Coluna 10
  ['c10', 'k', 'k', '(k)', '5 Qc2 O-O 6 a3 d6 7 Be2 Re8 8 O-O Bf8 9 d4 Bg4 10 d5', { a: '⩲', r: 'Tartakower–Lasker, Nova York 1924', c: 'Mais cauteloso é 5.Qc2 O-O 6.a3 d6 7.Be2 Re8 8.O-O Bf8 9.d4 Bg4 10.d5, um pouco melhor para as brancas.' }],
  ['c10', 'l', 'l', '(l)', '12 bxc4 Rb8 13 Qc1 Ng4 14 g3 Re8 15 Nd1 Nxh2', { a: '∓', r: 'Timman–Karpov, Montreal 1979', c: '12.bxc4 Rb8 13.Qc1 Ng4 14.g3 Re8 15.Nd1 Nxh2 é melhor para as pretas. (O livro imprime "15 Ne1".)' }],
  ['c10-l', '1', 'l', '(l) 10.cxd5', '10 cxd5 cxd5 11 b3', { c: '10.cxd5! cxd5 11.b3 teria testado melhor o sistema das pretas.' }],
  // Coluna 11
  ['c11', 'm-A', 'm', '(m) A', '4 d3 Be7 5 e3 d5 6 cxd5 Nxd5 7 Be2 O-O 8 O-O Be6 9 a3 a5 10 Qc2 Qd7', { r: 'Spraggett–A. Sokolov, match 1988', c: '4.d3 pode levar a uma estrutura parecida com a Siciliana Scheveningen: 4...Be7 5.e3 d5 6.cxd5 Nxd5 7.Be2 O-O 8.O-O Be6 9.a3 a5 10.Qc2 Qd7. As pretas também podem jogar 4...Bb4, como nas colunas 1–5.' }],
  ['c11', 'm-B', 'm', '(m) B', '4 e4 Bb4 5 d3 d6 6 g3 Bc5 7 Bg2 Nd4', { a: '=', r: 'Gulko–Karpov, Reykjavik 1991', c: '4.e4 é pesado: 4...Bb4 5.d3 d6 6.g3 Bc5! 7.Bg2 Nd4 é igual.' }],
  ['c11-m-B', '1', 'm', '(m) B 4...Bc5', '4... Bc5 5 Nxe5 O-O', { c: '4...Bc5 5.Nxe5 O-O!?.' }],
  ['c11', 'm-C', 'm', '(m) C', '4 a3 e4 5 Ng5 Qe7 6 d3 exd3 7 Qxd3 g6 8 e3 Bg7', { a: '=', r: 'Friedgood–Leverett, Ramsgate 1981', c: '4.a3 e4! 5.Ng5 Qe7 6.d3 exd3 7.Qxd3 g6 8.e3 Bg7 é igual.' }],
  ['c11-m-C', '1', 'm', '(m) C 4...d5', '4... d5 5 cxd5 Nxd5 6 Qc2 Be7 7 e3 O-O 8 Nxd5 Qxd5 9 Bd3', { a: '⩲', c: '4...d5 5.cxd5 Nxd5 6.Qc2 Be7 7.e3 O-O 8.Nxd5 Qxd5 9.Bd3 é um pouco melhor para as brancas (Vaganian); 4...g6 também é bom.' }],
  ['c11-m-C', '2', 'm', '(m) C 6.Qc2', '6 Qc2 Nd4', { c: '6.Qc2? Nd4.' }],
  ['c11', 'n', 'n', '(n)', '9 Nxc6', { a: '=', r: 'Yermolinsky–Rublevsky, Las Vegas 1999', c: '9.Nxc6 é igual. (O livro segue com "9...dxc6! 10 Qxd8 Rxd8", impossível aqui: o peão preto já está em d6.)' }],
  // Coluna 12
  ['c12', 'o', 'o', '(o)', '5 Ng5 h6 6 Ngxe4 Nxe4 7 Nxe4 Qh4 8 Qd3 d5 9 cxd5 Nb4 10 Qb1 Bf5 11 Nd6+ cxd6 12 Qxf5 g6 13 Qb1 Rc8', { a: '∓', c: '5.Ng5 h6 6.Ngxe4 Nxe4 7.Nxe4 Qh4 8.Qd3? d5! 9.cxd5 Nb4 10.Qb1 Bf5 11.Nd6+ cxd6 12.Qxf5 g6 13.Qb1 Rc8 é melhor para as pretas (Sudnitsyn).' }],
  ['c12-o', '1', 'o', '(o) 8.Nc3', '8 Nc3', { a: '=', c: '8.Nc3 é igual.' }],
  ['c12', 'p', 'p', '(p)', '5... Nxd4 6 Ndxe4 Nxe4 7 Qxd4 Nxc3 8 Qxc3 d5 9 e3 Be6 10 Bd2 Be7', { a: '=', r: 'Ragozin–Mikenas, Moscou 1944', c: '5...Nxd4 é o mais simples: 6.Ndxe4 Nxe4 7.Qxd4 Nxc3 8.Qxc3 d5 9.e3 Be6 10.Bd2 Be7 é igual.' }],
  ['c12', 'q', 'q', '(q)', '11... Bxe4 12 Nxe4 Nxe4 13 Bd3 g6 14 Bxe4 Rxe4 15 Rxf7', { a: '±', c: '11...Bxe4?! 12.Nxe4 Nxe4 13.Bd3 g6 14.Bxe4 Rxe4 15.Rxf7! (Botvinnik).' }],
  ['c12', 'q-2', 'q', '(q) 12.Rxf5', '12 Rxf5 Nxc3 13 Qf1 Nxe2+ 14 Qxe2 Nxd4', { a: '−+', c: 'Se 12.Rxf5? Nxc3 13.Qf1 Nxe2+ 14.Qxe2 Nxd4 ganha.' }],
]

const capitulo = {
  id: 'inglesa-b',
  arquivo: 'inglesa-b',
  nome: 'Inglesa — Quatro Cavalos (4...d5, 4.e3, 4.d4)',
  fonte: "Modern Chess Openings — English Opening, Four Knights' Variation (pp. 682–683), colunas 7–12",
  base: '1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6',
  corPadrao: 'w',
  ordem: 682,
  grupos: [
    { id: 'g3', nome: '4.g3 d5 (Dragão invertida)', colunas: [7, 8] },
    { id: 'e3', nome: '4.e3', colunas: [9, 10] },
    { id: 'd4', nome: '4.d4', colunas: [11, 12] },
  ],
}

module.exports = { capitulo, colunas, notas }
