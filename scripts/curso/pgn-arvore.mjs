// Lê um PGN com variantes (o material dos cursos) numa árvore:
//   linha = { inicio: ply do 1º lance, lances: [{ san, ply, nags, comentarios, variantes: [linha] }], comentarios }
// `variantes` de um lance são alternativas a ele (começam no mesmo ply).
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(new URL('../../package.json', import.meta.url))
const { Chess } = require('chess.js')

const AVALIACAO = { 10: '=', 11: '=', 12: '=', 13: '∞', 14: '⩲', 15: '⩱', 16: '±', 17: '∓', 18: '+−', 19: '−+', 44: 'comp.', 45: 'comp.' }
const ANOTACAO = { 1: '!', 2: '?', 3: '!!', 4: '??', 5: '!?', 6: '?!' }

function tokens(texto) {
  const saida = []
  let i = 0
  while (i < texto.length) {
    const c = texto[i]
    if (c === '{') {
      const j = texto.indexOf('}', i)
      saida.push({ comentario: texto.slice(i + 1, j).replace(/\s+/g, ' ').trim() })
      i = j + 1
    } else if (c === '(' || c === ')') {
      saida.push(c)
      i++
    } else if (/\s/.test(c)) i++
    else {
      let j = i
      while (j < texto.length && !/[\s(){}]/.test(texto[j])) j++
      saida.push(texto.slice(i, j))
      i = j
    }
  }
  return saida
}

/** Cabeçalho e árvore de um arquivo PGN com uma única "partida" (o capítulo do curso). */
export function lerPgn(arquivo) {
  const texto = readFileSync(arquivo, 'utf8').replace(/^﻿/, '')
  const cabecalho = {}
  for (const m of texto.matchAll(/^\[(\w+) "(.*)"\]$/gm)) cabecalho[m[1]] = m[2]
  const tk = tokens(texto.replace(/^\[.*\]$/gm, ''))
  let pos = 0

  // Lê uma linha a partir da posição `fen`; `ply` é o do primeiro lance.
  function linha(fen, ply) {
    const jogo = new Chess(fen)
    const resultado = { inicio: ply, lances: [], comentarios: [] }
    let fenAntes = fen
    while (pos < tk.length) {
      const t = tk[pos]
      if (t === ')') {
        pos++
        return resultado
      }
      if (t === '(') {
        pos++
        const ultimo = resultado.lances.at(-1)
        if (!ultimo) throw new Error(`${arquivo}: variante antes de qualquer lance`)
        ultimo.variantes.push(linha(fenAntes, ultimo.ply))
        continue
      }
      pos++
      if (typeof t === 'object') {
        const ultimo = resultado.lances.at(-1)
        ;(ultimo ? ultimo.comentarios : resultado.comentarios).push(t.comentario)
        continue
      }
      if (/^\$\d+$/.test(t)) {
        const ultimo = resultado.lances.at(-1)
        if (ultimo) ultimo.nags.push(Number(t.slice(1)))
        continue
      }
      if (/^\d+\.+$/.test(t) || /^(1-0|0-1|1\/2-1\/2|\*)$/.test(t)) continue
      const bruto = t.replace(/^\d+\.+/, '')
      const sinais = bruto.match(/[!?]+$/)?.[0]
      const san = bruto.replace(/[!?]+$/, '')
      if (!san) continue
      fenAntes = jogo.fen()
      let lance
      try {
        lance = jogo.move(san)
      } catch {
        throw new Error(`${arquivo}: lance ilegal ${san} em ${fenAntes}`)
      }
      const nags = []
      if (sinais) nags.push(Number(Object.keys(ANOTACAO).find((k) => ANOTACAO[k] === sinais)))
      resultado.lances.push({ san: lance.san, ply: ply + resultado.lances.length, nags, comentarios: [], variantes: [], fenAntes })
    }
    return resultado
  }

  const arvore = linha(new Chess().fen(), 1)
  return { cabecalho, arvore }
}

export const avaliacaoDe = (nags) => nags.map((n) => AVALIACAO[n]).find(Boolean) ?? null
export const anotacaoDe = (nags) => nags.map((n) => ANOTACAO[n]).find(Boolean) ?? ''

/** "1/2-1/2 Socko, B (2631) - Gashimov, V (2723) Gibraltar 2009" → partida citada. */
export function partidaCitada(comentario) {
  // O PGN quebra linhas no meio do resultado ("1/ 2-1/2", "1/2-1/ 2"); há jogadores sem rating ("Amin, B - Bacrot, E").
  const texto = comentario.replace(/^1\/\s*2-1\/\s*2/, '1/2-1/2')
  const m =
    texto.match(/^(1-0|0-1|1\/2-1\/2)\s+(?:\(\d+\)\s+)?(.+?)\s*\(\d{4}\)\s*-\s*(.+?)\s*\(\d{4}\)\s+(.+?)\s+(\d{4})$/) ??
    texto.match(/^(1-0|0-1|1\/2-1\/2)\s+([^,()]+,\s*[^-()]+?)\s+-\s+([^,()]+,\s*\S+)\s+(.+?)\s+(\d{4})$/)
  if (!m) return null
  const sobrenome = (n) => n.replace(/,.*$/, '').trim()
  return { resultado: m[1], brancas: sobrenome(m[2]), pretas: sobrenome(m[3]), evento: m[4].trim(), ano: Number(m[5]) }
}
