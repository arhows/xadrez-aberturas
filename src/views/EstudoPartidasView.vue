<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useVolta } from '../lib/volta'
import { estudosVisiveis, lerPgnDoEstudo, novoIdDeEstudo, revisoesDeEstudo, separar, type EstudoPartida, type LadoDoEstudo } from '../lib/estudoPartidas'
import { progresso } from '../lib/progresso'
import modelosSiciliana from '../../data/estudos/siciliana-pretas.json'
import partidasDoCurso from '../../data/estudos/curso-dragao.json'
import partidasDoLivro from '../../data/estudos/livro-londres.json'
import partidasDoColle from '../../data/estudos/livro-colle.json'

/** Estudo de partidas: a lista, a revisão dos lances errados e as formas de pôr uma partida nova. */

const volta = useVolta('/praticar')
const router = useRouter()

const estudos = computed(() => estudosVisiveis(progresso.estudos))
const revisoes = computed(() => revisoesDeEstudo(progresso.cartoesEstudos, progresso.estudos))

const NOME_DO_LADO: Record<LadoDoEstudo, string> = { w: 'brancas', b: 'pretas', ambos: 'os dois lados' }
const lancesCheios = (e: EstudoPartida) => Math.ceil(separar(e.lances).length / 2)

// ---------- Partidas modelo, partidas do curso e do livro ----------
type Modelo = (typeof modelosSiciliana)[number]
type PartidaDoCurso = (typeof partidasDoCurso)[number]
type PartidaDoLivro = (typeof partidasDoLivro)[number]
type PorCapitulo = PartidaDoCurso | PartidaDoLivro
type Pronta = Modelo | PorCapitulo
const tituloDoModelo = (m: Pronta) => `${m.brancas} × ${m.pretas}, ${m.evento}${'resultado' in m ? ` ${m.ano}` : ''}`
/** Lado a adivinhar: o da partida (livro do Londres) ou as pretas (Siciliana). */
const ladoDe = (m: Pronta): LadoDoEstudo => ('lado' in m ? (m.lado as LadoDoEstudo) : 'b')
/** O estudo já criado a partir da partida pronta (mesmos lances, adivinhando o mesmo lado). */
const estudoDoModelo = (m: Pronta) => estudos.value.find((e) => e.lances === m.lances && !e.fen && e.lado === ladoDe(m))
const faltam = computed(() => modelosSiciliana.filter((m) => !estudoDoModelo(m)))

/** Partidas agrupadas por capítulo, na ordem do curso ou do livro. */
function porCapitulo(partidas: PorCapitulo[]) {
  const grupos = new Map<string, { nome: string; partidas: PorCapitulo[] }>()
  for (const p of partidas) {
    const grupo = grupos.get(p.capitulo) ?? { nome: p.capituloNome, partidas: [] }
    grupo.partidas.push(p)
    grupos.set(p.capitulo, grupo)
  }
  return [...grupos.entries()].map(([id, g]) => ({ id, ...g }))
}
const colecoes = [
  {
    id: 'curso-dragao',
    titulo: 'Partidas do curso: Siciliana Dragão',
    descricao: `As ${partidasDoCurso.length} partidas citadas no curso, por capítulo: vitórias das pretas e empates. "Estudar" põe a partida na sua lista para adivinhar os lances das pretas.`,
    capitulos: porCapitulo(partidasDoCurso),
  },
  {
    id: 'livro-londres',
    titulo: 'Partidas do livro: The Agile London System',
    descricao: `As ${partidasDoLivro.length} partidas completas do livro, por capítulo. "Estudar" põe a partida na sua lista para adivinhar os lances de quem venceu; nos empates, os das brancas, que jogam o Londres.`,
    capitulos: porCapitulo(partidasDoLivro),
  },
  {
    id: 'livro-colle',
    titulo: 'Partidas do livro: Ten ways to play with the Colle System',
    descricao: `As ${partidasDoColle.length} partidas que o livro dá inteiras, por capítulo, todas vencidas pelas brancas. "Estudar" põe a partida na sua lista para adivinhar os lances das brancas, que jogam o Colle.`,
    capitulos: porCapitulo(partidasDoColle),
  },
]
const faltamNoCapitulo = (partidas: PorCapitulo[]) => partidas.filter((p) => !estudoDoModelo(p))
function estudarTodasDoCapitulo(partidas: PorCapitulo[]) {
  for (const p of faltamNoCapitulo(partidas)) criarDoModelo(p)
}
const lancesDe = (m: Pronta) => Math.ceil(m.lances.split(' ').length / 2)

