import type { CapituloCarregado } from './capitulos'
import { familiaDoCapitulo, familiasDosCapitulos } from './familias'

/** Aberturas na ordem da tela Aberturas: por família, e dentro dela na ordem do livro. */
export function ordemDasAberturas(capitulos: CapituloCarregado[]): CapituloCarregado[] {
  return familiasDosCapitulos(capitulos.map((c) => c.capitulo)).flatMap((f) =>
    capitulos.filter((c) => familiaDoCapitulo(c.capitulo).id === f.id),
  )
}

/**
 * Abertura anterior e seguinte, para passar de uma à outra no fim do treino. Se a atual está no
 * repertório, anda só entre as do repertório; senão, entre todas.
 */
export function aberturasVizinhas(
  capitulos: CapituloCarregado[],
  id: string,
  repertorio: string[],
): { anterior?: CapituloCarregado; proxima?: CapituloCarregado } {
  const ordem = ordemDasAberturas(capitulos)
  const lista = repertorio.includes(id) ? ordem.filter((c) => repertorio.includes(c.capitulo.id)) : ordem
  const i = lista.findIndex((c) => c.capitulo.id === id)
  if (i < 0) return {}
  return { anterior: lista[i - 1], proxima: lista[i + 1] }
}
