<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useMagiasStore, categoriasMagia, coresCategoria } from '@/stores/magias'
import TituloPagina from '@/components/TituloPagina.vue'
import CardPadrao from '@/components/CardPadrao.vue'
import BotaoFiltro from '@/components/BotaoFiltro.vue'

const magiasStore = useMagiasStore()
const { magias, conceitos } = storeToRefs(magiasStore)

const categoriaSelecionada = ref('Todas')

const magiasFiltradas = computed(() =>
  categoriaSelecionada.value === 'Todas'
    ? magias.value
    : magias.value.filter((magia) => magia.categoria === categoriaSelecionada.value)
)
</script>

<template>
  <main>
    <TituloPagina>Magias</TituloPagina>

    <section class="bloco-conteudo">
      <h2 class="titulo-bloco">O poder da magia</h2>
      <p class="texto-corrido">
        Em Black Clover, quase todos nascem com magia, e é ela que define o lugar de cada pessoa no
        mundo. Cada mago tem uma afinidade própria, que pode ser desenvolvida com treino e
        amplificada pelo grimório. Confira abaixo as principais magias da história e quem as usa.
      </p>
    </section>

    <section class="bloco-conteudo largo">
      <h2 class="titulo-bloco">Conceitos básicos</h2>
      <div class="grade-conceitos">
        <article v-for="conceito in conceitos" :key="conceito.titulo" class="conceito">
          <h3>{{ conceito.titulo }}</h3>
          <p>{{ conceito.texto }}</p>
        </article>
      </div>
      <p class="link-grimorios">
        <RouterLink to="/grimorios">Ver todos os grimórios →</RouterLink>
      </p>
    </section>

    <section class="bloco-conteudo largo">
      <h2 class="titulo-bloco">Tipos de magia</h2>

      <div class="filtros filtros-magia">
        <BotaoFiltro :ativo="categoriaSelecionada === 'Todas'" @click="categoriaSelecionada = 'Todas'">
          Todas
        </BotaoFiltro>
        <BotaoFiltro
          v-for="categoria in categoriasMagia"
          :key="categoria"
          :ativo="categoriaSelecionada === categoria"
          :cor="coresCategoria[categoria]"
          @click="categoriaSelecionada = categoria"
        >
          {{ categoria }}
        </BotaoFiltro>
      </div>

      <div class="grade-cards">
        <CardPadrao
          v-for="magia in magiasFiltradas"
          :key="magia.nome"
          :titulo="magia.nome"
          :rotulo="magia.categoria"
          :subtitulo="`Usuário: ${magia.usuario}`"
          :descricao="magia.descricao"
          :imagem="`/imgs/personagens/${magia.imagem}`"
          :cor="coresCategoria[magia.categoria]"
        />
      </div>
    </section>
  </main>
</template>

<style scoped>
.grade-conceitos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 16px;
}

.conceito {
  padding: 16px;
  border: 1px solid #e4e4e4;
  border-left: 4px solid #7a7a7a;
  border-radius: 12px;
  background: #fff;
}

.conceito h3 {
  margin-bottom: 6px;
  color: #333;
  font-size: 0.95rem;
}

.conceito p {
  color: #555;
  font-size: 0.85rem;
  line-height: 1.5;
}

.link-grimorios {
  margin-top: 16px;
  text-align: right;
  font-size: 0.9rem;
}

.link-grimorios a {
  color: #c82333;
  text-decoration: none;
  font-weight: 600;
}

.link-grimorios a:hover {
  text-decoration: underline;
}

.filtros-magia {
  justify-content: center;
  margin-bottom: 24px;
}
</style>
