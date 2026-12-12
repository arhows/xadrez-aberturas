// Transcrição do MCO 15ª ed. — Defesa Grünfeld, alternativas iniciais (pp. 645–646), colunas 31–36.
// Gerar: node scripts/mco/gerar.cjs grunfeld-f
// Formato: ver gambito-do-rei.cjs. Dicas em grunfeld-f-dicas.cjs.
//
// Avaliações das colunas: 34 traz "=" na tabela; as outras usam a da nota que as continua:
// 31 (f) =, 32 (g) =, 33 (i) =, 35 (m) ⩲ (nota só com texto, foi para o resumo), 36 (p) =.
// Avaliações tiradas do texto: (a) "contrajogo" e 3...e5 "jogo pelo peão" ∞; (h) "as pretas ficaram melhor" ∓;
// (i) "chances mais ou menos iguais" =; (o) "contrajogo" ∞. Sinais conferidos com zoom: (c) A, C, D, E ⩲; (e) ∓; (k) ⩲.
// A nota (h) começa em 5...Bg7, o próprio lance da coluna; transcrita a partir do desvio, 6...Nb6.
// As notas (b) ("ideia excêntrica do MI armênio Nadanian: as brancas querem jogar e4 sem permitir a troca em c3")
// e (m) foram para os resumos das colunas 31 e 35. Sem erratas.

const B = '1 d4 Nf6 2 c4 g6 3 Nc3 d5'
const X = `${B} 4 cxd5 Nxd5`
const G = `${B} 4 Nf3 Bg7 5 Bg5 Ne4 6 cxd5 Nxg5 7 Nxg5`

const colunas = {
  c31: [`${X} 5 Na4 Nf6 6 Nf3 Bg7 7 Bf4 Nbd7 8 h3 O-O 9 e3 c5 10 Nc3 cxd4 11 exd4 b6`, 'cxd5', '4.cxd5 Nxd5 5.Na4!?', '=',
    'O 5.Na4!? é uma ideia excêntrica do MI armênio Nadanian: as brancas querem jogar e4 com ganho de tempo sobre o cavalo de d5, sem permitir a troca em c3. Depois de 5...Nf6 6.Nf3 (6.Nc3 repete os lances) 6...Bg7 7.Bf4 Nbd7 8.h3 O-O 9.e3 c5 10.Nc3 cxd4 11.exd4 b6 12.Be2 Bb7 13.O-O Nd5 a partida fica igual.'],
  c32: [`${X} 5 Qb3 Nxc3 6 bxc3 Bg7 7 Ba3 O-O 8 Nf3 Nd7 9 e3 c5 10 Be2 b6 11 O-O Qc7`, 'cxd5', '5.Qb3', '=',
    'Com 5.Qb3 as brancas pressionam d5 e b7 pela ala da dama. Depois de 5...Nxc3 6.bxc3 Bg7 7.Ba3 O-O 8.Nf3 Nd7 9.e3 c5 10.Be2 b6 11.O-O Qc7 12.Rad1 Bb7 13.Rfe1 e6 a partida fica igual.'],
  c33: [`${X} 5 Bd2 Bg7 6 e4 Nxc3 7 Bxc3 c5 8 d5 Bxc3+ 9 bxc3 O-O 10 Nf3 e6 11 Bc4 b5`, 'cxd5', '5.Bd2', '=',
    'Com 5.Bd2 as brancas preparam e4 e, se houver troca em c3, recapturam com o bispo. Depois de 5...Bg7 6.e4 Nxc3 7.Bxc3 c5 8.d5 Bxc3+ 9.bxc3 O-O 10.Nf3 e6 11.Bc4 b5 12.Bxb5 Qa5 as chances são mais ou menos iguais.'],
  c34: [`${G} e6 8 Qd2 h6 9 Nf3 exd5 10 e3 O-O 11 Be2 c6`, 'bg5', '4.Nf3 Bg7 5.Bg5 ... 7...e6', '=',
    'Com 4.Nf3 Bg7 5.Bg5 o jogo fica posicional, embora em teoria o sistema traga pouco perigo. O 5...Ne4! ataca o bispo; depois de 6.cxd5 Nxg5 7.Nxg5 e6 8.Qd2 h6 9.Nf3 exd5 10.e3 O-O 11.Be2 c6 a partida fica igual.'],
  c35: [`${G} c6 8 dxc6 Nxc6 9 d5 Na5 10 e3 O-O 11 Be2 e6`, 'bg5', '7...c6!?', '⩲',
    'Com 7...c6!? as pretas devolvem o peão para ganhar tempo e abrir a diagonal do bispo de g7. Depois de 8.dxc6 Nxc6 9.d5 Na5 10.e3 O-O 11.Be2 e6 as brancas ficam com uma leve vantagem (Chatalbashev–Romanishin, Memorial di Bono 1999).'],
  c36: [`${B} 4 Bg5 Ne4 5 Bh4 Nxc3 6 bxc3 dxc4 7 e3 Be6 8 Qb1 b6 9 Nh3 Bh6 10 Bg5 Bxg5 11 Nxg5 Qd5`, '4bg5', '4.Bg5', '=',
    'Com 4.Bg5 o bispo pressiona o cavalo de f6 antes de Nf3. Depois de 4...Ne4 5.Bh4 Nxc3 6.bxc3 dxc4 7.e3 Be6 8.Qb1 b6 9.Nh3 Bh6 10.Bg5 Bxg5 11.Nxg5 Qd5 12.Nxe6 Qxe6 13.Qb5+ c6 14.Qxc4 a partida fica igual.'],
}

