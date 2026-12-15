<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, provide, reactive, ref, shallowRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import Avaliacao from '../components/Avaliacao.vue'
import AvisosDoLance from '../components/AvisosDoLance.vue'
import AnaliseAoVivo from '../components/AnaliseAoVivo.vue'
import AvisoXeque from '../components/AvisoXeque.vue'
import CartaoDica from '../components/CartaoDica.vue'
import ExploradorLichess from '../components/ExploradorLichess.vue'
import MinhaNota from '../components/MinhaNota.vue'
import PlanoMeioJogo from '../components/PlanoMeioJogo.vue'
import LegendaQualidade from '../components/LegendaQualidade.vue'
import SeloQualidade from '../components/SeloQualidade.vue'
import { marcasDoCapitulo, qualidadeDoMotor } from '../lib/qualidade'
import { chaveDaNota } from '../lib/anotacoes'
import HistoricoLances from '../components/HistoricoLances.vue'
import LinhaMotor from '../components/LinhaMotor.vue'
import TaticasDoTabuleiro from '../components/TaticasDoTabuleiro.vue'
import RamoLances from '../components/RamoLances.vue'
import Tabuleiro, { type Forma } from '../components/Tabuleiro.vue'
import { CONTEXTO_ARVORE } from '../components/arvoreContexto'
import { percorrer, type Aresta } from '../lib/arvore'
import { buscarCapitulo } from '../lib/capitulos'
import { corDoCapitulo, descreverUnidade } from '../lib/escopo'
import { deveResponder, escolherResposta } from '../lib/estudo'
import { FORA_DO_REPERTORIO, lanceInferior, melhoriaDoMotor, mesmoLance, type LanceInferior } from '../lib/recomendacao'
import { fmtLance, fmtSan, fmtTexto } from '../lib/formato'
import { Chess } from 'chess.js'
import { casasDoLance } from '../lib/lances'
import { carregarMotor, type DadosMotor } from '../lib/motor'
import { compartilharPosicao, copiarTexto, linkDaPosicao, podeCompartilhar } from '../lib/compartilharPosicao'
import { aproveitamento, indiceDePosicoes } from '../lib/partidasRepertorio'
import { progresso } from '../lib/progresso'
import { tocar } from '../lib/som'
import { oportunidadeDaPosicao, xequeDaPosicao } from '../lib/taticas'

const route = useRoute()
const capitulo = buscarCapitulo(route.params.cap as string)!
const { arvore } = capitulo
const idsColunas = new Set(capitulo.capitulo.linhas.map((linha) => linha.id))

const mostrarNotas = ref(true)
/** Abertura treinada de pretas começa com as pretas embaixo (é o seu lado quando o adversário joga sozinho). */
const orientacao = ref<'white' | 'black'>(corDoCapitulo(capitulo, progresso.corPorCapitulo) === 'b' ? 'black' : 'white')
const caminho = ref<Aresta[]>([])
const abertos = reactive(new Set<string>())
const tabuleiro = ref<InstanceType<typeof Tabuleiro>>()
const listaLances = ref<HTMLElement>()

const chave = (sequencia: Aresta[]) => sequencia.map((aresta) => aresta.san).join(' ')

/** Lances jogados depois de sair do livro (o tabuleiro aceita qualquer lance legal). */
interface LanceFora {
  san: string
  from: string
  to: string
  fen: string
}
const fora = ref<LanceFora[]>([])

function saidas(no: string): Aresta[] {
  const todas = arvore.nos.get(no)!.saidas
  if (mostrarNotas.value) return todas
  return todas.filter((aresta) => aresta.linhas.some((id) => idsColunas.has(id)))
}

function selecionar(novo: Aresta[]) {
  fora.value = []
  caminho.value = novo
  for (let i = 1; i <= novo.length; i++) abertos.add(chave(novo.slice(0, i)))
}

/** Linha mostrada no histórico: ao voltar, os lances seguintes continuam visíveis. */
const linhaVista = ref<Aresta[]>([])
watch(caminho, (novo) => {
  const prefixo = chave(linhaVista.value.slice(0, novo.length)) === chave(novo)
  if (!prefixo) linhaVista.value = novo
})

const ehPrefixoDoAtual = (sequencia: Aresta[]) => chave(caminho.value.slice(0, sequencia.length)) === chave(sequencia)

