import { computed } from 'vue'
import { obterCapitulos, type CapituloCarregado } from './capitulos'
import { coresDaEscolha, corDoCapitulo, planoDeRevisao } from './escopo'
import { progresso } from './progresso'
import { dataLocal, estaPendente, fracaoDominada, idCartao } from './srs'
import type { Linha } from './tipos'

/** Resumos de progresso das aberturas, usados no início, na lista e na página de cada uma. */

/** Cartões da linha nas cores que o usuário treina neste capítulo (as duas, ou só a escolhida). */
const cartoesDe = (capitulo: CapituloCarregado, linha: string) =>
  coresDaEscolha(corDoCapitulo(capitulo, progresso.corPorCapitulo)).map(
    (cor) => progresso.cartoes[idCartao({ capitulo: capitulo.capitulo.id, linha, cor })],
  )

/**
 * Progresso da linha até o domínio: média das cores treinadas, e em cada cor cada revisão
 * certa no prazo vale um terço (a terceira seguida a torna dominada).
 */
export function percentualLinha(capitulo: CapituloCarregado, linha: Linha): number {
  const cartoes = cartoesDe(capitulo, linha.id)
  return Math.round((cartoes.reduce((soma, cartao) => soma + fracaoDominada(cartao), 0) / cartoes.length) * 100)
}

export function percentual(capitulo: CapituloCarregado, linhas: Linha[] = capitulo.capitulo.linhas): number {
  if (!linhas.length) return 0
  const soma = linhas.reduce((total, linha) => total + percentualLinha(capitulo, linha), 0)
  return Math.round(soma / linhas.length)
}

export function revisoesDaLinha(capitulo: CapituloCarregado, linha: Linha): string {
  const cartoes = cartoesDe(capitulo, linha.id).filter((c) => c !== undefined)
  if (!cartoes.length) return 'Nova'
  if (cartoes.some((cartao) => estaPendente(cartao, dataLocal()))) return 'Revisar hoje'
  const proxima = cartoes.map((cartao) => cartao.proxima).sort()[0]
  const [, mes, dia] = proxima.split('-')
  return `Revisão em ${dia}/${mes}`
}

/** Tamanho da fila de hoje em cada capítulo (revisões vencidas + linhas novas do dia). */
export const filasDeHoje = computed(() =>
  planoDeRevisao(
    obterCapitulos(),
    {
      cartoes: progresso.cartoes,
      notasConferidas: progresso.notasConferidas,
      corPorCapitulo: progresso.corPorCapitulo,
      profundidade: progresso.config.profundidade,
      novasPorDia: progresso.config.novasPorDia,
      repertorio: progresso.repertorio.capitulos,
    },
    dataLocal(),
  ).map((plano) => ({ id: plano.capitulo.capitulo.id, total: plano.fila.length })),
)

export const filaDoCapitulo = (id: string) => filasDeHoje.value.find((fila) => fila.id === id)?.total ?? 0
export const proximaFila = computed(() => filasDeHoje.value.find((fila) => fila.total > 0))
export const totalRevisoes = computed(() => filasDeHoje.value.reduce((soma, fila) => soma + fila.total, 0))

/** Quanto das linhas ativas (de todos os capítulos passados) está dominado, de 0 a 100. */
export function dominadoNasLinhasAtivas(capitulos: CapituloCarregado[]): number {
  const ativas = capitulos.map((c) => ({ c, linhas: c.capitulo.linhas.filter((l) => !c.desativadas.includes(l.id)) }))
  const total = ativas.reduce((soma, a) => soma + a.linhas.length, 0)
  if (!total) return 0
  return Math.round(ativas.reduce((soma, a) => soma + percentual(a.c, a.linhas) * a.linhas.length, 0) / total)
}