function criarDoModelo(m: Pronta): string {
  const agora = new Date().toISOString()
  const id = novoIdDeEstudo()
  progresso.estudos[id] = { id, nome: tituloDoModelo(m), lances: m.lances, lado: ladoDe(m), criado: agora, atualizado: agora }
  return id
}
function estudarModelo(m: Pronta) {
  const id = estudoDoModelo(m)?.id ?? criarDoModelo(m)
  void router.push({ name: 'estudo-partida', params: { id } })
}
function estudarTodas() {
  for (const m of faltam.value) criarDoModelo(m)
}

// ---------- Colar PGN ----------
const colando = ref(false)
const textoPgn = ref('')
const nomePgn = ref('')
const ladoPgn = ref<LadoDoEstudo>('w')
const videoPgn = ref('')
const erroPgn = ref('')

/** Nome sugerido pelos cabeçalhos: "Brancas × Pretas, ano". */
function nomeDosCabecalhos(lido: NonNullable<ReturnType<typeof lerPgnDoEstudo>>): string {
  const ano = lido.data?.slice(0, 4)
  const jogadores = lido.brancas && lido.pretas ? `${lido.brancas} × ${lido.pretas}` : lido.evento
  return [jogadores, ano && /^\d{4}$/.test(ano) ? ano : ''].filter(Boolean).join(', ')
}

function salvarPgn() {
  erroPgn.value = ''
  const lido = lerPgnDoEstudo(textoPgn.value)
  if (!lido) {
    erroPgn.value = 'Não foi possível ler os lances. Confira se o texto é um PGN de uma partida só, sem variantes.'
    return
  }
  const nome = nomePgn.value.trim() || nomeDosCabecalhos(lido) || 'Partida sem nome'
  const agora = new Date().toISOString()
  const id = novoIdDeEstudo()
  progresso.estudos[id] = {
    id,
    nome,
    lances: lido.lances,
    ...(lido.fen ? { fen: lido.fen } : {}),
    lado: ladoPgn.value,
    ...(videoPgn.value.trim() ? { video: videoPgn.value.trim() } : {}),
    criado: agora,
    atualizado: agora,
  }
  void router.push({ name: 'estudo-partida', params: { id } })
}
</script>