provide(CONTEXTO_ARVORE, {
  arvore,
  saidas,
  ehAtual: (sequencia) => chave(sequencia) === chave(caminho.value),
  estaAberto: (sequencia) => abertos.has(chave(sequencia)),
  alternar(sequencia) {
    const id = chave(sequencia)
    if (!abertos.has(id)) {
      abertos.add(id)
      return
    }
    abertos.delete(id)
    // Recolher o ramo da posição atual volta a posição para antes dele.
    if (ehPrefixoDoAtual(sequencia)) {
      fora.value = []
      caminho.value = sequencia.slice(0, -1)
    }
  },
  selecionar,
})

/** Plano de meio-jogo de cada posição em que termina uma coluna ou nota que tem plano. */
const planosNoFim = new Map<string, { brancas: string; pretas: string }>()
{
  const planos = new Map(
    [...capitulo.capitulo.linhas, ...(capitulo.capitulo.notas ?? [])].flatMap((u) => (u.plano ? [[u.id, u.plano] as const] : [])),
  )
  for (const unidade of capitulo.unidades) {
    const plano = planos.get(unidade.id)
    const fim = plano && percorrer(arvore, unidade.lances.map((l) => l.san))?.at(-1)?.para
    // Colunas primeiro (vêm antes nas unidades): numa transposição, vale o plano da coluna.
    if (fim && !planosNoFim.has(fim)) planosNoFim.set(fim, plano)
  }
}

const noAtual = computed(() => caminho.value.at(-1)?.para ?? arvore.raiz)
const foraDoLivro = computed(() => fora.value.length > 0)
/** Lances até a posição mostrada (livro + fora do livro), para Analisar ou Jogar daqui. */
const lancesAteAqui = computed(() => [...caminho.value.map((a) => a.san), ...fora.value.map((l) => l.san)].join(' '))
/** Com que cor jogar daqui: a treinada nesta abertura, ou o lado do tabuleiro quando treina as duas. */
const corDaqui = computed(() => {
  const cor = corDoCapitulo(capitulo, progresso.corPorCapitulo)
  return cor === 'ambas' ? (orientacao.value === 'black' ? 'b' : 'w') : cor
})
const fen = computed(() => fora.value.at(-1)?.fen ?? arvore.nos.get(noAtual.value)!.fen)
/** Último lance do livro; fora do livro, as dicas e notas dele deixam de valer. */
const ultima = computed(() => (foraDoLivro.value ? undefined : caminho.value.at(-1)))
const ultimoLance = computed<[string, string] | null>(() => {
  const lance = fora.value.at(-1) ?? caminho.value.at(-1)
  return lance ? [lance.from, lance.to] : null
})
const continuacoes = computed(() => (foraDoLivro.value ? [] : saidas(noAtual.value)))
/** O lance do livro mais estudado nesta posição (o que aparece em mais linhas e notas). */
const principal = computed(() =>
  continuacoes.value.reduce<Aresta | null>((melhor, a) => (!melhor || a.linhas.length > melhor.linhas.length ? a : melhor), null),
)
const plyAtual = computed(() => caminho.value.length + fora.value.length)

const formasTatica = ref<Forma[]>([])

/** Seta para cada lance do livro, mais larga quanto mais linhas passam por ele. */
const setas = computed<Forma[]>(() => {
  const maior = Math.max(1, ...continuacoes.value.map((aresta) => aresta.linhas.length))
  const doLivro: Forma[] = [...formasTatica.value, ...(escondido.value ? [] : continuacoes.value).map((aresta): Forma => ({
    de: aresta.from,
    para: aresta.to,
    cor: 'green',
    largura: 3 + 11 * (aresta.linhas.length / maior),
  }))]
  const melhor = progresso.config.motorAoVivo ? melhorAoVivo.value : analise.value?.lance
  const sugestao = !escondido.value && melhor && casasDoLance(fen.value, melhor)
  if (sugestao && !continuacoes.value.some((aresta) => aresta.san === melhor)) {
    doLivro.push({ de: sugestao.from, para: sugestao.to, cor: 'blue' })
  }
  const casasMelhoria = !escondido.value && melhoriaAqui.value && casasDoLance(fen.value, melhoriaAqui.value.melhor)
  if (casasMelhoria && !doLivro.some((f) => f.cor === 'blue' && f.de === casasMelhoria.from && f.para === casasMelhoria.to)) {
    doLivro.push({ de: casasMelhoria.from, para: casasMelhoria.to, cor: 'blue' })
  }
  const ameaca = ultima.value?.ameaca
  if (ameaca) doLivro.push({ de: ameaca.from, para: ameaca.to, cor: 'red' })
  for (const de of xeque.value?.atacantes ?? []) doLivro.push({ de, para: xeque.value!.rei, cor: 'red' })
  return doLivro
})

const xeque = computed(() => xequeDaPosicao(fen.value, ultimoLance.value))

