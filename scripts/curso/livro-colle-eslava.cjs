// Capítulo do livro Ten ways to play with the Colle System (David Regis), em scripts/curso/ porque usa o mesmo
// gerador dos cursos. Lances, sinais e avaliações são os do livro; os textos explicam em português o que ele diz.
// colunas: id → [lances, grupo, nome, avaliação, resumo]; notas: [linha base, sufixo, lances desde o desvio,
// { a: avaliação, r: partida citada, c: comentário, f: fora do treino (outro lance das brancas) }]
module.exports = {
  capitulo: {
    id: 'livro-colle-eslava',
    arquivo: 'livro-colle-eslava',
    nome: 'Colle contra as defesas de estilo eslavo (3…Bf5, 3…c6, 3…g6)',
    curso: 'Ten ways to play with the Colle System',
    livro: true,
    fonte: 'David Regis, Ten ways to play with the Colle System (Dawlish), capítulo 9',
    base: '1. d4',
    corPadrao: 'w',
    ordem: 14,
    grupos: [
      { id: 'bf5', nome: 'A Eslava lenta: 3…Bf5' },
      { id: 'c6', nome: 'Rumo à Eslava: 3…c6' },
      { id: 'g6', nome: 'Estilo Grünfeld: 3…g6' },
    ],
  },
  colunas: {
    c01: [
      '1. d4 d5 2. Nf3 Nf6 3. e3 Bf5 4. c4 c6 5. cxd5 cxd5 6. Qb3 Qc7 7. Nc3 e6 8. Bd2',
      'bf5',
      '3…Bf5 4.c4! c6 5.cxd5 cxd5 6.Qb3',
      '⩲',
      'Algumas destas linhas escorregam para outras aberturas, e o livro dá só um ponto de partida. Depois de 1.d4 d5 2.Nf3 Nf6 3.e3, o lance mais chato das pretas é simplesmente 3...Bf5: 4.Bd3 Bxd3 é tediosamente igual, e as brancas fazem bem melhor com 4.c4!, com ideias que quase sempre envolvem Qb3, quando as pretas podem se arrepender de ter tirado o bispo de c8 tão cedo. Com 4...c6! entra-se na Eslava lenta (que normalmente nasce de 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.e3 Bf5), e o livro recomenda 5.cxd5 cxd5 6.Qb3 Qc7 7.Nc3 e6 8.Bd2, seguido de 9.Rc1: as pretas ainda ficam sob alguma pressão. É o caminho certo no nível de clube.',
    ],
    c02: [
      '1. d4 d5 2. Nf3 Nf6 3. e3 c6 4. c4 e6 5. Nbd2 Nbd7 6. Bd3 Bd6 7. O-O O-O 8. e4 e5 9. cxd5 cxd5 10. Re1',
      'c6',
      '3…c6 4.c4 e6: a Semieslava com Nbd2, Bd3 e e4',
      null,
      'As pretas jogam um lance sólido no terceiro lance, talvez esperando entrar numa Defesa Eslava. Talvez essa seja a melhor ideia das brancas também, porque 4.Bd3 Bg4! parece bem confortável para as pretas. Depois de 4.c4, 4...Bf5 é a Eslava lenta do grupo anterior, e 4...e6 é a Semieslava, uma abertura excelente, como era de esperar, pois na prática é um Sistema Colle invertido! O livro não pode explicar toda essa abertura, mas não há motivo para as brancas deixarem de jogar Nbd2, Bd3 e e3-e4 como sempre: com 8.e4 e5 9.cxd5 cxd5 10.Re1 chega-se a posições de peão isolado como as dos outros capítulos.',
    ],
    c03: [
      '1. d4 d5 2. Nf3 Nf6 3. e3 g6 4. c4 Bg7 5. Nc3 O-O 6. b4',
      'g6',
      '3…g6 4.c4 Bg7 5.Nc3 O-O 6.b4: o sistema fechado',
      null,
      'As pretas decidem que nada vai acontecer na diagonal b1-h7, e esta é outra boa defesa. A melhor linha das brancas talvez seja ir para uma Grünfeld de verdade com 4.c4. Palliser sugere um de dois sistemas contra a Grünfeld: o fechado, com 6.b4, que ganha espaço na ala da dama, ou o Sistema Keres, com 6.cxd5 Nxd5 7.Bc4. O capítulo está aqui por causa de 4...c6, a Variante Schlechter, que no nível de clube aparece com frequência e é dura de enfrentar.',
    ],
  },
  notas: [
    ['c01', 'a', '4. Bd3 Bxd3', { f: true, a: '=', c: 'Obviamente, 4.Bd3 Bxd3 é tediosamente igual: o bispo bom das brancas se troca pelo bispo "problema" das pretas. As brancas fazem bem melhor com outra coisa.' }],
    ['c01', 'b', '4... e6 5. Qb3 Nc6 6. Qxb7 Nb4', { f: true, c: '4...e6!? também merece atenção, por exemplo 5.Qb3!? Nc6!? 6.Qxb7 Nb4!…: as pretas entregam o peão b7 e o cavalo salta para b4, de olho em c2. O sinal do livro em 6...Nb4! mostra que a ideia é boa para as pretas, e o Stockfish concorda: depois de 6...Nb4 as pretas ficam claramente melhor, então tomar em b7 é perigoso. Por isso a linha fica fora do Treino.' }],
    ['c01', 'c', '5. Nc3 e6 6. Nh4 Bg6', { f: true, r: 'Kramnik–Topalov, Elista 2006', c: 'A linha "de gente grande" é 5.Nc3 e6 6.Nh4 Bg6, com que Kramnik e Topalov se provocaram no match de 2006. Mas cxd5 e Qb3 é o caminho certo no nível de clube.' }],
    ['c02', 'a', '4. Bd3 Bg4', { f: true, c: '4.Bd3 Bg4! parece bem confortável para as pretas: o bispo sai antes de ficar preso atrás de …e6.' }],
    ['c02', 'b', '4... Bf5', { c: 'É a Eslava lenta, que já vimos no grupo anterior (mesma posição de 3...Bf5 4.c4 c6).' }],
    ['c02', 'c', '5... c5', { c: 'Por fim, a melhor ideia das pretas talvez seja 5...c5!?, que leva a posições do Gambito da Dama e de peão isolado.' }],
    ['c03', 'a', '6. cxd5 Nxd5 7. Bc4', { f: true, c: 'O Sistema Keres, a outra sugestão de Palliser contra a Grünfeld: 6.cxd5 Nxd5 7.Bc4, com o bispo mirando f7 e d5.' }],
    ['c03', 'b', '4... c6 5. Nc3 Bg7', { c: 'A Variante Schlechter, que no nível de clube aparece com frequência. É dura! As brancas podem jogar Bd3, Be2, Qb3 e talvez mirar b4. Quem joga a Grünfeld de verdade prefere …c5 a …c6.' }],
  ],
}
