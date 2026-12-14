import { ref } from 'vue'
import { defineStore } from 'pinia'

// Cor de cada reino (usada na Hierarquia e em Personagens)
export const coresReino = {
  Clover: '#4f772d',
  Diamond: '#5c6bc0',
  Heart: '#d95d39',
  Spade: '#6a4c93',
}

export const useHierarquiaStore = defineStore('hierarquia', () => {
  const reinos = ref([
    {
      nome: 'Clover',
      emblema: '♣',
      cor: coresReino.Clover,
      grupos: [
        {
          titulo: 'Lideranca maxima',
          personagens: [
            { nome: 'Julius Novachrono', cargo: 'Rei Mago', imagem: 'julius.webp' },
            { nome: 'Marx Francois', cargo: 'Conselheiro real', imagem: 'marx.webp' },
          ],
        },
        {
          titulo: 'Capitães dos Cavaleiros Magicos',
          personagens: [
            { nome: 'Nozel Silva', cargo: 'Capitão - Águias de Prata', imagem: 'nozel.jpg' },
            { nome: 'Fuegoleon Vermillion', cargo: 'Capitão - Reis Leões Carmesins', imagem: 'fuegoleon.jpg' },
            { nome: 'Mereoleona Vermillion', cargo: 'Capitãs - Reis Leões Carmesins', imagem: 'mereoleona.jpg' },
            { nome: 'Charlotte Roselei', cargo: 'Capitãs - Rosas Azuis', imagem: 'charlotte.webp' },
            { nome: 'Dorothy Unsworth', cargo: 'Capitãs - Pavões Corais', imagem: 'dorothy.jpg' },
            { nome: 'Jack the Ripper', cargo: 'Capitão - Louva-a-Deus Verdes', imagem: 'jack.jpg' },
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
      cor: coresReino.Diamond,
      grupos: [
        {
          titulo: 'Comando superior',
          personagens: [
            { nome: 'Morris Libardirt', cargo: 'Cientista magico e oficial do reino', imagem: 'morris.jpg' },
          ],
        },
        {
          titulo: 'Generais Resplandescentes',
          personagens: [
            { nome: 'Mars', cargo: 'Um dos oito generais', imagem: 'mars.webp' },
            { nome: 'Ladros', cargo: 'Um dos oito generais', imagem: 'ladros.webp' },
          ],
        },
      ],
    },
    {
      nome: 'Heart',
      emblema: '♥',
      cor: coresReino.Heart,
      grupos: [
        {
          titulo: 'Rainha do Reino',
          personagens: [
            { nome: 'Loropechika', cargo: 'Rainha do Reino Heart', imagem: 'loropechika.jpg' },
          ],
        },
        {
          titulo: 'Guardioes espirituais',
          personagens: [
            { nome: 'Gajah', cargo: 'Principal Guerreiro dos guardioes espirituais', imagem: 'gajah.jpg' },
            { nome: 'Floga', cargo: 'Guardia espiritual', imagem: 'floga.webp' },
            { nome: 'Potrof', cargo: 'Guardiao espiritual', imagem: 'potrof.jpg' },
            { nome: 'Sarado', cargo: 'Guardiao espiritual', imagem: 'sarado.webp' },
            { nome: 'Smurik', cargo: 'Guardiao espiritual', imagem: 'smurik.webp' },
          ],
        },
      ],
    },
    {
      nome: 'Spade',
      emblema: '♠',
      cor: coresReino.Spade,
      grupos: [
        {
          titulo: 'Triade Negra',
          personagens: [
            { nome: 'Dante Zogratis', cargo: 'Membro da Triade Negra', imagem: 'dante.webp' },
            { nome: 'Vanica Zogratis', cargo: 'Membro da Triade Negra', imagem: 'vanica.webp' },
            { nome: 'Zenon Zogratis', cargo: 'Membro da Triade Negra', imagem: 'zenon.webp' },
          ],
        },
      ],
    },
  ])

  return { reinos }
})
