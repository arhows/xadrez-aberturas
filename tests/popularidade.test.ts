import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { pontosDeSaida, popularidade } from '../src/lib/popularidade'
import type { Linha } from '../src/lib/tipos'

const dragao = JSON.parse(readFileSync('data/openings/siciliana-dragao-d.json', 'utf8')).linhas as Linha[]

describe('pontosDeSaida', () => {
  const pontos = Object.fromEntries(pontosDeSaida(dragao).map((p) => [p.linha, p]))

  it('mede cada coluna no lance em que ela se separa das outras', () => {
    expect([pontos.c19.ply, pontos.c19.san]).toEqual([20, 'Qc8'])
    expect([pontos.c20.ply, pontos.c20.san]).toEqual([20, 'Na5'])
    expect([pontos.c21.ply, pontos.c21.san]).toEqual([18, 'a5'])
    expect([pontos.c23.ply, pontos.c23.san]).toEqual([17, 'Qd2'])
    expect([pontos.c24.ply, pontos.c24.san]).toEqual([17, 'f4'])
    // As irmãs saem da mesma posição.
    expect(pontos.c19.fenAntes).toBe(pontos.c20.fenAntes)
    expect(pontos.c23.fenAntes).not.toBe(pontos.c19.fenAntes)
    expect(pontos.c19.juntas).toEqual([])
  })

  it('linha que é começo de outra é medida no seu último lance', () => {
    const curta = { ...dragao[0], id: 'curta', lances: '1. e4 c5 2. Nf3 d6' }
    const [p] = pontosDeSaida([curta, dragao[0]])
    expect([p.ply, p.san, p.juntas]).toEqual([4, 'd6', [dragao[0].id]])
  })
})

describe('popularidade', () => {
  const ponto = { linha: 'x', fenAntes: '', san: 'Nb3', ply: 17, juntas: [] }
  const lance = (san: string, total: number) => ({ san, brancas: total, empates: 0, pretas: 0, total, mediaRating: 1500 })

  it('conta as partidas do lance e a parte delas na posição', () => {
    expect(popularidade(ponto, { total: 400, lances: [lance('Nb3', 300), lance('Qd2', 100)] })).toEqual({ linha: 'x', partidas: 300, parte: 75 })
  })
  it('lance fora da lista do explorador conta zero', () => {
    expect(popularidade(ponto, { total: 400, lances: [lance('Qd2', 400)] })).toEqual({ linha: 'x', partidas: 0, parte: 0 })
  })
})