const dadosMotor = shallowRef<DadosMotor | null>(null)
carregarMotor(capitulo.capitulo.id).then((dados) => (dadosMotor.value = dados))
const oportunidade = computed(() =>
  oportunidadeDaPosicao(fen.value, foraDoLivro.value ? undefined : dadosMotor.value?.posicoes[noAtual.value]),
)

/** Histórico: fora do livro, o caminho do livro seguido dos lances novos. */
const lancesDoHistorico = computed(() =>
  foraDoLivro.value
    ? [...caminho.value.map((a) => a.san), ...fora.value.map((l) => l.san)]
    : linhaVista.value.map((a) => a.san),
)
function irNoHistorico(ply: number) {
  if (foraDoLivro.value && ply > caminho.value.length) fora.value = fora.value.slice(0, ply - caminho.value.length)
  else selecionar((foraDoLivro.value ? caminho.value : linhaVista.value).slice(0, ply))
}
const analise = computed(() =>
  progresso.config.mostrarMotor && !foraDoLivro.value ? (dadosMotor.value?.posicoes[noAtual.value] ?? null) : null,
)
/** Melhor lance da análise ao vivo, para a seta azul. */
const melhorAoVivo = ref<string | null>(null)
const avaliacaoAoVivo = ref<number | null>(null)
/** Barra de chance: análise pré-calculada no livro; fora dele, a do Stockfish ao vivo (se ligado). */
const avaliacaoDaBarra = computed(() => {
  if (!foraDoLivro.value) {
    const pre = dadosMotor.value?.posicoes[noAtual.value]?.cp
    if (pre !== undefined) return pre
  }
  return progresso.config.motorAoVivo ? avaliacaoAoVivo.value : null
})

/** Com uma única linha ativa, mostra a ideia geral dela. */
const unidadeAtiva = computed(() => {
  const linhas = ultima.value?.linhas
  return linhas?.length === 1 ? descreverUnidade(capitulo, linhas[0]) : null
})

function avancar() {
  const proxima = continuacoes.value[0]
  if (proxima) selecionar([...caminho.value, proxima])
}

function voltar() {
  if (foraDoLivro.value) fora.value = fora.value.slice(0, -1)
  else caminho.value = caminho.value.slice(0, -1)
}

// Marca do MCO e opinião do Stockfish sobre cada lance do livro.
const marcas = marcasDoCapitulo(capitulo)
const marcaDe = (aresta: Aresta) => marcas.get(aresta.id) ?? null
const motorDe = (aresta: Aresta) => qualidadeDoMotor(aresta, dadosMotor.value?.posicoes)

// Melhoria do Stockfish: na vez do seu lado (o de baixo), quando todos os lances do livro perdem chance
// pela análise guardada e o Stockfish prefere outro lance. Desliga com "Melhorias do Stockfish".
const meuLado = computed(() => (orientacao.value === 'white' ? 'w' : 'b'))
function melhoriaEm(no: string) {
  const posicoes = dadosMotor.value?.posicoes
  if (!progresso.config.melhoriasStockfish || !posicoes || arvore.nos.get(no)?.fen.split(' ')[1] !== meuLado.value) return null
  return melhoriaDoMotor(saidas(no), posicoes[no]?.lance, (aresta) => motorDe(aresta)?.perda ?? null)
}
/** Na posição atual (ainda no livro). */
const melhoriaAqui = computed(() => (foraDoLivro.value ? null : melhoriaEm(noAtual.value)))
/** O último lance, do livro, tinha uma melhoria. */
const melhoriaAnterior = computed(() => (ultima.value ? melhoriaEm(ultima.value.de) : null))
/** A pessoa saiu do livro justamente pela melhoria. */
const melhoriaJogada = computed(() => {
  if (fora.value.length !== 1) return null
  const m = melhoriaEm(noAtual.value)
  return m && mesmoLance(m.melhor, fora.value[0].san) ? m : null
})
function verMelhoria() {
  const m = melhoriaAnterior.value
  if (!m) return
  caminho.value = caminho.value.slice(0, -1)
  jogarFora(m.melhor)
}

const avisoCompartilhar = ref('')
const temCompartilhar = podeCompartilhar()
function dadosDoLink() {
  const sans = [...caminho.value.map((a) => a.san), ...fora.value.map((l) => l.san)]
  const link = linkDaPosicao(`${location.origin}${location.pathname}`, capitulo.capitulo.id, sans)
  const titulo = sans.length ? `${capitulo.capitulo.nome}: ${sans.map((san, i) => fmtLance(i + 1, san)).join(' ')}` : capitulo.capitulo.nome
  return { link, titulo }
}
function avisar(texto: string) {
  avisoCompartilhar.value = texto
  if (texto) setTimeout(() => (avisoCompartilhar.value = ''), 2500)
}
async function compartilhar() {
  const { link, titulo } = dadosDoLink()
  const resultado = await compartilharPosicao(titulo, link)
  avisar(resultado === 'copiado' ? 'Link copiado.' : resultado === 'falhou' ? 'Não deu para copiar o link.' : '')
}
async function copiarLink() {
  avisar((await copiarTexto(dadosDoLink().link)) ? '✓ Link copiado.' : 'Não deu para copiar o link.')
}

