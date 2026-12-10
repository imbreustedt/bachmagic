<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useBlackCloverStore } from '@/stores/blackCloverStore'
import CardPadrao from '@/components/CardPadrao.vue'

const store = useBlackCloverStore()

const nome = ref('')
const esquadrao = ref('')
const imagem = ref('')

onMounted(() => {
  store.carregarPersonagens()
})

function salvarNovo() {
  const nomeLimpo = nome.value.trim()
  if (!nomeLimpo) return

  store.adicionarPersonagem({
    titulo: nomeLimpo,
    subtitulo: esquadrao.value.trim() || 'Cavaleiro Mágico',
    imagem: imagem.value.trim() || 'https://cdn.myanimelist.net/images/characters/11/341370.jpg'
  })

  nome.value = ''
  esquadrao.value = ''
  imagem.value = ''
}
</script>

<template>
  <main class="bloco-conteudo">
    <h1 class="titulo-principal">Personagens</h1>

    <!-- Formulário de cadastro salvo no LocalStorage -->
    <form @submit.prevent="salvarNovo" class="form-cadastro">
      <input v-model="nome" placeholder="Nome do personagem" required />
      <input v-model="esquadrao" placeholder="Esquadrão / Cargo" />
      <input v-model="imagem" placeholder="URL da imagem (opcional)" />
      <button type="submit">Adicionar</button>
    </form>

    <p v-if="store.carregando" class="estado">Carregando personagens...</p>

    <section v-else class="grade-cards">
      <div v-for="item in store.personagens" :key="item.id" class="card-wrapper">
        <CardPadrao
          :titulo="item.titulo"
          :subtitulo="item.subtitulo"
          :imagem="item.imagem"
        />
        <button
          type="button"
          class="btn-fav"
          :aria-label="store.favoritos.includes(item.id) ? 'Remover dos favoritos' : 'Adicionar aos favoritos'"
          @click="store.Favoritar(item.id)"
        >
          {{ store.favoritos.includes(item.id) ? '★ Favorito' : '☆ Favoritar' }}
        </button>
      </div>
    </section>
  </main>
</template>

<style scoped>
.form-cadastro {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-bottom: 30px;
}

.form-cadastro input {
  min-width: 180px;
  flex: 1;
  max-width: 260px;
  padding: 9px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  outline: none;
}

.form-cadastro input:focus {
  border-color: #c82333;
  box-shadow: 0 0 0 3px rgba(200, 35, 51, 0.08);
}

.form-cadastro button,
.btn-fav {
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}

.form-cadastro button {
  padding: 9px 16px;
  background: #c82333;
  color: #fff;
}

.estado {
  padding: 40px;
  color: #777;
  text-align: center;
}

.card-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 14px;
}

.btn-fav {
  min-width: 110px;
  margin-top: 2px;
  padding: 7px 14px;
  background: #f8d7da;
  color: #c82333;
}

.btn-fav:hover {
  background: #f1c2c7;
}

@media (max-width: 700px) {
  .form-cadastro input {
    max-width: none;
  }
}
</style>