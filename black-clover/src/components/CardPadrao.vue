<script setup lang="ts">
defineProps({
  titulo: { 
    type: String, 
    required: true 
  },
  subtitulo: { 
    type: String, 
    default: '' 
  },
  descricao: {
    type: String, 
    default: '' 
  },
  imagem: { 
    type: String, 
    default: '' 
  },
  largura: { 
    type: String, 
    default: '260px' 
  }
})
</script>

<template>
  <div class="card" :style="{ width: largura }">
    <img v-if="imagem" :src="imagem" :alt="titulo" />
    <div class="card-corpo">
      <h3>{{ titulo }}</h3>
      <p v-if="subtitulo" class="subtitulo">{{ subtitulo }}</p>
      <p v-if="descricao" class="descricao">{{ descricao }}</p>
    </div>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  background-color: #ffffff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  margin: 0.8rem;
}
.card img {
  width: 100%;
  height: 220px;
  object-fit: cover;
}
.card-corpo {
  padding: 16px;
}
.card-corpo h3 {
  font-size: 1.15rem;
  margin-bottom: 6px;
  color: #222;
}
.subtitulo {
  font-size: 0.85rem;
  font-weight: 600;
  color: #c82333;
  margin-bottom: 8px;
}
.descricao {
  font-size: 0.9rem;
  color: #555;
  line-height: 1.4;
}
</style>