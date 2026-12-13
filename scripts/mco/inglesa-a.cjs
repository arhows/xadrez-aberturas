// Transcrição do MCO 15ª ed. — Abertura Inglesa, Variante dos Quatro Cavalos (pp. 680–681), colunas 1–6.
// Gerar: node scripts/mco/gerar.cjs inglesa-a
// Formato: ver gambito-do-rei.cjs. Dicas em inglesa-a-dicas.cjs.
//
// Avaliações das colunas: 3 (⩲) e 5 (=) vêm da tabela; as outras usam a da nota que as continua: 1 (b) =, 2 (e) ⩲,
// 4 (j) ⩲, 6 (p) =.
// Avaliações tiradas do texto: (d) "pressão na coluna f" ⩲ e 12...Nxc4 "ataque perigoso" ±; (f) "as pretas vão perder
// um peão" ±; (g) "só um pouquinho melhor para as brancas" ⩲; (h) "brancas um pouco melhor" ⩲; (k) A 6...e4? as
// pretas abandonaram +−; (n) C 6.Nd3? "Nf3 mate" −+; (o) "as pretas não têm nada a temer" =.
// Sinais conferidos com zoom: (a) ± e ∓, (e) ⩲, (f) ±, (i) A ⩲, C ±, (j) ⩲, (k) A ⩲, (m) ⩲, (n) B ⩲, C ⩲ e ∓, (o) ⩲.
// Erratas:
// - (e) "15 Nxe5 Nxe5" → 15.Ne5 Nxe5 (não há peça preta em e5; o cavalo de f3 vai a e5 e é trocado).
// - SAN: coluna 3 "12...Rfe8" → 12...Re8 (a dama em d8 bloqueia a outra torre).
// - (f) cortada em 14...b6: o livro segue com "15 Re6 Rbe8 16 Rfd1", e nenhuma torre branca alcança e6.

const B = '1 c4 e5 2 Nc3 Nf6 3 Nf3 Nc6 4 g3'
const Q = `${B} Bb4 5 Bg2 O-O 6 O-O`
const G = `${Q} e4 7 Ng5 Bxc3 8 bxc3 Re8`

