import { ref } from 'vue'
import { defineStore } from 'pinia'

export const coresCategoria = {
  Elemental: '#4f772d',
  'Mente e Arte': '#d95d39',
  Conceitual: '#5c6bc0',
  Combate: '#6a4c93',
}

export const categoriasMagia = ['Elemental', 'Mente e Arte', 'Conceitual', 'Combate']

export const useMagiasStore = defineStore('magias', () => {
  const magias = ref([
    // ---------- Elemental ----------
    {
      nome: 'Magia do Vento',
      categoria: 'Elemental',
      usuario: 'Yuno',
      imagem: 'Clover/yuno.jpg',
      descricao:
        'Controla as correntes de ar para voar, cortar e se mover com enorme velocidade. No caso de Yuno, é amplificada pelo grimório de quatro folhas e por um espírito do vento.',
    },
    {
      nome: 'Magia de Fogo',
      categoria: 'Elemental',
      usuario: 'Fuegoleon Vermillion',
      imagem: 'Clover/fuegoleon.jpg',
      descricao:
        'Gera e molda chamas em ataques de grande poder destrutivo. É a marca da família Vermillion, que comanda os Reis Leões Carmesins.',
    },
    {
      nome: 'Magia de Mercúrio',
      categoria: 'Elemental',
      usuario: 'Nozel Silva',
      imagem: 'Clover/nozel.jpg',
      descricao:
        'Dá forma ao mercúrio líquido para criar armas, escudos e armaduras, servindo tanto para atacar quanto para defender.',
    },
    {
      nome: 'Magia da Árvore do Mundo',
      categoria: 'Elemental',
      usuario: 'William Vangeance',
      imagem: 'Clover/vangeance.jpg',
      descricao:
        'Magia rara e de ofensiva quase imbatível, tão cobiçada que seus usuários se tornam alvos da Tríade Negra.',
    },
    {
      nome: 'Magia de Vórtice',
      categoria: 'Elemental',
      usuario: 'Kaiser Granvell',
      imagem: 'Clover/kaiser.avif',
      descricao:
        'Cria redemoinhos e correntes giratórias que arrastam e esmagam tudo o que encontram pela frente.',
    },
    {
      nome: 'Magia de Espinhos',
      categoria: 'Elemental',
      usuario: 'Charlotte Roselei',
      imagem: 'Clover/charlotte.webp',
      descricao:
        'Faz crescer espinhos e vinhas afiadas capazes de ferir, prender e proteger. É a arma preferida da capitã das Rosas Azuis.',
    },
    {
      nome: 'Magia de Cristal',
      categoria: 'Elemental',
      usuario: 'Mars',
      imagem: 'Diamond/mars.webp',
      descricao:
        'Trabalha com cristais, uma das especialidades de Mars, general do Reino Diamond.',
    },

    // ---------- Mente e Arte ----------
    {
      nome: 'Magia de Sonho',
      categoria: 'Mente e Arte',
      usuario: 'Dorothy Unsworth',
      imagem: 'Clover/dorothy.jpg',
      descricao:
        'Prende o alvo em um sonho, atacando a mente em vez do corpo. Quem escapa dela, porém, deixa a usuária vulnerável.',
    },
    {
      nome: 'Magia de Memória',
      categoria: 'Mente e Arte',
      usuario: 'Marx Francois',
      imagem: 'Clover/marx.webp',
      descricao:
        'Trabalha com lembranças e, junto com a magia de comunicação, permite transmitir informações a distância.',
    },
    {
      nome: 'Magia de Pintura',
      categoria: 'Mente e Arte',
      usuario: 'Rill Boismortier',
      imagem: 'Clover/rill.webp',
      descricao:
        'Aquilo que o mago pinta passa a ter efeito real na batalha. Para Rill, a arte e o combate andam sempre juntos.',
    },

    // ---------- Conceitual ----------
    {
      nome: 'Antimagia',
      categoria: 'Conceitual',
      usuario: 'Asta',
      imagem: 'Clover/asta.png',
      descricao:
        'O poder do grimório de cinco folhas: espadas capazes de anular e cortar feitiços. Seu poder vem do demônio que habita o grimório.',
    },
    {
      nome: 'Magia do Tempo',
      categoria: 'Conceitual',
      usuario: 'Julius Novachrono',
      imagem: 'Clover/julius.webp',
      descricao:
        'Manipula o fluxo do tempo e também prende adversários. É uma das magias mais poderosas conhecidas e marca o Rei Mago.',
    },
    {
      nome: 'Magia de Trevas',
      categoria: 'Conceitual',
      usuario: 'Yami Sukehiro',
      imagem: 'Clover/yami.jpg',
      descricao:
        'Manipula a escuridão em golpes de enorme força. É rara e, por isso, também está na mira da Tríade Negra.',
    },
    {
      nome: 'Magia de Gravidade',
      categoria: 'Conceitual',
      usuario: 'Morris Libardirt',
      imagem: 'Diamond/morris.jpg',
      descricao:
        'Altera o peso e a atração dos corpos, podendo criar distorções no espaço. Combina muito bem com a magia de modificação do cientista de Diamond.',
    },

    // ---------- Combate ----------
    {
      nome: 'Magia de Corte',
      categoria: 'Combate',
      usuario: 'Jack the Ripper',
      imagem: 'Clover/jack.jpg',
      descricao:
        'Cria lâminas de mana para combate de curta, média e longa distância, sendo uma magia focada quase só em ataque.',
    },
    {
      nome: 'Magia de Sangue',
      categoria: 'Combate',
      usuario: 'Vanica Zogratis',
      imagem: 'Spade/vanica.webp',
      descricao:
        'Usada por Vanica junto com o poder do demônio Megicula, que lhe permite amaldiçoar seus alvos.',
    },
    {
      nome: 'Magia de Ossos',
      categoria: 'Combate',
      usuario: 'Zenon Zogratis',
      imagem: 'Spade/zenon.webp',
      descricao:
        'Magia baseada nos ossos, usada por Zenon, um dos três irmãos da Tríade Negra.',
    },
    {
      nome: 'Magia de Corpo',
      categoria: 'Combate',
      usuario: 'Dante Zogratis',
      imagem: 'Spade/dante.webp',
      descricao:
        'Magia voltada ao próprio corpo do usuário. Dante a combina com a gravidade concedida pelo demônio Lúcifero.',
    },
  ])

  const conceitos = ref([
    {
      titulo: 'Mana',
      texto:
        'É a energia que existe em todos os seres e no ambiente, e a base de toda magia. Quanto maior o controle sobre a mana, mais poderosos e precisos são os feitiços.',
    },
    {
      titulo: 'Grimório',
      texto:
        'Livro mágico recebido aos 15 anos que amplifica a magia do dono. Quanto mais folhas tem o trevo, mais raro ele é. Veja todos eles na página de Grimórios.',
    },
    {
      titulo: 'Antimagia',
      texto:
        'Poder do grimório de cinco folhas de Asta. Em vez de lançar feitiços, as espadas anulam e cortam a magia dos inimigos.',
    },
    {
      titulo: 'Espíritos e demônios',
      texto:
        'Alguns magos recebem a ajuda de espíritos, como o do vento de Yuno. Outros firmam contratos com demônios: Dante, Vanica e Zenon, da Tríade Negra, ganharam poderes assim.',
    },
  ])

  return { magias, conceitos }
})
