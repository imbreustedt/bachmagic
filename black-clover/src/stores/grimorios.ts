import { ref } from 'vue'
import { defineStore } from 'pinia'

export interface Grimorio {
  nome: string
  descricao: string
  imagem: string
}

export const useGrimoriosStore = defineStore('grimorios', () => {
  const grimorios = ref<Grimorio[]>([
    {
      nome: 'Grimório de três folhas',
      descricao: 'O grimório mais comum, recebido pela maioria dos magos. Suas folhas representam Fé, Esperança e Amor.',
      imagem: 'tres_folhas.png',
    },
    {
      nome: 'Grimório de quatro folhas',
      descricao: 'Um grimório raro, que dentro de uma quarta folha, vêm o Bom Agouro.',
      imagem: 'grimorio de 4 folhas.webp',
    },
    {
      nome: 'Grimório de cinco folhas',
      descricao: 'Um grimório incomum, que em uma quinta folha, se habita um Demônio.',
      imagem: 'grimorio de 5 folhas.webp',
    },
    {
      nome: 'Grimório do Reino Diamond',
      descricao: 'Grimório associado aos magos do Reino Diamond.',
      imagem: 'grimorio diamond.webp',
    },
    {
      nome: 'Grimório do Reino Heart',
      descricao: 'Grimório associado aos magos do Reino Heart.',
      imagem: 'grimorio heart.png',
    },
    {
      nome: 'Grimório do Reino Spade',
      descricao: 'Grimório associado aos magos do Reino Spade.',
      imagem: 'grimorio spade.jfif',
    },
  ])

  return { grimorios }
})
