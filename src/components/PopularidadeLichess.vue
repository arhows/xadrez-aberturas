<script setup lang="ts">
import { computed, ref, shallowRef, watch } from 'vue'
import type { CapituloCarregado } from '../lib/capitulos'
import { buscarEstatisticas, ErroExplorador, FAIXAS_RATING } from '../lib/explorador'
import { fmtLance } from '../lib/formato'
import { conectarLichess, conexaoInvalida, conexaoLichess, erroConexaoLichess } from '../lib/lichessConta'
import { pontosDeSaida, popularidade, type Popularidade } from '../lib/popularidade'
import { progresso } from '../lib/progresso'

/**
 * Quais colunas do capítulo mais aparecem no lichess. Só consulta quando a pessoa pede
 * (uma consulta por posição de saída, uma de cada vez, como o lichess pede).
 */
const props = defineProps<{ capitulo: CapituloCarregado }>()

const config = progresso.config
const linhas = computed(() => props.capitulo.capitulo.linhas.filter((l) => !props.capitulo.desativadas.includes(l.id)))
const pontos = computed(() => pontosDeSaida(linhas.value))

const carregando = ref(false)
const erro = ref<string | null>(null)
const resultados = shallowRef<Popularidade[] | null>(null)
let pedido = 0

async function consultar() {
  const token = conexaoLichess.value?.token
  if (!token) return
  const meu = ++pedido
  carregando.value = true
  erro.value = null
  try {
    const lista: Popularidade[] = []
    // Em sequência: o lichess atende uma consulta por vez (as repetidas vêm do cache).
    for (const ponto of pontos.value) {
      const estatisticas = await buscarEstatisticas(ponto.fenAntes, config.fonteExplorador, token, config.ratingExplorador)
      if (meu !== pedido) return
      lista.push(popularidade(ponto, estatisticas))
    }
    resultados.value = lista
  } catch (falha) {
    if (meu !== pedido) return
    erro.value = falha instanceof Error ? falha.message : 'Não foi possível consultar o lichess.'
    if (falha instanceof ErroExplorador && falha.tipo === 'sem-login') conexaoInvalida()
  } finally {
    if (meu === pedido) carregando.value = false
  }
}

// Depois da primeira consulta, trocar a fonte ou o rating consulta de novo.
watch(
  () => [config.fonteExplorador, config.ratingExplorador],
  () => {
    if (resultados.value) void consultar()
  },
)

const ordenadas = computed(() => {
  if (!resultados.value) return []
  const maximo = Math.max(1, ...resultados.value.map((r) => r.partidas))
  return resultados.value
    .map((r) => {
      const linha = linhas.value.find((l) => l.id === r.linha)!
      const ponto = pontos.value.find((p) => p.linha === r.linha)!
      return { ...r, linha, ponto, largura: (r.partidas / maximo) * 100 }
    })
    .sort((a, b) => b.partidas - a.partidas)
})

/** Várias colunas se chamam só pelo lance ("9.Qd2"): aí o nome não se repete na tela. */
const mesmoNome = (nome: string, ply: number, san: string) => nome.replace(/\s/g, '') === fmtLance(ply, san).replace(/\s/g, '')
const nomeDaColuna = (coluna: number | null) => (coluna === null ? 'Bônus' : `Coluna ${coluna}`)
const numero = (n: number) =>
  n >= 1_000_000
    ? `${(n / 1_000_000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mi`
    : n >= 10_000
      ? `${Math.round(n / 1000)} mil`
      : n.toLocaleString('pt-BR')

async function conectar() {
  erro.value = null
  try {
    await conectarLichess()
  } catch (falha) {
    erro.value = falha instanceof Error ? falha.message : 'Não foi possível conectar.'
  }
}
</script>

