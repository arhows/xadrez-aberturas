// Capítulo do curso (extraído por scripts/curso/extrair.mjs; agora editado à mão).
// colunas: id → [lances desde 1.e4, grupo, nome, avaliação, resumo]
// notas: [linha base, sufixo, lances desde o desvio, { a: avaliação, r: partida, c: comentário, f: fora do treino }]
module.exports = {
  capitulo: {
    "id": "curso-dragao-fechada",
    "arquivo": "curso-dragao-fechada",
    "nome": "Siciliana Fechada (2.Nc3)",
    "curso": "Siciliana Dragão",
    "fonte": "Curso “Chess Openings — Complete Repertoire for Black”: Closed Sicilian (partes 1–2)",
    "base": "1. e4 c5 2. Nc3 d6",
    "corPadrao": "b",
    "ordem": 5,
    "grupos": [
      {
        "id": "f4",
        "nome": "3.f4, 3.Nge2 e 3.g3"
      },
      {
        "id": "nf3",
        "nome": "3.Nf3, 3.d4 e 3.Bb5+"
      }
    ]
  },
  colunas: {
  c01: [
    "1. e4 c5 2. Nc3 d6 3. f4 g6 4. Nf3 Bg7 5. Bc4 Nc6 6. O-O e6 7. d3 Nge7 8. Qe1 O-O 9. f5 gxf5 10. Qg3 fxe4 11. dxe4 Ng6",
    "f4", "3.f4", "=",
    "No fim da linha, a posição fica igual. O curso segue a partida Macieja–Domínguez, Bled 2002, ½–½.",
  ],
  c02: [
    "1. e4 c5 2. Nc3 d6 3. Nge2 Nf6 4. g3 Nc6 5. Bg2 g6 6. O-O Bg7 7. d3 O-O 8. h3 Rb8 9. f4 Nd7 10. g4 b5 11. Ng3 c4",
    "f4", "3.Nge2 Nf6", "∞",
    "O curso anota 11...c4!. No fim da linha, a posição fica pouco clara. O curso segue a partida Simonian–Negi, Chotowa 2010, 0–1.",
  ],
  c03: [
    "1. e4 c5 2. Nc3 d6 3. g3 Nc6 4. Bg2 g6 5. d3 Bg7 6. Be3 Rb8 7. Qd2 b5 8. Nge2 b4 9. Nd1 Nd4 10. O-O h5 11. h3 e6 12. a3 a5 13. axb4 axb4 14. Nc1 Ne7 15. c3 Ndc6 16. Ne2 Bb7 17. cxb4 cxb4 18. d4 d5 19. e5 Nf5 20. b3 Ra8 21. Rxa8 Qxa8 22. Nb2 O-O",
    "f4", "3.g3 Nc6", "=",
    "O curso anota 10...h5!?. No fim da linha, a posição fica igual. O curso segue a partida Narciso Dublan–Mchedlishvili, Toledo 2021, ½–½.",
  ],
  c04: [
    "1. e4 c5 2. Nc3 d6 3. f4 g6 4. Nf3 Bg7 5. Bb5+ Bd7 6. Bc4 Nc6 7. O-O e6 8. d3 Nge7 9. f5 O-O 10. Qe1 gxf5 11. Bg5 f6 12. Bf4 fxe4 13. dxe4 Na5 14. Bb5 e5",
    "f4", "5.Bb5+ Bd7", "=",
    "No fim da linha, a posição fica igual. O curso segue a partida Korze–Lecroq, ICCF 2009, 0–1.",
  ],
  c05: [
    "1. e4 c5 2. Nc3 d6 3. Nf3 Nf6 4. d4 cxd4 5. Nxd4 g6",
    "nf3", "3.Nf3", null,
    "5...g6 transpõe para a Variante do Dragão.",
  ],
  c06: [
    "1. e4 c5 2. Nc3 d6 3. d4 cxd4 4. Qxd4 a6 5. b3 Nc6 6. Qd2 Nf6 7. Bb2 e6 8. O-O-O b5 9. f3 h5 10. Nh3 Bb7 11. Ng5 Rc8 12. Kb1 Be7 13. f4 Qa5",
    "nf3", "3.d4 cxd4", "⩲",
    "No fim da linha, as brancas ficam um pouco melhor. O curso segue a partida Kraus–Kozak, Radenci 2019, ½–½.",
  ],
  c07: [
    "1. e4 c5 2. Nc3 d6 3. Bb5+ Nd7 4. d4 cxd4 5. Qxd4 a6 6. Bxd7+ Bxd7 7. Nge2 e6 8. b3 Nf6 9. Bb2 Be7 10. O-O-O O-O",
    "nf3", "3.Bb5+ Nd7", "∞",
    "O curso anota 7...e6!?. No fim da linha, a posição fica pouco clara.",
  ],
  c08: [
    "1. e4 c5 2. Nc3 d6 3. Nf3 Nf6 4. g3 Nc6 5. Bg2 g6 6. O-O Bg7 7. d3 O-O 8. h3 Rb8 9. a4 a6 10. Be3 b5 11. axb5 axb5 12. Qd2 b4 13. Ne2 Bb7 14. Bh6 Ra8 15. Rab1 e6",
    "nf3", "3.Nf3 Nf6 4.g3", "=",
    "No fim da linha, a posição fica igual. O curso segue a partida Inarkiev–Van Wely, Dagomys 2008, ½–½.",
  ],
  },
  notas: [
  ["c01", "a", "7. f5 exf5 8. d3 Nge7 9. Qe1 h6 10. Qg3 Ne5", {"a":"⩱","r":"Kogan–Shneider, Cappelle la Grande 1995, 0–1","c":"7.f5?! é duvidoso. O curso anota 9...h6!. No fim da linha, as pretas ficam um pouco melhor."}],
  ["c01-a", "1", "9... O-O 10. Qh4", {"a":null,"c":"9...O-O? é um erro.","f":1}],
  ["c01-a", "2", "10. Kh1 Be6", {"a":"∓","c":"No fim da linha, as pretas ficam melhor."}],
  ["c01", "b", "9. Bb3 Na5 10. Be3 b6 11. Bf2 Bb7 12. Bh4 Nxb3 13. axb3 Qd7", {"a":null,"r":"Tiviakov–Kasparov, Wijk aan Zee 2001, 0–1","c":"O curso segue a partida citada, que terminou com vitória das pretas."}],
  ["c01", "c", "9. Qh4 d5 10. Bb3 Na5 11. f5 Nxb3 12. fxg6 Nxg6 13. Qxd8 Rxd8 14. axb3 b6", {"a":"=","r":"Klimov–Khismatullin, Tomsk 2006, 0–1","c":"No fim da linha, a posição fica igual."}],
  ["c01", "d", "9. a3 d5 10. Bb3 Nd4 11. Nxd4 cxd4 12. Ne2 dxe4 13. dxe4 d3", {"a":null,"r":"Sutovsky–Palac, Saint Vincent 2002, ½–½","c":"O curso segue a partida citada, que terminou empatada."}],
  ["c01", "e", "9... exf5 10. Qh4", {"a":"±","c":"9...exf5?! é duvidoso. No fim da linha, as brancas ficam melhor.","f":1}],
  ["c01", "f", "9... d5", {"a":"∞","c":"No fim da linha, a posição fica pouco clara.","f":1}],
  ["c01", "g", "10. Qh4 fxe4 11. dxe4 Ng6 12. Qh5 f6", {"a":"⩱","c":"No fim da linha, as pretas ficam um pouco melhor."}],
  ["c02", "a", "4. d4 cxd4 5. Nxd4", {"a":null,"c":"5.Nxd4 transpõe para uma Siciliana Aberta."}],
  ["c02", "b", "6. d4 cxd4 7. Nxd4 Nxd4 8. Qxd4 Bg7", {"a":null,"c":"8...Bg7 transpõe para a Variante Fianchetto do Dragão."}],
  ["c02", "c", "9. a4 a6", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ["c02", "d", "9... b5 10. e5", {"a":"±","c":"9...b5? é um erro. No fim da linha, as brancas ficam melhor.","f":1}],
  ["c02", "e", "11. e5 Nd4", {"a":"⩱","c":"No fim da linha, as pretas ficam um pouco melhor."}],
  ["c03", "a", "6. f4 Rb8 7. Nf3 b5 8. O-O b4 9. Ne2 Nf6 10. h3 O-O", {"a":null,"r":"Grigoriv–Baklan, Alushta 2008, 0–1","c":"O curso segue a partida citada, que terminou com vitória das pretas."}],
  ["c03", "b", "10. c3 bxc3 11. bxc3 Nxe2 12. Qxe2 Nf6", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ["c03", "c", "11... h4 12. g4", {"a":"⩲","c":"No fim da linha, as brancas ficam um pouco melhor.","f":1}],
  ["c04", "a", "6. Bxd7+ Qxd7 7. O-O Nc6 8. d3 e6", {"a":"=","r":"Gelashvili–Guliev, Adana 2006, 0–1","c":"8...e6, seguido de Nge7. No fim da linha, a posição fica igual."}],
  ["c04", "b", "6. a4 Nc6", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ["c04", "c", "7... Na5", {"a":null,"c":"7...Na5 também é popular.","f":1}],
  ["c04", "d", "9... exf5 10. Qe1 h6 11. Nb5", {"a":"∞","c":"No fim da linha, a posição fica pouco clara.","f":1}],
  ["c04", "e", "10. fxg6 fxg6", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ["c04", "f", "14. Bd3", {"a":"∞","c":"No fim da linha, a posição fica pouco clara."}],
  ["c05", "a", "4. e5 dxe5 5. Nxe5 a6", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ["c06", "a", "5. Be3 Nc6", {"a":null,"c":"5...Nc6 normalmente transpõe para linhas vistas na Variante Húngara."}],
  ["c06", "b", "7... g6 8. O-O-O Bg7 9. f3 O-O 10. h4", {"a":"⩲","c":"No fim da linha, as brancas ficam um pouco melhor.","f":1}],
  ["c07", "a", "7. Nf3 e5 8. Qd3", {"a":null,"c":"8.Qd3 transpõe para uma linha analisada na Variante Moscou."}],
  ["c07", "b", "7... Nf6 8. Bg5 e6 9. O-O-O Be7 10. Bxf6 gxf6 11. f4", {"a":"∞","c":"No fim da linha, a posição fica pouco clara.","f":1}],
  ["c07", "c", "9. Ba3 e5 10. Qd3 Qa5 11. Bb2 Be7", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ["c08", "a", "7. d4 cxd4 8. Nxd4", {"a":null,"c":"8.Nxd4 transpõe para o Dragão."}],
  ["c08", "b", "15... e5", {"a":null,"c":"15...e5!? é uma ideia interessante.","f":1}],
  ],
}
