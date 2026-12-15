import { separarLances } from './lances'
import type { Capitulo } from './tipos'

/**
 * As cinco partes do MCO, na ordem do livro (lances em notação inglesa; a tela usa fmtTexto), e uma
 * família para cada curso de repertório (id "curso:<nome do curso>"), que vem antes das do MCO.
 */
export interface Familia {
  id: 'abertos' | 'semiabertos' | 'fechados' | 'indianos' | 'flanco' | `curso:${string}`
  nome: string
  lances: string
}

export const FAMILIAS: Familia[] = [
  { id: 'abertos', nome: 'Jogos abertos', lances: '1.e4 e5' },
  { id: 'semiabertos', nome: 'Aberturas semiabertas', lances: '1.e4, outras respostas' },
  { id: 'fechados', nome: 'Aberturas fechadas', lances: '1.d4 d5' },
  { id: 'indianos', nome: 'Defesas indianas', lances: '1.d4 Nf6' },
  { id: 'flanco', nome: 'Aberturas de flanco', lances: '1.c4, 1.Nf3 e outras' },
]

/** Família de uma abertura pelos dois primeiros lances da sequência-base do capítulo. */
export function familiaDaAbertura(base: string): Familia {
  const [branco, preto] = separarLances(base)
  const id: Familia['id'] =
    branco === 'e4'
      ? preto === 'e5'
        ? 'abertos'
        : 'semiabertos'
      : branco === 'd4'
        ? preto === 'd5'
          ? 'fechados'
          : preto === 'Nf6'
            ? 'indianos'
            : 'fechados'
        : 'flanco'
  return FAMILIAS.find((familia) => familia.id === id)!
}

/** Família de um capítulo: a do curso de onde ele vem ou, nos do MCO, a dos primeiros lances. */
export function familiaDoCapitulo(capitulo: Pick<Capitulo, 'base' | 'curso' | 'livro'>): Familia {
  if (capitulo.curso) return { id: `curso:${capitulo.curso}`, nome: `${capitulo.livro ? 'Livro' : 'Curso'}: ${capitulo.curso}`, lances: '' }
  return familiaDaAbertura(capitulo.base)
}

/** Famílias na ordem da tela: primeiro os cursos (na ordem em que aparecem), depois as do MCO. */
export function familiasDosCapitulos(capitulos: Pick<Capitulo, 'base' | 'curso' | 'livro'>[]): Familia[] {
  const cursos = new Map<string, Familia>()
  for (const capitulo of capitulos) {
    if (capitulo.curso && !cursos.has(capitulo.curso)) cursos.set(capitulo.curso, familiaDoCapitulo(capitulo))
  }
  return [...cursos.values(), ...FAMILIAS]
}
