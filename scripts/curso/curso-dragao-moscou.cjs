// Capítulo do curso (extraído por scripts/curso/extrair.mjs; agora editado à mão).
// colunas: id → [lances desde 1.e4, grupo, nome, avaliação, resumo]
// notas: [linha base, sufixo, lances desde o desvio, { a: avaliação, r: partida, c: comentário, f: fora do treino }]
module.exports = {
  capitulo: {
    "id": "curso-dragao-moscou",
    "arquivo": "curso-dragao-moscou",
    "nome": "Moscou (3.Bb5+ Nd7)",
    "curso": "Siciliana Dragão",
    "fonte": "Curso “Chess Openings — Complete Repertoire for Black”: Moscow Variation (partes 1–2)",
    "base": "1. e4 c5 2. Nf3 d6 3. Bb5+ Nd7",
    "corPadrao": "b",
    "ordem": 4,
    "grupos": [
      {
        "id": "d4",
        "nome": "4.d4, 4.O-O e 4.c3"
      },
      {
        "id": "a4",
        "nome": "4.a4, 4.Ba4 e outros"
      }
    ]
  },
  colunas: {
  c01: [
    "1. e4 c5 2. Nf3 d6 3. Bb5+ Nd7 4. d4 cxd4 5. Qxd4 a6 6. Bxd7+ Bxd7 7. c4 Nf6 8. Bg5 e6 9. Nc3 Be7 10. O-O Bc6",
    "d4", "4.d4", null,
    "O curso segue a partida Carlsen–Anand, Chennai 2013, ½–½.",
  ],
  c02: [
    "1. e4 c5 2. Nf3 d6 3. Bb5+ Nd7 4. O-O a6 5. Bd3 Ngf6 6. Re1 g6 7. c3 Bg7 8. Bc2 O-O 9. d4 e5 10. a4 b6 11. dxe5 Nxe5 12. Nxe5 dxe5 13. Qxd8 Rxd8 14. c4 Be6 15. b3 b5 16. axb5 axb5 17. Rxa8 Rxa8 18. cxb5 Bf8",
    "d4", "4.O-O a6", "⩲",
    "O curso anota 15...b5!?. No fim da linha, as brancas ficam um pouco melhor. O curso segue a partida Muzychuk–Nepomniachtchi, Jerusalem 2018, ½–½.",
  ],
  c03: [
    "1. e4 c5 2. Nf3 d6 3. Bb5+ Nd7 4. c3 Nf6 5. Qe2 a6 6. Ba4 b5 7. Bc2 Bb7 8. O-O e6 9. d4 Be7 10. Re1 O-O 11. Nbd2 Qc7",
    "d4", "4.c3 Nf6", null,
    "O curso segue a partida Bologan–Artemiev, Sochi 2016, 0–1.",
  ],
  c04: [
    "1. e4 c5 2. Nf3 d6 3. Bb5+ Nd7 4. d4 cxd4 5. Qxd4 a6 6. Be2 Ngf6 7. O-O g6 8. Nc3 Bg7 9. Rd1 O-O 10. e5 Nh5 11. Qh4 dxe5 12. Bg5 Bf6 13. Nd5 Bxg5 14. Nxg5 e6 15. Bxh5 h6 16. Bxg6 Qxg5",
    "d4", "6.Be2 Ngf6", "=",
    "O curso anota 14...e6!. No fim da linha, a posição fica igual. O curso segue a partida Rishi–Mohammad Fahad, Mumbai 2020, 0–1.",
  ],
  c05: [
    "1. e4 c5 2. Nf3 d6 3. Bb5+ Nd7 4. d4 cxd4 5. Qxd4 a6 6. Bxd7+ Bxd7 7. Nc3 e5 8. Qd3 h6 9. Nd2 Rc8 10. Nc4 Be6 11. Ne3 Nf6",
    "d4", "7.Nc3 e5", null,
    "8...h6, impedindo Bg5. O curso segue a partida Wei Yi–Nepomniachtchi, Moscow 2019, ½–½.",
  ],
  c06: [
    "1. e4 c5 2. Nf3 d6 3. Bb5+ Nd7 4. d4 cxd4 5. Qxd4 a6 6. Bxd7+ Bxd7 7. Bg5 h6 8. Bh4 Rc8 9. Nc3 e5 10. Qd3 g5 11. Bg3 Nf6 12. O-O-O Qc7 13. Kb1 Qc4 14. Qxc4 Rxc4",
    "d4", "7.Bg5 h6", "=",
    "No fim da linha, a posição fica igual. O curso segue a partida Lin Chen–Ding Liren, Xinghua 2015, ½–½.",
  ],
  c07: [
    "1. e4 c5 2. Nf3 d6 3. Bb5+ Nd7 4. d4 cxd4 5. Qxd4 a6 6. Bxd7+ Bxd7 7. O-O Nf6 8. Bg5 e6 9. Nbd2 Bc6 10. Rfd1 Be7 11. e5 dxe5 12. Qxd8+ Rxd8 13. Nxe5 Rd5",
    "d4", "7.O-O Nf6", "=",
    "No fim da linha, a posição fica igual. O curso segue a partida Svidler–Topalov, Stavanger 2013, ½–½.",
  ],
  c08: [
    "1. e4 c5 2. Nf3 d6 3. Bb5+ Nd7 4. a4 Nf6 5. Nc3 a6 6. Be2 g6 7. a5 Bg7 8. O-O O-O 9. Re1 b5 10. axb6 Bb7 11. d3 a5 12. Be3 Qxb6 13. Nd2 Qxb2",
    "a4", "4.a4", null,
    "O curso segue a partida Xiong–Grischuk, Lichess.org 2020, 0–1.",
  ],
  c09: [
    "1. e4 c5 2. Nf3 d6 3. Bb5+ Nd7 4. Ba4 Nf6 5. O-O a6 6. c4 g6 7. Nc3 Bg7 8. d3 O-O 9. h3 Rb8 10. Rb1 Ne8 11. Bg5 h6 12. Be3 Nc7 13. Qd2 Kh7 14. b4 b5 15. cxb5 axb5 16. Bc2 e5",
    "a4", "4.Ba4 Nf6", "∞",
    "No fim da linha, a posição fica pouco clara. O curso segue a partida Liang–Lobanov, Manavgat 2018, 0–1.",
  ],
  c10: [
    "1. e4 c5 2. Nf3 d6 3. Bb5+ Nd7 4. c4 Nf6 5. Nc3 g6 6. O-O Bg7 7. d3 O-O 8. Ba4 a6",
    "a4", "4.c4 Nf6", null,
    "8...a6 transpõe para as linhas de 4.Ba4.",
  ],
  c11: [
    "1. e4 c5 2. Nf3 d6 3. Bb5+ Nd7 4. Be2 Ngf6 5. Nc3 g6 6. d4 cxd4 7. Nxd4 Bg7 8. Be3 b6",
    "a4", "4.Be2 Ngf6", "=",
    "4.Be2 foi jogado poucas vezes recentemente. 8...b6, seguido de Bb7. No fim da linha, a posição fica igual.",
  ],
  },
  notas: [
  ["c01", "a", "4. Bxd7+ Bxd7", {"a":"=","c":"4.Bxd7+?! é duvidoso. No fim da linha, a posição fica igual."}],
  ["c01", "b", "5. Nxd4 Nf6 6. O-O a6 7. Ba4 g6 8. c4 Bg7 9. Nc3 O-O 10. Bxd7 Bxd7 11. Bg5 b5 12. cxb5 axb5 13. Bxf6 Bxf6 14. Qd3 Qb6", {"a":"=","r":"Hernandez–Yuffa, Barcelona 2021, 0–1","c":"5.Nxd4 é muito raro. No fim da linha, a posição fica igual."}],
  ["c01-b", "1", "6... Nxe4 7. Re1 Nf6 8. Nf5", {"a":"+−","c":"6...Nxe4? é um erro. No fim da linha, as brancas ganham.","f":1}],
  ["c01", "c", "10. Bxf6 Bxf6 11. Qxd6 Rc8", {"a":"comp.","c":"No fim da linha, as pretas têm compensação pelo material."}],
  ["c01", "d", "10. e5 dxe5 11. Nxe5 Rc8", {"a":"=","c":"11...Rc8, planejando Bc6. No fim da linha, a posição fica igual."}],
  ["c02", "a", "5. Bxd7+ Bxd7 6. d4 cxd4 7. Qxd4", {"a":null,"c":"7.Qxd4: veja 4.d4."}],
  ["c02", "b", "6. c3 b5 7. Bc2 Bb7 8. Re1 c4", {"a":"=","c":"O curso anota 8...c4!?. No fim da linha, a posição fica igual."}],
  ["c02", "c", "6... e6", {"a":null,"c":"6...e6 é um pouco mais comum.","f":1}],
  ["c02", "d", "10. d5 b5", {"a":"∞","c":"No fim da linha, a posição fica pouco clara."}],
  ["c03", "a", "8. d4 e6", {"a":null,"c":"8...e6 transpõe."}],
  ["c03", "b", "11. e5 Nd5", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ["c04", "a", "7... e5", {"a":null,"c":"7...e5 é uma alternativa, que o curso não aborda.","f":1}],
  ["c05", "a", "7... Nf6 8. Bg5 e6 9. O-O-O", {"a":"⩲","c":"No fim da linha, as brancas ficam um pouco melhor.","f":1}],
  ["c07", "a", "11. Nc4 Qc7 12. Bxf6 gxf6", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ["c08", "a", "4. Nc3 a6 5. Bxd7+ Bxd7", {"a":"=","r":"Gara–Adhiban, Mumbai 2012, 0–1","c":"No fim da linha, a posição fica igual."}],
  ["c08-a", "1", "5. Ba4 b5 6. Bb3 c4", {"a":"−+","c":"5.Ba4?? é um erro grave. No fim da linha, as pretas ganham."}],
  ["c08", "b", "6. Bc4 e6 7. O-O Be7 8. a5 O-O 9. Re1 b5 10. axb6 Nxb6", {"a":null,"r":"Lopez Martinez–Saric, Batumi 2018, 0–1","c":"O curso segue a partida citada, que terminou com vitória das pretas."}],
  ["c08", "c", "6. Bxd7+ Bxd7", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ["c08", "d", "13. Ra2", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ["c09", "a", "5. Nc3 a6", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ["c09", "b", "5... Nxe4 6. Re1", {"a":"±","c":"5...Nxe4? é um erro. No fim da linha, as brancas ficam melhor.","f":1}],
  ["c10", "a", "7. d4 cxd4 8. Nxd4 O-O 9. Bxd7 Bxd7 10. Qd3 Ng4 11. Nf3 Rc8 12. h3 Ne5 13. Nxe5 Bxe5", {"a":"⩲","r":"Bacrot–Donchenko, Berlin 2021, ½–½","c":"No fim da linha, as brancas ficam um pouco melhor."}],
  ["c10-a", "1", "9. Ba4 Qb6 10. Nde2 Nc5 11. Bc2 Qa6", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ["c10", "b", "8. Bxd7 Bxd7", {"a":"=","c":"No fim da linha, a posição fica igual."}],
  ],
}
