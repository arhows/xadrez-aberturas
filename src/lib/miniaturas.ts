import type { EstudoPartida } from './estudoPartidas'
import type { Cor } from './lances'
import { dataLocal, type Cartao } from './srs'

/**
 * Miniaturas: as partidas curtas de "The 1000 Best Short Games of Chess" (Irving Chernev), na
 * numeração do livro. Só os lances e os dados da partida (jogadores, local, ano), transcritos do
 * livro duas vezes, de forma independente, e conferidos no tabuleiro (scripts/miniaturas).
 * Você adivinha os lances do vencedor; os errados vão para a revisão (progresso.cartoesMiniaturas,
 * chave "n/meio-lance") e o melhor resultado de cada partida fica em progresso.miniaturas.
 */

export interface Miniatura {
  n: number
  brancas: string
  pretas: string
  local?: string
  ano?: number
  /** Partidas com vantagem material ("As brancas jogam sem a dama"); começam de `fen`. */
  vantagem?: string
  fen?: string
  lances: string
  vencedor: Cor
  mate: boolean
}

interface Dados {
  livro: { titulo: string; autor: string; ano: number }
  partidas: Miniatura[]
}

let dados: Dados | null = null

export async function carregarMiniaturas(): Promise<Miniatura[]> {
  if (!dados) dados = (await import('../../data/miniaturas/chernev.json')).default as Dados
  return dados.partidas
}

/** Partidas já carregadas (as rotas esperam `carregarMiniaturas` antes de abrir). */
export const obterMiniaturas = (): Miniatura[] => dados?.partidas ?? []
export const buscarMiniatura = (n: number) => obterMiniaturas().find((p) => p.n === n)

export const tituloDaMiniatura = (p: Miniatura) => `${p.brancas} × ${p.pretas}`
export const subtituloDaMiniatura = (p: Miniatura) => [p.local, p.ano].filter(Boolean).join(', ')

/** A miniatura no formato do Estudo de partidas (id = número), para reaproveitar as telas. */
export function comoEstudo(p: Miniatura): EstudoPartida {
  return {
    id: String(p.n),
    nome: `${p.n}. ${tituloDaMiniatura(p)}`,
    lances: p.lances,
    ...(p.fen ? { fen: p.fen } : {}),
    lado: p.vencedor,
    criado: '',
    atualizado: '',
  }
}

export function miniaturasComoEstudos(): Record<string, EstudoPartida> {
  return Object.fromEntries(obterMiniaturas().map((p) => [String(p.n), comoEstudo(p)]))
}

/** Lances vencidos hoje na revisão das miniaturas (não precisa dos dados carregados). */
export function revisoesDeMiniaturasHoje(cartoes: Record<string, Cartao>, hoje = dataLocal()): number {
  return Object.values(cartoes).filter((c) => c.proxima <= hoje).length
}

/** A primeira partida, na ordem do livro, ainda não feita. */
export function proximaMiniatura(feitas: Record<string, unknown>, depois = 0): Miniatura | undefined {
  const lista = obterMiniaturas()
  return lista.find((p) => p.n > depois && !feitas[String(p.n)]) ?? lista.find((p) => !feitas[String(p.n)])
}