<template>
  <div class="pagina">
    <RouterLink :to="volta.para" class="trilha">‹ {{ volta.nome }}</RouterLink>
    <h1>Estudo de partidas</h1>
    <p class="suave intro">
      Partidas que você reproduziu (de um vídeo, de um livro) para rever e adivinhar os lances. Os lances que você errar voltam
      na revisão, com o tempo.
    </p>

    <section class="revisao" :class="{ vazia: !revisoes.length }">
      <div>
        <strong>Revisão de hoje</strong>
        <span class="suave">
          {{ revisoes.length ? `${revisoes.length} ${revisoes.length === 1 ? 'lance que você errou' : 'lances que você errou'}` : 'Nada para revisar hoje. Os lances errados no Adivinhar voltam aqui.' }}
        </span>
      </div>
      <RouterLink v-if="revisoes.length" class="botao primario" :to="{ name: 'estudo-revisao' }">Revisar</RouterLink>
    </section>

    <section class="cartao nova">
      <strong>Partida nova</strong>
      <span class="suave">Reproduza os lances no tabuleiro de análise e toque em "Salvar para treinar", ou cole o PGN.</span>
      <div class="acoes">
        <RouterLink class="botao primario" :to="{ name: 'analisar' }">Reproduzir no tabuleiro</RouterLink>
        <RouterLink class="botao" :to="{ name: 'editor' }">Começar de uma posição</RouterLink>
        <button type="button" class="botao" :aria-expanded="colando" @click="colando = !colando">Colar PGN</button>
      </div>
      <form v-if="colando" class="formulario" @submit.prevent="salvarPgn">
        <label class="campo">
          <span>PGN da partida</span>
          <textarea id="estudo-pgn" v-model="textoPgn" rows="6" placeholder='[White "Capablanca"] [Black "Marshall"] 1. e4 e5 2. Nf3 ...' required></textarea>
        </label>
        <label class="campo">
          <span>Nome (opcional)</span>
          <input id="estudo-pgn-nome" v-model="nomePgn" type="text" maxlength="120" placeholder="Sem nome, vale o dos cabeçalhos do PGN" />
        </label>
        <label class="campo">
          <span>Lado para adivinhar</span>
          <select id="estudo-pgn-lado" v-model="ladoPgn">
            <option value="w">Brancas</option>
            <option value="b">Pretas</option>
            <option value="ambos">Os dois</option>
          </select>
        </label>
        <label class="campo">
          <span>Link do vídeo (opcional)</span>
          <input id="estudo-pgn-video" v-model="videoPgn" type="url" placeholder="https://www.youtube.com/..." />
        </label>
        <p v-if="erroPgn" class="erro" role="alert">{{ erroPgn }}</p>
        <div class="acoes">
          <button type="submit" class="botao primario">Salvar</button>
          <button type="button" class="botao fantasma" @click="colando = false">Cancelar</button>
        </div>
      </form>
    </section>

    <section class="cartao nova">
      <strong>Partidas modelo: Siciliana pelas pretas</strong>
      <span class="suave">
        Dez vitórias das pretas em partidas clássicas de jogadores de elite, uma por variante. "Estudar" põe a partida na sua
        lista para adivinhar os lances das pretas.
      </span>
      <ul class="lista modelos">
        <li v-for="m in modelosSiciliana" :key="m.id">
          <div>
            <strong class="titulo-item">{{ m.brancas }} × {{ m.pretas }}, {{ m.evento }}</strong>
            <span class="suave">{{ m.variante }} · {{ lancesDe(m) }} lances</span>
          </div>
          <button type="button" class="botao" @click="estudarModelo(m)">{{ estudoDoModelo(m) ? 'Abrir' : 'Estudar' }}</button>
        </li>
      </ul>
      <div v-if="faltam.length > 1" class="acoes">
        <button type="button" class="botao fantasma" @click="estudarTodas">Pôr todas na minha lista</button>
      </div>
    </section>

    <section v-for="colecao in colecoes" :key="colecao.id" class="cartao nova">
      <strong>{{ colecao.titulo }}</strong>
      <span class="suave">{{ colecao.descricao }}</span>
      <details v-for="c in colecao.capitulos" :key="c.id" class="capitulo">
        <summary>
          <span>{{ c.nome }}</span>
          <span class="suave">{{ c.partidas.length }} partidas</span>
        </summary>
        <ul class="lista modelos">
          <li v-for="p in c.partidas" :key="p.id">
            <div>
              <strong class="titulo-item">{{ p.brancas }} × {{ p.pretas }}, {{ p.evento }} {{ p.ano }}</strong>
              <span class="suave">{{ p.variante }} · {{ p.resultado }} · {{ lancesDe(p) }} lances</span>
            </div>
            <button type="button" class="botao" @click="estudarModelo(p)">{{ estudoDoModelo(p) ? 'Abrir' : 'Estudar' }}</button>
          </li>
        </ul>
        <div v-if="faltamNoCapitulo(c.partidas).length > 1" class="acoes">
          <button type="button" class="botao fantasma" @click="estudarTodasDoCapitulo(c.partidas)">Pôr as deste capítulo na minha lista</button>
        </div>
      </details>
    </section>

    <ul v-if="estudos.length" class="lista">
      <li v-for="e in estudos" :key="e.id">
        <div>
          <strong class="titulo-item">{{ e.nome }}</strong>
          <span class="suave">
            {{ lancesCheios(e) }} lances · adivinhar {{ NOME_DO_LADO[e.lado] }}
            <template v-if="e.melhor"> · melhor: {{ e.melhor.acertos }} de {{ e.melhor.total }}</template>
          </span>
        </div>
        <RouterLink class="botao" :to="{ name: 'estudo-partida', params: { id: e.id } }">Abrir</RouterLink>
      </li>
    </ul>
    <p v-else class="suave">Nenhuma partida ainda.</p>
  </div>
</template>

<style scoped>
.trilha {
  display: inline-flex;
  align-items: center;
  min-height: var(--alvo-toque);
  color: var(--destaque);
  font-size: 14px;
  text-decoration: none;
}
h1 {
  margin: 0 0 0.5rem;
}
.intro {
  margin: 0 0 1.25rem;
}
.suave {
  color: var(--texto-suave);
  font-size: 0.875rem;
}
.revisao {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;
  padding: 1rem;
  border: 1px solid var(--aviso);
  border-radius: 12px;
}
.revisao.vazia {
  border-color: var(--borda);
}
.revisao div,
.lista li div {
  display: grid;
  min-width: 0;
}
.nova,
.formulario {
  display: grid;
  gap: var(--espaco-2);
}
.nova {
  margin-bottom: 1.25rem;
}
.formulario {
  margin-top: var(--espaco-2);
}
.acoes {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espaco-2);
}
.erro {
  margin: 0;
  color: var(--erro);
}
.lista {
  margin: 0;
  padding: 0;
  list-style: none;
  border: 1px solid var(--borda);
  border-radius: 12px;
  background: var(--superficie);
  overflow: hidden;
}
.lista li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1rem;
}
.lista li + li {
  border-top: 1px solid var(--borda);
}
.capitulo {
  display: grid;
  gap: var(--espaco-2);
}
.capitulo summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  min-height: var(--alvo-toque);
  cursor: pointer;
}
.capitulo .acoes {
  margin-top: var(--espaco-2);
}
</style>
