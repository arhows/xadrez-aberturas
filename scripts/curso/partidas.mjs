// Gera data/estudos/curso-dragao.json: as partidas citadas nos PGN do curso, para o Estudo de partidas.
// Cada variante que termina numa referência de partida ("0-1 Socko, B (2631) - Gashimov, V (2723) Gibraltar 2009")
// vira uma partida: os lances desde 1.e4 até o fim da variante. A variante de cada partida vem das colunas
// do capítulo (função variante).
// Uso: node scripts/curso/partidas.mjs <pasta dos PGN>
import { mkdirSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { CAPITULOS } from './capitulos.mjs'
import { lerPgn, partidaCitada } from './pgn-arvore.mjs'

const pasta = process.argv[2]
if (!pasta) throw new Error('uso: node scripts/curso/partidas.mjs <pasta dos PGN>')

const sansDe = (t) => t.replace(/\d+\.(\.\.)?/g, ' ').trim().split(/\s+/).filter(Boolean)
const RESULTADO = { '1-0': '1–0', '0-1': '0–1', '1/2-1/2': '½–½' }

const require = createRequire(import.meta.url)
const lanceNumerado = (sans, i) => `${Math.floor(i / 2) + 1}${i % 2 ? '...' : '.'}${sans[i]}`

/** Índice (meio-lance, desde 0) do último lance citado num nome de coluna como "12.Kb1 Re8 13.h4 h5 14.Bh6". */
function fimDoNome(nome) {
  let ultimo = -1
  let i = -1
  for (const t of nome.split(/\s+/)) {
    const m = t.match(/^(\d+)(\.\.\.|\.)(\S+)$/)
    if (m) i = 2 * (Number(m[1]) - 1) + (m[2] === '...' ? 1 : 0)
    else if (i >= 0 && /^[KQRBNa-hO]/.test(t)) i++
    else continue
    ultimo = i
  }
  return ultimo
}

/**
 * Nome da variante de uma partida, a partir da coluna do capítulo com que ela tem mais lances em comum:
 * se a partida segue a coluna até os lances que dão nome a ela, o nome da coluna (e o lance do desvio, se a
 * partida sai dela depois); senão, os últimos lances até o desvio.
 */
function variante(capitulo, sans) {
  const { capitulo: meta, colunas } = require(`./${capitulo}.cjs`)
  const base = sansDe(meta.base).length
  let melhor = null
  for (const [lances, , nome] of Object.values(colunas)) {
    const linha = sansDe(lances)
    let comum = 0
    while (comum < linha.length && linha[comum] === sans[comum]) comum++
    if (!melhor || comum > melhor.comum) melhor = { comum, linha, nome }
  }
  const { comum, linha, nome } = melhor
  if (comum > fimDoNome(nome)) return comum < linha.length && comum < sans.length ? `${nome} · ${lanceNumerado(sans, comum)}` : nome
  const ate = Math.min(sans.length - 1, Math.max(comum, base))
  let desde = Math.max(base, ate - 4)
  if (desde % 2 && desde > base) desde--
  const trecho = []
  for (let i = desde; i <= ate; i++) trecho.push(i % 2 && i !== desde ? sans[i] : lanceNumerado(sans, i))
  return (desde > base ? '… ' : '') + trecho.join(' ')
}

const partidas = []
const vistas = new Map()

for (const [id, config] of Object.entries(CAPITULOS)) {
  for (const arquivo of config.arquivos) {
    const { arvore } = lerPgn(join(pasta, arquivo.pgn))
    const nomeDaVariante = (sans) => variante(id, sans)

    const percorrer = (linha, caminho) => {
      const antes = caminho.slice()
      for (const lance of linha.lances) {
        for (const v of lance.variantes) percorrer(v, antes.slice())
        antes.push(lance.san)
        for (const c of lance.comentarios) {
          const ref = partidaCitada(c)
          if (!ref) continue
          const lances = antes.join(' ')
          if (vistas.has(lances)) continue
          const partida = {
            id: `${id.replace(/^curso-dragao-/, '')}-${partidas.filter((p) => p.capitulo === id).length + 1}`,
            capitulo: id,
            capituloNome: config.meta.nome,
            brancas: ref.brancas,
            pretas: ref.pretas,
            ano: ref.ano,
            evento: ref.evento,
            resultado: RESULTADO[ref.resultado],
            variante: nomeDaVariante(antes),
            lances,
          }
          vistas.set(lances, partida)
          partidas.push(partida)
        }
      }
    }
    percorrer(arvore, [])
  }
}

mkdirSync('data/estudos', { recursive: true })
writeFileSync('data/estudos/curso-dragao.json', JSON.stringify(partidas, null, 1) + '\n')
const porCapitulo = Object.groupBy(partidas, (p) => p.capitulo)
for (const [cap, lista] of Object.entries(porCapitulo)) console.log(`${cap}: ${lista.length}`)
console.log(`total: ${partidas.length} partidas`)
