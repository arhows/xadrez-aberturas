import type { Estatisticas } from './explorador'
import { jogarLances, type LanceJogado } from './lances'
import type { Linha } from './tipos'

/**
 * Popularidade das colunas de um capítulo no explorador do lichess. Cada coluna é medida no
 * lance em que ela se separa das outras: quantas partidas chegaram àquela posição e
 * escolheram o lance da coluna, e que parte das partidas daquela posição isso representa.
 */

export interface PontoDeSaida {
  linha: string
  /** Posição antes do lance em que a coluna se separa (é esta que vai ao explorador). */
  fenAntes: string
  san: string
  ply: number
  /** Linhas que passam pela mesma posição e escolhem o mesmo lance (ex.: uma coluna que repete outra). */
  juntas: string[]
}

/** O primeiro lance de cada linha que nenhuma outra linha joga naquela posição. */
export function pontosDeSaida(linhas: Linha[]): PontoDeSaida[] {
  const jogadas = linhas.map((linha) => ({ linha, lances: jogarLances(linha.lances, linha._jogo).lances }))
  return jogadas.map(({ linha, lances }) => {
    let fim = 0
    for (const outra of jogadas) {
      if (outra.linha === linha) continue
      let comum = 0
      while (comum < lances.length && comum < outra.lances.length && lances[comum].san === outra.lances[comum].san) comum++
      fim = Math.max(fim, comum)
    }
    // Uma linha que é começo de outra (ou igual a ela) é medida no seu último lance.
    const saida: LanceJogado = lances[Math.min(fim, lances.length - 1)]
    const juntas = jogadas
      .filter((outra) => outra.linha !== linha && outra.lances[saida.ply - 1]?.san === saida.san && outra.lances[saida.ply - 1]?.fenAntes === saida.fenAntes)
      .map((outra) => outra.linha.id)
    return { linha: linha.id, fenAntes: saida.fenAntes, san: saida.san, ply: saida.ply, juntas }
  })
}

export interface Popularidade {
  linha: string
  /** Partidas que chegaram à posição de saída e jogaram o lance da coluna. */
  partidas: number
  /** Parte (0–100) das partidas daquela posição que escolheram o lance da coluna. */
  parte: number
}

export function popularidade(ponto: PontoDeSaida, estatisticas: Estatisticas): Popularidade {
  const lance = estatisticas.lances.find((l) => l.san === ponto.san)
  const partidas = lance?.total ?? 0
  return { linha: ponto.linha, partidas, parte: estatisticas.total ? Math.round((partidas / estatisticas.total) * 100) : 0 }
}
