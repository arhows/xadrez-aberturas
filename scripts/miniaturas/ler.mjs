// Lê o formato de transcrição do livro (ver LEIA-ME.md): blocos "#n", campos e linhas de lances.
import { converter, fenComVantagem } from './descritiva.mjs'

export function lerTranscricao(texto) {
  const partidas = []
  for (const bloco of texto.replace(/\r/g, '').split(/\n(?=#\d+\s*\n)/)) {
    const linhas = bloco.split('\n').map((l) => l.trim()).filter(Boolean)
    const cab = linhas[0]?.match(/^#(\d+)$/)
    if (!cab) continue
    const p = { n: Number(cab[1]), lances: [], campos: {} }
    for (const linha of linhas.slice(1)) {
      const campo = linha.match(/^(Local|Brancas|Pretas|Vantagem|VantagemPt|FEN|Fim|Obs|Extra):\s*(.*)$/)
      if (campo) { p.campos[campo[1]] = (p.campos[campo[1]] ? p.campos[campo[1]] + ' | ' : '') + campo[2]; continue }
      const m = linha.match(/^(\d+)\s+(.*)$/)
      if (!m) { p.campos.Obs = (p.campos.Obs ? p.campos.Obs + ' | ' : '') + linha; continue }
      const num = Number(m[1])
      // Tokens: lances separados por espaço; "mate", "ch", "e.p." e "Resigns" grudam no anterior.
      const partes = m[2].replace(/\bResigns\b/g, '').split(/\s+/).filter(Boolean)
      const toks = []
      for (const t of partes) {
        if (/^(mate!?|ch!?|e\.p\.(ch)?!?|dis\.?(ch)?!?|dbl\.?(ch)?!?)$/.test(t) && toks.length) toks[toks.length - 1] += ' ' + t
        else toks.push(t)
      }
      // Com FEN explícita a numeração começa no lance dela (ex.: vantagem de dois lances).
      p.base ??= num
      const esperado = 2 * (num - (p.campos.FEN ? p.base : 1))
      if (toks[0] === '...' || toks[0] === '. . .') {
        if (p.lances.length !== esperado + 1) p.problema ??= `lance ${num}: numeração fora de ordem`
        if (toks[1]) p.lances.push(toks[1])
      } else {
        if (p.lances.length !== esperado) p.problema ??= `lance ${num}: numeração fora de ordem`
        p.lances.push(...toks.slice(0, 2))
      }
    }
    partidas.push(p)
  }
  return partidas
}

/** Converte e anexa sans/erro/avisos/fen. */
export function converterPartida(p) {
  let fen
  try { fen = p.campos.FEN || fenComVantagem(p.campos.Vantagem) } catch (e) { return { ...p, erro: e.message } }
  const r = converter(p.lances, fen)
  return { ...p, fenInicial: fen, sans: r.sans, erro: p.problema ?? r.erro, avisos: r.avisos, ambiguidades: r.ambiguidades ?? [], mate: r.mate }
}
