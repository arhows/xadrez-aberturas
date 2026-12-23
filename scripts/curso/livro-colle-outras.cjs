// Capítulo do livro Ten ways to play with the Colle System (David Regis), em scripts/curso/ porque usa o mesmo
// gerador dos cursos. Lances, sinais e avaliações são os do livro; os textos explicam em português o que ele diz.
// colunas: id → [lances, grupo, nome, avaliação, resumo]; notas: [linha base, sufixo, lances desde o desvio,
// { a: avaliação, r: partida citada, c: comentário, f: fora do treino (outro lance das brancas) }]
module.exports = {
  capitulo: {
    id: 'livro-colle-outras',
    arquivo: 'livro-colle-outras',
    nome: 'Colle contra o fianqueto da dama, 3…c5 e 3…Bg4',
    curso: 'Ten ways to play with the Colle System',
    livro: true,
    fonte: 'David Regis, Ten ways to play with the Colle System (Dawlish), capítulos 8 e 10',
    base: '1. d4',
    corPadrao: 'w',
    ordem: 15,
    grupos: [
      { id: 'b6', nome: 'As pretas fazem o fianqueto da dama (…b6)' },
      { id: 'c5', nome: 'Gambito da Dama Aceito invertido: 3…c5' },
      { id: 'bg4', nome: 'O "Errot": 3…Bg4' },
    ],
  },
  colunas: {
    c01: [
      '1. d4 Nf6 2. Nf3 e6 3. e3 b6 4. Bd3 Bb7 5. O-O d5 6. b3 Nbd7 7. Bb2 Bd6 8. Ne5 O-O 9. Nd2 Ne4 10. f3 Nxd2 11. Qxd2 c5 12. Rad1 f6',
      'b6',
      '3…b6 4.Bd3 Bb7 5.O-O d5 6.b3',
      '=',
      'As pretas cuidam do desenvolvimento da sua peça problemática, o bispo de c8. Em b7 ele fica na grande diagonal; em a6 pode trocar o bom bispo de d3 das brancas. É um dos melhores planos das pretas, e pode aparecer dentro das linhas dos outros capítulos. Contra ele o livro mostra 6.b3, à moda de Zukertort, que leva a uma posição mais ou menos igual. Com 6.c4 entra-se na Índia da Dama, e com 6...dxc4!? no Gambito da Dama Aceito. Dica do livro: as variantes com …d5 e …e6 são as grandes estradas do Colle; se as pretas não jogam …e6, fica mais difícil mostrar algum ataque com as ideias de sempre, e por isso nas outras defesas o livro sugere sistemas com c2-c4, embora já não sejam o Colle propriamente dito.',
    ],
    c02: [
      '1. d4 d5 2. Nf3 Nf6 3. e3 c5 4. dxc5 Qa5+ 5. Nbd2 Nc6 6. a3 Bg4 7. Be2 Qxc5 8. b4 Qb6 9. O-O Rd8 10. Bb2 e6 11. Nd4 Bxe2 12. Qxe2 Bd6 13. c4 dxc4',
      'c5',
      '3…c5 4.dxc5 Qa5+ 5.Nbd2 Nc6',
      '⩲',
      'As pretas cutucam o centro antes de fazer qualquer outra coisa: é um Gambito da Dama Aceito com as cores invertidas. Agora 4.Bd3 é respondido por 4...c4, então as brancas precisam tentar outra coisa, e 4.dxc5 é o mais comum. As pretas têm um pouco de trabalho para recuperar o peão com 4...Qa5+ 5.Nbd2. Depois de 5...Nc6, 13.c4 ameaça 14.c5, que ganha uma peça; por isso 13...dxc4, e a posição se abre para os bispos brancos.',
    ],
    c03: [
      '1. d4 d5 2. Nf3 Nf6 3. e3 Bg4 4. c4 c6 5. cxd5 Bxf3 6. Qxf3 cxd5 7. Nc3 Nc6 8. Bd2 e6 9. Bd3 Be7 10. O-O O-O',
      'bg4',
      '3…Bg4 4.c4! c6 5.cxd5 Bxf3!',
      null,
      'As pretas de novo tiram primeiro o bispo da dama, desta vez para g4. Como na variante anterior, o melhor plano das brancas é 4.c4!, com ideias parecidas às da Eslava lenta, inclusive Qb3. Com 4...c6 surge uma Eslava de verdade, que parece um Ataque Torre invertido: o estudioso inglês James Vigus a chama de "Errot" (Torre ao contrário). As brancas jogam como na Eslava lenta, 5.cxd5; o melhor das pretas é 5...Bxf3!, e depois de 10...O-O o par de bispos brancos está um pouco quieto. As brancas podem tentar organizar e4 ou lançar o peão f. A outra linha crítica é 5.h3.',
    ],
  },
  notas: [
    ['c01', 'a', '6. c4', { f: true, c: 'Com 6.c4 entra-se numa linha da Índia da Dama, que em geral é boa para as pretas, mas não é fácil para nenhum dos lados!' }],
    ['c01-a', '1', '6... dxc4', { c: 'Também aqui, 6...dxc4!? leva a mais uma abertura, uma linha do Gambito da Dama Aceito, que também é boa para as pretas.' }],
    ['c02', 'a', '4. Bd3 c4', { f: true, c: 'Agora 4.Bd3 é respondido por 4...c4, que expulsa o bispo; por isso as brancas precisam tentar outra coisa.' }],
    ['c02', 'b', '5... Qxc5 6. a3 g6 7. b4 Qc3 8. Rb1 Bg7 9. Bb2 Qc7 10. c4 dxc4 11. Bxc4 O-O 12. Rc1 Qd8 13. Qb3 e6 14. O-O Nbd7 15. Rfd1', { a: '⩲', c: 'Se 5...Qxc5, as brancas ganham tempo atacando a dama com a3 e b4: depois de 15.Rfd1 elas têm uma boa vantagem, embora as pretas estejam sólidas.' }],
    ['c02', 'c', '4... e6 5. b4 a5 6. c3 axb4 7. cxb4 b6 8. Bb5+ Bd7 9. Bxd7+ Nbxd7 10. a4 bxc5 11. b5', { c: 'Há uma linha ótima se as pretas jogam 4...e6, para quem gosta: 5.b4! a5 6.c3 axb4 7.cxb4 b6 8.Bb5+! Bd7 9.Bxd7+ Nbxd7 10.a4 bxc5 11.b5!. Agora é só empurrar os peões passados sempre que puder. Se as pretas conseguirem …e5, garanta que pode responder com e4, para não ser atropelado no centro. É outra ideia da Semieslava, a Variante Abrahams-Noteboom, com as cores invertidas.' }],
    ['c02', 'd', '4. c3 Bg4 5. Nbd2 Nc6 6. Qa4 Qb6 7. Ne5 e6 8. Nxg4 Nxg4 9. dxc5 Bxc5 10. Qxg4', { f: true, a: '+−', r: 'Lucio–Schneider, Avoine 2003', c: 'Em Lucio–Schneider (Avoine 2003) as brancas jogaram 4.c3, e depois de 4...Bg4 5.Nbd2 Nc6 6.Qa4 Qb6 7.Ne5 e6 veio o golpe 8.Nxg4! Nxg4 9.dxc5 Bxc5 10.Qxg4, e as pretas abandonaram: com 9.dxc5 a quarta fileira se abriu, e a dama de a4 alcançou o cavalo de g4 (exercício do livro).' }],
    ['c03', 'a', '4... dxc4', { c: '4...dxc4 é a Variante Alekhine do Gambito da Dama Aceito, uma linha bem complicada.' }],
    ['c03', 'b', '5... cxd5 6. Qb3', { c: 'Se 5...cxd5, 6.Qb3! ataca b7, como na Eslava lenta.' }],
    ['c03', 'c', '5. h3', { f: true, c: 'A outra linha crítica: as brancas perguntam ao bispo de g4 o que ele vai fazer.' }],
  ],
}