const notas = [
  // Coluna 31 (e o tronco)
  ['c31', 'a', 'a', '(a)', '3 f3 d5 4 cxd5 Nxd5 5 e4 Nb6 6 Nc3 Bg7 7 Be3 O-O 8 f4 Nc6 9 d5 Na5 10 Bd4 e5 11 Bxe5 Bxe5 12 fxe5 Qh4+ 13 g3 Qe7 14 Qd4 Rd8', { a: '∞', r: 'Gheorghiu–Granda Zúñiga, Aberto de Nova York 1987', c: '3.f3 (tentativa de evitar as linhas principais ou transpor para a Sämisch da Índia do Rei) 3...d5 4.cxd5 Nxd5 5.e4 Nb6 6.Nc3 Bg7 7.Be3 O-O 8.f4 Nc6 9.d5 Na5 10.Bd4 e5 11.Bxe5 Bxe5 12.fxe5 Qh4+ 13.g3 Qe7 14.Qd4 Rd8 dá contrajogo às pretas.' }],
  ['c31-a', '1', 'a', '(a) 3...Bg7', '3... Bg7 4 e4', { c: '3...Bg7 4.e4 sai da Grünfeld.' }],
  ['c31-a', '2', 'a', '(a) 3...e5', '3... e5 4 dxe5 Nh5', { a: '∞', c: 'Também é interessante o 3...e5!? de Lékó: 4.dxe5 Nh5 dá jogo pelo peão.' }],
  ['c31', 'c-A', 'c', '(c) A', '5... Bg7 6 e4 Nb6 7 Be3 O-O 8 Nf3 Nxa4 9 Qxa4 c5 10 Rd1 Qb6 11 Rd2 Bd7 12 Qa3 cxd4 13 Nxd4 Qc7 14 Be2', { a: '⩲', r: 'Korchnoi–Sutovsky, Dresden 1998', c: '5...Bg7 6.e4 Nb6 7.Be3 O-O 8.Nf3 Nxa4 9.Qxa4 c5 10.Rd1 Qb6 11.Rd2 Bd7 12.Qa3 cxd4 13.Nxd4 Qc7 14.Be2 é um pouco melhor para as brancas.' }],
  ['c31', 'c-B', 'c', '(c) B', '5... Nb6', { c: '5...Nb6!? também é jogável.' }],
  ['c31', 'c-C', 'c', '(c) C', '5... f5 6 Nf3 Bg7 7 e3 O-O 8 Bc4 Nc6 9 O-O', { a: '⩲', c: '5...f5?! 6.Nf3 Bg7 7.e3 O-O 8.Bc4 Nc6 9.O-O é um pouco melhor para as brancas.' }],
  ['c31', 'c-D', 'c', '(c) D', '5... b6 6 e4 Nf6 7 Bd3 Bb7 8 Nc3 Bg7 9 Nf3 O-O 10 O-O Nbd7 11 Bf4', { a: '⩲', r: 'Nadanian–Arcimenia, Świdnica 1997', c: '5...b6?! 6.e4 Nf6 7.Bd3 Bb7 8.Nc3 Bg7 9.Nf3 O-O 10.O-O Nbd7 11.Bf4 é um pouco melhor para as brancas.' }],
  ['c31', 'c-E', 'c', '(c) E', '5... c6 6 e4 Nc7 7 Be3 Bg7 8 Nf3 Bg4 9 Be2 O-O 10 O-O Nb5 11 e5', { a: '⩲', c: '5...c6?! 6.e4 Nc7 7.Be3 Bg7 8.Nf3 Bg4 9.Be2 O-O 10.O-O Nb5 11.e5 é um pouco melhor para as brancas.' }],
  ['c31', 'd', 'd', '(d)', '6 Nc3', { c: 'As brancas podem repetir os lances com 6.Nc3.' }],
  ['c31', 'e', 'e', '(e)', '7 g3 Nc6 8 Bf4 Nd5 9 e3 Bf5 10 Nh4 Bd7 11 Nc5 b6 12 Nxd7 Qxd7 13 Rc1 Nd8 14 Nf3 O-O 15 Qb3 Nxf4 16 gxf4 c5', { a: '∓', r: 'Browne–Yermolinsky, Campeonato dos EUA 1998', c: '7.g3 Nc6 8.Bf4 Nd5 9.e3?! Bf5 10.Nh4 Bd7 11.Nc5 b6 12.Nxd7 Qxd7 13.Rc1 Nd8 14.Nf3 O-O 15.Qb3 Nxf4 16.gxf4 c5 é melhor para as pretas.' }],
  ['c31', 'f', 'f', '(f)', '12 Be2 Bb7 13 O-O Nd5', { a: '=', r: 'Dao Thien Hai–Wang Yue 2006', c: '12.Be2 Bb7 13.O-O Nd5 leva à igualdade.' }],
  // Coluna 32
  ['c32', 'g', 'g', '(g)', '12 Rad1 Bb7 13 Rfe1 e6', { a: '=', r: 'Jaćimović–Holmsten, Campeonato Europeu 2001', c: '12.Rad1 Bb7 13.Rfe1 e6 leva à igualdade.' }],
  // Coluna 33
  ['c33', 'h', 'h', '(h)', '6... Nb6 7 Be3 O-O 8 a4 a5 9 Be2 Nc6 10 d5 Nb4 11 Rc1 f5', { a: '∓', r: 'Alburt–Benjamin, Aberto de Nova York 1993', c: '5...Bg7 6.e4 Nb6 7.Be3 O-O 8.a4 a5 9.Be2 Nc6 10.d5 Nb4 11.Rc1 f5!, e as pretas ficaram melhor.' }],
  ['c33-h', '1', 'h', '(h) 8.Nf3', '8 Nf3', { a: '=', c: '8.Nf3 é igual.' }],
  ['c33', 'i', 'i', '(i)', '12 Bxb5 Qa5', { a: '=', r: 'Karpov–Timofeev, Sochi 2007', c: '12.Bxb5 Qa5 dá chances mais ou menos iguais.' }],
  // Coluna 34
  ['c34', 'j', 'j', '(j)', '6 Bh4 c5 7 e3 cxd4 8 exd4 Nc6 9 cxd5 Nxc3 10 bxc3 Qxd5 11 Be2 Qa5 12 O-O e6', { a: '=', r: 'Šahović–Vaganian, Iugoslávia 1984', c: '6.Bh4 c5 7.e3 cxd4 8.exd4 Nc6 9.cxd5 Nxc3 10.bxc3 Qxd5 11.Be2 Qa5 12.O-O e6 leva à igualdade.' }],
  ['c34', 'k', 'k', '(k)', '6... Nxc3 7 bxc3 Qxd5 8 e3 c5 9 Be2 Nc6 10 O-O O-O 11 Qa4 e5 12 Bc4 Qd6 13 Qa3', { a: '⩲', r: 'Clemente Gómez–B. Rodríguez, Espanha 1995', c: '6...Nxc3?! 7.bxc3 Qxd5 8.e3 c5 9.Be2 Nc6 10.O-O O-O 11.Qa4 e5 12.Bc4 Qd6 13.Qa3 é um pouco melhor para as brancas.' }],
  ['c34', 'l', 'l', '(l)', '8... exd5 9 Qe3+ Kf8 10 Qf4 Bf6 11 h4 h6 12 Nf3 Be6 13 O-O-O Nd7 14 e3 c6 15 Bd3 Qb8 16 Qxb8+ Rxb8', { a: '=', r: 'Volkov–Vozoviov, Copa da Rússia 2004', c: '8...exd5 9.Qe3+ Kf8 10.Qf4 Bf6 11.h4 h6 12.Nf3 Be6 13.O-O-O Nd7 14.e3 c6 15.Bd3 Qb8 16.Qxb8+ Rxb8 leva à igualdade.' }],
  // Coluna 36
  ['c36', 'n', 'n', '(n)', '4 e3 Bg7 5 Qb3 e6 6 Qa3 Nc6 7 Nf3 Ne7 8 Be2 O-O 9 O-O b6 10 cxd5 Nexd5 11 Rd1 Bb7 12 Bd2', { a: '∞', r: 'Ehlvest–Fernández García, Aberto de Sevilha 1994', c: '4.e3 Bg7 5.Qb3 e6 6.Qa3 Nc6 7.Nf3 Ne7 8.Be2 O-O 9.O-O b6 10.cxd5 Nexd5 11.Rd1 Bb7 12.Bd2 dá uma posição pouco clara.' }],
  ['c36', 'o', 'o', '(o)', '5... c5 6 cxd5 Nxc3 7 bxc3 Qxd5 8 e3 Nc6 9 Nf3 cxd4 10 cxd4 e5', { a: '∞', c: '5...c5!? 6.cxd5 Nxc3 7.bxc3 Qxd5 8.e3 Nc6 9.Nf3 cxd4 10.cxd4 e5!? dá contrajogo às pretas.' }],
  ['c36', 'p', 'p', '(p)', '12 Nxe6 Qxe6 13 Qb5+ c6 14 Qxc4 Qxc4', { a: '=', r: 'Schulman–Mikhalevski, Schaumburg 2006', c: '12.Nxe6 Qxe6 13.Qb5+ c6 14.Qxc4 Qxc4 leva à igualdade.' }],
]

const capitulo = {
  id: 'grunfeld-f',
  arquivo: 'grunfeld-f',
  nome: 'Grünfeld — Alternativas iniciais',
  fonte: 'Modern Chess Openings — Grünfeld Defense (pp. 645–646), colunas 31–36',
  base: '1. d4 Nf6 2. c4 g6 3. Nc3 d5',
  corPadrao: 'b',
  ordem: 645,
  grupos: [
    { id: 'cxd5', nome: '4.cxd5 Nxd5 (5.Na4, 5.Qb3, 5.Bd2)', colunas: [31, 32, 33] },
    { id: 'bg5', nome: '4.Nf3 Bg7 5.Bg5', colunas: [34, 35] },
    { id: '4bg5', nome: '4.Bg5', colunas: [36] },
  ],
}

module.exports = { capitulo, colunas, notas }