/** Volta à posição inicial para praticar a linha de novo do começo. */
function voltarAoInicio() {
  fora.value = []
  caminho.value = []
  responderSeForAVez()
}

function voltarAoLivro() {
  fora.value = []
}

/** Joga um lance fora do livro; promoção vira dama (o Explorar não tem escolha de peça). */
function jogarFora(lance: { from: string; to: string } | string): boolean {
  const jogo = new Chess(fen.value)
  try {
    const feito = typeof lance === 'string' ? jogo.move(lance) : jogo.move({ ...lance, promotion: 'q' })
    fora.value = [...fora.value, { san: feito.san, from: feito.from, to: feito.to, fen: jogo.fen() }]
    return true
  } catch {
    return false
  }
}

// Suas partidas importadas: o que foi jogado a partir desta posição (pela sequência de lances).
const indicePartidas = computed(() => indiceDePosicoes(Object.values(progresso.partidas.analisadas)))
const nasPartidas = computed(() => {
  const chave = [...caminho.value.map((aresta) => aresta.san), ...fora.value.map((lance) => lance.san)].join(' ')
  const doLivro = foraDoLivro.value ? [] : arvore.nos.get(noAtual.value)!.saidas
  return (indicePartidas.value.get(chave) ?? []).map((lance) => ({
    ...lance,
    aresta: doLivro.find((aresta) => aresta.san === lance.san),
  }))
})
const totalNasPartidas = computed(() => nasPartidas.value.reduce((soma, lance) => soma + lance.total, 0))

function jogarDasPartidas(lance: { san: string; aresta?: Aresta }) {
  if (lance.aresta) jogarDoLivro(lance.aresta)
  else jogarFora(lance.san)
}

// Modo Adivinhar: setas e lances do livro ficam escondidos até a pessoa tentar (ou pedir para ver).
const revelado = ref(false)
const errouAqui = ref(false)
/** Adivinhando com o seu lado: lance do livro, mas inferior (o tabuleiro volta para tentar de novo). */
const inferior = ref<(LanceInferior & { san: string }) | null>(null)
watch([noAtual, () => fora.value.length], () => {
  revelado.value = false
  errouAqui.value = false
  inferior.value = null
})

const contextoRecomendacao = {
  colunas: idsColunas,
  avaliacoes: new Map([...capitulo.capitulo.linhas, ...(capitulo.capitulo.notas ?? [])].map((l) => [l.id, l.avaliacao] as const)),
  marca: marcaDe,
  foraDoTreino: new Set((capitulo.capitulo.notas ?? []).filter((nota) => nota.foraDoTreino).map((nota) => nota.id)),
}
const NOME_DA_MARCA: Record<string, string> = { '?!': 'duvidoso', '?': 'um erro', '??': 'um erro grave' }
const textoInferior = computed(() => {
  const r = inferior.value
  if (!r) return ''
  const livro = capitulo.capitulo.livro ? 'o livro' : capitulo.capitulo.curso ? 'o curso' : 'o MCO'
  const melhores = r.melhores.map((a) => fmtLance(plyAtual.value + 1, a.san)).join(' ou ')
  if (r.motivo === FORA_DO_REPERTORIO) {
    return `${fmtLance(plyAtual.value + 1, r.san)} está n${livro}, mas não é o lance do repertório. Recomendado: ${melhores}. Tente de novo.`
  }
  const porque = NOME_DA_MARCA[r.motivo]
    ? `${livro} marca o lance como ${NOME_DA_MARCA[r.motivo]} (${r.motivo})`
    : `a avaliação d${livro} é ${r.motivo}, pior para você`
  return `${fmtLance(plyAtual.value + 1, r.san)} está no livro, mas é inferior: ${porque}. Recomendado: ${melhores}. Tente de novo.`
})
const escondido = computed(() => progresso.config.adivinhar && !revelado.value && continuacoes.value.length > 0)

