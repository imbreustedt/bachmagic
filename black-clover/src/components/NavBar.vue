<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <header class="navbar">
    <div class="logo">Black ♣ Clover</div>
    <nav>
      <RouterLink to="/">Início</RouterLink>
      <RouterLink to="/hierarquia">Hierarquia</RouterLink>
      <RouterLink to="/personagens">Personagens</RouterLink>
      <RouterLink to="/grimorios">Grimórios</RouterLink>
      <RouterLink to="/magias">Magias</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  background-color: #ffffff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 8%;
  border-bottom: 1px solid #eaeaea;
}
.logo {
  font-family: 'UnifrakturMaguntia', serif;
  font-size: 2rem;
  color: #111;
}
nav {
  display: flex;
  gap: 20px;
}
nav a {
  text-decoration: none;
  color: #666;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 0.9rem;
  transition: 0.2s;
}
nav a:hover {
  background-color: #f5f5f5;
}
/* Classe automática aplicada pelo Vue Router na página atual */
nav a.router-link-active {
  background-color: #f8d7da;
  color: #c82333;
  font-weight: 600;
}
</style>