import { describe, expect, it } from 'vitest'
import { casaDoReiEmMate } from '../src/lib/lances'

describe('casaDoReiEmMate', () => {
  it('acha o rei das pretas no mate de Nc7# (problema do lichess)', () => {
    expect(casaDoReiEmMate('rnbqkb1r/1pN1pppp/p4n2/2p5/Q1Pp4/5N2/PP1PPPPP/R1B1KB1R b KQkq - 0 6')).toBe('e8')
  })
  it('acha o rei das brancas no mate do louco', () => {
    expect(casaDoReiEmMate('rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3')).toBe('e1')
  })
  it('xeque sem mate não conta', () => {
    expect(casaDoReiEmMate('rnbqkbnr/ppp2ppp/3p4/1B2p3/4P3/8/PPPP1PPP/RNBQK1NR b KQkq - 1 3')).toBeNull()
  })
  it('posição sem xeque', () => {
    expect(casaDoReiEmMate('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1')).toBeNull()
  })
})
