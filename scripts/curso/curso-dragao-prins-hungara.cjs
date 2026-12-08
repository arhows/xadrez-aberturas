// Capítulo do curso (extraído por scripts/curso/extrair.mjs; agora editado à mão).
// colunas: id → [lances desde 1.e4, grupo, nome, avaliação, resumo]
// notas: [linha base, sufixo, lances desde o desvio, { a: avaliação, r: partida, c: comentário, f: fora do treino }]
module.exports = {
  capitulo: {
    "id": "curso-dragao-prins-hungara",
    "arquivo": "curso-dragao-prins-hungara",
    "nome": "Prins (5.f3), Húngara (4.Qxd4) e outros 4º e 5º lances",
    "curso": "Siciliana Dragão",
    "fonte": "Curso “Chess Openings — Complete Repertoire for Black”: Prins Variation e Hungarian Variation",
    "base": "1. e4 c5 2. Nf3 d6 3. d4 cxd4",
    "corPadrao": "b",
    "ordem": 3,
    "grupos": [
      {
        "id": "prins",
        "nome": "Prins: 5.f3"
      },
      {
        "id": "hungara",
        "nome": "Húngara: 4.Qxd4"
      },
      {
        "id": "outros",
        "nome": "Outros: 4.c3 e 5º lances raros"
      }
    ]
  },
  colunas: {
  c01: [
    "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. f3 Nc6 6. c4 Qb6 7. Nc2 g6 8. Nc3 Bg7 9. Rb1 O-O 10. Be3 Qa5 11. Qd2 Be6 12. b4 Qc7 13. Nb5 Qd7 14. Ncd4 Rfc8 15. Nxc6 Rxc6 16. Nd4 Rc7",
    "prins", "5.f3 Nc6 6.c4 Qb6", "⩱",
    "No fim da linha, as pretas ficam um pouco melhor. O curso segue a partida Fernandez Romero–Vallejo Pons, Calvia 2005, 0–1.",
  ],
  c02: [
    "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. f3 Nc6 6. c4 Qb6 7. Nxc6 bxc6 8. Nc3 g6 9. Na4 Qc7 10. Be3 Bg7 11. Be2 O-O",
    "prins", "7.Nxc6 bxc6", "=",
    "No fim da linha, a posição fica igual. O curso segue a partida Christensen–Holm, Vaxjo 2014, ½–½.",
  ],
  c03: [
    "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. f3 Nc6 6. c4 Qb6 7. Nb3 g6 8. Nc3 Bg7 9. Qe2 Nb4 10. c5 dxc5 11. Be3 Nd7 12. Qf2 O-O 13. f4 Nxa2",
    "prins", "7.Nb3 g6", null,
    "O curso anota 9...Nb4!? e 10.c5?!. O curso segue a partida Gara–Szeberenyi, Hungary 2001, 0–1.",
  ],
  c04: [
    "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Qxd4 a6 5. c4 Nc6 6. Qd2 g6 7. b3 Bg7 8. Bb2 Nf6 9. Nc3 O-O 10. h3 Qa5 11. Bd3 b5 12. cxb5 axb5 13. a4 Qb4 14. axb5 Rxa1+",
    "hungara", "4.Qxd4", "∞",
    "4.Qxd4: Variante Húngara. O curso anota 13.a4!? e 13...Qb4!?. No fim da linha, a posição fica pouco clara. O curso segue a partida Bengherabi–Savchenko, Algiers 2015, 0–1.",
  ],
  c05: [
    "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Qxd4 a6 5. Be3 Nc6 6. Qb6 Qxb6 7. Bxb6 Nf6 8. Nc3 g6 9. O-O-O Bh6+",
    "hungara", "5.Be3 Nc6", null,
    "O curso anota 9...Bh6+!?. O curso segue a partida Malisauskas–Stefansson, Lyon 1994, ½–½.",
  ],
  c06: [
    "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Qxd4 a6 5. Bg5 Nc6 6. Qd2 h6 7. Bh4 g5 8. Bg3 Bg7 9. c3 Nf6 10. Bd3 d5 11. exd5 Qxd5",
    "hungara", "5.Bg5 Nc6", "=",
    "No fim da linha, a posição fica igual. O curso segue a partida Tseitlin–Lerner, Moscow 1989, 0–1.",
  ],
  c07: [
    "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Qxd4 a6 5. c4 Nc6 6. Qe3 Nf6 7. h3 g6 8. Nc3 Bg7 9. Be2 Nd7 10. Rb1 Nde5 11. O-O O-O 12. Rd1 Nxf3+ 13. Bxf3 f5 14. exf5 Bxf5 15. Be4 Qd7 16. Nd5 Qe6 17. Bxf5 Qxf5 18. Bd2 Rae8 19. Bc3 e6 20. Nb6 d5",
    "hungara", "5.c4 Nc6 6.Qe3", "=",
    "No fim da linha, a posição fica igual. O curso segue a partida Svidler–Karjakin, Baku 2015, 0–1.",
  ],
  c08: [
    "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Bd3 Nc6 6. Nxc6 bxc6 7. O-O g6 8. b3 Bg7 9. Bb2 O-O",
    "outros", "4.Nxd4 Nf6 5.Bd3", "=",
    "No fim da linha, a posição fica igual. O curso segue a partida Pandavos–Nikolaidis, Greece 1996, 0–1.",
  ],
  c09: [
    "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Bb5+ Nbd7 6. O-O a6 7. Ba4 g6 8. c4 Bg7 9. Nc3 O-O",
    "outros", "5.Bb5+ Nbd7", null,
    "5.Bb5+ quase nunca é jogado nesta posição. O curso segue a partida Hernandez–Yuffa, Barcelona 2021, 0–1.",
  ],
  c10: [
    "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Bc4 Nxe4 6. Qh5 e6 7. Nxe6 Bxe6 8. Bxe6 Qe7 9. Bxf7+ Qxf7",
    "outros", "5.Bc4 Nxe4", null,
    "5.Bc4 é um lance muito raro. O curso anota 7.Nxe6??. O curso segue a partida Carlsen–Nepomniachtchi, chess24.com 2020, 0–1.",
  ],
  c11: [
    "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. c3 Nf6 5. e5 dxe5 6. Nxe5 e6 7. Bb5+ Nbd7 8. Qf3 Bd6 9. Nxd7 Nxd7 10. cxd4 O-O 11. Nc3 a6 12. Bxd7 Qxd7 13. Bf4 Bxf4 14. Qxf4 b6 15. O-O Bb7",
    "outros", "4.c3 Nf6", "=",
    "No fim da linha, a posição fica igual. O curso segue a partida Strbac–Nenezic, Valjevo 2018, 0–1.",
  ],
  },
  notas: [
  ["c01", "a", "5... g6 6. c4", {"a":null,"c":"Depois de 5...g6, as brancas podem jogar 6.c4, uma alternativa que o curso não aborda.","f":1}],
  ["c01", "b", "5... e5", {"a":null,"c":"5...e5 é outra resposta principal, que o curso não aborda.","f":1}],
  ["c01", "c", "6. Nc3 g6 7. Be3 Bg7", {"a":null,"c":"7...Bg7 transpõe para o Dragão, Ataque Iugoslavo."}],
  ["c01", "d", "7. Nf5 Bxf5 8. exf5 g6 9. Nc3 Bg7", {"a":"⩱","c":"No fim da linha, as pretas ficam um pouco melhor."}],
  ["c01-d", "1", "7... g6 8. Ne3", {"a":"=","c":"No fim da linha, a posição fica igual.","f":1}],
  ["c01", "e", "7. Nb5 a6 8. N5c3 e6 9. Be2 Be7 10. Na4 Qa7 11. Nbc3 O-O", {"a":null,"r":"Magem Badals–Atalik, Pula 1997, 0–1","c":"O curso segue a partida citada, que terminou com vitória das pretas."}],
  ["c01-e", "1", "8... g6 9. Nd5 Nxd5 10. cxd5 Ne5", {"a":"⩱","c":"8...g6 também é possível. O curso anota 9.Nd5?!. No fim da linha, as pretas ficam um pouco melhor.","f":1}],
  ["c01", "f", "7. Be3 Qxb2 8. Nb3 g6 9. Bd2 Qe5 10. Bc3 Qe6", {"a":"∓","c":"No fim da linha, as pretas ficam melhor."}],
  ["c01", "g", "9. Be3 Qxb2", {"a":"∓","c":"No fim da linha, as pretas ficam melhor."}],
  ["c01", "h", "9. Qd3 O-O 10. Be3 Qa5 11. Be2 Be6 12. Qd2 Nd7 13. Nd4 Nxd4 14. Bxd4 Ne5 15. f4 Nc6 16. Bxg7 Kxg7 17. Nd5 Qxd2+ 18. Kxd2 Rac8", {"a":"=","r":"Westerinen–Erdogan, Izmir 2004, 0–1","c":"No fim da linha, a posição fica igual."}],
  ["c01-h", "1", "14... Bxd4 15. Qxd4 Rac8", {"a":"=","c":"No fim da linha, a posição fica igual.","f":1}],
  ["c01", "i", "9. Be2 O-O 10. Ne3 Be6 11. O-O Rac8", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ["c01", "j", "15... bxc6", {"a":null,"c":"15...bxc6!? é uma ideia interessante.","f":1}],
  ["c01", "k", "16. Nxa7 Ra6 17. Nb5 Rxa2", {"a":"−+","c":"16.Nxa7? é um erro. No fim da linha, as pretas ganham."}],
  ["c03", "a", "9... O-O", {"a":"=","c":"No fim da linha, a posição fica igual.","f":1}],
  ["c03", "b", "10. Be3 Qxe3 11. Qxe3 Nc2+ 12. Kf2 Nxe3", {"a":"⩱","c":"No fim da linha, as pretas ficam um pouco melhor."}],
  ["c03", "c", "13. Nxc5 Nxc5 14. Bxc5 Bxc3+ 15. bxc3 Nc2+ 16. Qxc2 Qxc5", {"a":"−+","c":"No fim da linha, as pretas ganham."}],
  ["c03-c", "1", "16. Kd1 Qb2 17. Rc1 Rd8+", {"a":"−+","c":"No fim da linha, as pretas ganham."}],
  ["c04", "a", "4. Nxd4 Nf6 5. Nc3 g6", {"a":null,"c":"5...g6: Variante do Dragão."}],
  ["c04-a", "1", "5. f3", {"a":null,"c":"5.f3: Variante Prins."}],
  ["c04-a", "2", "5. Qd3 Nc6", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ["c04", "b", "4... Nc6", {"a":null,"c":"4...Nc6 é outra alternativa importante, que o curso não aborda.","f":1}],
  ["c04", "c", "10. Be2 Bg4 11. O-O Rb8 12. Rfe1 Qa5 13. Rad1 Nd7 14. a3 Rfc8", {"a":null,"r":"Lobron–Georgiev, Saint Vincent 2000, 0–1","c":"O curso segue a partida citada, que terminou com vitória das pretas."}],
  ["c04", "d", "13... b4 14. Nb5", {"a":"⩲","c":"No fim da linha, as brancas ficam um pouco melhor.","f":1}],
  ["c04", "e", "14. Nxb5 Nxe4 15. Qxb4 Nxb4 16. Bxe4 Bxb2 17. Rb1 d5 18. Bxd5 Nxd5 19. Rxb2 Ba6", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ["c05", "a", "6. Qd2 Nf6 7. Nc3 g6 8. O-O-O Bg7 9. e5 dxe5 10. Qxd8+ Nxd8 11. Nxe5 Be6 12. Be2 Rc8 13. Bf3 Nd7 14. Nxd7 Bxd7 15. Bd4 Bxd4 16. Rxd4 Bc6", {"a":"=","r":"Adams–Ward, Hove 1997, ½–½","c":"No fim da linha, a posição fica igual."}],
  ["c05-a", "1", "7... e6", {"a":null,"c":"7...e6 também é comum.","f":1}],
  ["c05", "b", "9... Bg7 10. e5 dxe5 11. Nxe5 Bd7 12. Nxd7 Nxd7", {"a":"⩲","c":"No fim da linha, as brancas ficam um pouco melhor.","f":1}],
  ["c05-b", "1", "10... Nxe5 11. Nxe5 dxe5 12. Rd8#", {"a":null,"c":"10...Nxe5?? é um erro grave.","f":1}],
  ["c06", "a", "7. Be3 Nf6 8. Nc3 e6 9. O-O-O Be7 10. Rg1 Qc7 11. g4 b5", {"a":null,"r":"Nemeth–Sakaev, Kallithea 2008, 0–1","c":"O curso segue a partida citada, que terminou com vitória das pretas."}],
  ["c06", "b", "9. Nc3 Be6 10. Be2 Qa5 11. O-O Bxc3 12. bxc3 Nf6", {"a":"∞","r":"Mahjoob–Vescovi, Istanbul 2000, 0–1","c":"No fim da linha, a posição fica pouco clara."}],
  ["c08", "a", "5... g6", {"a":null,"c":"5...g6 também é possível.","f":1}],
  ["c09", "a", "5... Bd7", {"a":null,"c":"5...Bd7 também é possível.","f":1}],
  ["c09", "b", "6... Nxe4 7. Re1", {"a":"comp.","c":"6...Nxe4? é perigoso, porque as pretas precisam desenvolver. No fim da linha, as brancas têm compensação pelo material.","f":1}],
  ["c09", "c", "7. Bxd7+ Bxd7", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ["c10", "a", "5... g6", {"a":null,"c":"5...g6 é perfeitamente possível.","f":1}],
  ["c10", "b", "5... e6", {"a":null,"c":"O curso mostra esta linha sem avaliação.","f":1}],
  ["c10", "c", "7. Bb5+ Nd7 8. Nxe6 Nf6 9. Nxd8 Nxh5 10. Bxd7+ Bxd7 11. Nxb7 Bc6 12. Na5 Bxg2", {"a":null,"c":"O curso mostra esta linha sem avaliação."}],
  ["c10", "d", "9. Bb3 Ng3+", {"a":"−+","c":"No fim da linha, as pretas ganham."}],
  ["c11", "a", "5. Qxd4 Nc6", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ],
}
