// Capítulo do livro Ten ways to play with the Colle System (David Regis), em scripts/curso/ porque usa o mesmo
// gerador dos cursos. Lances, sinais e avaliações são os do livro; os textos explicam em português o que ele diz.
// colunas: id → [lances, grupo, nome, avaliação, resumo]; notas: [linha base, sufixo, lances desde o desvio,
// { a: avaliação, r: partida citada, c: comentário, f: fora do treino (outro lance das brancas) }]
module.exports = {
  capitulo: {
    id: 'livro-colle-ideias',
    arquivo: 'livro-colle-ideias',
    nome: 'Colle: as ideias do sistema e as armas secretas',
    curso: 'Ten ways to play with the Colle System',
    livro: true,
    fonte: 'David Regis, Ten ways to play with the Colle System (Dawlish), capítulos 1, 2 e 4',
    base: '1. d4',
    corPadrao: 'w',
    ordem: 11,
    grupos: [
      { id: 'modelo', nome: 'Partidas-modelo: o ataque e o peão isolado' },
      { id: 'armas', nome: 'Armas secretas: Colle-Zukertort (b3) e Stonewall (Ne5 e f4)' },
    ],
  },
  colunas: {
    c01: [
      '1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 c5 5. c3 Nc6 6. Nbd2 Be7 7. O-O c4 8. Bc2 b5 9. e4 dxe4 10. Nxe4 O-O 11. Qe2 Bb7 12. Nfg5 h6 13. Nxf6+ Bxf6 14. Qe4 g6 15. Nxe6 fxe6 16. Qxg6+ Bg7 17. Qh7+ Kf7 18. Bg6+ Kf6 19. Bh5 Ne7 20. Bxh6 Rg8 21. h4 Bxh6 22. Qf7#',
      'modelo',
      'Colle–Delvaux, Terneuzen 1929: a caixa de surpresas',
      '+−',
      'A partida que mostra o sistema do próprio Edgard Colle. O paradoxo: depois de 1.d4 d5 2.Nf3 Nf6, as brancas trancam o próprio bispo de c1 com 3.e3. Mas em seguida todas as peças miram a casa e4 (Bd3, Nbd2, Qe2 ou Re1) e ficam enfileiradas atrás do peão e, esperando a ruptura e3-e4, quando a "caixa de surpresas" se abre e elas correm para atacar o rei, muitas vezes antes que as peças pretas, bem colocadas mas distantes na ala da dama, possam ajudar. Aqui 7...c4? estabiliza o centro branco; Colle rompe com 9.e4, ameaça h7, arranca os peões do roque com 14.Qe4! e sacrifica com 15.Nxe6!: o rei preto é caçado até o mate em 22.Qf7. O começo calmo era a preparação de um ataque fulminante.',
    ],
    c02: [
      '1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 c5 5. c3 Nc6 6. Nbd2 Bd6 7. O-O O-O 8. e4 cxd4 9. cxd4 dxe4 10. Nxe4 Be7 11. Nc3 Nb4 12. Bb1 b6 13. Re1 Bb7 14. Ne5 Nbd5 15. Qd3 Rc8 16. Qh3 Nxc3 17. bxc3 Qd5 18. Bd2 g6 19. Bc2 Qa5 20. Qh4 Rxc3 21. Bb3 Nd5 22. Qh6 Bb4 23. Nd7 Rd8 24. Bxd5 Rxd7 25. Rxe6 fxe6 26. Bxe6+ Kh8 27. Bxc3 Rd8 28. Qf4',
      'modelo',
      'Plaskett–Short, Birmingham 2000: atacando com o peão isolado',
      '+−',
      'Quando as brancas rompem com e3-e4, as pretas podem tomar duas vezes no centro (…cxd4 e …dxe4) e deixar as brancas com um peão isolado em d4. Não é ruim: o peão dá espaço e apoia um cavalo em e5, embora também possa virar alvo. Esta partida mostra as ideias típicas de ataque com o peão isolado: cavalo em e5, bispo na diagonal b1-h7 e a dama levada à ala do rei por d3 e h3. As pretas mudam a estrutura com …Nxc3 (d4 fica apoiado, mas c3 vira um alvo mais fácil), largam a última fileira e as brancas decidem com a combinação 25.Rxe6!. Na partida a posição surgiu pela Francesa (1.e4 e6 2.d4 d5 3.Nd2 Be7 4.Ngf3 Nf6 5.Bd3 c5 6.c3 Nc6 7.O-O dxe4 8.Nxe4 cxd4 9.cxd4 O-O), um lance antes: aqui, na ordem do Colle, os números dos lances são um a mais que os da partida (1–0).',
    ],
    c03: [
      '1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 c5 5. b3 Be7 6. Bb2 Nbd7 7. Nbd2 b6 8. O-O Bb7 9. Qe2 O-O 10. Ne5 Qc7 11. a3 a6 12. f4 b5 13. Nxd7 Nxd7 14. dxc5 Nxc5 15. Bxh7+ Kxh7 16. Qh5+ Kg8 17. Bxg7 Kxg7 18. Qg4+',
      'armas',
      'Colle-Zukertort (5.b3): Filatov–Mayer, Filadélfia 2000',
      '+−',
      'Em vez da ruptura e3-e4 de Colle, há dois outros planos, chatos de enfrentar. No de Zukertort, 5.b3 prepara Bb2: as brancas seguram o centro e depois jogam Ne5 e atacam na ala do rei. O ataque é mais lento que o do Colle, mas as pretas podem ter o mesmo problema: todas as peças em casas sensatas, porém passivas, na ala da dama. Aqui o bispo de b2 entra em ação com 14.dxc5! e o duplo sacrifício de bispos 15.Bxh7+ e 17.Bxg7: depois de 18.Qg4+ a torre vai de f1 a f3 e h3 e decide (1–0).',
    ],
    c04: [
      '1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 c5 5. c3 Be7 6. Nbd2 Nbd7 7. O-O O-O 8. Ne5 Qc7 9. f4 b6 10. g4 Bb7 11. Qf3 c4 12. Bc2 Rfd8 13. g5 Ne8 14. Bxh7+ Kf8 15. Qh5',
      'armas',
      'Ataque Stonewall (Ne5 e f4): San Marco–Biro, por correspondência 1982',
      '+−',
      'O outro plano secreto é o Ataque Stonewall: Ne5 e f4 trancam o centro e deixam as peças brancas deslizarem para a ala do rei atrás do "muro de pedra" de peões (d4, e3, f4). Também é um ataque mais lento que o do Colle, mas perigoso quando as peças pretas ficam passivas na ala da dama. Aqui as brancas avançam os peões g (10.g4 e 13.g5), tiram o cavalo de f6 da defesa e entram com 14.Bxh7+ e 15.Qh5 (1–0).',
    ],
  },
  notas: [
    ['c01', 'a', '11... a5 12. Nxf6+ Bxf6 13. Qe4', { a: '+−', c: 'Exercício do livro: se as pretas tentam 11...a5, a ameaça escondida de 11.Qe2! funciona: 12.Nxf6+ Bxf6 13.Qe4! garfa o cavalo de c6 e o peão de h7, que não podem ser defendidos ao mesmo tempo.' }],
    ['c01', 'b', '12... g6', { c: 'Era o melhor, segundo o livro: as brancas ainda têm muitas chances de ataque, mas as pretas não estão perdidas. Com 12...h6 o roque ficou com um buraco.' }],
    ['c01', 'c', '14... Re8', { a: '±', c: 'Era a única maneira de seguir lutando, embora a posição continue boa para as brancas. Com 14...g6? mais um peão do roque avançou, e o rei preto ficou exposto.' }],
    ['c01', 'd', '20... Bxh6', { c: 'O livro deixa como desafio achar a vitória das brancas se as pretas tomam o bispo aqui. A solução está nos exercícios do livro, em Táticas e mates.' }],
    ['c01', 'e', '21... e5', { c: 'Outro desafio do livro: achar a vitória das brancas depois de 21...e5. Também está nos exercícios do livro, em Táticas e mates.' }],
    ['c02', 'a', '20. Bb3', { f: true, c: 'O próprio Plaskett indicou 20.Bb3! (19.Bb3 na numeração da partida) como mais preciso que a manobra Qh4 seguida de Bb3.' }],
  ],
}
