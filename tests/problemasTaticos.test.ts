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

  it('exercícios do livro do Londres: 30 de tática e 30 de estratégia, com tarefa e explicação', () => {
    const livro = todos.filter((c) => c.tema === 'livro-londres')
    expect(livro.map((c) => c.problemas.length)).toEqual([30, 30])
    expect(EXPLICACOES['livro-londres'] && AUTORES_DOS_LIVROS['livro-londres']).toBeTruthy()
    for (const c of livro) for (const p of c.problemas) {
      expect(p.tarefa && p.explicacao && p.partida).toBeTruthy()
      for (const san of p.solucoes) expect(new Chess(p.fen).move(san).san).toBe(san)
      expect(p.solucoes[0]).toBe(p.linha![0])
    }
  })

  it('exercícios do livro do Colle: o quiz (7) e os golpes das partidas (10), com tarefa e explicação', () => {
    const livro = todos.filter((c) => c.tema === 'livro-colle')
    expect(livro.map((c) => c.problemas.length)).toEqual([7, 10])
    expect(EXPLICACOES['livro-colle'] && AUTORES_DOS_LIVROS['livro-colle']).toBeTruthy()
    for (const c of livro) for (const p of c.problemas) {
      expect(p.tarefa && p.explicacao && p.partida).toBeTruthy()
      for (const san of p.solucoes) expect(new Chess(p.fen).move(san).san).toBe(san)
      expect(p.solucoes[0]).toBe(p.linha![0])
    }
  })

  it('aceita outro primeiro lance que o livro dá como bom, só no primeiro lance', () => {
    const p = { n: 1, fen: '', solucoes: ['Qe6', 'Rh7'], linha: ['Qe6', 'Rxc2+', 'Kxc2'] }
    expect(conferirLanceTatico(p, 0, 'Rh7', false)).toBe('fim')
    expect(conferirLanceTatico(p, 0, 'Qe6', false)).toBe('certo')
    expect(conferirLanceTatico(p, 2, 'Rh7', false)).toBe('errado')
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
        'escocesa-temas', 'quatro-cavalos-temas', 'colle-temas']),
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
    // Dezenas de milhares de problemas refeitos no chess.js: sozinho leva perto de 50 s, e mais com a máquina carregada.
  }, 240_000)

  it('confere o lance: o da linha, ou qualquer mate', () => {
    const p = { n: 1, fen: '', solucoes: ['Nf7+'], linha: ['Nf7+', 'Kg8', 'Nh6+'] }
    expect(conferirLanceTatico(p, 0, 'Nf7', false)).toBe('certo')
    expect(conferirLanceTatico(p, 0, 'Qd8', false)).toBe('errado')
    expect(conferirLanceTatico(p, 2, 'Nh6+', false)).toBe('fim')
    expect(conferirLanceTatico(p, 2, 'Qg8#', true)).toBe('fim')
  })
})
