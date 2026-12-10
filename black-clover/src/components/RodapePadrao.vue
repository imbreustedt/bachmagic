<template>
  <footer class="rodape">
    <div class="rodape-conteudo">
      <h2>Disponível em</h2>
      <nav class="links" aria-label="Links externos">
        <a href="https://pt.wikipedia.org/wiki/Black_Clover" target="_blank" rel="noreferrer">Wikipedia</a>
        <a href="https://www.crunchyroll.com" target="_blank" rel="noreferrer">Crunchyroll</a>
        <a href="https://www.netflix.com" target="_blank" rel="noreferrer">Netflix</a>
        <a href="https://www.max.com" target="_blank" rel="noreferrer">Max</a>
        <a href="https://blackclover.fandom.com" target="_blank" rel="noreferrer">Fandom</a>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.rodape {
  margin-top: 40px;
  padding: 28px 8%;
  border-top: 4px solid #e8e8e8;
  background: #fff;
}

.rodape-conteudo {
  max-width: 1000px;
  margin: 0 auto;
}

h2 {
  margin-bottom: 14px;
  color: #777;
  font-family: 'UnifrakturMaguntia', 'Cinzel', serif;
  font-size: 1.8rem;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 22px;
}

.links a {
  color: #444;
  font-size: 0.85rem;
  text-decoration: none;
}

.links a:hover {
  color: #c82333;
  text-decoration: underline;
}
</style>