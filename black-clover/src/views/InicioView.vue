<script setup lang="ts">
import { onMounted } from 'vue'
import { useBlackCloverStore } from '@/stores/blackCloverStore'
import CardPadrao from '@/components/CardPadrao.vue'

const store = useBlackCloverStore()

onMounted(() => {
  store.carregarPersonagens()
})
</script>

<template>
  <main>
    <section class="bloco-conteudo">
      <h1 class="titulo-principal">Sinopse</h1>
      <p class="texto-corrido">
        <strong>Black Clover</strong> acompanha a jornada de <u>Asta</u> e <u>Yuno</u>, dois órfãos criados juntos na vila de Hage que competem para se tornar o Rei Mago, o líder máximo dos Cavaleiros Mágicos do Reino Clover. Em um mundo onde a magia define o status social e o valor de cada pessoa, Asta nasce sem mana, enquanto Yuno é um prodígio da magia.
      </p>
    </section>

    <section class="bloco-conteudo">
      <h2 class="titulo-principal">Parte da História</h2>

      <div class="topico">
        <h3>O início e os grimórios</h3>
        <ul>
          <li>Aos 15 anos, os jovens recebem grimórios que amplificam suas magias.</li>
          <li>Yuno conquista um raro grimório de trevo de quatro folhas.</li>
          <li>Asta recebe um grimório esfarrapado de trevo de cinco folhas e desperta a antimagia.</li>
        </ul>
      </div>

      <div class="topico">
        <h3>Os Cavaleiros Mágicos e os Touros Negros</h3>
        <ul>
          <li>Yuno entra para o prestigioso Esquadrão Alvorecer Dourado.</li>
          <li>Asta se junta aos Touros Negros, liderados por Yami Sukehiro.</li>
          <li>Durante as missões, Asta forma laços com Noelle Silva e outros companheiros.</li>
        </ul>
      </div>

      <div class="topico">
        <h3>Conflitos maiores e segredos do mundo</h3>
        <ul>
          <li>A jornada envolve masmorras antigas e ameaças de reinos vizinhos.</li>
          <li>O Olho do Sol da Meia-Noite ataca a Capital Real e ameaça o reino.</li>
          <li>Grandes segredos sobre demônios e a origem da magia começam a aparecer.</li>
        </ul>
      </div>
    </section>

    <section class="bloco-conteudo mapa-container">
      <h2 class="titulo-principal">Mapa do Reino</h2>
      <img src="@/assets/mapa-reino.png" alt="Mapa do Reino de Clover" class="mapa-img" />
    </section>

    <section class="bloco-conteudo">
      <h2 class="titulo-principal">Personagens em Destaque</h2>
      <p v-if="store.carregando" class="estado">Carregando personagens...</p>
      <div v-else class="grade-cards">
        <CardPadrao
          v-for="item in store.personagens.slice(0, 3)"
          :key="item.id"
          :titulo="item.titulo"
          :subtitulo="item.subtitulo"
          :imagem="item.imagem"
        />
      </div>
    </section>
  </main>
</template>

<style scoped>
.texto-corrido {
  max-width: 820px;
  margin: 0 auto;
  color: #444;
  font-size: 1rem;
  line-height: 1.8;
  text-align: justify;
}

.topico {
  max-width: 820px;
  margin: 0 auto 22px;
}

.topico h3 {
  margin-bottom: 8px;
  color: #333;
  font-size: 1rem;
}

.topico ul {
  padding-left: 22px;
  color: #444;
  font-size: 0.92rem;
  line-height: 1.65;
}

.mapa-container {
  text-align: center;
}

.mapa-img {
  display: block;
  max-width: 100%;
  max-height: 620px;
  margin: 10px auto 0;
  border-radius: 16px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
}

.estado {
  color: #777;
  text-align: center;
}

@media (max-width: 700px) {
  .texto-corrido {
    text-align: left;
  }
}
</style>