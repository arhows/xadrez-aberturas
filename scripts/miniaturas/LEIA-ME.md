# Miniaturas: *The 1000 Best Short Games of Chess* (Irving Chernev)

Tela **Praticar → Miniaturas** (`/miniaturas`). Os dados ficam em `data/miniaturas/chernev.json` e trazem só
os lances e os dados da partida: número no livro, jogadores, local, ano e vantagem. Nenhum texto do livro entra.

## De onde vêm os lances

O PDF do usuário (`fotos/pdfcoffee.com_irving-chernev-the-1000-b-pdf-free.pdf`, 579 páginas) é só imagem, em
notação descritiva. Página do livro N = índice N + 12 no PDF (a partida 1 está no índice 14).

Os estudos do lichess não servem: o do usuário *flakefly* tem só 32 partidas, sem número, e é do mesmo autor do
estudo impreciso do livro removido.

## Processo por lote

1. Gerar as páginas do lote em PNG de 150 dpi com o PyMuPDF.
2. Pedir a **dois agentes independentes** que transcrevam cada trecho, seguindo `INSTRUCOES-TRANSCRICAO.md`.
3. Comparar as duas versões: `node scripts/miniaturas/comparar.mjs A.txt B.txt`. Aparecem os erros de
   legalidade, os avisos de xeque e mate e as divergências entre as duas. Cada divergência é resolvida olhando a
   página.
4. Juntar a versão resolvida em `fontes/chernev-NNN-NNN.txt` e rodar `node scripts/miniaturas/gerar.mjs`.
   O script recusa qualquer lance ilegal e qualquer "ch" ou "mate" que não bata com o tabuleiro.
5. Rodar `npx vitest run tests/miniaturas.test.ts`.

O conversor (`descritiva.mjs`) testa todos os lances legais contra o texto e exige exatamente um. Quando o
texto não basta, como em "B-Kt5ch", desempata pelo xeque, como o próprio livro faz.

**Vencedor:** quem fez o último lance impresso (mate, abandono ou golpe decisivo). Quando o final aparece só no
texto corrido, os lances são acrescentados à mão com uma linha `Obs:`, como na partida 2.

## Feito

- Partidas 1–55 (2026-11-29): as duas transcrições bateram em todas. A única diferença foi de formatação, na
  partida 27 ("and wins" na linha do lance).
- Partidas 56–124 (2026-11-29): os lances bateram nas duas transcrições. Três ajustes, feitos olhando a página:
  - 89: o mate anunciado foi jogado, mas só aparece no texto corrido ("carried it out thus"), então os lances foram acrescentados.
  - 97: o mate aparece na frase seguinte ("Double check and mate!").
  - 105: o livro imprime só "PxP", ambíguo; a continuação mostra que foi dxc6.
- Partidas 125–192 (2026-11-29): os lances bateram nas duas transcrições, sem ajustes. Os mates anunciados que o livro imprime como linhas de lance (147, 153, 174) entram na partida.
- Partidas 193–261 (2026-11-29): os lances bateram nas duas transcrições. O livro tem lances ambíguos (200, 208, 226, 234, 251), resolvidos pelas notas e pela posição; cada um tem uma linha `Obs:` na fonte. Em 214 e 219 uma das transcrições esqueceu o "mate".
  Desde este lote, o conversor resolve sozinho as ambiguidades em que só uma opção permite o resto da partida com os mesmos xeques e mates. Quando as duas servem, o lote para e a decisão é tomada olhando a página.
- Partidas 262–326 (2026-11-29): os lances bateram nas duas transcrições. Na 285, o "QxKtP" ambíguo ficou como Qxg7, pela nota do livro. Na 271, a ambiguidade foi resolvida pela continuação. A 278 apareceu em dois trechos, iguais, e ficou uma cópia só.
- Partidas 327–385 (2026-11-29): os lances bateram nas duas transcrições. Mudanças:
  - O conversor confundia "K-B1" com o roque grande (384); roque agora só quando escrito O-O-O.
  - A 381 tem vantagem de dama e dois lances, então ganhou o campo `FEN:`, com a numeração continuando da posição.
  - Na 382, os dois "PxP" ambíguos ficaram gxf5 e exf5, pela posição e pelos lances seguintes.
