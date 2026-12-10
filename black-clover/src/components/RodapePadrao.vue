<template>
  <footer class="rodape">
    <div class="bloco-conteudo">
      <h2 class="titulo-principal" style="text-align: left; font-size: 2rem;">Disponível em</h2>
      <div class="links">
        <a href="https://pt.wikipedia.org/wiki/Black_Clover" target="_blank">Link Wikipedia para informações</a>
        <span>|</span>
        <a href="https://www.crunchyroll.com" target="_blank">Crunchyroll</a>
        <span>|</span>
        <a href="https://www.netflix.com" target="_blank">Netflix</a>
        <span>|</span>
        <a href="https://www.max.com" target="_blank">HBO max</a>
        <span>|</span>
        <a href="https://blackclover.fandom.com" target="_blank">Fandom de Black Clover</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.rodape {
  background-color: #ffffff;
  padding: 20px 0;
  margin-top: 40px;
}
.links {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  font-size: 0.85rem;
  color: #555;
}
.links a {
  text-decoration: none;
  color: #333;
}
.links a:hover {
  text-decoration: underline;
}
</style>