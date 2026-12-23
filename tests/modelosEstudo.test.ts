import { Chess } from 'chess.js'
import { describe, expect, it } from 'vitest'
import modelos from '../data/estudos/siciliana-pretas.json'
import partidasDoCurso from '../data/estudos/curso-dragao.json'
import partidasDoLivro from '../data/estudos/livro-londres.json'
import partidasDoColle from '../data/estudos/livro-colle.json'

describe('partidas modelo da Siciliana', () => {
  it('são 10 partidas legais que começam com 1.e4 c5', () => {
    expect(modelos).toHaveLength(10)
    for (const m of modelos) {
      const jogo = new Chess()
      const lances = m.lances.split(' ')
      for (const san of lances) jogo.move(san)
      expect(lances.slice(0, 2)).toEqual(['e4', 'c5'])
    }
  })
  it('não repetem partida', () => {
    expect(new Set(modelos.map((m) => m.lances)).size).toBe(modelos.length)
  })
})

describe('partidas do curso da Siciliana Dragão', () => {
  it('são partidas legais que começam com 1.e4 c5, vitórias das pretas ou empates', () => {
    expect(partidasDoCurso.length).toBeGreaterThan(100)
    for (const p of partidasDoCurso) {
      const jogo = new Chess()
      const lances = p.lances.split(' ')
      for (const san of lances) jogo.move(san)
      expect(lances.slice(0, 2)).toEqual(['e4', 'c5'])
      expect(['0–1', '½–½']).toContain(p.resultado)
      expect(p.brancas && p.pretas && p.variante && p.capituloNome).toBeTruthy()
    }
  })
  it('não repetem partida nem id', () => {
    expect(new Set(partidasDoCurso.map((p) => p.lances)).size).toBe(partidasDoCurso.length)
    expect(new Set(partidasDoCurso.map((p) => p.id)).size).toBe(partidasDoCurso.length)
  })
  it('vêm dos capítulos do curso que existem', () => {
    const capitulos = new Set(Object.keys(import.meta.glob('../data/openings/curso-dragao-*.json')).map((f) => f.replace(/^.*\/(.*)\.json$/, '$1')))
    for (const p of partidasDoCurso) expect(capitulos).toContain(p.capitulo)
  })
})

describe('partidas do livro The Agile London System', () => {
  it('são as 72 partidas do livro, legais, sem repetição', () => {
    expect(partidasDoLivro).toHaveLength(72)
    for (const p of partidasDoLivro) {
      const jogo = new Chess()
      for (const san of p.lances.split(' ')) expect(jogo.move(san).san).toBe(san)
      expect(['1–0', '0–1', '½–½']).toContain(p.resultado)
      expect(p.lado).toBe(p.resultado === '0–1' ? 'b' : 'w')
      expect(p.brancas && p.pretas && p.evento && p.ano && p.variante && p.capituloNome).toBeTruthy()
    }
    expect(new Set(partidasDoLivro.map((p) => p.lances)).size).toBe(72)
    expect(new Set(partidasDoLivro.map((p) => p.id)).size).toBe(72)
  })
  it('vêm dos dez capítulos do livro, mais as históricas', () => {
    const capitulos = new Set(Object.keys(import.meta.glob('../data/openings/livro-londres-*.json')).map((f) => f.replace(/^.*\/(.*)\.json$/, '$1')))
    expect(new Set(partidasDoLivro.map((p) => p.capitulo))).toEqual(new Set([...capitulos, 'livro-londres-historicas']))
  })
})

describe('partidas do livro Ten ways to play with the Colle System', () => {
  it('são as 7 partidas completas do livro, legais, vencidas pelas brancas', () => {
    expect(partidasDoColle).toHaveLength(7)
    const capitulos = Object.keys(import.meta.glob('../data/openings/livro-colle-*.json')).map((f) => f.replace(/^.*\/(.*)\.json$/, '$1'))
    for (const p of partidasDoColle) {
      const jogo = new Chess()
      for (const san of p.lances.split(' ')) expect(jogo.move(san).san).toBe(san)
      expect(p.resultado).toBe('1–0')
      expect(p.lado).toBe('w')
      expect(capitulos).toContain(p.capitulo)
    }
    expect(new Set(partidasDoColle.map((p) => p.lances)).size).toBe(7)
  })
})
