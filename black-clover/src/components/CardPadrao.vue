<script setup lang="ts">
withDefaults(
  defineProps<{
    titulo: string
    subtitulo?: string
    descricao?: string
    imagem?: string
    largura?: string
  }>(), {
    subtitulo: '',
    descricao: '',
    imagem: '',
    largura: '260px'
  }
)
</script>

<template>
  <article class="card" :style="{ width: largura }">
    <div v-if="imagem" class="card-imagem">
      <img :src="imagem" :alt="titulo" loading="lazy" />
    </div>
    <div class="card-corpo">
      <h3>{{ titulo }}</h3>
      <p v-if="subtitulo" class="subtitulo">{{ subtitulo }}</p>
      <p v-if="descricao" class="descricao">{{ descricao }}</p>
    </div>
  </article>
</template>

<style scoped>
.card {
  max-width: 100%;
  margin: 8px;
  overflow: hidden;
  border: 1px solid #e5e5e5;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.card-imagem {
  height: 220px;
  overflow: hidden;
  background: #ececec;
}

.card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-corpo {
  min-height: 118px;
  padding: 16px;
}

.card-corpo h3 {
  margin-bottom: 6px;
  color: #222;
  font-size: 1.12rem;
}

.subtitulo {
  margin-bottom: 8px;
  color: #c82333;
  font-size: 0.85rem;
  font-weight: 600;
}

.descricao {
  color: #555;
  font-size: 0.9rem;
  line-height: 1.45;
}

@media (max-width: 700px) {
  .card {
    width: min(260px, calc(100vw - 56px)) !important;
  }
}
</style>