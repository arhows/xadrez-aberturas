// Gera data/miniaturas/chernev.json a partir das transcrições em scripts/miniaturas/fontes/*.txt.
// Só os lances e os dados da partida (jogadores, local, ano): nenhum texto do livro.
// Para no primeiro erro de legalidade ou de xeque/mate. Uso: node scripts/miniaturas/gerar.mjs
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { converterPartida, lerTranscricao } from './ler.mjs'

const LUGARES = {
  London: 'Londres', Vienna: 'Viena', Berlin: 'Berlim', Munich: 'Munique', Nuremberg: 'Nuremberg', Cologne: 'Colônia',
  Rome: 'Roma', Antwerp: 'Antuérpia', Strassburg: 'Estrasburgo', Germany: 'Alemanha', 'New Zealand': 'Nova Zelândia',
  'New York': 'Nova York', 'New Orleans': 'Nova Orleans', Havana: 'Havana', Kiev: 'Kiev', Correspondence: 'Por correspondência',
  Philadelphia: 'Filadélfia', Amsterdam: 'Amsterdã', Budapest: 'Budapeste', Moscow: 'Moscou', Brussels: 'Bruxelas',
  England: 'Inglaterra', Dusseldorf: 'Düsseldorf', Hamburg: 'Hamburgo', Denmark: 'Dinamarca', Leningrad: 'Leningrado',
  Stockholm: 'Estocolmo', 'U.S.S.R.': 'URSS', Brunn: 'Brünn', Prague: 'Praga', Warsaw: 'Varsóvia', Venice: 'Veneza',
  Florence: 'Florença', Geneva: 'Genebra', Hague: 'Haia', 'The Hague': 'Haia', Copenhagen: 'Copenhague', Holland: 'Holanda',
  Russia: 'Rússia', Austria: 'Áustria', Hungary: 'Hungria', Switzerland: 'Suíça', Sweden: 'Suécia', Poland: 'Polônia',
  Scotland: 'Escócia', Ireland: 'Irlanda', France: 'França', Spain: 'Espanha', Italy: 'Itália', Belgium: 'Bélgica',
}
const NOMES = { Amateur: 'Amador' }
const PECAS = { Rook: 'a torre', Knight: 'o cavalo', Bishop: 'o bispo', Pawn: 'o peão' }

function nome(texto) {
  return texto
    .split(/,\s*/)
    .map((n) => (NOMES[n.trim()] ?? n.trim()).replace(/\s*\(Simultaneous\)/i, ' (simultânea)'))
    .join(' e ')
}

function local(texto) {
  if (!texto?.trim()) return {}
  const t = texto.trim()
  const ano = t.match(/(\d{4})$/)?.[1]
  const lugar = (ano ? t.slice(0, -4) : t).replace(/[,\s]+$/, '')
  return { local: lugar ? (LUGARES[lugar] ?? lugar) : undefined, ano: ano ? Number(ano) : undefined }
}

function vantagem(texto) {
  if (!texto) return undefined
  const DA = { Rook: 'da torre', Knight: 'do cavalo', Bishop: 'do bispo' }
  const frases = [...texto.matchAll(/(White|Black)'s (King|Queen)(?: (Rook|Knight|Bishop))?( Pawn)?/gi)].map((m) => {
    const cor = m[1] === 'White' ? 'as brancas' : 'as pretas'
    const ala = m[2] === 'King' ? 'do rei' : 'da dama'
    if (m[4]) return `${cor} jogam sem o peão ${m[3] ? `${DA[m[3]]} ${ala}` : ala}`
    if (!m[3]) return `${cor} jogam sem a dama`
    return `${cor} jogam sem ${PECAS[m[3]]} ${ala}`
  })
  const texto2 = frases.join(', e ')
  return texto2[0].toUpperCase() + texto2.slice(1)
}

const pasta = 'scripts/miniaturas/fontes'
const lidas = readdirSync(pasta)
  .filter((f) => f.endsWith('.txt'))
  .sort()
  .flatMap((f) => lerTranscricao(readFileSync(`${pasta}/${f}`, 'utf8')))
  .sort((a, b) => a.n - b.n)

const partidas = []
const problemas = []
for (const p of lidas) {
  const c = converterPartida(p)
  if (p.campos.FEN && !p.campos.VantagemPt) problemas.push(`#${p.n}: FEN sem VantagemPt`)
  if (c.erro || c.avisos.length) {
    problemas.push(`#${p.n}: ${[c.erro, ...c.avisos].filter(Boolean).join('; ')}`)
    continue
  }
  // Vence quem fez o último lance impresso (mate, abandono ou ganho decisivo).
  const primeira = c.fenInicial?.split(' ')[1] ?? 'w'
  const vencedor = (c.sans.length % 2 === 1) === (primeira === 'w') ? 'w' : 'b'
  const { local: lugar, ano } = local(p.campos.Local)
  partidas.push({
    n: p.n,
    brancas: nome(p.campos.Brancas),
    pretas: nome(p.campos.Pretas),
    ...(lugar ? { local: lugar } : {}),
    ...(ano ? { ano } : {}),
    ...(p.campos.Vantagem ? { vantagem: p.campos.VantagemPt || vantagem(p.campos.Vantagem), fen: c.fenInicial } : {}),
    lances: c.sans.join(' '),
    vencedor,
    mate: !!c.mate,
  })
}

const repetidos = partidas.filter((p, i) => partidas.findIndex((q) => q.n === p.n) !== i)
if (repetidos.length) problemas.push(`números repetidos: ${repetidos.map((p) => p.n).join(', ')}`)
if (problemas.length) {
  console.error(problemas.join('\n'))
  process.exit(1)
}
mkdirSync('data/miniaturas', { recursive: true })
writeFileSync(
  'data/miniaturas/chernev.json',
  JSON.stringify({ livro: { titulo: 'The 1000 Best Short Games of Chess', autor: 'Irving Chernev', ano: 1955 }, partidas }, null, 1) + '\n',
)
console.log(`${partidas.length} partidas (#${partidas[0].n} a #${partidas.at(-1).n}) em data/miniaturas/chernev.json`)
