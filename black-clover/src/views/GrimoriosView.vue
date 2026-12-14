<template>
  <main>
    <section class="titulo-grimorios">
      <h1>Grimórios</h1>
    </section>

    <section class="bloco-conteudo grimorios">
      <div class="grade-grimorios">
        <article
          v-for="grimorio in grimorios"
          :key="grimorio.nome"
          class="card-grimorio"
        >
          <div class="imagem-grimorio">
            <img
              :src="`/grimorios/${grimorio.imagem}`"
              :alt="grimorio.nome"
            />
          </div>
          <div class="informacoes-grimorio">
            <h2>{{ grimorio.nome }}</h2>
            <p>{{ grimorio.descricao }}</p>
          </div>
        </article>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useGrimoriosStore } from '@/stores/grimorios'

const grimoriosStore = useGrimoriosStore()
const { grimorios } = storeToRefs(grimoriosStore)
</script>

<style scoped>
.grimorios {
  max-width: 1180px;
  padding: 48px;
}

h1 {
  width: fit-content;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
  background-color: #ffffff;
  margin-top: 2rem;
  border-radius: 2rem;
  font-family: 'UnifrakturMaguntia', serif;
}

.grade-grimorios {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 220px));
  justify-content: center;
  gap: 20px;
}

.card-grimorio {
  min-width: 0;
  overflow: hidden;
  border: 1px solid #e4e4e4;
  border-radius: 14px;
  background: #fafafa;
  box-shadow: 0 5px 14px rgba(0, 0, 0, 0.05);
  transition: transform 180ms ease, box-shadow 180ms ease;
}

.card-grimorio:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.1);
}

.imagem-grimorio {
  background: #ececec;
}

.imagem-grimorio img {
  width: 100%;
  height: auto;
  display: block;
}

.informacoes-grimorio {
  min-height: 124px;
  padding: 14px;
  border-top: 3px solid #7a7a7a;
}

.informacoes-grimorio h2 {
  margin-bottom: 8px;
  color: #222;
  font-size: 1rem;
  line-height: 1.25;
}

.informacoes-grimorio p {
  color: #555;
  font-size: 0.85rem;
  line-height: 1.45;
}

@media (max-width: 720px) {
  .grimorios {
    padding: 24px 16px;
  }

  .grade-grimorios {
    grid-template-columns: repeat(2, minmax(0, 220px));
  }
}

@media (max-width: 420px) {
  .grade-grimorios {
    grid-template-columns: minmax(0, 220px);
  }
}
</style>