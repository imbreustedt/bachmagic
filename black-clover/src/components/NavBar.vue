<script setup>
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
  border-bottom: 4px solid #eaeaea;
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
}
nav a:hover {
  background-color: #f5f5f5;
}
nav a.router-link-active {
  background-color: #8888882d;
  color: #000000;
  font-weight: 600;
}
</style>