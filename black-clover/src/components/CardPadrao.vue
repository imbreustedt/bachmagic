<script setup>
// Card reutilizado em Hierarquia, Personagens, Grimórios e Magias.
// A altura da imagem pode ser ajustada pela página com --altura-imagem (ex.: 'auto' ou '210px').
defineProps({
  titulo: { type: String, required: true },
  rotulo: { type: String, default: '' },
  subtitulo: { type: String, default: '' },
  descricao: { type: String, default: '' },
  imagem: { type: String, default: '' },
  cor: { type: String, default: '#7a7a7a' }
})
</script>

<template>
  <article class="card" :style="{ '--cor-card': cor }">
    <div v-if="imagem" class="card-imagem">
      <img :src="imagem" :alt="titulo" loading="lazy" />
      <!-- espaço para selos e botões por cima da imagem -->
      <slot name="sobre-imagem" />
    </div>

    <div class="card-corpo">
      <span v-if="rotulo" class="rotulo">{{ rotulo }}</span>
      <h3>{{ titulo }}</h3>
      <p v-if="subtitulo" class="subtitulo">{{ subtitulo }}</p>
      <p v-if="descricao" class="descricao">{{ descricao }}</p>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border: 1px solid #e4e4e4;
  border-radius: 14px;
  background: #fafafa;
  box-shadow: 0 5px 14px rgba(0, 0, 0, 0.05);
  transition: transform 180ms ease, box-shadow 180ms ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.1);
}

.card-imagem {
  position: relative;
  height: var(--altura-imagem, 220px);
  background: #ececec;
}

.card-imagem img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: top center;
}

.card-corpo {
  flex: 1;
  padding: 12px 14px 16px;
  border-top: 3px solid var(--cor-card);
}

.rotulo {
  display: block;
  margin-bottom: 4px;
  color: var(--cor-card);
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.25;
  text-transform: uppercase;
}

h3 {
  color: #222;
  font-size: 1.05rem;
  line-height: 1.25;
}

.subtitulo {
  margin-top: 4px;
  color: #444;
  font-size: 0.82rem;
  font-weight: 600;
}

.descricao {
  margin-top: 8px;
  color: #555;
  font-size: 0.85rem;
  line-height: 1.45;
}
</style>
