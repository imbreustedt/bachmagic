<template>
  <footer class="rodape">
    <div class="bloco-conteudo">
      <h2 class="titulo-principal">Disponível em</h2>
      <div class="links">
        <p><a href="https://pt.wikipedia.org/wiki/Black_Clover">Link Wikipedia para informações</a></p>
        <p><a href="https://www.crunchyroll.com">Crunchyroll</a></p>
        <p><a href="https://www.netflix.com">Netflix</a></p>
        <p><a href="https://www.max.com">HBO max</a></p>
        <p><a href="https://blackclover.fandom.com">Fandom de Black Clover</a></p>       
      </div>
    </div>
  </footer>
</template>

<style scoped>
.rodape {
  background-color: #ffffff;
  padding: 20px 0;
  margin-top: 40px;
  border-top: 4px solid #eaeaea;
}
.bloco-conteudo{
  background-color: #f2f2f2;
}
.titulo-principal{
  text-align: left; 
  font-size: 2rem;
  margin-bottom: 1rem;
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
  padding: 10px;
}
.links a:hover {
  background-color: #e5e5e5;
  border-radius: 20px;
}
h2{
  font-family: 'UnifrakturMaguntia', serif;
}
</style>