<template>
  <details class="grupo popularidade">
    <summary>
      <span>Mais jogadas no lichess</span>
      <span class="suave">{{ linhas.length }} {{ linhas.length === 1 ? 'coluna' : 'colunas' }}</span>
    </summary>

    <div class="corpo">
      <p class="suave explicacao">
        Cada coluna é medida no lance em que ela se separa das outras: quantas partidas chegaram ali e escolheram
        esse lance. Ajuda a decidir o que estudar primeiro.
      </p>

      <div v-if="!conexaoLichess" class="conectar">
        <p>
          O explorador do lichess exige uma conta: conecte a sua (o app não pede nenhuma permissão, e a conexão fica
          só neste aparelho).
        </p>
        <p v-if="erroConexaoLichess" class="erro">{{ erroConexaoLichess }}</p>
        <button type="button" class="botao primario" @click="conectar">Conectar ao lichess</button>
      </div>

      <template v-else>
        <div class="filtros">
          <select v-model="config.fonteExplorador" aria-label="Partidas de quem">
            <option value="lichess">Partidas do lichess</option>
            <option value="masters">Partidas de mestres</option>
          </select>
          <select v-if="config.fonteExplorador === 'lichess'" v-model.number="config.ratingExplorador" aria-label="Rating">
            <option v-for="faixa in FAIXAS_RATING" :key="faixa" :value="faixa">perto de {{ faixa || 'iniciante' }}</option>
          </select>
          <button v-if="!resultados" type="button" class="botao primario" :disabled="carregando" @click="consultar">
            {{ carregando ? 'Consultando…' : 'Consultar' }}
          </button>
        </div>

        <p v-if="erro" class="erro">{{ erro }}</p>

        <ol v-if="ordenadas.length" class="ranking" :class="{ desatualizada: carregando }">
          <li v-for="(item, i) in ordenadas" :key="item.linha.id">
            <RouterLink class="item" :to="{ name: 'estudo', params: { cap: capitulo.capitulo.id, linha: item.linha.id } }">
              <span class="cabeca">
                <strong>{{ nomeDaColuna(item.linha.coluna) }}</strong>
                <span class="lance">{{ fmtLance(item.ponto.ply, item.ponto.san) }}</span>
                <span v-if="i === 0 && item.partidas > 0" class="selo">MAIS JOGADA</span>
              </span>
              <span v-if="!mesmoNome(item.linha.nome, item.ponto.ply, item.ponto.san)" class="nome">{{ item.linha.nome }}</span>
              <span class="trilho" aria-hidden="true"><span :style="{ width: `${item.largura}%` }"></span></span>
              <span class="suave">
                <template v-if="item.partidas">{{ numero(item.partidas) }} {{ item.partidas === 1 ? 'partida' : 'partidas' }} · {{ item.parte }}% das partidas nesta posição</template>
                <template v-else>Quase ninguém joga este lance nesta posição</template>
                <template v-if="item.ponto.juntas.length"> · mesmo lance de outra coluna</template>
              </span>
            </RouterLink>
          </li>
        </ol>
      </template>
    </div>
  </details>
</template>

<style scoped>
summary {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 1rem;
  font-weight: 600;
  cursor: pointer;
}
summary .suave {
  font-weight: 400;
}
.corpo {
  display: grid;
  gap: var(--espaco-2);
  padding: 0 1rem 1rem;
}
.explicacao,
.conectar p {
  margin: 0;
}
.conectar {
  display: grid;
  gap: 0.5rem;
  font-size: 14px;
}
.filtros {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.filtros select {
  min-height: 40px;
  padding: 0 0.5rem;
  border: 1px solid var(--borda-controle);
  border-radius: var(--raio-md);
  background: var(--superficie);
  color: var(--texto);
  font: inherit;
  font-size: 14px;
}
.erro {
  margin: 0;
  color: var(--erro);
  font-size: 14px;
}
.suave {
  color: var(--texto-suave);
  font-size: 0.875rem;
}
.ranking {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ranking.desatualizada {
  opacity: 0.6;
}
.ranking li + li {
  border-top: 1px solid var(--borda);
}
.item {
  display: grid;
  gap: 0.25rem;
  padding: var(--espaco-2);
  border-radius: var(--raio-md);
  color: var(--texto);
  text-decoration: none;
}
.item:hover {
  background: var(--superficie-2);
}
.cabeca {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-2);
}
.lance {
  font-family: var(--font-mono, monospace);
  font-size: 0.875rem;
}
.selo {
  padding: 0 0.4rem;
  border-radius: 999px;
  background: var(--destaque-suave);
  color: var(--destaque);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}
.trilho {
  display: block;
  height: 6px;
  overflow: hidden;
  border-radius: 3px;
  background: var(--superficie-2);
}
.trilho span {
  display: block;
  height: 100%;
  border-radius: 3px;
  background: var(--destaque);
}
</style>
