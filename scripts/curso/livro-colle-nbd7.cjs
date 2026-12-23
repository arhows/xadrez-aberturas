// Capítulo do livro Ten ways to play with the Colle System (David Regis), em scripts/curso/ porque usa o mesmo
// gerador dos cursos. Lances, sinais e avaliações são os do livro; os textos explicam em português o que ele diz.
// colunas: id → [lances, grupo, nome, avaliação, resumo]; notas: [linha base, sufixo, lances desde o desvio,
// { a: avaliação, r: partida citada, c: comentário, f: fora do treino (outro lance das brancas) }]
module.exports = {
  capitulo: {
    id: 'livro-colle-nbd7',
    arquivo: 'livro-colle-nbd7',
    nome: 'Colle: …Nbd7 com …Be7 ou …Bd6',
    curso: 'Ten ways to play with the Colle System',
    livro: true,
    fonte: 'David Regis, Ten ways to play with the Colle System (Dawlish), capítulos 6 e 7 (e a partida Kashdan–Steiner do capítulo 2)',
    base: '1. d4',
    corPadrao: 'w',
    ordem: 13,
    grupos: [
      { id: 'be7', nome: 'O caminho menos percorrido: …Nbd7 e …Be7' },
      { id: 'bd6', nome: 'Um pouco de cada: …Nbd7 e …Bd6' },
    ],
  },
  colunas: {
    c01: [
      '1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 c5 5. c3 Nbd7 6. Nbd2 Be7 7. O-O O-O 8. Qe2 b6 9. e4 dxe4 10. Nxe4 Bb7 11. Rd1 Qc7 12. Bg5 Rfe8 13. dxc5 Bxe4 14. Bxe4 Nxe4 15. Qxe4 Nxc5 16. Qc4 Bxg5 17. Nxg5',
      'be7',
      '…Nbd7 e …Be7: 8.Qe2, 9.e4 e 11.Rd1',
      '=',
      'Uma ideia inteligente das pretas: com o cavalo em d7, a grande diagonal fica aberta e o bispo de c8 vai feliz para b7. O plano de antes (dxc5 e e4) não funciona tão bem, porque depois de …Nxc5 as pretas controlam bem e4 e podem pegar o importante bispo de casas claras das brancas. Então o plano muda: as brancas seguem com e3-e4, mas aceitam que podem ficar com um peão isolado, e a melhor preparação é Qe2 e Rd1. Depois de 13.dxc5, 13...Bxe4! troca todas as peças menores menos um par, com jogo mais ou menos igual. Com outra ordem de lances, foi o que aconteceu em Kashdan–Steiner (Pasadena 1932): depois das trocas aparecem as maiorias rivais, e Kashdan mostrou como a maioria das brancas na ala da dama vira um peão passado no final: c4-c5, Nd6, um peão entregue para desfazer o bloqueio e o peão c coroando o ataque (1–0).',
    ],
    c02: [
      '1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 c5 5. c3 Nbd7 6. Nbd2 Bd6 7. O-O O-O 8. Re1 e5 9. e4 cxd4 10. cxd4 dxe4 11. Nxe4 Nxe4 12. Rxe4 f5 13. Rh4 Be7 14. Rh3 e4 15. Bc4+ Kh8 16. Ne5 Qe8 17. Bf7 Rxf7 18. Ng6+ Kg8 19. Rxh7 Rf8 20. Qh5',
      'bd6',
      '…Nbd7 e …Bd6: 8.Re1! e5?!',
      '+−',
      'De novo dxc5 seguido de …Nxc5 não serve às brancas, então elas aceitam o peão isolado. A torre vai para e1 apoiar a ruptura e4. Com 8...e5?! as pretas tentam igualar rápido demais; o melhor provavelmente é 8...b6, quando as brancas simplesmente continuam com 9.e4. Na partida a torre chega a e4 e, ajudada por 12...f5?!, passa para h4 e h3; o bispo e o cavalo entram nas casas claras e 17.Bf7! e 18.Ng6+! abrem a coluna h. Esta partida foi jogada duas vezes, lance por lance: Piantoni–Popa, Verona 2002, e Piantoni–Berni, Bratto 2002 (1–0). Se as pretas combinarem …Nc6 com …Be7, não há ideias novas: jogue como de costume.',
    ],
  },
  notas: [
    ['c01', 'a', '8. Ne5 Qc7 9. f4', { f: true, c: 'Richard Palliser, que escreveu um livro completo sobre o Colle, oferece uma alternativa a este plano: montar um Ataque Stonewall com Ne5 e f4, como em 8.Ne5 Qc7 9.f4 (veja San Marco–Biro, no primeiro capítulo).' }],
    ['c01', 'b', '13... Nxc5 14. Nxc5 Qxc5 15. Ne5 Nd7 16. Bxh7+ Kxh7 17. Qh5+ Kg8 18. Qxf7+ Kh8 19. Ng6+ Kh7 20. Bxe7 Qc6 21. f3 e5 22. Rd6', { a: '+−', r: 'Dubleumortier–Hasler, por correspondência 1991', c: 'Em vez de 13...Bxe4!, 13...Nxc5?! deixa o bispo de d3 vivo. Em Dubleumortier–Hasler (correspondência, ICCF 1991) seguiu 14.Nxc5 Qxc5 15.Ne5! Nd7? 16.Bxh7+! Kxh7 17.Qh5+ Kg8 18.Qxf7+ Kh8 19.Ng6+ Kh7 20.Bxe7, com vitória das brancas. Depois de 20...Qc6 21.f3 e5?!, 22.Rd6 teria ganhado mais rápido.' }],
    ['c02', 'a', '8... b6 9. e4 dxe4 10. Nxe4 Be7 11. Qe2 cxd4 12. Nxd4 Bb7 13. Bg5 Bxe4 14. Bxe4 Nxe4 15. Nc6', { a: '+−', r: 'Marjanovic–Popovic, Novi Sad 1985', c: 'O melhor para as pretas é provavelmente 8...b6, e as brancas simplesmente continuam com 9.e4. Em Marjanovic–Popovic (campeonato iugoslavo, Novi Sad 1985), com outra ordem de lances, seguiu 9...dxe4 10.Nxe4 Be7 11.Qe2 cxd4 12.Nxd4 Bb7 13.Bg5 Bxe4 14.Bxe4 Nxe4, e aqui não 15.Qxe4, mas 15.Nc6!, que ganha uma peça (exercício do livro).' }],
    ['c02', 'b', '19... Kxh7 20. Qh5+', { a: '+−', c: 'Se 19...Kxh7, 20.Qh5+ e mate.' }],
  ],
}
