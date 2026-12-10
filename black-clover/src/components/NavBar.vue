<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <header class="navbar">
    <RouterLink to="/" class="logo" aria-label="Ir para o início">
      <span>Black</span>
      <span class="trevo">♣</span>
      <span>Clover</span>
    </RouterLink>

    <nav aria-label="Navegação principal">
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
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  min-height: 72px;
  padding: 12px 8%;
  border-bottom: 4px solid #e8e8e8;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(10px);
}

.logo {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #111;
  text-decoration: none;
  font-family: 'UnifrakturMaguntia', 'Cinzel', serif;
  font-size: clamp(1.35rem, 3vw, 2rem);
  white-space: nowrap;
}

.trevo {
  color: #b82332;
}

nav {
  display: flex;
  align-items: center;
  gap: 6px;
}

nav a {
  padding: 9px 12px;
  border-radius: 8px;
  color: #666;
  text-decoration: none;
  font-size: 0.88rem;
  transition: 0.2s ease;
}

nav a:hover {
  background: #f4f4f4;
  color: #222;
}

nav a.router-link-active {
  background: #f8d7da;
  color: #c82333;
  font-weight: 600;
}

@media (max-width: 820px) {
  .navbar {
    position: static;
    flex-direction: column;
    padding: 14px 10px 10px;
  }

  nav {
    width: 100%;
    justify-content: center;
    flex-wrap: wrap;
  }

  nav a {
    padding: 8px 9px;
  }
}
</style>