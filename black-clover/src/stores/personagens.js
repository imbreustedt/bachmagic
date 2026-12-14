import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

// Chave usada no localStorage do navegador
const CHAVE_FAVORITOS = 'black-clover:personagens-favoritos'

// Lê os favoritos salvos (retorna lista vazia se não houver nada ou se estiver corrompido)
function carregarFavoritos() {
  try {
    const salvo = localStorage.getItem(CHAVE_FAVORITOS)
    if (!salvo) return []
    const dados = JSON.parse(salvo)
    if (!Array.isArray(dados)) return []
    return dados.filter((item) => typeof item === 'string')
  } catch {
    return []
  }
}

export const usePersonagensStore = defineStore('personagens', () => {
  const personagens = ref([
    // ---------- Reino Clover ----------
    {
      nome: 'Asta',
      reino: 'Clover',
      imagem: 'asta.png',
      grupo: 'Touros Negros',
      especialidade: 'Antimagia',
      descricao:
        'Órfão criado na vila de Hage e nascido sem nenhuma mana. Compensa com treino pesado, determinação e o grimório de cinco folhas, que lhe dá espadas capazes de anular feitiços. Seu sonho é se tornar o Rei Mago.',
    },
    {
      nome: 'Yuno',
      reino: 'Clover',
      imagem: 'yuno.jpg',
      grupo: 'Alvorecer Dourado',
      especialidade: 'Magia do Vento',
      descricao:
        'Prodígio da magia e amigo de infância de Asta. Recebeu o raro grimório de quatro folhas e conta com a ajuda de um espírito do vento. Também almeja o posto de Rei Mago.',
    },
    {
      nome: 'Yami Sukehiro',
      reino: 'Clover',
      imagem: 'yami.jpg',
      grupo: 'Touros Negros',
      especialidade: 'Magia de Trevas',
      descricao:
        'Capitão dos Touros Negros, o esquadrão mais mal visto do reino. Direto e imprevisível, é um dos poucos capazes de encarar a Tríade Negra de igual para igual.',
    },
    {
      nome: 'Julius Novachrono',
      reino: 'Clover',
      imagem: 'julius.webp',
      grupo: 'Rei Mago',
      especialidade: 'Magia do Tempo',
      descricao:
        'Líder máximo dos Cavaleiros Mágicos do Reino Clover. Domina a Magia do Tempo e é considerado um dos magos mais poderosos de todo o mundo.',
    },
    {
      nome: 'Marx Francois',
      reino: 'Clover',
      imagem: 'marx.webp',
      grupo: 'Conselheiro real',
      especialidade: 'Magia de Memória',
      descricao:
        'Conselheiro de confiança do Rei Mago. Além de lidar com memórias, usa magia de comunicação para manter o reino conectado nos momentos de crise.',
    },
    {
      nome: 'William Vangeance',
      reino: 'Clover',
      imagem: 'vangeance.jpg',
      grupo: 'Alvorecer Dourado',
      especialidade: 'Magia da Árvore do Mundo',
      descricao:
        'Capitão do Alvorecer Dourado, esquadrão visto como um dos melhores do reino. Sua magia é tão rara que se tornou alvo da Tríade Negra.',
    },
    {
      nome: 'Nozel Silva',
      reino: 'Clover',
      imagem: 'nozel.jpg',
      grupo: 'Águias de Prata',
      especialidade: 'Magia de Mercúrio',
      descricao:
        'Capitão das Águias de Prata e irmão mais velho de Noelle. De temperamento frio e orgulhoso, usa mercúrio para formar armas e defesas.',
    },
    {
      nome: 'Fuegoleon Vermillion',
      reino: 'Clover',
      imagem: 'fuegoleon.jpg',
      grupo: 'Reis Leões Carmesins',
      especialidade: 'Magia de Fogo',
      descricao:
        'Capitão dos Reis Leões Carmesins. Respeitado pela nobreza e pelos subordinados, comanda as chamas tradicionais da família Vermillion.',
    },
    {
      nome: 'Mereoleona Vermillion',
      reino: 'Clover',
      imagem: 'mereoleona.jpg',
      grupo: 'Reis Leões Carmesins',
      especialidade: 'Magia de Fogo',
      descricao:
        'Irmã mais velha de Fuegoleon e uma das magas mais temidas do reino, conhecida pelo temperamento explosivo e pela força descomunal.',
    },
    {
      nome: 'Charlotte Roselei',
      reino: 'Clover',
      imagem: 'charlotte.webp',
      grupo: 'Rosas Azuis',
      especialidade: 'Magia de Espinhos',
      descricao:
        'Capitã das Rosas Azuis. Usa espinhos e vinhas afiadas para atacar e imobilizar, equilibrando elegância e ferocidade em combate.',
    },
    {
      nome: 'Dorothy Unsworth',
      reino: 'Clover',
      imagem: 'dorothy.jpg',
      grupo: 'Pavões Corais',
      especialidade: 'Magia de Sonho',
      descricao:
        'Capitã dos Pavões Corais. Prende os adversários em sonhos, atacando a mente em vez do corpo.',
    },
    {
      nome: 'Jack the Ripper',
      reino: 'Clover',
      imagem: 'jack.jpg',
      grupo: 'Louva-a-Deus Verdes',
      especialidade: 'Magia de Corte',
      descricao:
        'Capitão dos Louva-a-Deus Verdes, esquadrão formado apenas por plebeus. Cria lâminas de mana para lutar à curta, média e longa distância.',
    },
    {
      nome: 'Kaiser Granvell',
      reino: 'Clover',
      imagem: 'kaiser.avif',
      grupo: 'Orcas Púrpuras',
      especialidade: 'Magia de Vórtice',
      descricao:
        'Capitão das Orcas Púrpuras. Gentil e humilde, foge do estereótipo do líder arrogante, mas está longe de ser fraco.',
    },
    {
      nome: 'Rill Boismortier',
      reino: 'Clover',
      imagem: 'rill.webp',
      grupo: 'Cervos Cianos',
      especialidade: 'Magia de Pintura',
      descricao:
        'Capitão dos Cervos Cianos. Tranquilo e simpático, prefere pintar a cumprir tarefas, e é justamente a pintura que alimenta seus poderes.',
    },

    // ---------- Reino Diamond ----------
    {
      nome: 'Morris Libardirt',
      reino: 'Diamond',
      imagem: 'morris.jpg',
      grupo: 'Comando superior',
      especialidade: 'Magia de Modificação e Gravidade',
      descricao:
        'Cientista mágico e oficial do Reino Diamond. Une pesquisa e combate, usando a gravidade a seu favor.',
    },
    {
      nome: 'Mars',
      reino: 'Diamond',
      imagem: 'mars.webp',
      grupo: 'Generais Resplandecentes',
      especialidade: 'Magia de Cristal',
      descricao:
        'Um dos oito generais de Diamond. Ao lado de Ladros, liderou um exército para conquistar a Floresta das Bruxas.',
    },
    {
      nome: 'Ladros',
      reino: 'Diamond',
      imagem: 'ladros.webp',
      grupo: 'Generais Resplandecentes',
      especialidade: 'Comando militar',
      descricao:
        'General do Reino Diamond, parceiro de Mars nas campanhas militares do reino contra seus vizinhos.',
    },

    // ---------- Reino Heart ----------
    {
      nome: 'Loropechika',
      reino: 'Heart',
      imagem: 'loropechika.jpg',
      grupo: 'Governante do reino',
      especialidade: 'Liderança e memórias das antecessoras',
      descricao:
        'Líder do Reino Heart. Quando o reino é invadido, enfrenta Vanica Zogratis e recorre às memórias das princesas anteriores para entender seus inimigos.',
    },
    {
      nome: 'Gajah',
      reino: 'Heart',
      imagem: 'gajah.jpg',
      grupo: 'Guardiões Espirituais',
      especialidade: 'Mana da natureza',
      descricao:
        'O mais forte dos Guardiões Espirituais. Toma emprestada a mana do ambiente para realizar feitiços de enorme potência.',
    },
    {
      nome: 'Floga',
      reino: 'Heart',
      imagem: 'floga.webp',
      grupo: 'Guardiões Espirituais',
      especialidade: 'Treinamento de magos',
      descricao:
        'Guardião Espiritual que treinou Leopold Vermillion durante os seis meses de preparação dos Cavaleiros Mágicos.',
    },
    {
      nome: 'Potrof',
      reino: 'Heart',
      imagem: 'potrof.jpg',
      grupo: 'Guardiões Espirituais',
      especialidade: 'Treinamento de magos',
      descricao:
        'Guardião Espiritual responsável por treinar Charmy e Rill, dois magos talentosos, mas difíceis de manter focados.',
    },
    {
      nome: 'Sarado',
      reino: 'Heart',
      imagem: 'sarado.webp',
      grupo: 'Guardiões Espirituais',
      especialidade: 'Defesa do reino',
      descricao:
        'Guardiã Espiritual que defende o Reino Heart durante a invasão da Tríade Negra, enfrentando um dos discípulos sombrios de Vanica.',
    },
    {
      nome: 'Smurik',
      reino: 'Heart',
      imagem: 'smurik.webp',
      grupo: 'Guardiões Espirituais',
      especialidade: 'Treinamento de magos',
      descricao:
        'Guardião Espiritual que treinou Finral, incentivando-o a usar sua magia espacial de forma mais ofensiva.',
    },

    // ---------- Reino Spade ----------
    {
      nome: 'Dante Zogratis',
      reino: 'Spade',
      imagem: 'dante.webp',
      grupo: 'Tríade Negra',
      especialidade: 'Magia de Corpo e Gravidade',
      descricao:
        'Membro da Tríade Negra. Seu contrato com o demônio Lúcifero lhe dá poder gravitacional, usado ao lado de uma força física assustadora.',
    },
    {
      nome: 'Vanica Zogratis',
      reino: 'Spade',
      imagem: 'vanica.webp',
      grupo: 'Tríade Negra',
      especialidade: 'Magia de Sangue e maldições',
      descricao:
        'Membro da Tríade Negra. Hospedeira do demônio Megicula, amaldiçoa seus alvos e lidera um grupo de discípulos sombrios.',
    },
    {
      nome: 'Zenon Zogratis',
      reino: 'Spade',
      imagem: 'zenon.webp',
      grupo: 'Tríade Negra',
      especialidade: 'Magia de Ossos',
      descricao:
        'Membro da Tríade Negra, apontado por muitos fãs como o mais perigoso dos três irmãos.',
    },
  ])

  // ---------- Favoritos (persistidos com localStorage) ----------
  const favoritos = ref(carregarFavoritos())

  // Sempre que a lista mudar, salva no navegador
  watch(
    favoritos,
    (lista) => {
      try {
        localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(lista))
      } catch {
        // localStorage indisponível (modo privado, cota cheia...): segue sem salvar
      }
    },
    { deep: true },
  )

  const totalFavoritos = computed(() => favoritos.value.length)

  function ehFavorito(nome) {
    return favoritos.value.includes(nome)
  }

  function alternarFavorito(nome) {
    if (ehFavorito(nome)) {
      favoritos.value = favoritos.value.filter((item) => item !== nome)
    } else {
      favoritos.value = [...favoritos.value, nome]
    }
  }

  function limparFavoritos() {
    favoritos.value = []
  }

  return {
    personagens,
    favoritos,
    totalFavoritos,
    ehFavorito,
    alternarFavorito,
    limparFavoritos,
  }
})
