# Roteiro de Desenvolvimento: Projeto Black Clover (Vue.js + API + Pinia + LocalStorage)

Este roteiro completo adapta a arquitetura aprendida em aula (Vue 3, TypeScript, Vue Router, Pinia, consumo de API REST, persistência com LocalStorage e componentes reutilizáveis) para a construção do portal **Black Clover**, contemplando a página inicial e as demais abas de navegação (*Início, Hierarquia, Personagens, Grimórios e Magias*).

---

## 1. Criação e Configuração do Projeto

1. Crie uma pasta no seu computador chamada `projeto-black-clover`.
2. Abra o **VS Code** e abra essa pasta (`File > Open Folder`).
3. Abra o terminal integrado do VS Code (`Ctrl + '`) e execute o comando:
   ```bash
   npm create vue@latest black-clover
   ```
   *(Caso o computador institucional bloqueie a pasta `AppData`, redirecione o cache antes com: `npm config set cache C:\Users\SEU_USUARIO\Documents\npm-cache --global`)*

4. Selecione exatamente as configurações obrigatórias do projeto:
   * **Project name:** `black-clover`
   * **Use TypeScript?** `Yes`
   * **JSX Support?** `No`
   * **Router (SPA development)?** `Yes` *(Obrigatório para navegação entre as 5 páginas)*
   * **Pinia (state management)?** `Yes` *(Obrigatório para compartilhar estado entre as views)*
   * **Vitest (unit testing)?** `No`
   * **End-to-End Testing?** `No`
   * **Linter (error prevention)?** `Yes`
   * **Prettier (code formatting)?** `Yes`
   * **Experimental features?** Não selecione nada (apenas aperte Enter).
   * **Skip all example code and start with a blank Vue project?** `Yes`

5. No terminal, acesse a pasta gerada, instale as dependências e inicie o servidor de desenvolvimento:
   ```bash
   cd black-clover
   npm install
   npm run dev
   ```

---

## 2. Estrutura de Pastas e Estilo Global (CSS)

Para reproduzir a identidade visual do layout planejado (fundo cinza claro, blocos brancos com bordas arredondadas e tipografia gótica nos títulos), configure os estilos globais:

1. Crie a pasta e o arquivo `/src/assets/main.css`.
2. No arquivo `/src/main.ts`, importe o arquivo CSS global (garantindo também que `createPinia()` e `router` estejam ativos):
   ```ts
   import { createApp } from 'vue'
   import { createPinia } from 'pinia'
   import App from './App.vue'
   import router from './router'
   import './assets/main.css'

   const app = createApp(App)
   app.use(createPinia())
   app.use(router)
   app.mount('#app')
   ```
3. No arquivo `/index.html`, adicione dentro da tag `<head>` a importação das fontes do Google Fonts (*UnifrakturMaguntia* ou *Cinzel* para títulos e *Inter* para leitura):
   ```html
   <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700&family=UnifrakturMaguntia&family=Inter:wght@400;600&display=swap" rel="stylesheet">
   ```
4. No arquivo `/src/assets/main.css`, defina as regras base e as classes estruturais reutilizáveis:
   ```css
   * {
     box-sizing: border-box;
     margin: 0;
     padding: 0;
     font-family: 'Inter', sans-serif;
   }

   body {
     background-color: #f2f2f2;
     color: #333333;
   }

   /* Padrão para os blocos brancos arredondados */
   .bloco-conteudo {
     background-color: #fafafa;
     border-radius: 24px;
     padding: 40px 60px;
     max-width: 1000px;
     margin: 30px auto;
     box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
   }

   /* Padrão para os títulos estilizados */
   .titulo-principal {
     font-family: 'UnifrakturMaguntia', 'Cinzel', serif;
     font-size: 2.5rem;
     color: #7a7a7a;
     text-align: center;
     margin-bottom: 24px;
   }
   ```

---

## 3. Gerenciamento de Estado, API e LocalStorage (`/src/stores/`)

Para atender aos requisitos de **API**, **Pinia** e **LocalStorage**:
* **API utilizada:** Jikan API (MyAnimeList) — `https://api.jikan.moe/v4/anime/34572/characters` (retorna os personagens reais de Black Clover com fotos e cargos).
* **Pinia:** Centraliza os dados para serem exibidos tanto na página `PersonagensView` quanto na seção de destaques da `InicioView`.
* **LocalStorage:** Salva novos personagens cadastrados pelo usuário e a lista de personagens marcados como favoritos.

Crie o arquivo `src/stores/blackCloverStore.ts`:

```ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface ItemCard {
  id: number
  titulo: string
  subtitulo: string
  descricao?: string
  imagem: string
}

export const useBlackCloverStore = defineStore('blackClover', () => {
  const personagens = ref<ItemCard[]>([])
  const favoritos = ref<number[]>(JSON.parse(localStorage.getItem('bc_favoritos') || '[]'))

  // 1. Busca personagens da API e mescla com os salvos no LocalStorage
  async function carregarPersonagens() {
    const salvosLocal = localStorage.getItem('bc_personagens_custom')
    const customizados: ItemCard[] = salvosLocal ? JSON.parse(salvosLocal) : []

    if (personagens.value.length > 0) return

    try {
      const resposta = await fetch('https://api.jikan.moe/v4/anime/34572/characters')
      const dados = await resposta.json()

      const daApi: ItemCard[] = dados.data.slice(0, 20).map((item: any) => ({
        id: item.character.mal_id,
        titulo: item.character.name,
        subtitulo: item.role === 'Main' ? 'Personagem Principal' : 'Cavaleiro Mágico / Secundário',
        imagem: item.character.images.jpg.image_url
      }))

      personagens.value = [...customizados, ...daApi]
    } catch (erro) {
      console.error('Erro ao buscar personagens da API:', erro)
      personagens.value = customizados
    }
  }

  // 2. Adiciona novo personagem e persiste no LocalStorage
  function adicionarPersonagem(novo: Omit<ItemCard, 'id'>) {
    const itemComId: ItemCard = { ...novo, id: Date.now() }
    personagens.value.unshift(itemComId)

    const salvosLocal = JSON.parse(localStorage.getItem('bc_personagens_custom') || '[]')
    salvosLocal.unshift(itemComId)
    localStorage.setItem('bc_personagens_custom', JSON.stringify(salvosLocal))
  }

  // 3. Alterna favorito e persiste no LocalStorage
  function alternarFavorito(id: number) {
    if (favoritos.value.includes(id)) {
      favoritos.value = favoritos.value.filter((favId) => favId !== id)
    } else {
      favoritos.value.push(id)
    }
    localStorage.setItem('bc_favoritos', JSON.stringify(favoritos.value))
  }

  return {
    personagens,
    favoritos,
    carregarPersonagens,
    adicionarPersonagem,
    alternarFavorito
  }
})
```

---

## 4. Criando os Componentes Reutilizáveis (`/src/components/`)

Crie 3 componentes dentro da pasta `src/components/`:

### A. Cabeçalho (`src/components/NavBar.vue`)
Contém o logotipo **Black Clover** à esquerda e os 5 links de navegação à direita, destacando automaticamente a rota ativa em rosa claro.

```vue
<script setup lang="ts">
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
  border-bottom: 1px solid #eaeaea;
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
  transition: 0.2s;
}
nav a:hover {
  background-color: #f5f5f5;
}
nav a.router-link-active {
  background-color: #f8d7da;
  color: #c82333;
  font-weight: 600;
}
</style>
```

### B. Rodapé (`src/components/RodapePadrao.vue`)
Exibe a seção **"Disponível em"** na parte inferior de todas as páginas do projeto.

```vue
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
```

### C. Card Padrão (`src/components/CardPadrao.vue`)
Componente genérico adaptado da aula para listar os elementos das páginas internas e destaques.

```vue
<script setup lang="ts">
defineProps({
  titulo: { type: String, required: true },
  subtitulo: { type: String, default: '' },
  descricao: { type: String, default: '' },
  imagem: { type: String, default: '' },
  largura: { type: String, default: '260px' }
})
</script>

<template>
  <div class="card" :style="{ width: largura }">
    <img v-if="imagem" :src="imagem" :alt="titulo" />
    <div class="card-corpo">
      <h3>{{ titulo }}</h3>
      <p v-if="subtitulo" class="subtitulo">{{ subtitulo }}</p>
      <p v-if="descricao" class="descricao">{{ descricao }}</p>
    </div>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  background-color: #ffffff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  margin: 0.8rem;
}
.card img {
  width: 100%;
  height: 220px;
  object-fit: cover;
}
.card-corpo {
  padding: 16px;
}
.card-corpo h3 {
  font-size: 1.15rem;
  margin-bottom: 6px;
  color: #222;
}
.subtitulo {
  font-size: 0.85rem;
  font-weight: 600;
  color: #c82333;
  margin-bottom: 8px;
}
.descricao {
  font-size: 0.9rem;
  color: #555;
  line-height: 1.4;
}
</style>
```

---

## 5. Criando as Páginas (`/src/views/`)

Crie os 5 arquivos de visualização dentro da pasta `src/views/`:

### 1. Página Inicial (`src/views/InicioView.vue`)
Contém os três blocos principais do protótipo (**Sinopse**, **Parte da História** e **Mapa do reino**) + o **Bloco de Destaques** alimentado pelo **Pinia**. *(Salve a imagem do mapa em `src/assets/mapa-reino.png`)*.