const colunas = {
  c1: [`${G} 9 d3 exd3 10 exd3 d6 11 Rb1 h6 12 Ne4 Nxe4`, 'bb4', '4...Bb4 5.Bg2 O-O 6.O-O e4 7.Ng5 Bxc3 8.bxc3 Re8 9.d3', '=',
    'A Abertura Inglesa se caracteriza por estruturas de peões flexíveis e por uma luta vigorosa pelo controle do centro; muitas vezes as brancas fazem o fianqueto do bispo do rei e tentam dominar as casas claras. A Variante dos Quatro Cavalos, 1...e5 2.Nc3 Nf6 3.Nf3 Nc6, dá às pretas uma defesa confiável com alguma chance de contra-ataque: elas costumam seguir a estratégia da Nimzo-Índia, entregando o bispo do rei por um cavalo em troca de desenvolvimento livre e uma postura central agressiva. Depois de 4.g3 Bb4 5.Bg2 O-O 6.O-O e4 7.Ng5 Bxc3 8.bxc3 Re8 9.d3 exd3 10.exd3 d6 11.Rb1 h6 12.Ne4 Nxe4 13.Bxe4 Ne5 14.f4! Nxc4 15.f5 as brancas têm compensação suficiente pelo peão.'],
  c2: [`${G} 9 f3 exf3 10 Nxf3 d5 11 d4 Ne4 12 Qc2 dxc4`, 'bb4', '9.f3', '⩲',
    'Com 9.f3 as brancas abrem a coluna f imediatamente. Depois de 9...exf3 10.Nxf3 d5 11.d4 Ne4 12.Qc2 dxc4 13.Rb1 f5 14.g4 fxg4 15.Ne5 Nxe5 16.Bxe4 Ng6 17.Bxg6 hxg6 18.Qxg6 as brancas ficam um pouco melhor.'],
  c3: [`${Q} e4 7 Ne1 Bxc3 8 dxc3 h6 9 Nc2 b6 10 Ne3 Bb7 11 Nd5 Ne5 12 b3 Re8`, 'bb4', '7.Ne1', '⩲',
    'Com 7.Ne1 o cavalo recua para c2 e e3, de onde salta para d5. Depois de 7...Bxc3 8.dxc3 h6 9.Nc2 b6 10.Ne3 Bb7 11.Nd5 Ne5 12.b3 Re8 as brancas ficam um pouco melhor.'],
  c4: [`${Q} Re8 7 Nd5 Bc5 8 d3 Nxd5 9 cxd5 Nd4 10 Nd2 d6 11 e3 Nf5 12 Nc4 a6`, 'bb4', '6...Re8', '⩲',
    'Com 6...Re8 as pretas protegem e5 antes de avançar o peão. Depois de 7.Nd5 Bc5 8.d3 Nxd5 9.cxd5 Nd4 10.Nd2 d6 11.e3 Nf5 12.Nc4 a6 13.Bd2 Bd7 14.Rc1 Rc8 15.Na5 as brancas ficam um pouco melhor.'],
  c5: [`${B} Bb4 5 Nd5 Bc5 6 Bg2 d6 7 O-O O-O 8 e3 a6 9 d4 Ba7 10 Nc3 h6 11 h3 Bf5 12 a3 Ne4`, 'nd5', '5.Nd5', '=',
    'Com 5.Nd5 as brancas evitam a troca do bispo pelo cavalo de c3. Depois de 5...Bc5 6.Bg2 d6 7.O-O O-O 8.e3 a6 9.d4 Ba7 10.Nc3 h6 11.h3 Bf5 12.a3 Ne4 o jogo fica igual (Svidler–Gelfand, Melody Amber 2006).'],
  c6: [`${B} Bc5 5 d3 O-O 6 Bg2 h6 7 O-O d6 8 a3 a5 9 e3 Bb6 10 b3 Bf5 11 Bb2 Re8 12 h3 Qd7`, 'bc5', '4...Bc5', '=',
    'Com 4...Bc5 o bispo mira f2. Depois de 5.d3 O-O 6.Bg2 h6 7.O-O d6 8.a3 a5 9.e3 Bb6 10.b3 Bf5 11.Bb2 Re8 12.h3 Qd7 13.Kh2 Bh7 o jogo fica igual.'],
}