- Partidas 386–442 (2026-11-29): os lances bateram nas duas transcrições. Ajustes:
  - A vantagem "sem o peão do bispo do rei" (416) era lida como "sem o bispo"; corrigido.
  - Na 422, o livro esqueceu o "ch" de 8 BxB.
  - A 443 começa no fim da página do trecho e só uma transcrição a trouxe, então entra no lote seguinte com leitura dupla.
- Partidas 443–501 (2026-11-29): os lances bateram nas duas transcrições. Mudanças:
  - "PxP e.p.ch" (458) era separado em dois lances; corrigido, e "e.p." agora exige captura en passant.
  - Na 497, o "Kt-Kt5!" ambíguo ficou como Ng4, que ameaça mate.
  - Quatro ambiguidades foram resolvidas pela continuação.
- Partidas 502–558 (2026-11-29): os lances bateram nas duas transcrições. Na 505, "QxKt(Kt5)" dá a casa do cavalo pelo lado das pretas; o conversor agora aceita isso na segunda tentativa. Quatro ambiguidades foram resolvidas pela continuação.
- Partidas 559–616 (2026-11-29): **o PDF não tem as páginas 300 e 301 do livro**. As partidas 595 a 598 não existem no arquivo e a 594 fica incompleta; as cinco ficam de fora, e a lista do app mostra o aviso. A partir do índice 312 do PDF, a página do livro é o índice + 10, não + 12. O livro imprime a 606 antes da 605. Na 559, uma das transcrições errou o 7º lance das pretas (a página mostra Q-K4).
- Partidas 617–673 (2026-11-29): os lances bateram nas duas transcrições, com duas exceções. Na 645, uma leu O-O-O e a página mostra "O-O!". A 634 tem vantagem dupla (cada lado sem uma peça), e o conversor passou a aceitar várias remoções.
- Partidas 674–724 (2026-11-29): os lances bateram nas duas transcrições. Ajustes:
  - Erro de impressão na 674 ("R-K7ch" por R-Q7ch).
  - Na 677 e na 698, os lances ambíguos foram resolvidos pela posição.
  - "dis.ch" (xeque descoberto) passou a ser lido.
  - A 712 apareceu em dois trechos; ficou a cópia que foi comparada.
- Partidas 725–776 (2026-11-29): os lances bateram nas duas transcrições. Ajustes:
  - A 727 tem vantagem "sem a torre da dama, com o peão da torre em a3", e ganhou `FEN:`.
  - Criado o campo `VantagemPt:`, que é obrigatório junto com `FEN:` e dá o texto da vantagem em português.
  - Na 736, o "QxBP" ambíguo ficou como Qxf2, pela ameaça de mate abafado citada no fim.
- Partidas 777–826 (2026-11-29): os lances bateram nas duas transcrições. Ajustes:
  - Na 802, o "R-K1" ambíguo ficou como Rfe8, pela nota "mate in two".
  - Erro de impressão na 804 ("Kt-R5" por Kt-QR4).
  - A 810 termina num mate anunciado com um lance preto "Any" (qualquer), então a partida para no último lance definido.
  - Na 787, uma das transcrições esqueceu o "mate".
- Partidas 827–876 (2026-11-29): os lances bateram nas duas transcrições. Na 861, o "R-B1" ambíguo ficou como Rc1, pela ameaça R-K8ch citada na nota. A 868 tem "Any" no mate anunciado, e a partida para no último lance definido. As partidas vão até o índice 565 do PDF (a 1000); depois vem o índice remissivo.
- Partidas 877–926 (2026-11-29): os lances bateram nas duas transcrições. A 925 é "peão e dois lances" e ganhou `FEN:`, como a 381.
- Partidas 927–973 (2026-11-29): os lances bateram nas duas transcrições. Erro de impressão na 954 ("R-B7ch" por R-K7ch); na 952, uma das transcrições esqueceu o "mate".
- Partidas 974–1000 (2026-11-29): os lances bateram nas duas transcrições. **Livro concluído:** 995 partidas, todas menos 594–598, que caem nas páginas ausentes do PDF.
