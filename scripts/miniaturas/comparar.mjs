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
    if (rot === 'A') for (const av of p.ambiguidades ?? []) msgs.push(`resolvido: ${av}`)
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
  // O vencedor calculado (quem fez o último lance) precisa bater com o texto final.
  const p = pa ?? pb
  if (p && !p.erro) {
    const ultimo = (p.sans.length % 2 === 1) === ((p.fenInicial?.split(' ')[1] ?? 'w') === 'w') ? 'White' : 'Black'
    const fim = p.campos.Fim ?? ''
    const abandonou = fim.match(/\b(White|Black)\b[^.]*\b(resign|surrender|gives up|gave up|turned down)/i)
    if (abandonou && abandonou[1].toLowerCase() === ultimo.toLowerCase()) msgs.push(`vencedor? último lance das ${ultimo}, mas o fim diz: "${fim}"`)
    if (/\b\d+\s*(\.\s*\.\s*\.\s*)?(K|Q|R|B|Kt|P)[A-Za-z]*\s*[-x]/.test(fim.replace(/\([^)]*\)/g, ''))) msgs.push(`fim com lances no texto (conferir se foram jogados): "${fim}"`)
  }
  if (msgs.length) console.log(`#${n}\n  ` + msgs.join('\n  '))
  else iguais++
}
console.log(`\n${iguais} de ${ns.length} partidas idênticas e sem erro.`)
