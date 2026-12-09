import { readFileSync, readdirSync } from 'node:fs'
import { Chess } from 'chess.js'
import { describe, expect, it } from 'vitest'
import type { ConjuntoExercicios } from '../src/lib/exercicios'
import { ORDEM_DOS_TEMAS } from '../src/lib/exercicios'
import { AUTORES_DOS_LIVROS, conferirLanceTatico, EXPLICACOES } from '../src/lib/problemasTaticos'

const todos: ConjuntoExercicios[] = readdirSync('data/taticas').map((f) => JSON.parse(readFileSync(`data/taticas/${f}`, 'utf-8')))
const conjuntos = todos.filter((c) => c.id.startsWith('tatica-'))

describe('problemas táticos', () => {
  it('exercícios do Koblenz: tarefa e explicação em todos', () => {
    for (const [id, minimo] of [['koblenz-finais', 25], ['koblenz-meio-jogo', 55]] as const) {
      const koblenz = todos.find((c) => c.id === id)!
      expect(koblenz.problemas.length).toBeGreaterThanOrEqual(minimo)
      for (const p of koblenz.problemas) {
        expect(p.tarefa).toBeTruthy()
        expect(p.explicacao).toBeTruthy()
      }
    }
  })

  it('exercícios do Grooten: um conjunto por capítulo, com tarefa e explicação', () => {
    const grooten = todos.filter((c) => c.tema === 'grooten')
    expect(grooten.length).toBeGreaterThanOrEqual(16)
    expect(EXPLICACOES.grooten).toBeTruthy()
    for (const c of grooten) for (const p of c.problemas) {
      expect(p.tarefa).toBeTruthy()
      expect(p.explicacao).toBeTruthy()
    }
  })

  it('um conjunto por tema, com explicação', () => {
    expect(conjuntos.map((c) => c.id.replace('tatica-', '')).sort()).toEqual([...ORDEM_DOS_TEMAS].sort())
    for (const c of conjuntos) expect(EXPLICACOES[c.tema!]).toBeTruthy()
  })

  it('temas das aberturas: explicação própria, título e um lado só por conjunto', () => {
    const temas = todos.filter((c) => c.id.includes('-temas'))
    expect(new Set(temas.map((c) => c.tema))).toEqual(
      new Set(['siciliana-temas-dragao', 'siciliana-temas-aberta', 'siciliana-temas-fechada', 'siciliana-temas-quatro-cavalos', 'londres-temas',
        'italiana-temas', 'ruy-lopez-temas', 'petrov-temas', 'india-do-rei-temas',
        'escocesa-temas', 'quatro-cavalos-temas']),
    )
    for (const c of temas) {
      expect(c.explicacao).toBeTruthy()
      expect(AUTORES_DOS_LIVROS[c.tema!]).toBeTruthy()
      expect(c.problemas.length).toBeGreaterThanOrEqual(40)
      const vez = new Set(c.problemas.map((p) => new Chess(p.fen).move(p.previo!).color))
      expect(vez.size).toBe(1)
      expect(c.nome.endsWith(vez.has('w') ? 'pelas pretas' : 'pelas brancas')).toBe(true)
    }
  })

  it('todas as linhas são legais a partir do lance prévio', () => {
    for (const c of todos) {
      for (const p of c.problemas) {
        const jogo = new Chess(p.fen)
        if (p.previo) jogo.move(p.previo)
        for (const san of p.linha!) jogo.move(san)
        expect(p.linha!.length % 2).toBe(1)
      }
    }
    // 4.800 problemas refeitos no chess.js: com a máquina carregada passa dos 5 s padrão.
  }, 60_000)

  it('confere o lance: o da linha, ou qualquer mate', () => {
    const p = { n: 1, fen: '', solucoes: ['Nf7+'], linha: ['Nf7+', 'Kg8', 'Nh6+'] }
    expect(conferirLanceTatico(p, 0, 'Nf7', false)).toBe('certo')
    expect(conferirLanceTatico(p, 0, 'Qd8', false)).toBe('errado')
    expect(conferirLanceTatico(p, 2, 'Nh6+', false)).toBe('fim')
    expect(conferirLanceTatico(p, 2, 'Qg8#', true)).toBe('fim')
  })
})
