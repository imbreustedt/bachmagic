<template>
  <main>
    <h1 class="inicio">Início da História</h1>
    <section class="bloco-conteudo">
      <h2 class="titulo-principal">Sinopse</h2>
      <p class="texto-corrido">
        Black Clover acompanha a jornada de Asta e Yuno, dois órfãos criados juntos na vila de Hage que competem para se tornar o Rei Mago, o líder máximo dos Cavaleiros Mágicos do Reino Clover. Em um mundo onde a magia define o status social e o valor de cada pessoa, Asta nasce sem nenhuma mana, enquanto Yuno é um prodígio da magia. Venha descobrir conosco um pouco da história que iremos apresentar.
      </p>
    </section>

    <section class="bloco-conteudo">
      <h2 class="titulo-principal">Parte da História</h2>
      
      <div class="topico">
        <h3>O início e os grimórios:</h3>
        <ul>
          <li>A cerimônia: Aos 15 anos, os jovens do reino recebem grimórios que amplificam suas magias. Yuno conquista um raro grimório de trevo de quatro folhas (ligado ao primeiro Rei Mago), e Asta não recebe nenhum.</li>
          <li>A antimagia: Quando Yuno é atacado por um ladrão de grimórios, Asta desperta um grimório esfarrapado de trevo de cinco folhas, associado a demônios e dotado do poder da antimagia por meio de espadas capazes de anular e cortar feitiços.</li>
        </ul>
      </div>

      <div class="topico">
        <h3>Os Cavaleiros Mágicos e os Touros Negros:</h3>
        <ul>
          <li>Caminhos opostos: Ambos passam no exame dos Cavaleiros Mágicos. Yuno entra para o prestigiado Alvorecer Dourado.</li>
          <li>O esquadrão de renegados: Asta entra para os Touros Negros, grupo visto como o pior do reino, liderado por Yami Sukehiro. Ali, ele forma laços com personagens como Noelle Silva, uma nobre que luta para controlar sua magia de água, e enfrenta missões em equipe com base na superação de limites.</li>
        </ul>
      </div>

      <div class="topico">
        <h3>Conflitos maiores e segredos do mundo:</h3>
        <ul>
          <li>Ameaças internas e externas: A história avança por masmorras antigas, confrontos com reinos vizinhos hostis (como o Reino Diamond) e ataques do grupo Olho do Sol da Meia-Noite à Capital Real.</li>
        </ul>
      </div>
    </section>

    <section class="bloco-conteudo mapa-container">
      <h2 class="titulo-principal">Mapa do reino</h2>
      <img src="@/assets/mapa-reino.png" alt="Mapa do Reino de Black Clover" class="mapa-img" />
    </section>
  </main>
</template>

<style scoped>
h1{
  width: fit-content;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
  background-color: #ffffff;
  margin-top: 2rem;
  border-radius: 2rem;
  font-family: 'UnifrakturMaguntia', serif;
}
.texto-corrido {
  line-height: 1.6;
  font-size: 0.95rem;
  color: #444;
}
.topico {
  margin-bottom: 20px;
}
.topico h3 {
  font-size: 0.95rem;
  font-weight: 600;
  margin-bottom: 6px;
  color: #333;
}
.topico ul {
  padding-left: 20px;
  font-size: 0.9rem;
  line-height: 1.5;
  color: #444;
}
.mapa-container {
  text-align: center;
}
.mapa-img {
  max-width: 100%;
  border-radius: 16px;
  margin-top: 10px;
}
.bloco-conteudo h2{
  margin-bottom: 10px;
  text-align: center;
  font-family: 'UnifrakturMaguntia', serif;
}
</style>