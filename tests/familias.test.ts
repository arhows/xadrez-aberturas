import { describe, expect, it } from 'vitest'
import { carregarCapitulos } from '../src/lib/capitulos'
import { familiaDaAbertura, familiaDoCapitulo, familiasDosCapitulos } from '../src/lib/familias'

const todosOsCapitulos = await carregarCapitulos()

describe('famílias de aberturas (divisão do MCO)', () => {
  it('classifica pelos dois primeiros lances da base', () => {
    expect(familiaDaAbertura('1. e4 e5 2. Nf3 Nc6').id).toBe('abertos')
    expect(familiaDaAbertura('1. e4 c5').id).toBe('semiabertos')
    expect(familiaDaAbertura('1. d4 d5 2. c4').id).toBe('fechados')
    expect(familiaDaAbertura('1. d4 Nf6 2. c4 g6').id).toBe('indianos')
    expect(familiaDaAbertura('1. c4 e5').id).toBe('flanco')
    expect(familiaDaAbertura('1. Nf3 d5').id).toBe('flanco')
  })

  it('capítulos de curso ficam na família do curso, antes das do MCO', () => {
    const curso = { base: '1. e4 c5', curso: 'Siciliana Dragão' }
    expect(familiaDoCapitulo(curso).nome).toBe('Curso: Siciliana Dragão')
    expect(familiaDoCapitulo({ base: '1. d4', curso: 'The Agile London System', livro: true }).nome).toBe('Livro: The Agile London System')
    expect(familiaDoCapitulo({ base: '1. e4 c5' }).id).toBe('semiabertos')
    const ids = familiasDosCapitulos([{ base: '1. d4 d5' }, curso, curso]).map((f) => f.id)
    expect(ids).toEqual(['curso:Siciliana Dragão', 'abertos', 'semiabertos', 'fechados', 'indianos', 'flanco'])
  })

  it('capítulos de 1.e4 e5 são jogos abertos; a Alekhine é semiaberta', () => {
    for (const capitulo of todosOsCapitulos) {
      const { base, id } = capitulo.capitulo
      if (base.startsWith('1. e4 e5')) expect(familiaDaAbertura(base).id, id).toBe('abertos')
      if (id.startsWith('alekhine')) expect(familiaDaAbertura(base).id, id).toBe('semiabertos')
    }
  })
})