function aoJogar(de: string, para: string) {
  const aresta = continuacoes.value.find((s) => s.from === de && s.to === para)
  const meuLado = orientacao.value === 'white' ? 'w' : 'b'
  const ruim = aresta && progresso.config.adivinhar && fen.value.split(' ')[1] === meuLado
    ? lanceInferior(aresta, continuacoes.value, contextoRecomendacao)
    : null
  if (aresta && ruim) {
    // Não é erro: o lance existe no livro, só não é o recomendado para o seu lado.
    inferior.value = { ...ruim, san: aresta.san }
    tabuleiro.value?.sincronizar()
  } else if (aresta) {
    if (progresso.config.adivinhar) tocar('certo')
    jogarDoLivro(aresta)
  } else if (progresso.config.adivinhar && melhoriaAqui.value && casasDoLance(fen.value, melhoriaAqui.value.melhor)?.from === de
    && casasDoLance(fen.value, melhoriaAqui.value.melhor)?.to === para) {
    // A melhoria do Stockfish também vale como acerto; sai do livro.
    tocar('certo')
    jogarFora(melhoriaAqui.value.melhor)
  } else if (progresso.config.adivinhar && continuacoes.value.length) {
    // Adivinhando, um lance fora do livro não sai do livro: volta e mostra as setas.
    tocar('errado')
    errouAqui.value = true
    revelado.value = true
    tabuleiro.value?.sincronizar()
  } else if (!jogarFora({ from: de, to: para })) tabuleiro.value?.sincronizar()
}

/** Toque numa linha do motor: segue o livro se o lance for dele, senão joga fora do livro. */
function jogarSan(san: string) {
  const aresta = continuacoes.value.find((s) => s.san === san)
  if (aresta) jogarDoLivro(aresta)
  else jogarFora(san)
}

// O outro lado responde sozinho (a mesma opção do Estudo): depois do seu lance do livro, um lance do livro
// do adversário é jogado após uma pausa curta. Seu lado é o de baixo do tabuleiro. Só o seu lance dispara
// a resposta; ◀ ▶, o histórico e a árvore não, para dar para navegar livremente.
const PAUSA_RESPOSTA = 450
let resposta: ReturnType<typeof setTimeout> | undefined

function jogarDoLivro(aresta: Aresta) {
  selecionar([...caminho.value, aresta])
  responderSeForAVez()
}

function responderSeForAVez() {
  clearTimeout(resposta)
  if (foraDoLivro.value) return
  const meuLado = orientacao.value === 'white' ? 'w' : 'b'
  if (!deveResponder(fen.value, meuLado, progresso.config.responderAdversario, continuacoes.value.length)) return
  const esperado = chave(caminho.value)
  resposta = setTimeout(() => {
    if (foraDoLivro.value || chave(caminho.value) !== esperado) return
    const escolhida = escolherResposta(continuacoes.value)
    if (escolhida) selecionar([...caminho.value, escolhida])
  }, PAUSA_RESPOSTA)
}

// Explorando de pretas, o primeiro lance das brancas sai sozinho (também ao girar o tabuleiro no início).
watch(orientacao, () => {
  if (!caminho.value.length && !foraDoLivro.value) responderSeForAVez()
})
onBeforeUnmount(() => clearTimeout(resposta))

function aoTeclar(evento: KeyboardEvent) {
  if (evento.key === 'ArrowLeft') voltar()
  if (evento.key === 'ArrowRight') avancar()
  if (evento.key === 'Home') voltarAoInicio()
}

onMounted(() => window.addEventListener('keydown', aoTeclar))
onBeforeUnmount(() => window.removeEventListener('keydown', aoTeclar))

// Mantém o lance atual visível dentro da lista, sem rolar a página inteira.
watch(caminho, async () => {
  await nextTick()
  const lista = listaLances.value
  const atual = lista?.querySelector<HTMLElement>('.lance.atual')
  if (!lista || !atual) return
  const limites = lista.getBoundingClientRect()
  const posicao = atual.getBoundingClientRect()
  if (posicao.top < limites.top) lista.scrollTop -= limites.top - posicao.top
  else if (posicao.bottom > limites.bottom) lista.scrollTop += posicao.bottom - limites.bottom
})

// Ao esconder as notas, volta a posição para o último lance que continua na árvore.
watch(mostrarNotas, () => {
  const visivel = caminho.value.findIndex(
    (aresta) => !saidas(aresta.de).includes(aresta),
  )
  if (visivel !== -1) {
    fora.value = []
    caminho.value = caminho.value.slice(0, visivel)
  }
})

