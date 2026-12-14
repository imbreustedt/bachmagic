<script setup>
import { storeToRefs } from 'pinia'
import { useHierarquiaStore } from '@/stores/hierarquia'
import TituloPagina from '@/components/TituloPagina.vue'
import CardPadrao from '@/components/CardPadrao.vue'

const hierarquiaStore = useHierarquiaStore()
const { reinos } = storeToRefs(hierarquiaStore)
</script>

<template>
  <main>
    <TituloPagina>Hierarquia</TituloPagina>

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

      <div v-for="grupo in reino.grupos" :key="grupo.titulo" class="grupo-hierarquico">
        <h3>{{ grupo.titulo }}</h3>

        <div class="grade-cards grade-hierarquia">
          <CardPadrao
            v-for="personagem in grupo.personagens"
            :key="personagem.nome"
            :titulo="personagem.nome"
            :rotulo="personagem.cargo"
            :imagem="`/imgs/personagens/${reino.nome}/${personagem.imagem}`"
            :cor="reino.cor"
          />
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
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
  background: linear-gradient(135deg, color-mix(in srgb, var(--cor-reino) 14%, #fff), #fff);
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

.grade-hierarquia {
  --min-card: 140px;
  --max-card: 190px;
  --altura-imagem: 210px;
}

@media (max-width: 720px) {
  .cabecalho-reino,
  .grupo-hierarquico {
    padding-left: 18px;
    padding-right: 18px;
  }

  .grade-hierarquia {
    --altura-imagem: 180px;
  }
}

@media (max-width: 420px) {
  .grade-hierarquia {
    --altura-imagem: 260px;
  }
}
</style>
