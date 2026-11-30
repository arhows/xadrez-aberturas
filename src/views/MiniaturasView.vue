<script setup lang="ts">
import { computed, ref } from 'vue'
import { revisoesDeEstudo, separar } from '../lib/estudoPartidas'
import { lancesAntesDoFen } from '../lib/jogo'
import {
  miniaturasComoEstudos,
  obterMiniaturas,
  proximaMiniatura,
  subtituloDaMiniatura,
  tituloDaMiniatura,
  type Miniatura,
} from '../lib/miniaturas'
import { progresso } from '../lib/progresso'
import { useVolta } from '../lib/volta'

/** Miniaturas do Chernev: a lista em blocos de 50, a próxima partida e a revisão dos lances errados. */

const volta = useVolta('/praticar')
const partidas = obterMiniaturas()
const revisoes = computed(() => revisoesDeEstudo(progresso.cartoesMiniaturas, miniaturasComoEstudos()))
const feitas = computed(() => partidas.filter((p) => progresso.miniaturas[String(p.n)]).length)
const proxima = computed(() => proximaMiniatura(progresso.miniaturas))

type Filtro = 'todas' | 'fazer' | 'feitas'
const FILTROS: Record<Filtro, string> = { todas: 'Todas', fazer: 'A fazer', feitas: 'Feitas' }
const filtro = ref<Filtro>('todas')

const resultado = (p: Miniatura) => progresso.miniaturas[String(p.n)]
const blocos = computed(() => {
  const visiveis = partidas.filter((p) => filtro.value === 'todas' || (filtro.value === 'feitas') === !!resultado(p))
  const porBloco = new Map<number, Miniatura[]>()
  for (const p of visiveis) {
    const inicio = Math.floor((p.n - 1) / 50) * 50 + 1
    porBloco.set(inicio, [...(porBloco.get(inicio) ?? []), p])
  }
  return [...porBloco].map(([inicio, lista]) => ({ titulo: `${inicio}–${inicio + 49}`, partidas: lista }))
})

/** Números do livro que faltam na sequência (páginas ausentes do PDF usado na transcrição). */
const faltando = (() => {
  const ns = new Set(partidas.map((p) => p.n))
  const ultimo = partidas.at(-1)?.n ?? 0
  return Array.from({ length: ultimo }, (_, i) => i + 1).filter((n) => !ns.has(n))
})()
const faixas = (ns: number[]) =>
  ns
    .reduce<number[][]>((acc, n) => {
      const ult = acc.at(-1)
      if (ult && n === ult[1] + 1) ult[1] = n
      else acc.push([n, n])
      return acc
    }, [])
    .map(([a, b]) => (a === b ? `${a}` : `${a}–${b}`))
    .join(', ')

const lances = (p: Miniatura) => lancesAntesDoFen(p.fen) + Math.ceil(separar(p.lances).length / 2)
const lado = (p: Miniatura) => (p.vencedor === 'w' ? 'brancas' : 'pretas')
</script>

<template>
  <div class="pagina miniaturas">
    <RouterLink :to="volta.para" class="trilha">‹ {{ volta.nome }}</RouterLink>
    <h1 class="titulo-pagina">Miniaturas</h1>
    <p class="intro">
      As partidas curtas de <em>The 1000 Best Short Games of Chess</em>, de Irving Chernev, na numeração do livro,
      da mais curta para a mais longa. Você joga com o lado vencedor e tenta achar cada lance até o mate ou o
      golpe decisivo. Os lances que você errar voltam na revisão.
    </p>
    <p class="suave">
      {{ partidas.length }} partidas por enquanto (nº {{ partidas[0]?.n }} a {{ partidas.at(-1)?.n }}); as outras chegam
      aos poucos · {{ feitas }} feitas
    </p>
    <p v-if="faltando.length" class="suave">
      Faltam as partidas {{ faixas(faltando) }}: as páginas delas não estão no exemplar digitalizado usado aqui.
    </p>

    <section class="revisao" :class="{ vazia: !revisoes.length }">
      <div>
        <strong>Revisão de hoje</strong>
        <span class="suave">
          {{ revisoes.length ? `${revisoes.length} ${revisoes.length === 1 ? 'lance que você errou' : 'lances que você errou'}` : 'Nada para revisar hoje. Os lances errados voltam aqui.' }}
        </span>
      </div>
      <RouterLink v-if="revisoes.length" class="botao primario" :to="{ name: 'miniaturas-revisao' }">Revisar</RouterLink>
    </section>

    <section v-if="proxima" class="cartao seguir">
      <div>
        <strong>{{ feitas ? 'Continuar' : 'Começar' }}: nº {{ proxima.n }}</strong>
        <span class="suave">{{ tituloDaMiniatura(proxima) }} · {{ subtituloDaMiniatura(proxima) }}</span>
      </div>
      <RouterLink class="botao primario" :to="{ name: 'miniatura', params: { n: proxima.n } }">Jogar</RouterLink>
    </section>

    <div class="segmentado" role="tablist" aria-label="Mostrar">
      <button
        v-for="(rotulo, id) in FILTROS"
        :key="id"
        type="button"
        role="tab"
        :aria-selected="filtro === id"
        :aria-pressed="filtro === id"
        @click="filtro = id"
      >{{ rotulo }}</button>
    </div>

    <p v-if="!blocos.length" class="suave">Nenhuma partida aqui.</p>
    <section v-for="bloco in blocos" :key="bloco.titulo" class="bloco">
      <h2 class="titulo-secao">{{ bloco.titulo }}</h2>
      <ul class="lista">
        <li v-for="p in bloco.partidas" :key="p.n">
          <RouterLink class="linha-lista" :to="{ name: 'miniatura', params: { n: p.n } }">
            <span class="numero">{{ p.n }}</span>
            <span class="textos">
              <span class="nome">{{ tituloDaMiniatura(p) }}</span>
              <span class="meta">
                {{ subtituloDaMiniatura(p) }} · {{ lances(p) }} lances · você joga com as {{ lado(p) }}<template v-if="p.vantagem"> · com vantagem</template>
              </span>
            </span>
            <span v-if="resultado(p)" class="selo ok">✓ {{ resultado(p).acertos }}/{{ resultado(p).total }}</span>
          </RouterLink>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.miniaturas {
  display: grid;
  gap: var(--espaco-4);
  max-width: 720px;
}
h1,
h2,
.intro,
.suave {
  margin: 0;
}
.intro {
  line-height: 1.5;
}
.suave {
  color: var(--texto-suave);
  font-size: 14px;
}
.segmentado button {
  flex: 1;
}
.revisao,
.seguir {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
.revisao {
  padding: 1rem;
  border: 1px solid var(--aviso);
  border-radius: 12px;
}
.revisao.vazia {
  border-color: var(--borda);
}
.revisao div,
.seguir div {
  display: grid;
  min-width: 0;
}
.bloco {
  display: grid;
  gap: var(--espaco-2);
}
.lista {
  margin: 0;
  padding: 0;
  list-style: none;
}
.linha-lista {
  display: flex;
  align-items: center;
  gap: var(--espaco-3);
}
.numero {
  flex: none;
  min-width: 32px;
  height: 32px;
  padding: 0 4px;
  border-radius: 16px;
  background: var(--superficie-2);
  color: var(--texto-suave);
  font: 600 14px/32px var(--font-texto);
  text-align: center;
}
.textos {
  display: grid;
  flex: 1;
  min-width: 0;
}
.selo.ok {
  color: var(--ok);
}
</style>