// Permite abrir direto uma posição, como os lances mais errados da tela inicial.
// Os lances que não são do livro (o desvio de uma partida importada) entram fora do livro.
const pedidos = String(route.query.c ?? '').split(' ').filter(Boolean)
let noLivro = pedidos.length
while (noLivro > 0 && !percorrer(arvore, pedidos.slice(0, noLivro))) noLivro--
const inicial = percorrer(arvore, pedidos.slice(0, noLivro))
if (inicial) selecionar(inicial)
for (const san of pedidos.slice(noLivro)) if (!jogarFora(san)) break
if (!caminho.value.length && !foraDoLivro.value) responderSeForAVez()
</script>

<template>
  <header class="cabecalho-movel so-celular">
    <RouterLink class="voltar" :to="{ name: 'abertura', params: { cap: capitulo.capitulo.id } }" aria-label="Voltar">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
    </RouterLink>
    <h1>{{ fmtTexto(capitulo.capitulo.nome) }}</h1>
  </header>

  <div class="tela">
    <div class="area-tabuleiro">
      <Tabuleiro
        ref="tabuleiro"
        :fen="fen"
        :orientacao="orientacao"
        :ultimo-lance="ultimoLance"
        :formas="setas"
        :avaliacao="avaliacaoDaBarra"
        jogavel
        @lance="aoJogar"
      />
    </div>

    <div class="painel">
      <div class="cabeca-painel so-computador">
        <RouterLink :to="{ name: 'abertura', params: { cap: capitulo.capitulo.id } }" class="trilha">‹ {{ fmtTexto(capitulo.capitulo.nome) }}</RouterLink>
        <h1 class="titulo-pagina">Explorar</h1>
      </div>

      <div class="navegar">
        <button type="button" class="botao" :disabled="!caminho.length && !foraDoLivro" aria-label="Voltar ao início" title="Voltar ao início" @click="voltarAoInicio">⏮</button>
        <button type="button" class="botao" :disabled="!caminho.length && !foraDoLivro" aria-label="Lance anterior" @click="voltar">◀</button>
        <button type="button" class="botao" :disabled="!continuacoes.length" aria-label="Próximo lance" @click="avancar">▶</button>
        <button type="button" class="botao" aria-label="Girar o tabuleiro" title="Girar o tabuleiro" @click="orientacao = orientacao === 'white' ? 'black' : 'white'">⇅</button>
      </div>

      <div class="controles">
        <label class="marcar">
          <input v-model="mostrarNotas" type="checkbox" />
          Notas
        </label>
        <label class="marcar" title="Esconde as setas e os lances do livro até você tentar jogar">
          <input v-model="progresso.config.adivinhar" type="checkbox" />
          Adivinhar
        </label>
        <label class="marcar" :title="`Depois do seu lance, o outro lado joga sozinho um lance do livro. ${orientacao === 'white' ? 'Você joga de brancas' : 'Você joga de pretas'}: gire o tabuleiro para trocar.`">
          <input v-model="progresso.config.responderAdversario" type="checkbox" @change="responderSeForAVez()" />
          Adversário joga sozinho
        </label>
        <label class="marcar" title="Avisa (seta azul) quando o Stockfish acha um lance melhor que o do livro para o seu lado. Desligue para ver só o livro.">
          <input v-model="progresso.config.melhoriasStockfish" type="checkbox" />
          Melhorias do Stockfish
        </label>
        <label class="marcar">
          <input v-model="progresso.config.motorAoVivo" type="checkbox" />
          Stockfish ao vivo
        </label>
      </div>

      <HistoricoLances :lances="lancesDoHistorico" :atual="plyAtual" clicavel @ir="irNoHistorico" />

      <CartaoDica
        v-if="foraDoLivro"
        tipo="nota"
        :lance="fmtLance(plyAtual, fora.at(-1)!.san)"
        :texto="(melhoriaJogada
          ? `Melhoria do Stockfish: o livro jogava ${fmtLance(plyAtual, melhoriaJogada.livro.san)}, que perde ${Math.round(melhoriaJogada.perda)} pontos de chance. `
          : '') + (progresso.config.motorAoVivo
          ? 'Fora do livro: o Stockfish avalia a posição logo abaixo.'
          : 'Fora do livro. Ligue “Stockfish ao vivo” para avaliar a posição.')"
      >
        <button type="button" class="botao voltar-livro" @click="voltarAoLivro">Voltar ao livro</button>
      </CartaoDica>
      <CartaoDica
        v-else-if="ultima"
        :lance="`${fmtLance(caminho.length, ultima.san)}${marcaDe(ultima) ?? ''}`"
        :texto="ultima.dica"
      />
      <CartaoDica v-else texto="Escolha um lance na lista, nas setas ou movendo a peça no tabuleiro." />
      <CartaoDica v-if="melhoriaAnterior && !foraDoLivro" tipo="nota">
        <strong>O Stockfish prefere {{ fmtLance(caminho.length, melhoriaAnterior.melhor) }}</strong>
        <p class="texto">
          Este lance do livro perde {{ Math.round(melhoriaAnterior.perda) }} pontos de chance pela análise do Stockfish.
        </p>
        <button type="button" class="botao voltar-livro" @click="verMelhoria">Jogar {{ fmtSan(melhoriaAnterior.melhor) }}</button>
      </CartaoDica>
      <CartaoDica v-if="melhoriaAqui && !escondido" tipo="nota">
        <strong>Melhoria do Stockfish: {{ fmtLance(plyAtual + 1, melhoriaAqui.melhor) }}</strong> (seta azul)
        <p class="texto">
          O livro joga {{ fmtLance(plyAtual + 1, melhoriaAqui.livro.san) }}, que perde {{ Math.round(melhoriaAqui.perda) }} pontos de
          chance. A melhoria sai do livro: depois dela, siga com o Stockfish ao vivo.
        </p>
      </CartaoDica>
      <PlanoMeioJogo v-if="!foraDoLivro" :plano="planosNoFim.get(noAtual)" />
      <SeloQualidade v-if="ultima" :marca="marcaDe(ultima)" :motor="motorDe(ultima)" :fonte="capitulo.capitulo.livro ? 'Livro' : capitulo.capitulo.curso ? 'Curso' : 'MCO'" />
      <MinhaNota
        v-if="ultima"
        :chave="chaveDaNota(capitulo.capitulo.id, ultima.id)"
        :lance="fmtLance(caminho.length, ultima.san)"
      />

      <div v-if="escondido || ((errouAqui || inferior) && progresso.config.adivinhar)" class="adivinhe">
        <p v-if="inferior">{{ textoInferior }}</p>
        <p v-else-if="errouAqui">Esse lance não é do livro aqui. Veja as setas verdes.</p>
        <p v-else>Qual é o lance do livro? Jogue no tabuleiro.</p>
        <button v-if="escondido" type="button" class="botao" @click="revelado = true">Mostrar lances</button>
      </div>
      <LinhaMotor v-if="!escondido" :analise="analise" :lances-do-livro="continuacoes.map((aresta) => aresta.san)" />
      <AnaliseAoVivo
        v-if="progresso.config.motorAoVivo"
        :fen="fen"
        @melhor="melhorAoVivo = $event"
        @avaliacao="avaliacaoAoVivo = $event"
        @jogar="jogarSan"
      />

      <AvisoXeque :xeque="xeque" />
      <AvisosDoLance :aresta="ultima" />

      <TaticasDoTabuleiro
        v-if="progresso.config.mostrarTaticas"
        :fen="fen"
        :oportunidade="oportunidade"
        :lances-do-livro="continuacoes.map((aresta) => aresta.san)"
        @formas="formasTatica = $event"
      />

      <CartaoDica v-for="selo in ultima?.selos ?? []" :key="selo.id" tipo="nota">
        <strong>Nota {{ selo.rotulo }}</strong>
        <template v-if="selo.avaliacao"> · <Avaliacao :valor="selo.avaliacao" /></template>
        <p v-if="selo.comentario" class="texto">{{ fmtTexto(selo.comentario) }}</p>
        <p v-if="selo.referencia" class="suave">{{ selo.referencia }}</p>
      </CartaoDica>

      <CartaoDica v-if="unidadeAtiva?.resumo && !ultima?.selos.length">
        <strong>{{ unidadeAtiva.titulo }}</strong>
        <template v-if="unidadeAtiva.avaliacao"> · <Avaliacao :valor="unidadeAtiva.avaliacao" /></template>
        <p class="texto">{{ fmtTexto(unidadeAtiva.resumo) }}</p>
        <p v-if="unidadeAtiva.referencia" class="suave">{{ unidadeAtiva.referencia }}</p>
      </CartaoDica>

      <section v-if="continuacoes.length && !escondido">
        <h2>Lances do livro nesta posição</h2>
        <div class="proximos">
          <button
            v-for="aresta in continuacoes"
            :key="aresta.id"
            type="button"
            class="chip-lance"
            :class="{ livro: aresta === principal }"
            @click="jogarDoLivro(aresta)"
          >
            {{ fmtSan(aresta.san) }}<strong v-if="marcaDe(aresta)" class="marca-lance">{{ marcaDe(aresta) }}</strong>
            <small>{{ aresta.linhas.length }}</small>
          </button>
        </div>
      </section>

      <section v-if="nasPartidas.length && !escondido">
        <h2>Nas suas partidas</h2>
        <p class="apoio-partidas">
          {{ totalNasPartidas }} {{ totalNasPartidas === 1 ? 'partida passou' : 'partidas passaram' }} por aqui. Lances jogados em seguida:
        </p>
        <div class="proximos">
          <button
            v-for="lance in nasPartidas"
            :key="lance.san"
            type="button"
            class="chip-lance"
            :class="{ livro: lance.aresta }"
            :title="`${lance.total}× · ${lance.placar.vitorias} V, ${lance.placar.empates} E, ${lance.placar.derrotas} D${lance.aresta ? '' : ' · fora do livro'}`"
            @click="jogarDasPartidas(lance)"
          >
            {{ fmtSan(lance.san) }}
            <small>{{ lance.total }}× · {{ aproveitamento(lance.placar) }}%</small>
          </button>
        </div>
        <p class="apoio-partidas">Verde = lance do livro. A porcentagem é o seu aproveitamento nessas partidas.</p>
      </section>

      <LegendaQualidade />

      <ExploradorLichess
        v-show="!escondido"
        :fen="fen"
        :lances-do-livro="continuacoes.map((aresta) => aresta.san)"
        @jogar="jogarSan"
      />

      <div class="mais-acoes">
        <RouterLink
          class="botao fantasma"
          :to="{ name: 'analisar', query: { c: lancesAteAqui, cor: corDaqui, cap: capitulo.capitulo.id } }"
          title="Testar as continuações com o Stockfish"
        >Analisar daqui</RouterLink>
        <RouterLink
          class="botao fantasma"
          :to="{ name: 'jogar', query: { c: lancesAteAqui, cor: corDaqui, cap: capitulo.capitulo.id, treino: '1' } }"
          title="Jogar contra o computador no modo treino"
        >Jogar daqui</RouterLink>
        <RouterLink class="botao fantasma" :to="{ name: 'editor', query: { fen } }" title="Abrir esta posição no editor">Editar posição</RouterLink>
        <button type="button" class="botao fantasma" title="Copiar o link desta posição" @click="copiarLink">Copiar link</button>
        <button v-if="temCompartilhar" type="button" class="botao fantasma" title="Compartilhar o link desta posição" @click="compartilhar">Compartilhar</button>
        <span v-if="avisoCompartilhar" class="aviso-compartilhar" role="status">{{ avisoCompartilhar }}</span>
      </div>

      <section v-show="!escondido">
        <h2>Árvore</h2>
        <div ref="listaLances" class="lista">
          <RamoLances
            v-for="aresta in saidas(arvore.raiz)"
            :key="aresta.id"
            :inicio="aresta"
            :prefixo="[]"
          />
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.marca-lance {
  margin-left: 1px;
  font-weight: 700;
}
.aviso-compartilhar {
  color: var(--texto-suave);
  font-size: 14px;
}
.adivinhe {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  border-radius: var(--raio-md);
  background: var(--superficie-2);
}
.adivinhe p {
  margin: 0;
}
.apoio-partidas {
  margin: 0 0 0.5rem;
  color: var(--texto-suave);
  font-size: 14px;
}
.proximos + .apoio-partidas {
  margin: 0.5rem 0 0;
}
.cabeca-painel {
  display: grid;
  gap: var(--espaco-1);
}
.cabeca-painel .titulo-pagina {
  margin: 0;
}
.trilha {
  display: inline-flex;
  align-items: center;
  min-height: var(--alvo-toque);
  color: var(--destaque);
  font-size: 14px;
  text-decoration: none;
}
.navegar {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--espaco-2);
}
.navegar .botao {
  padding: 0;
  font-size: 18px;
}
.controles,
.mais-acoes {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--espaco-1) var(--espaco-4);
}
.mais-acoes {
  gap: var(--espaco-2);
  padding-top: var(--espaco-3);
  border-top: 1px solid var(--borda);
}
.marcar {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-height: 44px;
}
.voltar-livro {
  margin-top: 0.5rem;
}
.texto {
  margin: 0.25rem 0 0;
}
.suave {
  margin: 0.25rem 0 0;
  color: var(--texto-suave);
  font-size: 0.875rem;
}
h2 {
  margin: 0 0 0.5rem;
  font-size: 1rem;
}
.proximos {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
small {
  margin-left: 0.25rem;
  color: var(--texto-suave);
}
.lista {
  max-height: 24rem;
  overflow-y: auto;
  padding: 0.5rem;
  border: 1px solid var(--borda);
  border-radius: 8px;
}
@media (max-width: 799.98px) {
  .so-computador {
    display: none;
  }
}
@media (min-width: 800px) {
  .so-celular {
    display: none;
  }
}
</style>
