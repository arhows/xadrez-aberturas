# Capítulos do livro The Agile London System

Fonte: PDF em `fotos/` (fora do git). O texto do livro nunca é commitado; `textos/` tem só os comentários
em português escritos a partir dele.

1. `python extrai.py <livro.pdf>` gera `livro.txt` (precisa de pymupdf).
2. `node listar.cjs <partida> <corte em meios-lances>` mostra o livro com o id de cada nota (`[a]`, `[b-1]`…).
3. `textos/<capitulo>.txt`: `G partida|corte|grupo|avaliação|nome`, `R resumo`, `5...d5 dica`, `@b-2 comentário`.
4. `node montar.cjs <capitulo> [-v]` escreve `scripts/curso/<capitulo>.cjs` e `-dicas.cjs`.
5. `node scripts/curso/redigir.mjs <capitulo>`, `node scripts/curso/gerar.cjs <capitulo>` e `node scripts/motor.cjs …`.

Regra: ser fiel ao livro. Avaliações, sinais, linhas e partidas citadas são os dele; nada de análise acrescentada.

Nota escrita à mão (quando o comentário do livro não encadeia sozinho na árvore): `N id|avaliação|partida|f|lances|comentário`;
o `f` deixa a nota fora do treino, e `a-5-1` é subnota de `a-5`.

Partidas completas: `node scripts/livro/partidas.mjs` (precisa de `livro.txt`) → `data/estudos/livro-londres.json`.
Exercícios (caps. 11 e 12): `node scripts/livro/exercicios.mjs` → `data/taticas/livro-londres-{taticas,estrategia}.json`; as posições
foram lidas dos diagramas do PDF e conferidas entre enunciado e solução.

# Livro Ten ways to play with the Colle System (David Regis)

Fonte: `fotos/10colle.pdf` (fora do git). O texto sai com `pdftotext -raw`; os diagramas vêm numa fonte de xadrez
(cada letra é uma peça) e foram decodificados e conferidos com os lances do livro.
- Capítulos de Aberturas: escritos à mão em `scripts/curso/livro-colle-*.cjs` (+ `-dicas.cjs`), depois
  `node scripts/curso/redigir.mjs <capitulo>` (dicas que faltam), `node scripts/curso/gerar.cjs <capitulo>` e `node scripts/motor.cjs …`.
- Partidas completas e exercícios: `node scripts/livro/colle.mjs` → `data/estudos/livro-colle.json` e
  `data/taticas/livro-colle-{1-quiz,2-golpes}.json`.
