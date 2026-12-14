# ♣️ Black Clover — Enciclopédia & Guia do Universo

Uma aplicação web interativa desenvolvida em **Vue 3** e **TypeScript** dedicada ao universo do anime e mangá *Black Clover*. O projeto apresenta a história, o mapa dos reinos, a hierarquia política e militar de cada nação, personagens principais, tipos de grimórios e magias.

---

## 📸 Visão Geral do Projeto

O sistema conta com navegação entre diferentes seções temáticas:

* **Início:** Sinopse da obra, resumo dos principais arcos iniciais (cerimônia dos grimórios, Cavaleiros Mágicos e Touros Negros), mapa completo do mundo de *Black Clover* e plataformas onde assistir.
* **Hierarquia:** Organização política e militar detalhada por reino (**Clover**, **Diamond**, **Heart** e **Spade**), exibindo lideranças máximas, capitães, generais e guardiões espirituais.
* **Personagens:** Catálogo visual dos personagens da obra.
* **Grimórios:** Guia ilustrado dos diferentes tipos de grimórios (3, 4 e 5 folhas, além dos grimórios dos reinos Diamond, Heart e Spade) e seus significados.
* **Magias:** Exploração dos atributos e sistemas mágicos do universo.

---

## 🛠️ Tecnologias Utilizadas

* **[Vue 3](https://vuejs.org/)** (Composition API com `<script setup>`)
* **[TypeScript](https://www.typescriptlang.org/)**
* **[Vite](https://vitejs.dev/)** (Build tool e servidor de desenvolvimento)
* **[Vue Router](https://router.vuejs.org/)** (Gerenciamento de rotas e navegação)
* **[Pinia](https://pinia.vuejs.org/)** (Gerenciamento de estado)
* **CSS3** (Estilização responsiva e componentizada)

---

## 📂 Estrutura de Pastas

```text
black-clover/
├── public/                 # Arquivos públicos e imagens estáticas
├── src/
│   ├── assets/             # Estilos globais (main.css) e imagens de layout
│   ├── components/         # Componentes reutilizáveis (NavBar, CardPadrao, RodapePadrao)
│   ├── router/             # Configuração das rotas da aplicação (index.ts)
│   ├── stores/             # Gerenciamento de estado com Pinia
│   ├── views/              # Páginas principais (Início, Hierarquia, Personagens, Grimórios, Magias)
│   ├── App.vue             # Componente raiz
│   └── main.ts             # Ponto de entrada da aplicação
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
Certifique-se de ter o **[Node.js](https://nodejs.org/)** (versão 18 ou superior) instalado em sua máquina.

### Passo a passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd black-clover
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. Abra o navegador no endereço indicado no terminal (geralmente `http://localhost:5173`).

---

## 📦 Scripts Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor local em modo de desenvolvimento |
| `npm run build` | Compila e gera os arquivos otimizados para produção na pasta `dist/` |
| `npm run preview` | Visualiza localmente a versão de produção gerada |
| `npm run type-check` | Verifica a tipagem TypeScript em todo o projeto |

---

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais e de portfólio, sem fins lucrativos. Todos os direitos sobre a obra *Black Clover* pertencem a **Yūki Tabata**, **Shueisha** e **Studio Pierrot**.