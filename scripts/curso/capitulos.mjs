// Capítulos do curso de repertório pelas pretas (Siciliana com 2...d6 e Dragão).
// `arquivos`: PGN do curso, cuja linha principal vira coluna; `colunas`: variantes promovidas a coluna,
// pelo caminho completo até o lance que as separa.
export const CURSO = 'Siciliana Dragão'

export const CAPITULOS = {
  'curso-dragao-iugoslavo': {
    meta: {
      id: 'curso-dragao-iugoslavo',
      arquivo: 'curso-dragao-iugoslavo',
      nome: 'Dragão — Ataque Iugoslavo',
      curso: CURSO,
      fonte: 'Curso “Chess Openings — Complete Repertoire for Black”: Sicilian Dragon, Yugoslav Attack (partes 1–3)',
      base: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7',
      corPadrao: 'b',
      ordem: 1,
    },
    grupos: [
      { id: 'bc4', nome: '9.Bc4 Bd7 10.O-O-O Rc8 11.Bb3 Ne5' },
      { id: 'ooo', nome: '9.O-O-O d5' },
      { id: 'g4', nome: '9.g4 Be6 e outros 9º lances' },
      { id: 'antes', nome: 'Desvios antes do 9º lance' },
    ],
    arquivos: [
      { pgn: 'Sicilian+Dragon,+Yugoslav+Attack+-+Part+1.pgn', grupo: 'bc4', nome: '12.Kb1 Re8 13.h4 h5 14.Bh6' },
      { pgn: 'Sicilian+Dragon,+Yugoslav+Attack+-+Part+2.pgn', grupo: 'ooo', nome: '9.O-O-O d5 10.exd5 · 12.Bd4' },
      { pgn: 'Sicilian+Dragon,+Yugoslav+Attack+-+Part+3.pgn', grupo: 'g4', nome: '9.g4 Be6 10.O-O-O · 12.a3' },
    ],
    colunas: [
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. Qd2', grupo: 'antes', nome: '7.Qd2 Ng4' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. Bc4 Bd7 10. O-O-O Rc8 11. Bb3 Ne5 12. Bg5', grupo: 'bc4', nome: '12.Bg5 Nc4' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. Bc4 Bd7 10. O-O-O Rc8 11. Bb3 Ne5 12. g4', grupo: 'bc4', nome: '12.g4 b5' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. Bc4 Bd7 10. O-O-O Rc8 11. Bb3 Ne5 12. Kb1 Re8 13. h4 h5 14. g4', grupo: 'bc4', nome: '12.Kb1 Re8 13.h4 h5 14.g4' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. Bc4 Bd7 10. O-O-O Rc8 11. Bb3 Ne5 12. Kb1 Re8 13. h4 h5 14. Bg5', grupo: 'bc4', nome: '12.Kb1 Re8 13.h4 h5 14.Bg5' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. O-O-O d5 10. Nxc6', grupo: 'ooo', nome: '10.Nxc6 bxc6' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. O-O-O d5 10. Qe1', grupo: 'ooo', nome: '10.Qe1 e5' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. O-O-O d5 10. Kb1', grupo: 'ooo', nome: '10.Kb1 Nxd4' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. O-O-O d5 10. exd5 Nxd5 11. Nxc6 bxc6 12. Nxd5', grupo: 'ooo', nome: '12.Nxd5 cxd5 13.Qxd5' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. g4 Be6 10. Nxe6', grupo: 'g4', nome: '10.Nxe6 fxe6' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. g4 Be6 10. O-O-O Nxd4 11. Bxd4 Qa5 12. Kb1', grupo: 'g4', nome: '12.Kb1 Rfc8' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. Nb3', grupo: 'g4', nome: '9.Nb3 Be6' },
    ],
  },
  'curso-dragao-outras': {
    meta: {
      id: 'curso-dragao-outras',
      arquivo: 'curso-dragao-outras',
      nome: 'Dragão — Clássica, Levenfish, Fianchetto e outros 6º lances',
      curso: CURSO,
      fonte: 'Curso “Chess Openings — Complete Repertoire for Black”: Sicilian Dragon — Classical, Levenfish, Fianchetto e Other Options',
      base: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6',
      corPadrao: 'b',
      ordem: 2,
    },
    grupos: [
      { id: 'classica', nome: 'Clássica: 6.Be2' },
      { id: 'levenfish', nome: 'Levenfish: 6.f4' },
      { id: 'fianchetto', nome: 'Fianchetto: 6.g3' },
      { id: 'outras', nome: 'Outros 6º lances e 6.Be3 sem f3' },
    ],
    arquivos: [
      { pgn: 'Sicilian+Dragon,+Classical+Variation.pgn', grupo: 'classica', nome: '6.Be2 · 8.Bg5' },
      { pgn: 'Sicilian+Dragon,+Levenfish+Variation.pgn', grupo: 'levenfish', nome: '6.f4 Nc6 7.Nxc6' },
      { pgn: 'Sicilian+Dragon,+Fianchetto+Variation.pgn', grupo: 'fianchetto', nome: '6.g3 Nc6 7.Nde2' },
      { pgn: 'Sicilian+Dragon,+Other+Options.pgn', grupo: 'outras', nome: '6.Be3 Bg7 7.Be2' },
    ],
    colunas: [
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be2 Bg7 7. O-O O-O 8. Be3', grupo: 'classica', nome: '8.Be3 Nc6 9.Nb3 a6' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be2 Bg7 7. O-O O-O 8. Re1', grupo: 'classica', nome: '8.Re1 Nc6 9.Nb3 a6' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be2 Bg7 7. O-O O-O 8. Kh1', grupo: 'classica', nome: '8.Kh1 Nc6 9.Nb3 a6' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be2 Bg7 7. O-O O-O 8. Bg5 Nc6 9. Nb3 a6 10. a4', grupo: 'classica', nome: '8.Bg5 · 10.a4 Be6' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. f4 Nc6 7. Nf3', grupo: 'levenfish', nome: '7.Nf3 Bg7' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. f4 Nc6 7. Be2', grupo: 'levenfish', nome: '7.Be2 Bg7' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. f4 Nc6 7. Be3', grupo: 'levenfish', nome: '7.Be3 Bg7' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. g3 Nc6 7. Nxc6', grupo: 'fianchetto', nome: '7.Nxc6 bxc6' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. g3 Nc6 7. Bg2', grupo: 'fianchetto', nome: '7.Bg2 Nxd4' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. g3 Nc6 7. Nb3', grupo: 'fianchetto', nome: '7.Nb3 Bg7' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Bc4', grupo: 'outras', nome: '6.Bc4 Bg7' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Bg5', grupo: 'outras', nome: '6.Bg5 Bg7' },
      { caminho: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. h3', grupo: 'outras', nome: '6.h3 Bg7' },
    ],
  },
}
