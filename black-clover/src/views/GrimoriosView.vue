<script setup>
import { storeToRefs } from 'pinia'
import { useGrimoriosStore } from '@/stores/grimorios'
import TituloPagina from '@/components/TituloPagina.vue'
import CardPadrao from '@/components/CardPadrao.vue'

const grimoriosStore = useGrimoriosStore()
const { grimorios } = storeToRefs(grimoriosStore)
</script>

<template>
  <main>
    <TituloPagina>Grimórios</TituloPagina>

    <section class="bloco-conteudo largo">
      <div class="grade-cards grade-grimorios">
        <CardPadrao
          v-for="grimorio in grimorios"
          :key="grimorio.nome"
          :titulo="grimorio.nome"
          :descricao="grimorio.descricao"
          :imagem="`/imgs/grimorios/${grimorio.imagem}`"
        />
      </div>
    </section>
  </main>
</template>

<style scoped>
.grade-grimorios {
  --min-card: 200px;
  --max-card: 230px;
  --altura-imagem: auto;
}
</style>