```vue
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
    <!-- Bloco 1: Sinopse -->
    <section class="bloco-conteudo">
      <h1 class="titulo-principal">Sinopse</h1>
      <p class="texto-corrido">
        <strong>Black Clover</strong> acompanha a jornada de <u>Asta</u> e <u>Yuno</u>, dois órfãos criados juntos na vila de Hage que competem para se tornar o Rei Mago, o líder máximo dos Cavaleiros Mágicos do Reino Clover. Em um mundo onde a magia define o status social e o valor de cada pessoa, <u>Asta</u> nasce sem nenhuma mana, enquanto <u>Yuno</u> é um prodígio da magia. Venha descobrir conosco um pouco da história que iremos apresentar.
      </p>
    </section>

    <!-- Bloco 2: Parte da História -->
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

    <!-- Bloco 3: Mapa do Reino -->
    <section class="bloco-conteudo mapa-container">
      <h2 class="titulo-principal">Mapa do reino</h2>
      <img src="@/assets/mapa-reino.png" alt="Mapa do Reino de Black Clover" class="mapa-img" />
    </section>

    <!-- Bloco 4: Destaques compartilhados via Pinia -->
    <section class="bloco-conteudo">
      <h2 class="titulo-principal">Personagens em Destaque</h2>
      <div class="grade-cards">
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
.grade-cards {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}
</style>
```

### 2. Página de Personagens (`src/views/PersonagensView.vue`)
Consome os dados da **API** via **Pinia**, permite cadastrar novos personagens (salvando no **LocalStorage**) e favoritar itens existentes.

```vue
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
  if (!nome.value) return
  store.adicionarPersonagem({
    titulo: nome.value,
    subtitulo: esquadrao.value || 'Cavaleiro Mágico',
    imagem: imagem.value || 'https://cdn.myanimelist.net/images/characters/11/341370.jpg'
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

    <section class="grade-cards">
      <div v-for="item in store.personagens" :key="item.id" class="card-wrapper">
        <CardPadrao
          :titulo="item.titulo"
          :subtitulo="item.subtitulo"
          :imagem="item.imagem"
        />
        <button @click="store.alternarFavorito(item.id)" class="btn-fav">
          {{ store.favoritos.includes(item.id) ? '★ Favorito' : '☆ Favoritar' }}
        </button>
      </div>
    </section>
  </main>
</template>

<style scoped>
.form-cadastro {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 30px;
  flex-wrap: wrap;
}
.form-cadastro input {
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
.form-cadastro button {
  padding: 8px 16px;
  background-color: #c82333;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.grade-cards {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}
.card-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 16px;
}
.btn-fav {
  background: #f8d7da;
  color: #c82333;
  border: none;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
}
</style>
```

### 3. Demais Páginas (`HierarquiaView.vue`, `GrimoriosView.vue` e `MagiasView.vue`)
Utilize o componente `<CardPadrao />` com listas reativas (`ref([])`) para cada tema:
* **`HierarquiaView.vue`:** Rei Mago, Grande Cavaleiro Mágico, Cavaleiro Mágico Intermediário, Cavaleiro Mágico Júnior e Esquadrões (Alvorecer Dourado, Touros Negros, Águias de Prata, Reis Leões Carmesins).
* **`GrimoriosView.vue`:** Grimório de 3 Folhas (Fé, Esperança e Amor), Grimório de 4 Folhas (Boa Sorte), Grimório de 5 Folhas (Demônio) e Grimórios dos Reinos vizinhos.
* **`MagiasView.vue`:** Antimagia, Magia de Vento, Magia de Água, Magia de Escuridão, Magia de Fogo, Magia de Luz e Magia Espacial.

---

## 6. Configurando as Rotas e o `App.vue`

1. Abra `/src/router/index.ts` e registre todas as 5 views:
   ```ts
   import { createRouter, createWebHistory } from 'vue-router'
   import InicioView from '@/views/InicioView.vue'
   import HierarquiaView from '@/views/HierarquiaView.vue'
   import PersonagensView from '@/views/PersonagensView.vue'
   import GrimoriosView from '@/views/GrimoriosView.vue'
   import MagiasView from '@/views/MagiasView.vue'

   const router = createRouter({
     history: createWebHistory(import.meta.env.BASE_URL),
     routes: [
       { path: '/', name: 'inicio', component: InicioView },
       { path: '/hierarquia', name: 'hierarquia', component: HierarquiaView },
       { path: '/personagens', name: 'personagens', component: PersonagensView },
       { path: '/grimorios', name: 'grimorios', component: GrimoriosView },
       { path: '/magias', name: 'magias', component: MagiasView }
     ]
   })

   export default router
   ```

2. Abra `/src/App.vue` e posicione o `NavBar` e o `RodapePadrao` ao redor do `<RouterView />`:
   ```vue
   <script setup lang="ts">
   import { RouterView } from 'vue-router'
   import NavBar from '@/components/NavBar.vue'
   import RodapePadrao from '@/components/RodapePadrao.vue'
   </script>

   <template>
     <NavBar />
     <RouterView />
     <RodapePadrao />
   </template>

   <style scoped></style>
   ```