const notas = [
  // Coluna 1 (e o tronco)
  ['c1', 'a', 'a', '(a)', '6 Nd5 e4 7 Nh4 Bc5 8 O-O Re8 9 d3 exd3 10 Qxd3 Ne5 11 Qc2 c6', { a: '∓', r: 'Smyslov–Mecking, Interzonal de Petrópolis 1973', c: '6.Nd5 e4 7.Nh4 Bc5 8.O-O Re8 9.d3 exd3 10.Qxd3 Ne5 11.Qc2 c6 é melhor para as pretas.' }],
  ['c1-a', '1', 'a', '(a) 6...Bc5', '6... Bc5 7 O-O d6 8 d3 Nxd5 9 cxd5 Nd4 10 Nxd4 Bxd4 11 e3 Bb6 12 b4 Bd7 13 a4 a5 14 b5 f5 15 Bd2 Qf6 16 Rc1 Qg6 17 Rc4 f4 18 exf4 Qxd3 19 Qc1 exf4 20 Bxf4 Qg6 21 Be3', { a: '±', r: 'Karpov–Anand, Frankfurt 1997', c: '6...Bc5 7.O-O d6 8.d3 Nxd5 9.cxd5 Nd4 10.Nxd4 Bxd4 11.e3 Bb6 12.b4 Bd7 13.a4 a5 14.b5 f5 15.Bd2 Qf6 16.Rc1 Qg6 17.Rc4 f4 18.exf4 Qxd3 19.Qc1 exf4 20.Bxf4 Qg6 21.Be3 é bom para as brancas.' }],
  ['c1', 'b', 'b', '(b)', '13 Bxe4 Ne5 14 f4 Nxc4 15 f5', { a: '=', r: 'Mecking–Tan, Interzonal de Petrópolis 1973', c: '13.Bxe4 Ne5 14.f4! Nxc4 15.f5 é igual: as brancas têm compensação suficiente pelo peão.' }],
  // Coluna 2
  ['c2', 'c', 'c', '(c)', '9... e3 10 d3 d5 11 Qb3 Na5 12 Qa3 c6 13 cxd5 cxd5 14 f4 Bg4', { a: '=', r: 'Gulko–Korneev, Montreal 2006', c: '9...e3!? 10.d3 d5 11.Qb3 Na5! 12.Qa3 c6 13.cxd5 cxd5 14.f4 Bg4 é igual.' }],
  ['c2', 'd', 'd', '(d)', '10... Qe7 11 e3 Ne5 12 Nd4 Nd3 13 Qe2 Nxc1 14 Raxc1 d6 15 Rf4', { a: '⩲', r: 'Kasparov–Karpov, Campeonato Mundial 1987', c: '10...Qe7 11.e3 Ne5 12.Nd4! Nd3 13.Qe2 Nxc1 14.Raxc1 d6 15.Rf4, com pressão na coluna f.' }],
  ['c2-d', '1', 'd', '(d) 10...d6', '10... d6', { r: 'Ivanchuk–Adams, Melody Amber 1992', c: '10...d6!? é uma alternativa.' }],
  ['c2-d', '2', 'd', '(d) 12...Nxc4', '12... Nxc4 13 Nf5 Qe6 14 d3', { a: '±', c: '12...Nxc4 13.Nf5 Qe6 14.d3, com um ataque perigoso.' }],
  ['c2', 'e', 'e', '(e)', '13 Rb1 f5 14 g4 fxg4 15 Ne5 Nxe5 16 Bxe4 Ng6 17 Bxg6 hxg6 18 Qxg6', { a: '⩲', r: 'Lesiège–Zugic, Montreal 2001', c: '13.Rb1 f5 14.g4 fxg4 15.Ne5 Nxe5 16.Bxe4 Ng6 17.Bxg6 hxg6 18.Qxg6 é um pouco melhor para as brancas. (O livro imprime "15 Nxe5".)' }],
  // Coluna 3
  ['c3', 'f', 'f', '(f)', '8... d6 9 Nc2 Re8 10 Bg5 h6 11 Bxf6 Qxf6 12 Ne3 Re5 13 Qb3 Rb8 14 Rad1 b6', { a: '±', r: 'Uhlmann–Reshevsky, Skopje 1976', c: '8...d6 9.Nc2 Re8 10.Bg5 h6 11.Bxf6 Qxf6 12.Ne3 Re5 13.Qb3! Rb8 14.Rad1 b6 é bom para as brancas, porque as pretas vão perder um peão. (O livro segue com "15 Re6 Rbe8 16 Rfd1", impossível: nenhuma torre branca alcança e6.)' }],
  ['c3-f', '1', 'f', '(f) 12...Bf5', '12... Bf5 13 f4', { c: '12...Bf5 13.f4!.' }],
  ['c3', 'g', 'g', '(g)', '9... d6 10 Ne3 Re8 11 Qc2 a5 12 f4 exf3 13 exf3 Ne7 14 f4 Rb8', { a: '⩲', r: 'Bischoff–Khalifman, Bundesliga 2000', c: '9...d6 também é comum: 10.Ne3 Re8 11.Qc2 a5 12.f4 exf3 13.exf3 Ne7 14.f4 Rb8 é só um pouquinho melhor para as brancas.' }],
  // Coluna 4
  ['c4', 'h', 'h', '(h)', '6... Bxc3 7 bxc3 Re8 8 d3 e4 9 Nd4 exd3 10 exd3 h6 11 Rb1 Nxd4 12 cxd4 d5', { a: '⩲', r: 'Hodgson–Salov, Amsterdã (Memorial Donner) 1996', c: '6...Bxc3 7.bxc3 Re8 8.d3 e4 9.Nd4 exd3 10.exd3 h6 11.Rb1 Nxd4 12.cxd4 d5: as brancas ficam um pouco melhor, mas o progresso é travado pelos peões d bloqueados.' }],
  ['c4-h', '1', 'h', '(h) 7.dxc3', '7 dxc3 d6', { c: '7.dxc3 d6 (J. Watson).' }],
  ['c4-h', '2', 'h', '(h) 9.Ng5', '9 Ng5', { c: '9.Ng5 é a coluna 1.' }],
  ['c4', 'i-A', 'i', '(i) A', '7... Bf8 8 d3 h6 9 Bd2 a5 10 Bc3 d6 11 Nd2', { a: '⩲', r: 'Polugaevsky–Podgaets, Moscou 1973', c: 'As alternativas podem não ser tão confiáveis: 7...Bf8 8.d3 h6 9.Bd2 a5 10.Bc3 d6 11.Nd2 é um pouco melhor para as brancas.' }],
  ['c4', 'i-B', 'i', '(i) B', '7... e4 8 Ne1 d6 9 d3 Bxe1 10 Rxe1 exd3 11 Bg5', { r: 'Smyslov–Mestel, Hastings 1972/73', c: '7...e4 8.Ne1 d6 9.d3 Bxe1 10.Rxe1 exd3 11.Bg5!.' }],
  ['c4', 'i-C', 'i', '(i) C', '7... Nxd5 8 cxd5 Nd4 9 Nxd4 exd4 10 e3 c5 11 a3 Ba5 12 exd4 cxd4 13 d6', { a: '±', r: 'Timman–Hübner, match 1991', c: '7...Nxd5 8.cxd5 Nd4 9.Nxd4 exd4 10.e3 c5 11.a3 Ba5 12.exd4 cxd4 13.d6 é bom para as brancas.' }],
  ['c4-i-C', '1', 'i', '(i) C 10...dxe3', '10... dxe3', { c: '10...dxe3 talvez seja necessário.' }],
  ['c4', 'j', 'j', '(j)', '13 Bd2 Bd7 14 Rc1 Rc8 15 Na5', { a: '⩲', r: 'Minasian–Tkachiev, Copa da Europa de Clubes 2006', c: '13.Bd2 Bd7 14.Rc1 Rc8 15.Na5 é um pouco melhor para as brancas.' }],
  // Coluna 5
  ['c5', 'k-A', 'k', '(k) A', '5... Nxd5 6 cxd5 Nd4 7 Nxd4 exd4 8 Qc2 Qe7 9 Bg2 Ba5 10 O-O Bb6 11 e3 d6 12 b3 O-O 13 Bb2 dxe3 14 dxe3', { a: '⩲', r: 'Gelfand–Mirumian, Olimpíada de Yerevan 1996', c: '5...Nxd5 6.cxd5 Nd4 7.Nxd4 exd4 8.Qc2 Qe7 9.Bg2 Ba5 10.O-O Bb6 11.e3 d6 12.b3 O-O 13.Bb2 dxe3 14.dxe3 é um pouco melhor para as brancas.' }],
  ['c5-k-A', '1', 'k', '(k) A 6...e4', '6... e4 7 dxc6 exf3 8 Qb3', { a: '+−', r: 'Petrosian–Ree, Wijk aan Zee 1971', c: '6...e4? 7.dxc6 exf3 8.Qb3 e as pretas abandonaram.' }],
  ['c5-k-A', '2', 'k', '(k) A 9...Bc5', '9... Bc5 10 b4', { c: '9...Bc5 10.b4.' }],
  ['c5', 'k-B', 'k', '(k) B', '5... e4 6 Nh4 Bc5 7 Bg2 d6 8 O-O Be6 9 Nxf6+ Qxf6 10 Bxe4 Bxc4 11 Qa4 d5 12 d3 g5 13 Bg2 Bxd3 14 Nf3 Be4 15 Bxg5 Qxb2', { a: '∞', r: 'J. De Mauro–M. Suta, Campeonato Mundial por Correspondência 1973', c: '5...e4 6.Nh4 Bc5 7.Bg2 d6 8.O-O Be6 9.Nxf6+ Qxf6 10.Bxe4 Bxc4 11.Qa4 d5 12.d3 g5 13.Bg2 Bxd3 14.Nf3 Be4 15.Bxg5 Qxb2 é obscuro.' }],
  ['c5-k-B', '1', 'k', '(k) B 8...g5', '8... g5 9 d4', { c: '8...g5?! 9.d4.' }],
  ['c5', 'l', 'l', '(l)', '8 d3 h6 9 e3 a5 10 b3 Nxd5 11 cxd5 Ne7 12 d4 exd4 13 Nxd4 Qd7', { a: '=', r: 'Hübner–Karpov, Bad Kissingen 1980', c: '8.d3 h6 9.e3 a5 10.b3 Nxd5 11.cxd5 Ne7 12.d4 exd4 13.Nxd4 Qd7 é igual.' }],
  ['c5', 'm', 'm', '(m)', '8... Bb6 9 Nxb6 axb6 10 b3 Bf5 11 d3 Qc8 12 Re1', { a: '⩲', c: '8...Bb6 9.Nxb6 axb6 10.b3 Bf5 11.d3 Qc8 12.Re1 é um pouco melhor para as brancas.' }],
  // Coluna 6
  ['c6', 'n-A', 'n', '(n) A', '4... d5', { c: '4...d5 são as colunas 7–8.' }],
  ['c6', 'n-B', 'n', '(n) B', '4... g6 5 d4 exd4 6 Nxd4 Bg7 7 Bg2 O-O 8 O-O Re8 9 Nxc6 bxc6 10 Bf4', { a: '⩲', c: '4...g6 5.d4, aparentado com a coluna 28: 5...exd4 6.Nxd4 Bg7 7.Bg2 O-O 8.O-O Re8 9.Nxc6 bxc6 10.Bf4 é um pouco melhor para as brancas (Uhlmann).' }],
  ['c6', 'n-C', 'n', '(n) C', '4... Nd4 5 Bg2 Nxf3+ 6 Bxf3 Bb4 7 Qb3 Bc5 8 O-O', { a: '⩲', c: '4...Nd4 é jogável, mas sem brilho: 5.Bg2 Nxf3+ 6.Bxf3 Bb4 7.Qb3 Bc5 8.O-O é um pouco melhor para as brancas.' }],
  ['c6-n-C', '1', 'n', '(n) C 5.Nxe5', '5 Nxe5 Qe7 6 f4 d6 7 Nd3 Bf5', { a: '∓', c: 'Mas não 5.Nxe5? Qe7 6.f4 d6 7.Nd3 Bf5, melhor para as pretas.' }],
  ['c6-n-C-1', '1', 'n', '(n) C 6.Nd3', '6 Nd3 Nf3#', { a: '−+', c: '6.Nd3?? Nf3 é mate.' }],
  ['c6', 'o', 'o', '(o)', '5 Nxe5 Bxf2+ 6 Kxf2 Nxe5 7 e4 c5 8 d3 d6 9 h3 O-O 10 Be2 Ne8 11 Kg2 Nc7 12 Be3 Ne6', { a: '=', r: 'Hickman–Camaratta, Campeonato dos EUA por Correspondência 1972/75', c: '5.Nxe5 Bxf2+ 6.Kxf2 Nxe5 7.e4 c5 8.d3 d6 9.h3 O-O 10.Be2 Ne8 11.Kg2 Nc7 12.Be3 Ne6: as pretas não têm nada a temer.' }],
  ['c6-o', '1', 'o', '(o) 9...h5', '9... h5 10 Be2 Nh7 11 Kg2 h4 12 g4 Ng5 13 Be3', { a: '⩲', r: 'Botvinnik–Keres, Moscou 1966', c: '9...h5 10.Be2 Nh7 11.Kg2! h4 12.g4 Ng5 13.Be3 é um pouco melhor para as brancas; 9...O-O é melhor.' }],
  ['c6', 'p', 'p', '(p)', '13 Kh2 Bh7', { a: '=', r: 'Portisch–Babula, Varsóvia 2005', c: '13.Kh2 Bh7 é igual.' }],
]

const capitulo = {
  id: 'inglesa-a',
  arquivo: 'inglesa-a',
  nome: 'Inglesa — Quatro Cavalos (4.g3)',
  fonte: "Modern Chess Openings — English Opening, Four Knights' Variation (pp. 680–681), colunas 1–6",
  base: '1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3',
  corPadrao: 'w',
  ordem: 680,
  grupos: [
    { id: 'bb4', nome: '4...Bb4 5.Bg2 O-O 6.O-O', colunas: [1, 2, 3, 4] },
    { id: 'nd5', nome: '4...Bb4 5.Nd5', colunas: [5] },
    { id: 'bc5', nome: '4...Bc5', colunas: [6] },
  ],
}

module.exports = { capitulo, colunas, notas }
