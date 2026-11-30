// Compara duas transcrições independentes do mesmo trecho do livro.
// Uso: node scripts/miniaturas/comparar.mjs <A.txt> <B.txt>
// Mostra, por partida: erro de legalidade em cada uma, avisos de xeque/mate e onde os lances divergem.
import { readFileSync } from 'node:fs'
import { converterPartida, lerTranscricao } from './ler.mjs'

const [a, b] = process.argv.slice(2).map((f) => new Map(lerTranscricao(readFileSync(f, 'utf8')).map((p) => [p.n, converterPartida(p)])))
const ns = [...new Set([...a.keys(), ...b.keys()])].sort((x, y) => x - y)
let iguais = 0
for (const n of ns) {
  const pa = a.get(n), pb = b.get(n)
  const msgs = []
  if (!pa || !pb) msgs.push(`só em ${pa ? 'A' : 'B'}`)
  for (const [rot, p] of [['A', pa], ['B', pb]]) {
    if (!p) continue
    if (p.erro) msgs.push(`${rot} erro: ${p.erro}`)
    for (const av of p.avisos ?? []) msgs.push(`${rot} aviso: ${av}`)
  }
  if (pa && pb) {
    const limpa = (l) => l.map((x) => x.replace(/[!?]/g, ''))
    const la = limpa(pa.lances).join(' '), lb = limpa(pb.lances).join(' ')
    if (la !== lb) {
      const i = limpa(pa.lances).findIndex((x, k) => x !== limpa(pb.lances)[k])
      msgs.push(`lances divergem no meio-lance ${i + 1}: A="${pa.lances[i]}" B="${pb.lances[i] ?? '(fim)'}" (A ${pa.lances.length}, B ${pb.lances.length})`)
    }
    for (const c of ['Local', 'Brancas', 'Pretas', 'Vantagem']) {
      if ((pa.campos[c] ?? '') !== (pb.campos[c] ?? '')) msgs.push(`${c}: A="${pa.campos[c] ?? ''}" B="${pb.campos[c] ?? ''}"`)
    }
  }
  if (msgs.length) console.log(`#${n}\n  ` + msgs.join('\n  '))
  else iguais++
}
console.log(`\n${iguais} de ${ns.length} partidas idênticas e sem erro.`)
