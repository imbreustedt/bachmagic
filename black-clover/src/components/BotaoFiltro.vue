<script setup>
defineProps({
  ativo: { type: Boolean, default: false },
  cor: { type: String, default: '#555' }
})
</script>

<template>
  <button type="button" class="filtro" :class="{ ativo }" :style="{ '--cor-filtro': cor }">
    <slot />
  </button>
</template>

<style scoped>
.filtro {
  padding: 8px 16px;
  border: 1px solid var(--cor-filtro);
  border-radius: 999px;
  background: #fff;
  color: var(--cor-filtro);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 150ms ease, color 150ms ease;
}

.filtro:hover {
  background: #f1f1f1;
}

.filtro.ativo {
  background: var(--cor-filtro);
  color: #fff;
}
</style>
