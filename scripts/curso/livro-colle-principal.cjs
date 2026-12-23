// Capítulo do livro Ten ways to play with the Colle System (David Regis), em scripts/curso/ porque usa o mesmo
// gerador dos cursos. Lances, sinais e avaliações são os do livro; os textos explicam em português o que ele diz.
// colunas: id → [lances, grupo, nome, avaliação, resumo]; notas: [linha base, sufixo, lances desde o desvio,
// { a: avaliação, r: partida citada, c: comentário, f: fora do treino (outro lance das brancas) }]
const BASE = '1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 c5 5. c3 Nc6 6. Nbd2 Bd6 7. O-O O-O 8. dxc5 Bxc5 9. e4'
module.exports = {
  capitulo: {
    id: 'livro-colle-principal',
    arquivo: 'livro-colle-principal',
    nome: 'Colle: a grande linha principal (…Nc6 e …Bd6)',
    curso: 'Ten ways to play with the Colle System',
    livro: true,
    fonte: 'David Regis, Ten ways to play with the Colle System (Dawlish), capítulo 5',
    base: '1. d4',
    corPadrao: 'w',
    ordem: 12,
    grupos: [
      { id: 'e5', nome: 'Contra-ataque: 9…e5' },
      { id: 'dxe4', nome: 'Trocas: 9…dxe4' },
      { id: 'qc7', nome: 'Desenvolvimento: 9…Qc7' },
    ],
  },
  colunas: {
    c01: [
      `${BASE} e5 10. exd5 Nxd5 11. Ne4 Be7 12. Qe2 Qc7 13. Ng3`,
      'e5',
      '9…e5 10.exd5 Nxd5 11.Ne4 Be7 12.Qe2',
      null,
      'Com …Nc6 e …Bd6 as pretas arrumam as peças do jeito mais natural e sólido, e ainda esperam jogar …e6-e5 antes que as brancas joguem e3-e4. Mas nem tudo está resolvido: as brancas têm um tempo a mais, a posição preta pode ficar um pouco solta e, quando o centro se abre, os defensores do rei preto costumam ser trocados e as brancas ganham ataque. Roque antes de e4, e depois de 8.dxc5 Bxc5 9.e4 as pretas escolhem. Com 9...e5 elas contra-atacam no centro; depois de 12.Qe2 há muitas maneiras de errar, e o melhor é 12...Qc7! 13.Ng3, com tudo ainda por jogar.',
    ],
    c02: [
      `${BASE} dxe4 10. Nxe4 Nxe4 11. Bxe4 Qxd1 12. Rxd1 f6 13. b4 Bb6 14. a4 e5 15. a5 Bc7 16. a6 Rd8 17. Rxd8+ Nxd8 18. Be3 Bb6 19. axb7 Bxb7 20. Bxb7`,
      'dxe4',
      '9…dxe4 10.Nxe4 Nxe4 11.Bxe4 Qxd1?! 12.Rxd1 f6 13.b4!',
      '±',
      'Com 9...dxe4 as pretas trocam peças, e podem parar de trocar a qualquer momento (10...Be7). Se trocam tudo, inclusive as damas com 11...Qxd1?!, a posição não é muito emocionante, mas todas as vantagens são das brancas: os dois bispos, a maioria na ala da dama e o avanço b4 e a4 que empurra o bispo preto. No exemplo do livro os peões da ala da dama avançam até a6 e as brancas ganham material (1–0).',
    ],
    c03: [
      `${BASE} Qc7 10. Qe2 Bd6 11. Re1 Ng4 12. h3 Nge5 13. Nxe5 Nxe5 14. exd5 exd5 15. Nf3 Nxf3+ 16. Qxf3 Be6 17. Be3`,
      'qc7',
      '9…Qc7 10.Qe2 Bd6 11.Re1',
      '⩲',
      'Com 9...Qc7 as pretas se desenvolvem e esperam. Já se tentou de tudo depois de 10.Qe2, mas os melhores lances são 10...h6 e 10...Bd6; o lance do bispo é o mais antigo e provavelmente não é tão bom. As brancas conseguem bom jogo contra o peão isolado das pretas com 11.Re1, e depois de 16...Be6 tanto 17.Qh5 quanto 17.Be3 são promissores. O plano é trocar os bispos de casas escuras e deixar as pretas com a peça menor pior.',
    ],
    c04: [
      `${BASE} Qc7 10. Qe2 h6 11. e5 Ng4 12. Nb3 Bb6 13. Nbd4 f6`,
      'qc7',
      '9…Qc7 10.Qe2 h6 11.e5',
      null,
      'O lance 10...h6 é o recomendado pelos livros mais recentes como a melhor linha das pretas, e é popular entre os jogadores estudiosos. A teoria ainda está se assentando: se as brancas não conseguem mostrar vantagem com algo como 11.e5 Ng4 12.Nb3 Bb6 13.Nbd4 f6, devem montar a posição mais devagar com 11.Bc2 e …Rd8.',
    ],
  },
  notas: [
    // Antes de 9.e4
    ['c01', 'a', '7. e4 cxd4 8. cxd4 dxe4 9. Nxe4 Nxe4 10. Bxe4 Bb4+ 11. Bd2 Bxd2+ 12. Qxd2', { f: true, c: 'Por isso as brancas rocam antes de jogar e4: depois de 7.e4? cxd4 8.cxd4 dxe4 9.Nxe4 Nxe4 10.Bxe4 Bb4+ 11.Bd2 Bxd2+ 12.Qxd2, elas não têm ataque nenhum e ficam com um peão fraco. 7.O-O é o certo.' }],
    ['c01', 'b', '7... e5 8. dxe5 Nxe5 9. Nxe5 Bxe5 10. e4', { c: 'Do mesmo modo, as pretas não conseguem jogar 7...e5 sem problemas: 8.dxe5 Nxe5 9.Nxe5 Bxe5 10.e4!, e agora as brancas ameaçam 11.f4 e 12.e5.' }],
    ['c01-b', '1', '10... Bxh2+ 11. Kxh2 Ng4+ 12. Kg1 Qh4 13. Nf3', { a: '+−', c: '10...Bxh2+? não funciona por causa de 11.Kxh2 Ng4+ 12.Kg1 Qh4 13.Nf3!: o cavalo defende h2 e as pretas ficam com uma peça a menos.' }],
    ['c01-b', '2', '10... dxe4 11. Nxe4 Nxe4 12. Bxe4 Qxd1 13. Rxd1 O-O 14. Be3', { a: '⩲', c: 'Se 10...dxe4 11.Nxe4 Nxe4? 12.Bxe4 Qxd1?! 13.Rxd1 O-O 14.Be3, os bispos mandam no tabuleiro, e as pretas precisam entregar um peão para tirar o bispo de c8.' }],
    ['c01-b-2', '1', '11... Bxh2+ 12. Kxh2 Ng4+ 13. Kg1 Qh4 14. Bf4', { a: '+−', c: '11...Bxh2+? também falha: 12.Kxh2 Ng4+ 13.Kg1 Qh4 14.Bf4, e o bispo defende h2.' }],
    ['c01-b-2', '2', '11... O-O', { c: '11...O-O! era o certo para as pretas.' }],
    ['c01-b-2', '3', '12... O-O 13. Bxh7+', { c: '12...O-O? perde um peão para 13.Bxh7+.' }],
    ['c01', 'c', '9. b4', { f: true, c: 'David Rudel acha que, nesta posição, as brancas deveriam jogar 9.b4!?, uma ideia tirada direto da Semieslava, variante Meran. À medida que você aprende outras aberturas, vai reconhecer e aproveitar ideias que passam de uma para outra, como esta.' }],
    // 9...e5
    ['c01', 'd', '10. Qe2 Qc7 11. exd5 Nxd5 12. Bxh7+ Kxh7 13. Qe4+ Kg8 14. Qxd5', { f: true, r: 'Vasseur–Moulain, França 1996', c: '10.Qe2 é outra ideia. Em Vasseur–Moulain (campeonato francês por equipes, 1996) as pretas responderam 10...Qc7, e 11.exd5! Nxd5 12.Bxh7+! Kxh7 13.Qe4+ Kg8 14.Qxd5 ganhou um peão. É um dos exercícios do livro.' }],
    ['c01', 'e', '10... Qxd5 11. Qc2 Bg4 12. Ne4 Bxf3 13. gxf3 Kh8', { r: 'Narciso Dublan–Barczay, Budapeste 2001', c: 'Se 10...Qxd5, as brancas jogam 11.Qc2! e 12.Ne4!. Em Narciso Dublan–Barczay (Budapeste 2001) seguiu 11...Bg4 12.Ne4 Bxf3 13.gxf3 Kh8. As pretas defenderam o rei, mas o bispo de c5 ficou solto: o livro propõe c4!, que mina o apoio do bispo (exercício do livro).' }],
    ['c01', 'f', '12. Ng3 f5', { f: true, c: '12.Ng3 é respondido por 12...f5!, e os peões pretos tomam conta do centro.' }],
    ['c01', 'g', '12... f5 13. Rd1', { c: 'Há muitas maneiras de as pretas errarem aqui. 12...f5?! é respondido por 13.Rd1!, que crava o cavalo de d5 contra a dama.' }],
    ['c01-g', '1', '13... Be6 14. Neg5', { c: '13...Be6 14.Neg5! ataca o bispo e mira e6 e h7.' }],
    ['c01-g', '2', '13... h6 14. Ng3 e4 15. Bxe4', { c: '13...h6 14.Ng3! e4 15.Bxe4!: o cavalo de d5 continua cravado, e o bispo toma o peão.' }],
    ['c01-g', '3', '13... Kh8 14. Neg5', { c: '13...Kh8 14.Neg5!, de novo com o cavalo rumo a f7 e e6.' }],
    // 9...dxe4
    ['c02', 'a', '10... Be7 11. Qc2', { c: 'As pretas podem parar de trocar a qualquer momento, por exemplo 10...Be7 11.Qc2!?, e agora as brancas ficam um pouco melhor nas três respostas que o livro mostra.' }],
    ['c02-a', '1', '11... h6 12. Nxf6+ Bxf6 13. Qe2', { a: '⩲', c: '11...h6 12.Nxf6+ Bxf6 13.Qe2!, com vantagem pequena das brancas.' }],
    ['c02-a', '2', '11... Nxe4 12. Bxe4 f5 13. Bxc6 bxc6 14. Bf4', { a: '⩲', c: '11...Nxe4 12.Bxe4 f5?! 13.Bxc6 bxc6 14.Bf4: os peões pretos da ala da dama ficam fracos.' }],
    ['c02-a', '3', '11... Nd5 12. Ng3', { a: '⩲', c: '11...Nd5 12.Ng3!, e o cavalo evita a troca.' }],
    // 9...Qc7
    ['c03', 'a', '10. exd5', { f: true, c: '10.exd5!? também pode ser jogado, com ideias parecidas às da linha 9...e5.' }],
    ['c03', 'b', '17. Qh5', { f: true, c: 'Também promissor para as brancas, segundo o livro.' }],
    ['c04', 'a', '11. Bc2 Rd8', { f: true, c: 'Se as brancas não conseguirem mostrar vantagem com 11.e5, o livro sugere montar a posição mais devagar com 11.Bc2 Rd8…' }],
  ],
}
