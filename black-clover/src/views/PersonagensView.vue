<script setup>
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { usePersonagensStore } from '@/stores/personagens'
import { coresReino } from '@/stores/hierarquia'
import TituloPagina from '@/components/TituloPagina.vue'
import CardPadrao from '@/components/CardPadrao.vue'
import BotaoFiltro from '@/components/BotaoFiltro.vue'

const personagensStore = usePersonagensStore()
const { personagens, totalFavoritos } = storeToRefs(personagensStore)
const { ehFavorito, alternarFavorito, limparFavoritos } = personagensStore

const opcoesReino = ['Todos', 'Clover', 'Diamond', 'Heart', 'Spade']

const busca = ref('')
const reinoSelecionado = ref('Todos')
const apenasFavoritos = ref(false)

// Remove acentos e deixa minúsculo para a busca ignorar diferenças de escrita
function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

const personagensFiltrados = computed(() => {
  const termo = normalizar(busca.value.trim())

  return personagens.value.filter((personagem) => {
    if (reinoSelecionado.value !== 'Todos' && personagem.reino !== reinoSelecionado.value) {
      return false
    }
    if (apenasFavoritos.value && !ehFavorito(personagem.nome)) {
      return false
    }
    if (!termo) return true

    const texto = normalizar(`${personagem.nome} ${personagem.grupo} ${personagem.especialidade}`)
    return texto.includes(termo)
  })
})
</script>

<template>
  <main>
    <TituloPagina>Personagens</TituloPagina>

    <section class="bloco-conteudo largo painel-filtros">
      <input
        v-model="busca"
        type="search"
        class="campo-busca"
        placeholder="Buscar por nome, esquadrão ou magia..."
        aria-label="Buscar personagem"
      />

      <div class="filtros">
        <BotaoFiltro
          v-for="opcao in opcoesReino"
          :key="opcao"
          :ativo="reinoSelecionado === opcao"
          :cor="opcao === 'Todos' ? '#555' : coresReino[opcao]"
          @click="reinoSelecionado = opcao"
        >
          {{ opcao }}
        </BotaoFiltro>

        <BotaoFiltro
          class="filtro-favoritos"
          cor="#b8901a"
          :ativo="apenasFavoritos"
          @click="apenasFavoritos = !apenasFavoritos"
        >
          ★ Favoritos ({{ totalFavoritos }})
        </BotaoFiltro>
      </div>

      <p class="resumo">
        <span>
          Mostrando {{ personagensFiltrados.length }} de {{ personagens.length }} personagens
        </span>
        <button v-if="totalFavoritos > 0" type="button" class="limpar" @click="limparFavoritos">
          Limpar favoritos
        </button>
      </p>
    </section>

    <section class="area-cards">
      <p v-if="personagensFiltrados.length === 0" class="vazio">
        Nenhum personagem encontrado com esses filtros.
      </p>

      <div v-else class="grade-cards grade-personagens">
        <CardPadrao
          v-for="personagem in personagensFiltrados"
          :key="personagem.nome"
          :titulo="personagem.nome"
          :rotulo="personagem.grupo"
          :subtitulo="personagem.especialidade"
          :descricao="personagem.descricao"
          :imagem="`/imgs/personagens/${personagem.reino}/${personagem.imagem}`"
          :cor="coresReino[personagem.reino]"
        >
          <template #sobre-imagem>
            <span class="selo-reino" :style="{ background: coresReino[personagem.reino] }">
              {{ personagem.reino }}
            </span>
            <button
              type="button"
              class="botao-favorito"
              :class="{ marcado: ehFavorito(personagem.nome) }"
              :aria-pressed="ehFavorito(personagem.nome)"
              :aria-label="
                ehFavorito(personagem.nome)
                  ? `Remover ${personagem.nome} dos favoritos`
                  : `Adicionar ${personagem.nome} aos favoritos`
              "
              @click="alternarFavorito(personagem.nome)"
            >
              {{ ehFavorito(personagem.nome) ? '★' : '☆' }}
            </button>
          </template>
        </CardPadrao>
      </div>
    </section>
  </main>
</template>

<style scoped>
.painel-filtros {
  padding: 28px 32px;
}

.campo-busca {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 12px;
  background: #fff;
  color: #333;
  font-size: 0.95rem;
}

.campo-busca:focus {
  outline: 2px solid #7a7a7a;
  outline-offset: 1px;
}

.filtros {
  margin-top: 16px;
}

.filtro-favoritos {
  margin-left: auto;
}

.resumo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 14px;
  color: #666;
  font-size: 0.85rem;
}

.limpar {
  border: none;
  background: none;
  color: #c82333;
  font-size: 0.85rem;
  text-decoration: underline;
  cursor: pointer;
}

.area-cards {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 16px;
}

.vazio {
  padding: 40px 0;
  text-align: center;
  color: #666;
}

.grade-personagens {
  --min-card: 230px;
  --max-card: 260px;
  --altura-imagem: 280px;
}

.selo-reino {
  position: absolute;
  left: 10px;
  bottom: 10px;
  padding: 4px 10px;
  border-radius: 999px;
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.botao-favorito {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 38px;
  height: 38px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  color: #777;
  font-size: 1.3rem;
  line-height: 1;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  transition: transform 150ms ease, color 150ms ease;
}

.botao-favorito:hover {
  transform: scale(1.1);
}

.botao-favorito.marcado {
  color: #c9a227;
}

@media (max-width: 720px) {
  .painel-filtros {
    padding: 22px 16px;
  }

  .filtro-favoritos {
    margin-left: 0;
  }

  .resumo {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
