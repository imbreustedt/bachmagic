import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface ItemCard {
  id: number
  titulo: string
  subtitulo: string
  descricao?: string
  imagem: string
}

interface JikanCharacterItem {
  role: string
  character: {
    mal_id: number
    name: string
    images: {
      jpg: {
        image_url: string
      }
    }
  }
}

function lerLista<T>(chave: string): T[] {
  try {
    const valor = localStorage.getItem(chave)
    return valor ? JSON.parse(valor) : []
  } catch {
    return []
  }
}

export const useBlackCloverStore = defineStore('blackClover', () => {
  const personagens = ref<ItemCard[]>([])
  const favoritos = ref<number[]>(lerLista<number>('bc_favoritos'))
  const carregando = ref(false)

  async function carregarPersonagens() {
    if (personagens.value.length > 0 || carregando.value) return

    carregando.value = true
    const customizados = lerLista<ItemCard>('bc_personagens_custom')

    try {
      const resposta = await fetch('https://api.jikan.moe/v4/anime/34572/characters')
      if (!resposta.ok) throw new Error(`Erro HTTP ${resposta.status}`)

      const dados = await resposta.json() as { data: JikanCharacterItem[] }
      const daApi: ItemCard[] = dados.data.slice(0, 20).map((item) => ({
        id: item.character.mal_id,
        titulo: item.character.name,
        subtitulo: item.role === 'Main' ? 'Personagem Principal' : 'Cavaleiro Mágico / Secundário',
        imagem: item.character.images.jpg.image_url
      }))

      personagens.value = [...customizados, ...daApi]
    } catch (erro) {
      console.error('Erro ao buscar personagens da API:', erro)
      personagens.value = customizados
    } finally {
      carregando.value = false
    }
  }

  function adicionarPersonagem(novo: Omit<ItemCard, 'id'>) {
    const itemComId: ItemCard = { ...novo, id: Date.now() }
    personagens.value.unshift(itemComId)

    const salvosLocal = lerLista<ItemCard>('bc_personagens_custom')
    salvosLocal.unshift(itemComId)
    localStorage.setItem('bc_personagens_custom', JSON.stringify(salvosLocal))
  }

  function Favoritar(id: number) {
    favoritos.value = favoritos.value.includes(id)
      ? favoritos.value.filter((favId) => favId !== id)
      : [...favoritos.value, id]

    localStorage.setItem('bc_favoritos', JSON.stringify(favoritos.value))
  }

  return {
    personagens,
    favoritos,
    carregando,
    carregarPersonagens,
    adicionarPersonagem,
    Favoritar
  }
})