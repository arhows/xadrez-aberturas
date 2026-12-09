import { Chess } from 'chess.js'
import { describe, expect, it } from 'vitest'
import modelos from '../data/estudos/siciliana-pretas.json'
import partidasDoCurso from '../data/estudos/curso-dragao.json'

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
