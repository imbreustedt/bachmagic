import { ref } from 'vue'
import { defineStore } from 'pinia'

export interface Personagem {
  nome: string
  cargo: string
  imagem: string
}

export interface GrupoHierarquico {
  titulo: string
  personagens: Personagem[]
}

export interface Reino {
  nome: 'Clover' | 'Diamond' | 'Heart' | 'Spade'
  emblema: string
  cor: string
  grupos: GrupoHierarquico[]
}

export const useHierarquiaStore = defineStore('hierarquia', () => {
  const reinos = ref<Reino[]>([
    {
      nome: 'Clover',
      emblema: '♣',
      cor: '#4f772d',
      grupos: [
        {
          titulo: 'Lideranca maxima',
          personagens: [
            { nome: 'Julius Novachrono', cargo: 'Rei Mago', imagem: 'Julius.webp' },
            { nome: 'Marx Francois', cargo: 'Conselheiro real', imagem: 'Marx.webp' },
          ],
        },
        {
          titulo: 'Capitães dos Cavaleiros Magicos',
          personagens: [
            { nome: 'Nozel Silva', cargo: 'Capitão - Águias de Prata', imagem: 'nozel.jpg' },
            { nome: 'Fuegoleon Vermillion', cargo: 'Capitão - Reis Leões Carmesins', imagem: 'fuegoleon.jpg' },
            { nome: 'Mereoleona Vermillion', cargo: 'Capitãs - Reis Leões Carmesins', imagem: 'mereoleona.jpeg' },
            { nome: 'Charlotte Roselei', cargo: 'Capitãs - Rosas Azuis', imagem: 'Charlotte.webp' },
            { nome: 'Dorothy Unsworth', cargo: 'Capitãs - Pavões Corais', imagem: 'dorothy.jpeg' },
            { nome: 'Jack the Ripper', cargo: 'Capitão - Louva-a-Deus Verdes', imagem: 'jack.jpeg' },
            { nome: 'Kaiser Granvell', cargo: 'Capitão - Orcas Púrpuras', imagem: 'kaiser.avif' },
            { nome: 'Yami Sukehiro', cargo: 'Capitão - Touros Negros', imagem: 'yami.jpg' },
            { nome: 'Rill Boismortier', cargo: 'Capitão - Cervos Cianos', imagem: 'rill.webp' },
            { nome: 'William Vangeance', cargo: 'Capitão - Alvorecer Dourado', imagem: 'vangeance.jpg' },
          ],
        },
        {
          titulo: 'Cavaleiros Magicos',
          personagens: [
            { nome: 'Asta', cargo: 'Cavaleiro magico dos Touros Negros', imagem: 'asta.png' },
            { nome: 'Yuno', cargo: 'Vice-capitão do Alvorecer Dourado', imagem: 'yuno.jpg' },
          ],
        },
      ],
    },
    {
      nome: 'Diamond',
      emblema: '◆',
      cor: '#5c6bc0',
      grupos: [
        {
          titulo: 'Comando superior',
          personagens: [
            { nome: 'Morris Libardirt', cargo: 'Cientista magico e oficial do reino', imagem: 'morris.jpeg' },
          ],
        },
        {
          titulo: 'Generais Resplandescentes',
          personagens: [
            { nome: 'Mars', cargo: 'Um dos oito generais', imagem: 'mars 8 generais.webp' },
            { nome: 'Ladros', cargo: 'Um dos oito generais', imagem: 'Ladros 8 generais.webp' },
          ],
        },
      ],
    },
    {
      nome: 'Heart',
      emblema: '♥',
      cor: '#d95d39',
      grupos: [
        {
          titulo: 'Rainha do Reino',
          personagens: [
            { nome: 'Loropechika', cargo: 'Rainha do Reino Heart', imagem: 'loropechika.jpeg' },
          ],
        },
        {
          titulo: 'Guardioes espirituais',
          personagens: [
            { nome: 'Gajah', cargo: 'Principal Guerreiro dos guardioes espirituais', imagem: 'gajah 5 g esp.jpg' },
            { nome: 'Floga', cargo: 'Guardia espiritual', imagem: 'floga 5 g esp.webp' },
            { nome: 'Potrof', cargo: 'Guardiao espiritual', imagem: 'potrof 5 g esp.jpg' },
            { nome: 'Sarado', cargo: 'Guardiao espiritual', imagem: 'sarado 5 g esp.webp' },
            { nome: 'Smurik', cargo: 'Guardiao espiritual', imagem: 'Smurik.webp' },
          ],
        },
      ],
    },
    {
      nome: 'Spade',
      emblema: '♠',
      cor: '#6a4c93',
      grupos: [
        {
          titulo: 'Triade Negra',
          personagens: [
            { nome: 'Dante Zogratis', cargo: 'Membro da Triade Negra', imagem: 'dante triade negra.webp' },
            { nome: 'Vanica Zogratis', cargo: 'Membro da Triade Negra', imagem: 'Vanica triade negra.webp' },
            { nome: 'Zenon Zogratis', cargo: 'Membro da Triade Negra', imagem: 'zenon triade negra.webp' },
          ],
        },
      ],
    },
  ])

  return { reinos }
})
