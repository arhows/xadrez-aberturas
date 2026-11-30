import { Chess } from 'chess.js'
import { describe, expect, it } from 'vitest'
import dados from '../data/miniaturas/chernev.json'
import { comoEstudo, revisoesDeMiniaturasHoje, type Miniatura } from '../src/lib/miniaturas'
// @ts-expect-error script de geração em JS puro
import { analisar, casas, converter, fenComVantagem } from '../scripts/miniaturas/descritiva.mjs'

const partidas = dados.partidas as Miniatura[]

describe('dados das miniaturas', () => {
  it('números únicos e em ordem', () => {
    const ns = partidas.map((p) => p.n)
    expect(ns).toEqual([...ns].sort((a, b) => a - b))
    expect(new Set(ns).size).toBe(ns.length)
  })

  it('lances legais, vencedor = quem fez o último lance, mate conferido', () => {
    for (const p of partidas) {
      const jogo = new Chess(p.fen)
      for (const san of p.lances.split(' ')) expect(() => jogo.move(san), `#${p.n} ${san}`).not.toThrow()
      const ultimo = jogo.turn() === 'w' ? 'b' : 'w'
      expect(p.vencedor, `#${p.n}`).toBe(ultimo)
      expect(jogo.isCheckmate(), `#${p.n}`).toBe(p.mate)
    }
  })

  it('vantagem sempre com posição inicial', () => {
    for (const p of partidas) expect(!!p.vantagem, `#${p.n}`).toBe(!!p.fen)
  })

  it('vira estudo adivinhando o lado vencedor', () => {
    const p = partidas[0]
    expect(comoEstudo(p)).toMatchObject({ id: String(p.n), lances: p.lances, lado: p.vencedor })
  })

  it('conta só os cartões vencidos', () => {
    const c = (proxima: string) => ({ proxima }) as never
    expect(revisoesDeMiniaturasHoje({ '1/3': c('2026-01-01'), '2/5': c('2026-12-31') }, '2026-06-01')).toBe(1)
  })
})

describe('notação descritiva', () => {
  it('casas do ponto de vista de quem joga', () => {
    expect(casas('KB3', 'w')).toEqual(['f3'])
    expect(casas('KB3', 'b')).toEqual(['f6'])
    expect(casas('B4', 'w')).toEqual(['c4', 'f4'])
    expect(casas('K4', 'b')).toEqual(['e5'])
    expect(casas('QKt5', 'w')).toEqual(['b5'])
  })

  it('lê capturas, origem, promoção e sufixos', () => {
    expect(analisar('Kt(Kt3)-B5')).toMatchObject({ origem: 'Kt3', destino: 'B5' })
    expect(analisar('PxKt(Kt)ch!')).toMatchObject({ promocao: 'n', xeque: true, captura: { peca: { tipo: 'n' } } })
    expect(analisar('B-Kt5 mate')).toMatchObject({ mate: true, destino: 'Kt5' })
    expect(analisar('O-O-O')).toMatchObject({ roque: 'q' })
  })

  it('converte uma partida e usa o xeque para desempatar', () => {
    const r = converter(['P-K4', 'P-K4', 'Kt-KB3', 'P-Q3', 'B-B4', 'B-Kt5', 'Kt-B3', 'P-KR3', 'KtxP', 'BxQ', 'BxPch', 'K-K2', 'Kt-Q5 mate'])
    expect(r.erro).toBeNull()
    expect(r.sans.join(' ')).toBe('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 h6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#')
    expect(r.mate).toBe(true)
  })

  it('acusa lance ilegal e xeque que não existe', () => {
    expect(converter(['P-K5']).erro).toMatch(/nenhum lance legal/)
    expect(converter(['P-K4ch']).avisos[0]).toMatch(/xeque/)
  })

  it('tira a peça da vantagem e o roque correspondente', () => {
    expect(fenComVantagem("Remove White's Queen Rook")).toBe('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/1NBQKBNR w Kkq - 0 1')
    expect(fenComVantagem("Remove White's Queen")).toBe('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNB1KBNR w KQkq - 0 1')
  })
})
