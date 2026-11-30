# Transcription task: Chernev, "1000 Best Short Games of Chess" (scanned pages)

Page images (150 dpi PNG) are in:
C:/Users/Rogerio/AppData/Local/Temp/claude/b21a0416ede32b07/ab11c2d1-7edc-4355-8f87-f20811148aec/scratchpad/chernev1000/pags/pdfNNN.png
(pdfNNN = PDF page index; book page number = NNN - 12). Open them with the Read tool.
If a word or move is hard to read, render a zoomed crop with Python, e.g.:
  python -I -c "import pymupdf; d=pymupdf.open(r'D:/projetos/chess/aberturas/fotos/pdfcoffee.com_irving-chernev-the-1000-b-pdf-free.pdf'); p=d[NNN]; r=p.rect; p.get_pixmap(dpi=300, clip=pymupdf.Rect(r.x0, r.y0, r.x1/2, r.y1/2)).save(r'OUT.png')"
(write OUT.png inside the scratchpad folder above, in a subfolder named after your output file).

## What to transcribe
Each game has a number, an italic intro sentence (DO NOT copy it), a place/year line, the two player
names (White left, Black right), sometimes an odds line like "(Remove White's King Knight)", then the moves.

MAIN-LINE MOVES ONLY: the moves printed as indented move lines/tables ("1 P-K4  P-K4", or "7 . . .  KtxP"
when only Black's move is printed after a note). IGNORE moves that appear inside prose commentary sentences
(those are variations/notes, e.g. "If 9 PxB, QxR 9 QxQ ..."). One exception: if the text says the game
ended but gives the forced finish as part of the actual game ("which he carried out in this way:") followed
by indented move lines, those indented lines ARE main line. Use only indented move lines.

Games often continue across columns and pages. Transcribe every game whose NUMBER HEADING appears on your
assigned pages; if such a game continues beyond your last page, open the next page(s) to finish it.
Skip any game whose number heading is before your first page.

## Output format (plain text, exactly this)
```
#3
Local: London, 1862
Brancas: Taylor
Pretas: Amateur
Vantagem: (only if an odds line exists, copy it verbatim, e.g. Remove White's King Knight)
1 P-K4 P-K4
2 Kt-KB3 Kt-KB3
...
7 ... KtxP
8 B-Kt5 mate
Fim: <how the game ends, verbatim short: e.g. "mate", "Resigns" (after whose move), "White resigns", "Drawn", or the final prose sentence if it states the result>
```
- One move number per line: number, White move, Black move. If only White's move: "8 B-Kt5 mate". If only Black's: "7 ... KtxP".
- ASCII: write the capture sign as lowercase x, the dash as -, knight as Kt, check as ch (no space: "QxPch"), "mate" as a separate word, castling as O-O / O-O-O. Keep ! and ? attached to the move exactly as printed (e.g. "Kt-K6!").
- Keep parenthesised origin squares exactly: "Kt(Kt3)-B5", "R(Q1)-Q2". Keep qualifiers exactly: "KKt-Q2", "QR-K1", "KtxKP", "PxP e.p.".
- Promotion: copy as printed, e.g. "P-Kt8(Q)" or "P-Kt8=Q".
- Do not guess: if a move is genuinely illegible even zoomed, write it with ?? appended and explain under "Obs:" line.
- Blank line between games. Order by game number.

Accuracy matters far more than speed: these moves will be checked automatically for legality and compared
against an independent transcription. Double-check similar-looking glyphs: 3/5/8, B/R, Q/O, Kt/K, 1/l, "KB" vs "KB3".
When done, write the file to the output path given to you and reply only with the list of game numbers transcribed.

## Extra notes (learned from earlier batches)
- Words like "and wins", "Resigns", "and mates next move" printed on a move line go ONLY in the Fim: line, never on the move line.
- If the game's final moves are given only in prose but were actually played ("White won neatly by 6 BxPch, K-K2 7 B-Kt5 mate"), do NOT add them as move lines; quote the sentence in Fim:. The checker handles it.
- A promotion suffix printed on the line below a move belongs to that move ("PxKt(Kt)ch").
