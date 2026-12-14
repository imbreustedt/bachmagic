<template>
  <main>
    <section class="titulo-hierarquia">
      <h1>Hierarquia</h1>
    </section>

    <section
      v-for="reino in reinos"
      :key="reino.nome"
      class="reino"
      :style="{ '--cor-reino': reino.cor }"
    >
      <header class="cabecalho-reino">
        <div>
          <span class="tipo-reino">Reino</span>
          <h2>{{ reino.nome }}</h2>
        </div>
        <span class="emblema" aria-hidden="true">{{ reino.emblema }}</span>
      </header>

      <div
        v-for="grupo in reino.grupos"
        :key="grupo.titulo"
        class="grupo-hierarquico"
      >
        <h3>{{ grupo.titulo }}</h3>

        <div class="grade-personagens">
          <article
            v-for="personagem in grupo.personagens"
            :key="personagem.nome"
            class="card-personagem"
          >
            <div class="imagem-personagem">
              <img
                :src="`/personagens/${reino.nome}/${personagem.imagem}`"
                :alt="personagem.nome"
              />
            </div>
            <div class="informacoes-personagem">
              <span class="cargo">{{ personagem.cargo }}</span>
              <h4>{{ personagem.nome }}</h4>
            </div>
          </article>
        </div>
      </div>
    </section>
  </main>
</template>
<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useHierarquiaStore } from '@/stores/hierarquia'

const hierarquiaStore = useHierarquiaStore()
const { reinos } = storeToRefs(hierarquiaStore)
</script>

<style scoped>

h1 {
  width: fit-content;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
  background-color: #ffffff;
  margin-top: 2rem;
  border-radius: 2rem;
  font-family: 'UnifrakturMaguntia', serif;
}

.reino {
  max-width: 1180px;
  margin: 30px auto;
  border: 1px solid color-mix(in srgb, var(--cor-reino) 22%, #e6e6e6);
  border-top: 6px solid var(--cor-reino);
  border-radius: 20px;
  overflow: hidden;
  background: #fff;
}

.cabecalho-reino {
  min-height: 112px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22px 28px;
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--cor-reino) 14%, #fff),
    #fff
  );
}

.tipo-reino {
  display: block;
  margin-bottom: 2px;
  color: var(--cor-reino);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.cabecalho-reino h2 {
  color: #222;
  font-family: 'UnifrakturMaguntia', 'Cinzel', serif;
  font-size: 2rem;
}

.emblema {
  color: var(--cor-reino);
  font-size: 3.5rem;
  line-height: 1;
}

.grupo-hierarquico {
  padding: 24px 28px 30px;
}

.grupo-hierarquico + .grupo-hierarquico {
  border-top: 1px solid #eee;
}

.grupo-hierarquico h3 {
  margin-bottom: 16px;
  color: #555;
  font-size: 0.82rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.grade-personagens {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 190px));
  justify-content: center;
  gap: 16px;
}

.card-personagem {
  min-width: 0;
  overflow: hidden;
  border: 1px solid #e4e4e4;
  border-radius: 14px;
  background: #fafafa;
  box-shadow: 0 5px 14px rgba(0, 0, 0, 0.05);
  transition: transform 180ms ease, box-shadow 180ms ease;
}

.card-personagem:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.1);
}

.imagem-personagem {
  height: 210px;
  background: #ececec;
}

.imagem-personagem img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: top center;
}

.informacoes-personagem {
  min-height: 78px;
  padding: 12px 14px 14px;
  border-top: 3px solid var(--cor-reino);
}

.cargo {
  display: block;
  min-height: 28px;
  margin-bottom: 4px;
  color: var(--cor-reino);
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.25;
  text-transform: uppercase;
}

.informacoes-personagem h4 {
  color: #222;
  font-size: 0.95rem;
  line-height: 1.2;
}

@media (max-width: 720px) {
  .cabecalho-reino,
  .grupo-hierarquico {
    padding-left: 18px;
    padding-right: 18px;
  }

  .imagem-personagem {
    height: 180px;
  }
}

@media (max-width: 420px) {
  .imagem-personagem {
    height: 260px;
  }
}
</style>