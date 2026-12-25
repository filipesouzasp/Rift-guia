// Gerado com os 144 campeões atuais de League of Legends: Wild Rift (Patch 7.3)
// Retratos oficiais: Riot Data Dragon 16.24.1 (+ arte dedicada para Norra, exclusiva do Wild Rift)
import { ChampionGuide } from './types';

export const FULL_ROSTER: ChampionGuide[] = [
  {
    "id": "aatrox",
    "name": "Aatrox",
    "title": "A Espada Darkin",
    "lane": "barao",
    "secondaryLane": "selva",
    "tier": "S",
    "roleClass": "Lutador · Duelo",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 52.7,
    "pickRate": 12.6,
    "banRate": 10.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Aatrox.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Aatrox (A Espada Darkin) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · duelo nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "eclipse",
      "cutelo_negro",
      "ceu_dividido",
      "danca_morte",
      "sinal_sterak"
    ],
    "situationalItems": [
      {
        "itemId": "semelhança_espiritual",
        "reason": "Amplifica toda a cura da passiva e do Ultimate."
      },
      {
        "itemId": "serracao_serylda",
        "reason": "Penetração de armadura e lentidão para acertar o Q."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Segunda vida crucial nas lutas de objetivo."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "triunfo",
        "lenda_aceleracao",
        "ate_morte"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "A Espada Darkin",
        "priority": 1,
        "description": "Aatrox bate sua espada no chão, causando Dano Físico. Ele pode bater até três vezes, cada vez em uma área de ação diferente."
      },
      {
        "key": "2",
        "name": "Correntes Infernais",
        "priority": 2,
        "description": "Aatrox bate no chão, causando dano ao primeiro inimigo atingido. Campeões e Monstros Grandes precisam sair da área de impacto rapidamente ou serão arrastados para o centro e receberão dano novamente."
      },
      {
        "key": "3",
        "name": "Avanço Umbral",
        "priority": 3,
        "description": "Passivamente, Aatrox se cura quando causa dano a Campeões inimigos. Quando ativado, ele avança em uma direção."
      },
      {
        "key": "R",
        "name": "Aniquilador de Mundos",
        "priority": 0,
        "description": "Aatrox libera sua forma demoníaca, aterrorizando tropas inimigas próximas, ganhando Dano de Ataque, cura aumentada e Velocidade de Movimento. Se ele conseguir uma eliminação, este efeito é estendido."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Sion",
          "championId": "sion",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Aatrox tem ferramentas melhores para controlar o ritmo das trocas contra Sion.",
          "tip": "Aproveite os primeiros níveis para pressionar Sion e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Urgot",
          "championId": "urgot",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Aatrox tem ferramentas melhores para controlar o ritmo das trocas contra Urgot.",
          "tip": "Aproveite os primeiros níveis para pressionar Urgot e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Camille",
          "championId": "camille",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Aatrox tem ferramentas melhores para controlar o ritmo das trocas contra Camille.",
          "tip": "Aproveite os primeiros níveis para pressionar Camille e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Teemo",
          "championId": "teemo",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Teemo costuma punir erros de posicionamento e vence trocas prolongadas contra Aatrox.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Ambessa",
          "championId": "ambessa",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Ambessa costuma punir erros de posicionamento e vence trocas prolongadas contra Aatrox.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Garen",
          "championId": "garen",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Garen costuma punir erros de posicionamento e vence trocas prolongadas contra Aatrox.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Smolder",
      "Yunara",
      "Ezreal",
      "Lee Sin"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando A Espada Darkin e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Aniquilador de Mundos no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "ahri",
    "name": "Ahri",
    "title": "A Raposa de Nove Caudas",
    "lane": "meio",
    "tier": "S",
    "roleClass": "Mago · Mobilidade / Burst",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 52.4,
    "pickRate": 11,
    "banRate": 8.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ahri.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Ahri (A Raposa de Nove Caudas) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · mobilidade / burst nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "maleficencia",
      "eco_luden",
      "orbe_infinito",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Segurança contra assassinos e foco."
      },
      {
        "itemId": "veu_banshee",
        "reason": "Bloqueia o primeiro controle de grupo."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura essencial contra sustain."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "impacto_repentino",
        "chamuscar",
        "transcendencia"
      ],
      "secondary": "faixa_mana"
    },
    "skills": [
      {
        "key": "1",
        "name": "Orbe da Ilusão",
        "priority": 1,
        "description": "Ahri lança e puxa de volta seu orbe, causando Dano Mágico na ida e Dano Verdadeiro na volta."
      },
      {
        "key": "2",
        "name": "Fogo de Raposa",
        "priority": 2,
        "description": "Ahri recebe um breve impulso de Velocidade de Movimento e lança três Fogos de Raposa que perseguem e atacam inimigos próximos."
      },
      {
        "key": "3",
        "name": "Encanto",
        "priority": 3,
        "description": "Ahri manda um beijo que causa dano e encanta um inimigo, interrompendo imediatamente qualquer habilidade de movimento em progresso e fazendo com que ele ande inofensivamente em sua direção."
      },
      {
        "key": "R",
        "name": "Ímpeto Espiritual",
        "priority": 0,
        "description": "Ahri avança e dispara raios de essência, causando dano a inimigos próximos. Ímpeto Espiritual pode ser conjurada até três vezes antes de entrar em Tempo de Recarga e ganha reconjurações adicionais ao eliminar Campeões inimigos."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Aurelion Sol",
          "championId": "aurelion_sol",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Ahri tem ferramentas melhores para controlar o ritmo das trocas contra Aurelion Sol.",
          "tip": "Aproveite os primeiros níveis para pressionar Aurelion Sol e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Diana",
          "championId": "diana",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Ahri tem ferramentas melhores para controlar o ritmo das trocas contra Diana.",
          "tip": "Aproveite os primeiros níveis para pressionar Diana e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Galio",
          "championId": "galio",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Ahri tem ferramentas melhores para controlar o ritmo das trocas contra Galio.",
          "tip": "Aproveite os primeiros níveis para pressionar Galio e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Aurora",
          "championId": "aurora",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Aurora costuma punir erros de posicionamento e vence trocas prolongadas contra Ahri.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Akshan",
          "championId": "akshan",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Akshan costuma punir erros de posicionamento e vence trocas prolongadas contra Ahri.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Katarina",
          "championId": "katarina",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Katarina costuma punir erros de posicionamento e vence trocas prolongadas contra Ahri.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ambessa",
      "Ezreal",
      "Leona",
      "Nidalee"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Orbe da Ilusão e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Ímpeto Espiritual no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "akali",
    "name": "Akali",
    "title": "A Assassina Renegada",
    "lane": "meio",
    "secondaryLane": "barao",
    "tier": "S",
    "roleClass": "Assassino Mágico",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 51.3,
    "pickRate": 6.7,
    "banRate": 12.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Akali.png",
    "emblemType": "fox",
    "accentFrom": "#1E1B4B",
    "accentTo": "#818CF8",
    "summary": "Akali (A Assassina Renegada) atua como assassino mágico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como assassino mágico nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "orbe_infinito",
      "perdicao_lich",
      "rabadon",
      "cajado_vazio",
      "ampulheta_zhonya"
    ],
    "situationalItems": [
      {
        "itemId": "criafendas",
        "reason": "Melhor contra times mais tanques e trocas longas."
      },
      {
        "itemId": "veu_banshee",
        "reason": "Proteção contra controle de grupo."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura essencial contra sustain."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "impacto_repentino",
        "globos_oculares",
        "golpe_misericordia"
      ],
      "secondary": "ventos_revigorantes"
    },
    "skills": [
      {
        "key": "1",
        "name": "Golpe dos Cinco Pontos",
        "priority": 1,
        "description": "Akali atira cinco kunais, causando redução de velocidade e dano com base em seu Dano de Ataque adicional e Poder de Habilidade."
      },
      {
        "key": "2",
        "name": "Proteção do Crepúsculo",
        "priority": 2,
        "description": "Akali solta uma proteção de fumaça e recebe Velocidade de Movimento por um curto período. Enquanto estiver dentro da proteção, Akali se torna invisível e não pode ser selecionada como alvo de habilidades e ataques inimigos. Atacar ou usar habilidades fará com que ela seja revelada brevemente."
      },
      {
        "key": "3",
        "name": "Investida Shuriken",
        "priority": 3,
        "description": "Salta para trás e atira uma shuriken para a frente, causando Dano Mágico. O primeiro inimigo ou nuvem de fumaça que forem atingidos são marcados. Conjure novamente para avançar ao alvo marcado, causando dano adicional."
      },
      {
        "key": "R",
        "name": "Execução Perfeita",
        "priority": 0,
        "description": "Akali salta em uma direção, causando dano aos inimigos que atingir. Conjurar novamente: Akali avança em uma direção, executando todos os inimigos que atingir."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Ryze",
          "championId": "ryze",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Akali tem ferramentas melhores para controlar o ritmo das trocas contra Ryze.",
          "tip": "Aproveite os primeiros níveis para pressionar Ryze e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Syndra",
          "championId": "syndra",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Akali tem ferramentas melhores para controlar o ritmo das trocas contra Syndra.",
          "tip": "Aproveite os primeiros níveis para pressionar Syndra e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Veigar",
          "championId": "veigar",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Akali tem ferramentas melhores para controlar o ritmo das trocas contra Veigar.",
          "tip": "Aproveite os primeiros níveis para pressionar Veigar e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Swain",
          "championId": "swain",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Swain costuma punir erros de posicionamento e vence trocas prolongadas contra Akali.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Aurelion Sol",
          "championId": "aurelion_sol",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Aurelion Sol costuma punir erros de posicionamento e vence trocas prolongadas contra Akali.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Yasuo",
          "championId": "yasuo",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Yasuo costuma punir erros de posicionamento e vence trocas prolongadas contra Akali.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Smolder",
      "Ambessa",
      "Ezreal",
      "Leona"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Golpe dos Cinco Pontos e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Execução Perfeita no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "akshan",
    "name": "Akshan",
    "title": "O Sentinela Rebelde",
    "lane": "meio",
    "secondaryLane": "dragao",
    "tier": "A",
    "roleClass": "Atirador · Assassino",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 51.2,
    "pickRate": 7.4,
    "banRate": 4,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Akshan.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Akshan (O Sentinela Rebelde) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · assassino nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "mata_craquens",
      "a_coletora",
      "gume_infinito",
      "lembrete_mortal",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "espada_rei_destruido",
        "reason": "Ótimo contra lutadores na rota do Meio."
      },
      {
        "itemId": "canhao_fumegante",
        "reason": "Alcance extra para pokear com passiva."
      },
      {
        "itemId": "limite_razao",
        "reason": "RM contra magos de explosão."
      }
    ],
    "runes": {
      "keystone": "fortalecimento",
      "primary": [
        "impacto_repentino",
        "brutal",
        "golpe_misericordia"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Bumerangue Vingativo",
        "priority": 1,
        "description": "Akshan arremessa um bumerangue que causa dano na ida e na volta, ganhando alcance a cada vez que atingir um inimigo."
      },
      {
        "key": "2",
        "name": "Rebeldia",
        "priority": 2,
        "description": "Akshan marca Campeões inimigos passivamente como Canalhas quando eles abatem Campeões aliados. Se Akshan abater um Canalha, ressuscita o aliado abatido, recebendo ouro adicional e removendo todas as marcas. Quando a Habilidade é ativada, Akshan fica camuflado, recebendo Velocidade de Movimento e Regeneração de Mana enquanto se move em direção a Canalhas. Akshan perde a camuflagem rapidamente enquanto não estiver em um arbusto ou próximo a um terreno."
      },
      {
        "key": "3",
        "name": "Impulso Heroico",
        "priority": 3,
        "description": "Akshan dispara um arpéu em um terreno e se balança ao redor dele, atirando repetidamente no inimigo mais próximo enquanto estiver se balançando. Ele pode saltar antecipadamente ou ser derrubado ao colidir com Campeões ou terrenos."
      },
      {
        "key": "R",
        "name": "Punição",
        "priority": 0,
        "description": "Akshan trava a mira em um Campeão inimigo e começa a armazenar balas. Ao terminar, ele dispara todas as balas armazenadas, causando dano com base na Vida perdida do primeiro Campeão, tropa ou estrutura que atingir."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Sylas",
          "championId": "sylas",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Akshan tem ferramentas melhores para controlar o ritmo das trocas contra Sylas.",
          "tip": "Aproveite os primeiros níveis para pressionar Sylas e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Twisted Fate",
          "championId": "twisted_fate",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Akshan tem ferramentas melhores para controlar o ritmo das trocas contra Twisted Fate.",
          "tip": "Aproveite os primeiros níveis para pressionar Twisted Fate e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vex",
          "championId": "vex",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Akshan tem ferramentas melhores para controlar o ritmo das trocas contra Vex.",
          "tip": "Aproveite os primeiros níveis para pressionar Vex e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Syndra",
          "championId": "syndra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Syndra costuma punir erros de posicionamento e vence trocas prolongadas contra Akshan.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Aurora",
          "championId": "aurora",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Aurora costuma punir erros de posicionamento e vence trocas prolongadas contra Akshan.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Zed",
          "championId": "zed",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Zed costuma punir erros de posicionamento e vence trocas prolongadas contra Akshan.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Nidalee",
      "Shen",
      "Smolder",
      "Ambessa"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Bumerangue Vingativo e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Punição no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "alistar",
    "name": "Alistar",
    "title": "O Minotauro",
    "lane": "suporte",
    "tier": "A",
    "roleClass": "Tanque · Iniciação",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 50.8,
    "pickRate": 6.6,
    "banRate": 2.8,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Alistar.png",
    "emblemType": "ram",
    "accentFrom": "#1E3A5F",
    "accentTo": "#60A5FA",
    "summary": "Alistar (O Minotauro) atua como tanque · iniciação no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · iniciação nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "convergencia_zeke",
      "promessa_protetor",
      "armadura_espinhos",
      "forca_natureza",
      "aproximacao_inverno"
    ],
    "situationalItems": [
      {
        "itemId": "couraca_defunto",
        "reason": "Velocidade para chegar no combo W+Q."
      },
      {
        "itemId": "coracao_congelado",
        "reason": "Reduz velocidade de ataque inimiga."
      },
      {
        "itemId": "redencao",
        "reason": "Cura em área extra para lutas longas."
      }
    ],
    "runes": {
      "keystone": "soberano_gelo",
      "primary": [
        "hexflash",
        "coragem_colosso",
        "perseveranca"
      ],
      "secondary": "fonte_vida"
    },
    "skills": [
      {
        "key": "1",
        "name": "Pulverizar",
        "priority": 1,
        "description": "Alistar golpeia o chão, causando dano a inimigos próximos e arremessando-os ao ar."
      },
      {
        "key": "2",
        "name": "Cabeçada",
        "priority": 2,
        "description": "Alistar atinge o inimigo com sua cabeça, causando dano e jogando o alvo para trás."
      },
      {
        "key": "3",
        "name": "Atropelar",
        "priority": 3,
        "description": "Alistar atropela unidades inimigas próximas, ignorando colisão com unidades e recebendo acúmulos caso cause dano a um Campeão inimigo. O próximo ataque básico com o máximo de acúmulos contra um Campeão inimigo causa Dano Mágico adicional e o atordoa."
      },
      {
        "key": "R",
        "name": "Vontade Indestrutível",
        "priority": 0,
        "description": "Alistar solta um urro selvagem, removendo todos os efeitos de Controle de Grupo de si mesmo, além de reduzir o Dano Físico e Mágico enquanto durar o efeito."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Janna",
          "championId": "janna",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Alistar tem ferramentas melhores para controlar o ritmo das trocas contra Janna.",
          "tip": "Aproveite os primeiros níveis para pressionar Janna e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Lulu",
          "championId": "lulu",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Alistar tem ferramentas melhores para controlar o ritmo das trocas contra Lulu.",
          "tip": "Aproveite os primeiros níveis para pressionar Lulu e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Nami",
          "championId": "nami",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Alistar tem ferramentas melhores para controlar o ritmo das trocas contra Nami.",
          "tip": "Aproveite os primeiros níveis para pressionar Nami e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Karma",
          "championId": "karma",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Karma costuma punir erros de posicionamento e vence trocas prolongadas contra Alistar.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Leona",
          "championId": "leona",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Leona costuma punir erros de posicionamento e vence trocas prolongadas contra Alistar.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Senna",
          "championId": "senna",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Senna costuma punir erros de posicionamento e vence trocas prolongadas contra Alistar.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Hwei",
      "Lissandra",
      "Mordekaiser",
      "Orianna"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Pulverizar e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Vontade Indestrutível no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "ambessa",
    "name": "Ambessa",
    "title": "Matriarca da Guerra",
    "lane": "barao",
    "secondaryLane": "selva",
    "tier": "S+",
    "roleClass": "Lutador · Mobilidade",
    "damageType": "Físico",
    "difficulty": "Difícil",
    "winRate": 53.3,
    "pickRate": 13.7,
    "banRate": 19.5,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ambessa.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Ambessa (Matriarca da Guerra) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · mobilidade nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_dinamismo",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "eclipse",
      "cutelo_negro",
      "danca_morte",
      "sinal_sterak",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "serracao_serylda",
        "reason": "Mais penetração de armadura contra tanques."
      },
      {
        "itemId": "mandibula_malmortius",
        "reason": "Proteção essencial contra explosão mágica."
      },
      {
        "itemId": "presa_serpente",
        "reason": "Reduz escudos de inimigos com escudo forte."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "impacto_repentino",
        "brutal",
        "ate_morte"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Golpe Ardiloso / Pancada Cortante",
        "priority": 1,
        "description": "Ambessa golpeia com seus cães-dragão em um semicírculo à frente, causando dano adicional aos inimigos atingidos pelas lâminas. Atingir um inimigo transformará a próxima conjuração desta Habilidade por um curto período, fazendo com que ela golpeie em linha reta com seus cães-dragão, causando dano adicional ao primeiro inimigo atingido."
      },
      {
        "key": "2",
        "name": "Repúdio",
        "priority": 2,
        "description": "Ambessa recebe Escudo, canaliza por um curto período e golpeia o chão, causando dano aos inimigos próximos. Caso bloqueie qualquer dano de unidades que não sejam tropas enquanto canaliza, a Habilidade causará dano aumentado."
      },
      {
        "key": "3",
        "name": "Lacerar",
        "priority": 3,
        "description": "Ambessa chicoteia seus cães-dragão ao redor de si, causando dano e Lentidão a inimigos próximos. Iniciar Passo do Cão-dragão com esta Habilidade faz com que ela golpeie uma segunda vez no fim do avanço."
      },
      {
        "key": "R",
        "name": "Execução Pública",
        "priority": 0,
        "description": "Ambessa avança até o Campeão inimigo mais distante em uma linha reta e o suprime ao chegar. Então, ela arremessa o inimigo no chão, causando dano e deixando-o Atordoado."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Garen",
          "championId": "garen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Ambessa tem ferramentas melhores para controlar o ritmo das trocas contra Garen.",
          "tip": "Aproveite os primeiros níveis para pressionar Garen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Gwen",
          "championId": "gwen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Ambessa tem ferramentas melhores para controlar o ritmo das trocas contra Gwen.",
          "tip": "Aproveite os primeiros níveis para pressionar Gwen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kayle",
          "championId": "kayle",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Ambessa tem ferramentas melhores para controlar o ritmo das trocas contra Kayle.",
          "tip": "Aproveite os primeiros níveis para pressionar Kayle e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Gnar",
          "championId": "gnar",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Gnar costuma punir erros de posicionamento e vence trocas prolongadas contra Ambessa.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Fiora",
          "championId": "fiora",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Fiora costuma punir erros de posicionamento e vence trocas prolongadas contra Ambessa.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Mordekaiser",
          "championId": "mordekaiser",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Mordekaiser costuma punir erros de posicionamento e vence trocas prolongadas contra Ambessa.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Leona",
      "Mel",
      "Orianna",
      "Shyvana"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Golpe Ardiloso / Pancada Cortante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Execução Pública no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "amumu",
    "name": "Amumu",
    "title": "A Múmia Triste",
    "lane": "selva",
    "secondaryLane": "suporte",
    "tier": "S",
    "roleClass": "Tanque · Iniciação",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 52.7,
    "pickRate": 12.3,
    "banRate": 10.6,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Amumu.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Amumu (A Múmia Triste) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · iniciação nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "egide_fogo",
      "coracao_aco",
      "armadura_espinhos",
      "mascara_abissal",
      "jak_sho"
    ],
    "situationalItems": [
      {
        "itemId": "liandry",
        "reason": "Mais dano se o time precisar de AP."
      },
      {
        "itemId": "forca_natureza",
        "reason": "RM contra magos de dano contínuo."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Segura atiradores de crítico."
      }
    ],
    "runes": {
      "keystone": "soberano_gelo",
      "primary": [
        "coragem_colosso",
        "perseveranca",
        "crescimento_excessivo"
      ],
      "secondary": "triunfo"
    },
    "skills": [
      {
        "key": "1",
        "name": "Lançar Bandagens",
        "priority": 1,
        "description": "Amumu lança uma bandagem pegajosa em seu alvo e se lança em sua direção, causando dano e atordoamento."
      },
      {
        "key": "2",
        "name": "Desespero",
        "priority": 2,
        "description": "Tomados pela angústia, inimigos próximos perdem um percentual de sua Vida máxima a cada segundo e suas Maldições são restauradas."
      },
      {
        "key": "3",
        "name": "Chilique",
        "priority": 3,
        "description": "Reduz permanentemente o Dano Físico que Amumu sofreria. Amumu pode liberar sua fúria, causando dano a inimigos próximos. Sempre que Amumu é atingido, o Tempo de Recarga de Chilique é reduzido."
      },
      {
        "key": "R",
        "name": "A Maldição da Múmia Triste",
        "priority": 0,
        "description": "Amumu amarra unidades inimigas ao seu redor com ataduras, aplicando Maldição, causando dano e atordoando-as."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Viego",
          "championId": "viego",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Amumu tem ferramentas melhores para controlar o ritmo das trocas contra Viego.",
          "tip": "Aproveite os primeiros níveis para pressionar Viego e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Evelynn",
          "championId": "evelynn",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Amumu tem ferramentas melhores para controlar o ritmo das trocas contra Evelynn.",
          "tip": "Aproveite os primeiros níveis para pressionar Evelynn e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Hecarim",
          "championId": "hecarim",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Amumu tem ferramentas melhores para controlar o ritmo das trocas contra Hecarim.",
          "tip": "Aproveite os primeiros níveis para pressionar Hecarim e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Warwick",
          "championId": "warwick",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Warwick costuma punir erros de posicionamento e vence trocas prolongadas contra Amumu.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lillia",
          "championId": "lillia",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Lillia costuma punir erros de posicionamento e vence trocas prolongadas contra Amumu.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lee Sin",
          "championId": "lee_sin",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Lee Sin costuma punir erros de posicionamento e vence trocas prolongadas contra Amumu.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Hwei",
      "Lissandra",
      "Mordekaiser",
      "Shen"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Lançar Bandagens e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use A Maldição da Múmia Triste no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "annie",
    "name": "Annie",
    "title": "A Criança Sombria",
    "lane": "suporte",
    "secondaryLane": "meio",
    "tier": "S",
    "roleClass": "Mago · Explosão",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 51.6,
    "pickRate": 8.1,
    "banRate": 6.4,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Annie.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Annie (A Criança Sombria) atua como mago · suporte no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · explosão nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "maleficencia",
      "orbe_infinito",
      "rabadon",
      "cinturao_hextec",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "eco_luden",
        "reason": "Pressão de onda e poke adicional."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Sobrevive após entrar com Flash+R."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura com o Tibbers."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "globos_oculares",
        "arcanista_axioma",
        "golpe_misericordia"
      ],
      "secondary": "faixa_mana"
    },
    "skills": [
      {
        "key": "1",
        "name": "Desintegrar",
        "priority": 1,
        "description": "Annie arremessa uma bola de fogo infundida em Mana, causando dano e recuperando o custo de Mana caso o alvo seja destruído."
      },
      {
        "key": "2",
        "name": "Incinerar",
        "priority": 2,
        "description": "Annie conjura um ardente cone de fogo, causando dano em todos os inimigos na área."
      },
      {
        "key": "3",
        "name": "Escudo Fundido",
        "priority": 3,
        "description": "Annie concede um Escudo e um impulso de Velocidade de Movimento a si ou a um aliado, causando dano a inimigos que a atingirem com Ataques ou Habilidades."
      },
      {
        "key": "R",
        "name": "Invocar: Tibbers",
        "priority": 0,
        "description": "Annie dá vida ao urso Tibbers, causando dano a unidades na área. Tibbers pode atacar e também queimar inimigos que ficarem próximos a ele."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Sona",
          "championId": "sona",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Annie tem ferramentas melhores para controlar o ritmo das trocas contra Sona.",
          "tip": "Aproveite os primeiros níveis para pressionar Sona e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Yuumi",
          "championId": "yuumi",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Annie tem ferramentas melhores para controlar o ritmo das trocas contra Yuumi.",
          "tip": "Aproveite os primeiros níveis para pressionar Yuumi e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Bardo",
          "championId": "bardo",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Annie tem ferramentas melhores para controlar o ritmo das trocas contra Bardo.",
          "tip": "Aproveite os primeiros níveis para pressionar Bardo e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Soraka",
          "championId": "soraka",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Soraka costuma punir erros de posicionamento e vence trocas prolongadas contra Annie.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Milio",
          "championId": "milio",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Milio costuma punir erros de posicionamento e vence trocas prolongadas contra Annie.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Leona",
          "championId": "leona",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Leona costuma punir erros de posicionamento e vence trocas prolongadas contra Annie.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Sylas",
      "Ambessa",
      "Hwei",
      "Lissandra"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Desintegrar e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Invocar: Tibbers no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "ashe",
    "name": "Ashe",
    "title": "A Arqueira do Gelo",
    "lane": "dragao",
    "secondaryLane": "suporte",
    "tier": "A",
    "roleClass": "Atirador · Utilidade",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 50.2,
    "pickRate": 4.7,
    "banRate": 1.5,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ashe.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Ashe (A Arqueira do Gelo) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · utilidade nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "sedenta_sangue",
      "furacao_runaan",
      "gume_infinito",
      "lembrete_mortal",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "mata_craquens",
        "reason": "Mais dano em alvo único."
      },
      {
        "itemId": "espada_rei_destruido",
        "reason": "Lento + % de vida contra tanques."
      },
      {
        "itemId": "limite_razao",
        "reason": "Defesa contra magos."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "brutal",
        "lenda_espontaneidade",
        "golpe_misericordia"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Concentração",
        "priority": 1,
        "description": "Ashe acumula Foco ao atacar. Quando o Foco chega ao máximo, Ashe pode conjurar Concentração para consumir todos os acúmulos de Foco, aumentando temporariamente sua Velocidade de Ataque e transformando seu ataque básico em uma poderosa rajada de ataques pela duração do efeito."
      },
      {
        "key": "2",
        "name": "Rajada",
        "priority": 2,
        "description": "Ashe dispara flechas em cone, causando dano aumentado. Também aplica Tiro Congelado."
      },
      {
        "key": "3",
        "name": "Olhar do Falcão",
        "priority": 3,
        "description": "Ashe envia seu Espírito do Falcão em uma missão de exploração em qualquer ponto do mapa."
      },
      {
        "key": "R",
        "name": "Flecha de Cristal Encantada",
        "priority": 0,
        "description": "Ashe dispara um projétil de gelo em linha reta. Se a flecha colidir com um Campeão inimigo, ela causa dano e o atordoa. A duração do atordoamento depende da distância percorrida pela flecha. Além disso, unidades inimigas próximas recebem dano e lentidão."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Zeri",
          "championId": "zeri",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Ashe tem ferramentas melhores para controlar o ritmo das trocas contra Zeri.",
          "tip": "Aproveite os primeiros níveis para pressionar Zeri e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Draven",
          "championId": "draven",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Ashe tem ferramentas melhores para controlar o ritmo das trocas contra Draven.",
          "tip": "Aproveite os primeiros níveis para pressionar Draven e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Jinx",
          "championId": "jinx",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Ashe tem ferramentas melhores para controlar o ritmo das trocas contra Jinx.",
          "tip": "Aproveite os primeiros níveis para pressionar Jinx e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Caitlyn",
          "championId": "caitlyn",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Caitlyn costuma punir erros de posicionamento e vence trocas prolongadas contra Ashe.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Samira",
          "championId": "samira",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Samira costuma punir erros de posicionamento e vence trocas prolongadas contra Ashe.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Miss Fortune",
          "championId": "miss_fortune",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Miss Fortune costuma punir erros de posicionamento e vence trocas prolongadas contra Ashe.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shen",
      "Sylas",
      "Braum",
      "Lee Sin"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Concentração e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Flecha de Cristal Encantada no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "aurelion_sol",
    "name": "Aurelion Sol",
    "title": "O Forjador de Estrelas",
    "lane": "meio",
    "tier": "A",
    "roleClass": "Mago · Escalonamento",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 50.1,
    "pickRate": 4.5,
    "banRate": 1.3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/AurelionSol.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Aurelion Sol (O Forjador de Estrelas) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · escalonamento nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "barreira"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "bastao_eras",
      "cajado_arcanjo",
      "liandry",
      "cetro_rylai",
      "rabadon"
    ],
    "situationalItems": [
      {
        "itemId": "cajado_vazio",
        "reason": "Penetração contra tanques de RM."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Protege enquanto acumula poeira estelar."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura em área no E e Q."
      }
    ],
    "runes": {
      "keystone": "cometa_arcano",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "tempestade_crescente"
      ],
      "secondary": "golpe_misericordia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Sopro de Luz",
        "priority": 1,
        "description": "Aurelion Sol canaliza seu hálito de dragão por alguns segundos, causando dano ao primeiro inimigo atingido e espalhando dano reduzido a inimigos próximos. O hálito causará dano adicional para cada segundo que for canalizado diretamente em um inimigo, ficando mais forte à medida que coleta mais Poeira Estelar. Essa habilidade coleta Poeira Estelar se o alvo for um Campeão."
      },
      {
        "key": "2",
        "name": "Voo Astral",
        "priority": 2,
        "description": "Aurelion Sol voa sobre terrenos na direção-alvo. Enquanto estiver nesse estado, ele pode conjurar outras habilidades. Sopro de Luz não tem mais Tempo de Recarga ou duração máxima de canalização e causa dano aumentado durante o voo. O Tempo de Recarga restante de Voo Astral é reduzido sempre que um Campeão inimigo que sofreu dano recente de Aurelion Sol morre. Poeira Estelar aumenta o alcance máximo de Voo Astral."
      },
      {
        "key": "3",
        "name": "Singularidade",
        "priority": 3,
        "description": "Aurelion Sol invoca um buraco negro, causando dano aos inimigos e puxando-os lentamente para o centro. A Habilidade concede Poeira Estelar sempre que um inimigo morre dentro do buraco negro e a cada segundo que um Campeão inimigo passar preso dentro dele. O centro do buraco negro executa inimigos que estiverem com a Vida abaixo de uma determinada porcentagem da Vida máxima. Poeira Estelar aumenta a área e o limiar de execução de Singularidade."
      },
      {
        "key": "R",
        "name": "Estrela Cadente/Os Céus Caem",
        "priority": 0,
        "description": "Estrela Cadente: Aurelion Sol faz uma estrela cair na terra. O impacto causa Dano Mágico e atordoa inimigos, além de conceder Poeira Estelar a cada Campeão inimigo atingido. Coletar Poeira Estelar o suficiente faz a próxima Estrela Cadente de Aurelion Sol se tornar Os Céus Caem. Os Céus Caem: Aurelion Sol faz cair uma estrela gigante dos céus com zona de impacto e dano aumentados, além de arremessar ao ar os inimigos em vez de atordoá-los. Depois, uma onda de choque se espalha a partir do limite da zona de impacto, causando dano e Lentidão aos inimigos atingidos. Poeira Estelar aumenta a área de impacto tanto de Estrela Cadente quanto de Os Céus Caem."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Ahri",
          "championId": "ahri",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Aurelion Sol tem ferramentas melhores para controlar o ritmo das trocas contra Ahri.",
          "tip": "Aproveite os primeiros níveis para pressionar Ahri e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Aurora",
          "championId": "aurora",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Aurelion Sol tem ferramentas melhores para controlar o ritmo das trocas contra Aurora.",
          "tip": "Aproveite os primeiros níveis para pressionar Aurora e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Ekko",
          "championId": "ekko",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Aurelion Sol tem ferramentas melhores para controlar o ritmo das trocas contra Ekko.",
          "tip": "Aproveite os primeiros níveis para pressionar Ekko e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Akali",
          "championId": "akali",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Akali costuma punir erros de posicionamento e vence trocas prolongadas contra Aurelion Sol.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lissandra",
          "championId": "lissandra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Lissandra costuma punir erros de posicionamento e vence trocas prolongadas contra Aurelion Sol.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Irelia",
          "championId": "irelia",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Irelia costuma punir erros de posicionamento e vence trocas prolongadas contra Aurelion Sol.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shen",
      "Smolder",
      "Ambessa",
      "Ezreal"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Sopro de Luz e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Estrela Cadente/Os Céus Caem no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "aurora",
    "name": "Aurora",
    "title": "A Bruxa Entre Mundos",
    "lane": "meio",
    "secondaryLane": "barao",
    "tier": "S",
    "roleClass": "Mago de Batalha · Mobilidade",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 52.7,
    "pickRate": 12.2,
    "banRate": 10.5,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Aurora.png",
    "emblemType": "fox",
    "accentFrom": "#1E1B4B",
    "accentTo": "#818CF8",
    "summary": "Aurora (A Bruxa Entre Mundos) atua como assassino mágico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago de batalha · mobilidade nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "bastao_eras",
      "criafendas",
      "orbe_infinito",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "impulso_cosmico",
        "reason": "Mais mobilidade para caitar na luta."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Permite outplay dentro da arena do R."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura em área."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "impacto_repentino",
        "globos_oculares",
        "golpe_misericordia"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Feitiço Dúplice",
        "priority": 1,
        "description": "Aurora envia um projétil que amaldiçoa qualquer inimigo que atingir. Ela pode reconjurar a Habilidade para puxar de volta as maldições ativas na direção dela, causando dano a inimigos atingidos no caminho."
      },
      {
        "key": "2",
        "name": "Através do Véu",
        "priority": 2,
        "description": "Aurora salta em uma direção escolhida, entrando no reino espiritual ao aterrissar, ficando invisível e recebendo Velocidade de Movimento por um breve período."
      },
      {
        "key": "3",
        "name": "Estranheza",
        "priority": 3,
        "description": "Aurora converge os reinos, lançando uma explosão de magia espiritual que causa dano e Lentidão a inimigos antes que ela salte de volta em segurança."
      },
      {
        "key": "R",
        "name": "Entre Mundos",
        "priority": 0,
        "description": "Aurora salta em uma direção escolhida, liberando uma onda de choque que causa dano e Lentidão a inimigos atingidos. Depois, Aurora cria uma área que causa Lentidão a inimigos, permitindo que ela se teleporte de um lado a outro da área."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Brand",
          "championId": "brand",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Aurora tem ferramentas melhores para controlar o ritmo das trocas contra Brand.",
          "tip": "Aproveite os primeiros níveis para pressionar Brand e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Fizz",
          "championId": "fizz",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Aurora tem ferramentas melhores para controlar o ritmo das trocas contra Fizz.",
          "tip": "Aproveite os primeiros níveis para pressionar Fizz e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Hwei",
          "championId": "hwei",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Aurora tem ferramentas melhores para controlar o ritmo das trocas contra Hwei.",
          "tip": "Aproveite os primeiros níveis para pressionar Hwei e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Diana",
          "championId": "diana",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Diana costuma punir erros de posicionamento e vence trocas prolongadas contra Aurora.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lissandra",
          "championId": "lissandra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Lissandra costuma punir erros de posicionamento e vence trocas prolongadas contra Aurora.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lux",
          "championId": "lux",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Lux costuma punir erros de posicionamento e vence trocas prolongadas contra Aurora.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ezreal",
      "Leona",
      "Nidalee",
      "Shen"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Feitiço Dúplice e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Entre Mundos no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "bardo",
    "name": "Bardo",
    "title": "O Protetor Andarilho",
    "lane": "suporte",
    "tier": "A",
    "roleClass": "Suporte · Roaming / Utilidade",
    "damageType": "Mágico",
    "difficulty": "Difícil",
    "winRate": 50.7,
    "pickRate": 6.2,
    "banRate": 2.5,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Bard.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Bardo (O Protetor Andarilho) atua como mago · suporte no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como suporte · roaming / utilidade nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "exaustao"
    ],
    "boots": "botas_rapidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "couraca_defunto",
      "mandato_imperial",
      "canhao_fumegante",
      "redencao",
      "forca_natureza"
    ],
    "situationalItems": [
      {
        "itemId": "promessa_protetor",
        "reason": "Ótimo para proteger o atirador de assassinos."
      },
      {
        "itemId": "bencao_mikael",
        "reason": "Remove controle de grupo pesado."
      },
      {
        "itemId": "coracao_congelado",
        "reason": "Segura atiradores de velocidade de ataque."
      }
    ],
    "runes": {
      "keystone": "agilidade_pes",
      "primary": [
        "celeridade",
        "fonte_vida",
        "cacador_incansavel"
      ],
      "secondary": "hexflash"
    },
    "skills": [
      {
        "key": "1",
        "name": "Prisão Cósmica",
        "priority": 1,
        "description": "Bardo dispara um projétil que causa Lentidão ao primeiro inimigo atingido, mantendo seu trajeto em seguida. Caso atinja uma parede, atordoará o alvo inicial; caso atinja outro inimigo, ambos serão atordoados."
      },
      {
        "key": "2",
        "name": "Santuário do Protetor",
        "priority": 2,
        "description": "Revela um santuário de Vida que fica mais forte ao longo de um curto período, desaparecendo depois de curar e acelerar o primeiro aliado que o tocar."
      },
      {
        "key": "3",
        "name": "Jornada Mágica",
        "priority": 3,
        "description": "Bardo abre um portal em terreno próximo. Tanto aliados quanto inimigos podem fazer uma viagem de ida através deste terreno ao entrar pelo portal."
      },
      {
        "key": "R",
        "name": "Têmpera do Destino",
        "priority": 0,
        "description": "Bardo desfere um arco de energia espiritual em um local-alvo, colocando todos os Campeões, tropas, monstros e torres atingidos em estase por um curto período de tempo."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Rell",
          "championId": "rell",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Bardo tem ferramentas melhores para controlar o ritmo das trocas contra Rell.",
          "tip": "Aproveite os primeiros níveis para pressionar Rell e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Sona",
          "championId": "sona",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Bardo tem ferramentas melhores para controlar o ritmo das trocas contra Sona.",
          "tip": "Aproveite os primeiros níveis para pressionar Sona e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Yuumi",
          "championId": "yuumi",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Bardo tem ferramentas melhores para controlar o ritmo das trocas contra Yuumi.",
          "tip": "Aproveite os primeiros níveis para pressionar Yuumi e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Senna",
          "championId": "senna",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Senna costuma punir erros de posicionamento e vence trocas prolongadas contra Bardo.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Pyke",
          "championId": "pyke",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Pyke costuma punir erros de posicionamento e vence trocas prolongadas contra Bardo.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Braum",
          "championId": "braum",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Braum costuma punir erros de posicionamento e vence trocas prolongadas contra Bardo.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shen",
      "Smolder",
      "Yunara",
      "Ezreal"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Prisão Cósmica e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Têmpera do Destino no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "blitzcrank",
    "name": "Blitzcrank",
    "title": "O Grande Golem a Vapor",
    "lane": "suporte",
    "tier": "A",
    "roleClass": "Tanque · Puxão",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 51.1,
    "pickRate": 7.4,
    "banRate": 3.5,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Blitzcrank.png",
    "emblemType": "ram",
    "accentFrom": "#1E3A5F",
    "accentTo": "#60A5FA",
    "summary": "Blitzcrank (O Grande Golem a Vapor) atua como tanque · iniciação no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · puxão nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_rapidez",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "convergencia_zeke",
      "aproximacao_inverno",
      "promessa_protetor",
      "coracao_congelado",
      "forca_natureza"
    ],
    "situationalItems": [
      {
        "itemId": "couraca_defunto",
        "reason": "Mais velocidade para acertar o gancho (Q)."
      },
      {
        "itemId": "armadura_espinhos",
        "reason": "Corta-cura necessário contra ADCs."
      },
      {
        "itemId": "redencao",
        "reason": "Utilidade extra após a iniciação."
      }
    ],
    "runes": {
      "keystone": "soberano_gelo",
      "primary": [
        "hexflash",
        "coragem_colosso",
        "fonte_vida"
      ],
      "secondary": "faixa_mana"
    },
    "skills": [
      {
        "key": "1",
        "name": "Puxão Biônico",
        "priority": 1,
        "description": "Blitzcrank dispara a mão direita para pegar um inimigo no trajeto, causando dano e puxando-o em sua direção."
      },
      {
        "key": "2",
        "name": "Turbo",
        "priority": 2,
        "description": "Blitzcrank sobrecarrega-se para aumentar drasticamente suas Velocidades de Ataque e de Movimento. Após o fim do efeito, sofre Lentidão temporariamente."
      },
      {
        "key": "3",
        "name": "Punho do Poder",
        "priority": 3,
        "description": "Blitzcrank carrega seu punho para fazer com que o próximo Ataque cause o dobro de dano e arremesse o alvo ao ar."
      },
      {
        "key": "R",
        "name": "Campo Estático",
        "priority": 0,
        "description": "Inimigos atacados por Blitzcrank são marcados e sofrem dano de eletricidade após 1s. Ele também pode ativar esta habilidade para remover escudos de inimigos próximos, causar dano e silenciá-los brevemente."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Yuumi",
          "championId": "yuumi",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Blitzcrank tem ferramentas melhores para controlar o ritmo das trocas contra Yuumi.",
          "tip": "Aproveite os primeiros níveis para pressionar Yuumi e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Annie",
          "championId": "annie",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Blitzcrank tem ferramentas melhores para controlar o ritmo das trocas contra Annie.",
          "tip": "Aproveite os primeiros níveis para pressionar Annie e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Janna",
          "championId": "janna",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Blitzcrank tem ferramentas melhores para controlar o ritmo das trocas contra Janna.",
          "tip": "Aproveite os primeiros níveis para pressionar Janna e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Zilean",
          "championId": "zilean",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Zilean costuma punir erros de posicionamento e vence trocas prolongadas contra Blitzcrank.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Senna",
          "championId": "senna",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Senna costuma punir erros de posicionamento e vence trocas prolongadas contra Blitzcrank.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Milio",
          "championId": "milio",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Milio costuma punir erros de posicionamento e vence trocas prolongadas contra Blitzcrank.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shyvana",
      "Sylas",
      "Ambessa",
      "Hwei"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Puxão Biônico e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Campo Estático no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "brand",
    "name": "Brand",
    "title": "A Vingança Flamejante",
    "lane": "meio",
    "secondaryLane": "suporte",
    "tier": "B",
    "roleClass": "Mago · Dano Contínuo",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 49.4,
    "pickRate": 3.8,
    "banRate": 3.7,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Brand.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Brand (A Vingança Flamejante) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · dano contínuo nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "liandry",
      "cetro_rylai",
      "orbe_infinito",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura quase permanente com a passiva."
      },
      {
        "itemId": "tocha_chama_negra",
        "reason": "Aumenta ainda mais o dano por segundo."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Sobrevive após soltar todo o combo."
      }
    ],
    "runes": {
      "keystone": "cometa_arcano",
      "primary": [
        "chamuscar",
        "faixa_mana",
        "transcendencia"
      ],
      "secondary": "golpe_misericordia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Cauterizar",
        "priority": 1,
        "description": "Brand lança uma bola de fogo que causa Dano Mágico. Se o alvo estiver incandescente, Cauterizar o atordoará."
      },
      {
        "key": "2",
        "name": "Pilar de Chamas",
        "priority": 2,
        "description": "Após um curto intervalo, Brand cria um Pilar de Chamas na área alvo, causando Dano Mágico a unidades inimigas na área. Unidades que estiverem incandescentes sofrem 25% de dano adicional."
      },
      {
        "key": "3",
        "name": "Conflagração",
        "priority": 3,
        "description": "Brand conjura uma poderosa explosão no alvo que se espalha para inimigos próximos, causando Dano Mágico. Se o alvo estiver incandescente, o alcance de Conflagração será dobrado."
      },
      {
        "key": "R",
        "name": "Piroclasma",
        "priority": 0,
        "description": "Brand desfere uma devastadora torrente de fogo que ressalta 5 vezes, indo de Brand aos inimigos próximos e causando Dano Mágico a cada vez que ressaltar. Os ressaltos priorizam acumular Labareda ao máximo em Campeões. Se o alvo estiver incandescente, Piroclasma causará breve Lentidão a ele."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Twisted Fate",
          "championId": "twisted_fate",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Brand tem ferramentas melhores para controlar o ritmo das trocas contra Twisted Fate.",
          "tip": "Aproveite os primeiros níveis para pressionar Twisted Fate e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vex",
          "championId": "vex",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Brand tem ferramentas melhores para controlar o ritmo das trocas contra Vex.",
          "tip": "Aproveite os primeiros níveis para pressionar Vex e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Yasuo",
          "championId": "yasuo",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Brand tem ferramentas melhores para controlar o ritmo das trocas contra Yasuo.",
          "tip": "Aproveite os primeiros níveis para pressionar Yasuo e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Veigar",
          "championId": "veigar",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Veigar costuma punir erros de posicionamento e vence trocas prolongadas contra Brand.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Katarina",
          "championId": "katarina",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Katarina costuma punir erros de posicionamento e vence trocas prolongadas contra Brand.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Zyra",
          "championId": "zyra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Zyra costuma punir erros de posicionamento e vence trocas prolongadas contra Brand.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Lee Sin",
      "Mordekaiser",
      "Rek'Sai",
      "Shyvana"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Cauterizar e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Piroclasma no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "braum",
    "name": "Braum",
    "title": "O Coração de Freljord",
    "lane": "suporte",
    "tier": "S+",
    "roleClass": "Tanque · Proteção",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 54.2,
    "pickRate": 18.3,
    "banRate": 27.7,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Braum.png",
    "emblemType": "ram",
    "accentFrom": "#1E3A5F",
    "accentTo": "#60A5FA",
    "summary": "Braum (O Coração de Freljord) atua como tanque · iniciação no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · proteção nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "exaustao"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "promessa_protetor",
      "convergencia_zeke",
      "coracao_aco",
      "armadura_espinhos",
      "forca_natureza"
    ],
    "situationalItems": [
      {
        "itemId": "redencao",
        "reason": "Cura extra para segurar lutas próximas."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Reduz dano crítico no seu atirador."
      },
      {
        "itemId": "coracao_congelado",
        "reason": "Contra times com muito ataque básico."
      }
    ],
    "runes": {
      "keystone": "guardiao",
      "primary": [
        "fonte_vida",
        "coragem_colosso",
        "perseveranca"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Mordida do Inverno",
        "priority": 1,
        "description": "Braum dispara rajadas congelantes de seu escudo, causando Dano Mágico e redução de velocidade. Aplica um acúmulo de Golpes Concussivos."
      },
      {
        "key": "2",
        "name": "Eu te Protejo",
        "priority": 2,
        "description": "Braum salta à frente de um Campeão ou tropa aliada alvo. Ao aterrissar, ele e o aliado recebem Armadura e Resistência Mágica por alguns segundos."
      },
      {
        "key": "3",
        "name": "Inquebrável",
        "priority": 3,
        "description": "Braum levanta seu escudo em uma direção por muitos segundos, interceptando todos os projéteis e fazendo com que o atinjam e sejam destruídos. Ele nega completamente o dano do primeiro ataque e reduz o dano de todos os ataques seguintes provenientes da mesma direção."
      },
      {
        "key": "R",
        "name": "Fissura Glacial",
        "priority": 0,
        "description": "Braum golpeia o chão, arremessando ao ar inimigos próximos e em linha reta à sua frente. Uma fissura é deixada no caminho, causando redução de velocidade nos inimigos."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Lulu",
          "championId": "lulu",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Braum tem ferramentas melhores para controlar o ritmo das trocas contra Lulu.",
          "tip": "Aproveite os primeiros níveis para pressionar Lulu e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Nami",
          "championId": "nami",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Braum tem ferramentas melhores para controlar o ritmo das trocas contra Nami.",
          "tip": "Aproveite os primeiros níveis para pressionar Nami e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Rakan",
          "championId": "rakan",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Braum tem ferramentas melhores para controlar o ritmo das trocas contra Rakan.",
          "tip": "Aproveite os primeiros níveis para pressionar Rakan e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Maokai",
          "championId": "maokai",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Maokai costuma punir erros de posicionamento e vence trocas prolongadas contra Braum.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Thresh",
          "championId": "thresh",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Thresh costuma punir erros de posicionamento e vence trocas prolongadas contra Braum.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Soraka",
          "championId": "soraka",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Soraka costuma punir erros de posicionamento e vence trocas prolongadas contra Braum.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shen",
      "Smolder",
      "Yunara",
      "Ezreal"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Mordida do Inverno e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Fissura Glacial no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "caitlyn",
    "name": "Caitlyn",
    "title": "A Xerife de Piltover",
    "lane": "dragao",
    "tier": "S",
    "roleClass": "Atirador · Longo Alcance",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 52.2,
    "pickRate": 10.4,
    "banRate": 9.3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Caitlyn.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Caitlyn (A Xerife de Piltover) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · longo alcance nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "sedenta_sangue",
      "lamina_tempestade",
      "gume_infinito",
      "canhao_fumegante",
      "lembrete_mortal"
    ],
    "situationalItems": [
      {
        "itemId": "a_coletora",
        "reason": "Para finalizar com o Ultimate e headshot."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Segurança contra assassinos."
      },
      {
        "itemId": "arco_escudo_imortal",
        "reason": "Escudo salva-vidas contra explosão."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "brutal",
        "lenda_espontaneidade",
        "golpe_misericordia"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Pacificadora de Piltover",
        "priority": 1,
        "description": "Caitlyn prepara seu rifle por 1s para fazer um disparo penetrante que causa Dano Físico (causa menos dano a alvos subsequentes)."
      },
      {
        "key": "2",
        "name": "Armadilha Mecânica Yordle",
        "priority": 2,
        "description": "Caitlyn posiciona uma armadilha que, quando ativada, revela e imobiliza o Campeão inimigo por 1,5s e concede a Caitlyn um Bem na Mira fortalecido."
      },
      {
        "key": "3",
        "name": "Rede Calibre 90",
        "priority": 3,
        "description": "Caitlyn atira uma rede pesada para reduzir a velocidade do seu alvo. O recuo projeta Caitlyn para trás."
      },
      {
        "key": "R",
        "name": "Ás na Manga",
        "priority": 0,
        "description": "Caitlyn se concentra para fazer o disparo perfeito, causando dano drástico em um único alvo a uma longa distância. Campeões inimigos podem interceptar o projétil e tomar dano no lugar de seu aliado."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Kog'Maw",
          "championId": "kog_maw",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Caitlyn tem ferramentas melhores para controlar o ritmo das trocas contra Kog'Maw.",
          "tip": "Aproveite os primeiros níveis para pressionar Kog'Maw e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Nilah",
          "championId": "nilah",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Caitlyn tem ferramentas melhores para controlar o ritmo das trocas contra Nilah.",
          "tip": "Aproveite os primeiros níveis para pressionar Nilah e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Smolder",
          "championId": "smolder",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Caitlyn tem ferramentas melhores para controlar o ritmo das trocas contra Smolder.",
          "tip": "Aproveite os primeiros níveis para pressionar Smolder e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Lucian",
          "championId": "lucian",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Lucian costuma punir erros de posicionamento e vence trocas prolongadas contra Caitlyn.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Yunara",
          "championId": "yunara",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Yunara costuma punir erros de posicionamento e vence trocas prolongadas contra Caitlyn.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Xayah",
          "championId": "xayah",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Xayah costuma punir erros de posicionamento e vence trocas prolongadas contra Caitlyn.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ambessa",
      "Hwei",
      "Leona",
      "Mel"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Pacificadora de Piltover e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Ás na Manga no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "camille",
    "name": "Camille",
    "title": "A Sombra de Aço",
    "lane": "barao",
    "secondaryLane": "selva",
    "tier": "S",
    "roleClass": "Lutador · Split-push",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 53,
    "pickRate": 13.5,
    "banRate": 11.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Camille.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Camille (A Sombra de Aço) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · split-push nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "forca_trindade",
      "ceu_dividido",
      "sinal_sterak",
      "danca_morte",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "ruptor_divino",
        "reason": "Troque a Trindade contra 2+ tanques de muita vida."
      },
      {
        "itemId": "quebracascos",
        "reason": "Excelente para pressionar torres na rota lateral."
      },
      {
        "itemId": "forca_natureza",
        "reason": "Resistência mágica e velocidade contra magos."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Protocolo de Precisão",
        "priority": 1,
        "description": "O próximo ataque de Camille causa dano adicional e concede Velocidade de Movimento adicional. Esta habilidade pode ser conjurada novamente por um curto período de tempo, causando dano adicional consideravelmente aumentado se Camille criar um intervalo entre os dois ataques."
      },
      {
        "key": "2",
        "name": "Varredura Tática",
        "priority": 2,
        "description": "Camille faz um disparo em área de cone após um intervalo, causando dano. Inimigos na metade exterior têm sua velocidade reduzida e recebem dano adicional, ao mesmo tempo em que curam Camille."
      },
      {
        "key": "3",
        "name": "Disparo de Gancho",
        "priority": 3,
        "description": "Camille puxa a si mesma na direção de uma parede, saltando e arremessando ao ar Campeões inimigos ao aterrissar."
      },
      {
        "key": "R",
        "name": "Ultimato Hextec",
        "priority": 0,
        "description": "Camille avança em direção ao Campeão alvo, ancorando-o à área. Ela também causa Dano Mágico adicional ao alvo com seus ataques básicos."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Ambessa",
          "championId": "ambessa",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Camille tem ferramentas melhores para controlar o ritmo das trocas contra Ambessa.",
          "tip": "Aproveite os primeiros níveis para pressionar Ambessa e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Dr. Mundo",
          "championId": "dr_mundo",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Camille tem ferramentas melhores para controlar o ritmo das trocas contra Dr. Mundo.",
          "tip": "Aproveite os primeiros níveis para pressionar Dr. Mundo e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Gnar",
          "championId": "gnar",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Camille tem ferramentas melhores para controlar o ritmo das trocas contra Gnar.",
          "tip": "Aproveite os primeiros níveis para pressionar Gnar e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Cho'Gath",
          "championId": "cho_gath",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Cho'Gath costuma punir erros de posicionamento e vence trocas prolongadas contra Camille.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Renekton",
          "championId": "renekton",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Renekton costuma punir erros de posicionamento e vence trocas prolongadas contra Camille.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Kayle",
          "championId": "kayle",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Kayle costuma punir erros de posicionamento e vence trocas prolongadas contra Camille.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Yunara",
      "Ezreal",
      "Lee Sin",
      "Lissandra"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Protocolo de Precisão e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Ultimato Hextec no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "cho_gath",
    "name": "Cho'Gath",
    "title": "O Terror do Vazio",
    "lane": "barao",
    "secondaryLane": "selva",
    "tier": "S",
    "roleClass": "Tanque · Escalonamento",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 51.7,
    "pickRate": 8.5,
    "banRate": 7.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Chogath.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Cho'Gath (O Terror do Vazio) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · escalonamento nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "coracao_aco",
      "egide_fogo",
      "armadura_warmog",
      "armadura_espinhos",
      "forca_natureza"
    ],
    "situationalItems": [
      {
        "itemId": "jak_sho",
        "reason": "Resistências gigantes somadas às pilhas do R."
      },
      {
        "itemId": "mascara_abissal",
        "reason": "Aumenta dano mágico seu e dos aliados."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Segura atiradores críticos."
      }
    ],
    "runes": {
      "keystone": "aperto_mortos",
      "primary": [
        "demolir",
        "ventos_revigorantes",
        "crescimento_excessivo"
      ],
      "secondary": "transcendencia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Ruptura",
        "priority": 1,
        "description": "Rompe o chão num local-alvo, lançando unidades inimigas ao ar e causando dano e redução de velocidade."
      },
      {
        "key": "2",
        "name": "Grito Selvagem",
        "priority": 2,
        "description": "Cho'Gath solta um terrível urro em inimigos em área de cone, causando Dano Mágico e Silenciamento a eles por alguns segundos."
      },
      {
        "key": "3",
        "name": "Espinhos Vorpais",
        "priority": 3,
        "description": "Os ataques de Cho'Gath lançam espinhos letais, causando dano e reduzindo a velocidade de unidades inimigas à sua frente."
      },
      {
        "key": "R",
        "name": "Banquete",
        "priority": 0,
        "description": "Devora uma unidade inimiga, causando uma grande quantidade de Dano Verdadeiro. Se o alvo for abatido, Cho'Gath cresce, recebendo Vida máxima."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Dr. Mundo",
          "championId": "dr_mundo",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Cho'Gath tem ferramentas melhores para controlar o ritmo das trocas contra Dr. Mundo.",
          "tip": "Aproveite os primeiros níveis para pressionar Dr. Mundo e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Gnar",
          "championId": "gnar",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Cho'Gath tem ferramentas melhores para controlar o ritmo das trocas contra Gnar.",
          "tip": "Aproveite os primeiros níveis para pressionar Gnar e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Jax",
          "championId": "jax",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Cho'Gath tem ferramentas melhores para controlar o ritmo das trocas contra Jax.",
          "tip": "Aproveite os primeiros níveis para pressionar Jax e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Fiora",
          "championId": "fiora",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Fiora costuma punir erros de posicionamento e vence trocas prolongadas contra Cho'Gath.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Riven",
          "championId": "riven",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Riven costuma punir erros de posicionamento e vence trocas prolongadas contra Cho'Gath.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Malphite",
          "championId": "malphite",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Malphite costuma punir erros de posicionamento e vence trocas prolongadas contra Cho'Gath.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Lee Sin",
      "Lissandra",
      "Nidalee",
      "Rek'Sai"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Ruptura e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Banquete no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "corki",
    "name": "Corki",
    "title": "O Bombardeiro Ousado",
    "lane": "dragao",
    "secondaryLane": "meio",
    "tier": "B",
    "roleClass": "Atirador · Híbrido",
    "damageType": "Misto",
    "difficulty": "Média",
    "winRate": 49.1,
    "pickRate": 3.2,
    "banRate": 3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Corki.png",
    "emblemType": "gauntlet",
    "accentFrom": "#0C4A6E",
    "accentTo": "#E6B34B",
    "summary": "Corki (O Bombardeiro Ousado) atua como atirador de habilidade no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · híbrido nas lutas de objetivo",
      "Build otimizada com foco em dano misto e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "barreira"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "forca_trindade",
      "muramana",
      "gume_infinito",
      "lembrete_mortal",
      "sedenta_sangue"
    ],
    "situationalItems": [
      {
        "itemId": "canhao_fumegante",
        "reason": "Alcance seguro para pokear com Trindade."
      },
      {
        "itemId": "mandibula_malmortius",
        "reason": "Proteção contra burst mágico."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Último item seguro."
      }
    ],
    "runes": {
      "keystone": "primeiro_ataque",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "tempestade_crescente"
      ],
      "secondary": "golpe_misericordia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Bomba de Fósforo",
        "priority": 1,
        "description": "Corki dispara uma bomba luminosa em um local alvo, causando Dano Mágico a inimigos na área. Este ataque também revela unidades na área por uma curta duração."
      },
      {
        "key": "2",
        "name": "Valquíria",
        "priority": 2,
        "description": "Corki sobrevoa uma curta distância, soltando bombas que criam um rastro de fogo, causando dano a oponentes que nele permanecerem."
      },
      {
        "key": "3",
        "name": "Metralhadora",
        "priority": 3,
        "description": "A metralhadora de Corki dispara rapidamente em área de cone à sua frente, causando dano, reduzindo a Armadura e a Resistência Mágica do inimigo."
      },
      {
        "key": "R",
        "name": "Barragem de Mísseis",
        "priority": 0,
        "description": "Corki dispara um míssil em direção ao local alvo, que explode com o impacto, causando dano aos inimigos na área. Corki armazena mísseis ao longo do tempo, com um limite máximo. O 3º míssil armazenado será um Grandão, que causa dano adicional."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Kog'Maw",
          "championId": "kog_maw",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Corki tem ferramentas melhores para controlar o ritmo das trocas contra Kog'Maw.",
          "tip": "Aproveite os primeiros níveis para pressionar Kog'Maw e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Nilah",
          "championId": "nilah",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Corki tem ferramentas melhores para controlar o ritmo das trocas contra Nilah.",
          "tip": "Aproveite os primeiros níveis para pressionar Nilah e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Smolder",
          "championId": "smolder",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Corki tem ferramentas melhores para controlar o ritmo das trocas contra Smolder.",
          "tip": "Aproveite os primeiros níveis para pressionar Smolder e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Lucian",
          "championId": "lucian",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Lucian costuma punir erros de posicionamento e vence trocas prolongadas contra Corki.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Caitlyn",
          "championId": "caitlyn",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Caitlyn costuma punir erros de posicionamento e vence trocas prolongadas contra Corki.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Xayah",
          "championId": "xayah",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Xayah costuma punir erros de posicionamento e vence trocas prolongadas contra Corki.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Leona",
      "Mel",
      "Nidalee",
      "Rek'Sai"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Bomba de Fósforo e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Barragem de Mísseis no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "darius",
    "name": "Darius",
    "title": "A Mão de Noxus",
    "lane": "barao",
    "tier": "S",
    "roleClass": "Colosso · Domínio de Rota",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 51.7,
    "pickRate": 8.6,
    "banRate": 7,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Darius.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Darius (A Mão de Noxus) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como colosso · domínio de rota nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "fantasma"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "forca_trindade",
      "sinal_sterak",
      "couraca_defunto",
      "forca_natureza",
      "jak_sho"
    ],
    "situationalItems": [
      {
        "itemId": "cutelo_negro",
        "reason": "Quebra armadura rápido se o inimigo tiver tanques."
      },
      {
        "itemId": "ceu_dividido",
        "reason": "Cura e crítico garantido no início das trocas."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Segura pressão nas lutas finais."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "manto_nimbus"
    },
    "skills": [
      {
        "key": "1",
        "name": "Dizimar",
        "priority": 1,
        "description": "Darius pega impulso e golpeia com seu machado em um movimento circular. Os inimigos atingidos pela lâmina recebem mais dano do que aqueles atingidos pelo cabo. Darius cura a si mesmo com base nos Campeões inimigos e monstros grandes atingidos pela lâmina."
      },
      {
        "key": "2",
        "name": "Ataque Mutilador",
        "priority": 2,
        "description": "O próximo ataque de Darius acerta uma artéria importante do inimigo. Enquanto a vítima sangra, a Velocidade de Movimento dela é reduzida."
      },
      {
        "key": "3",
        "name": "Apreender",
        "priority": 3,
        "description": "Darius afia seu machado, fazendo com que seu Dano Físico ignore passivamente um percentual da Armadura do alvo. Quando ativado, Darius ataca seus inimigos com o gancho do seu machado e os puxa em sua direção."
      },
      {
        "key": "R",
        "name": "Guilhotina de Noxus",
        "priority": 0,
        "description": "Darius salta na direção de um Campeão inimigo e o atinge com um golpe letal, causando Dano Verdadeiro. Este dano aumenta a cada acúmulo de Hemorragia no alvo. Se Guilhotina de Noxus causar o golpe final, seu Tempo de Recarga é zerado por um breve momento."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Poppy",
          "championId": "poppy",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Darius tem ferramentas melhores para controlar o ritmo das trocas contra Poppy.",
          "tip": "Aproveite os primeiros níveis para pressionar Poppy e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Rumble",
          "championId": "rumble",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Darius tem ferramentas melhores para controlar o ritmo das trocas contra Rumble.",
          "tip": "Aproveite os primeiros níveis para pressionar Rumble e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Singed",
          "championId": "singed",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Darius tem ferramentas melhores para controlar o ritmo das trocas contra Singed.",
          "tip": "Aproveite os primeiros níveis para pressionar Singed e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Renekton",
          "championId": "renekton",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Renekton costuma punir erros de posicionamento e vence trocas prolongadas contra Darius.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Ornn",
          "championId": "ornn",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Ornn costuma punir erros de posicionamento e vence trocas prolongadas contra Darius.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Volibear",
          "championId": "volibear",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Volibear costuma punir erros de posicionamento e vence trocas prolongadas contra Darius.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Leona",
      "Mel",
      "Orianna",
      "Shyvana"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Dizimar e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Guilhotina de Noxus no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "diana",
    "name": "Diana",
    "title": "O Escárnio da Lua",
    "lane": "meio",
    "secondaryLane": "selva",
    "tier": "A",
    "roleClass": "Lutador · Assassino AP",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 49.8,
    "pickRate": 8.5,
    "banRate": 1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Diana.png",
    "emblemType": "mace",
    "accentFrom": "#0F3D3E",
    "accentTo": "#14B8A6",
    "summary": "Diana (O Escárnio da Lua) atua como lutador mágico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · assassino ap nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "dente_nashor",
      "orbe_infinito",
      "rabadon",
      "cajado_vazio",
      "ampulheta_zhonya"
    ],
    "situationalItems": [
      {
        "itemId": "criafendas",
        "reason": "Troque por mais sustain em lutas prolongadas."
      },
      {
        "itemId": "veu_banshee",
        "reason": "Evita ser parada ao entrar com o Ultimate."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura contra composições de cura."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "impacto_repentino",
        "brutal",
        "golpe_misericordia"
      ],
      "secondary": "triunfo"
    },
    "skills": [
      {
        "key": "1",
        "name": "Golpe Crescente",
        "priority": 1,
        "description": "Faz um disparo de energia lunar em forma de arco, causando Dano Mágico. Afeta os inimigos atingidos com Plenilúnio, revelando-os por 3s se não estiverem furtivos."
      },
      {
        "key": "2",
        "name": "Cascata Lívida",
        "priority": 2,
        "description": "Diana cria três esferas orbitantes que detonam ao contato com inimigos, causando dano em área. Ela também ganha um escudo temporário que absorve dano. Se a terceira esfera detonar, o escudo recebe resistência adicional."
      },
      {
        "key": "3",
        "name": "Zênite Lunar",
        "priority": 3,
        "description": "Torna-se a encarnação viva da lua vingativa, avançando contra um inimigo e causando Dano Mágico. Zênite Lunar não tem Tempo de Recarga ao avançar em um inimigo afetado por Plenilúnio. Todos os outros inimigos terão o efeito de Plenilúnio removido independentemente de terem sido o alvo de Zênite Lunar."
      },
      {
        "key": "R",
        "name": "Colapso Minguante",
        "priority": 0,
        "description": "Diana revela e atrai todos os inimigos próximos e reduz a velocidade deles. Se Diana atrair um ou mais Campeões inimigos, o Plenilúnio cai sobre ela depois de um breve intervalo, causando Dano Mágico em uma área ao seu redor, aumentado a cada alvo atraído além do primeiro."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Lux",
          "championId": "lux",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Diana tem ferramentas melhores para controlar o ritmo das trocas contra Lux.",
          "tip": "Aproveite os primeiros níveis para pressionar Lux e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Orianna",
          "championId": "orianna",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Diana tem ferramentas melhores para controlar o ritmo das trocas contra Orianna.",
          "tip": "Aproveite os primeiros níveis para pressionar Orianna e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Swain",
          "championId": "swain",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Diana tem ferramentas melhores para controlar o ritmo das trocas contra Swain.",
          "tip": "Aproveite os primeiros níveis para pressionar Swain e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Mel",
          "championId": "mel",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Mel costuma punir erros de posicionamento e vence trocas prolongadas contra Diana.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Syndra",
          "championId": "syndra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Syndra costuma punir erros de posicionamento e vence trocas prolongadas contra Diana.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Veigar",
          "championId": "veigar",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Veigar costuma punir erros de posicionamento e vence trocas prolongadas contra Diana.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mordekaiser",
      "Rek'Sai",
      "Shyvana",
      "Yunara"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Golpe Crescente e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Colapso Minguante no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "dr_mundo",
    "name": "Dr. Mundo",
    "title": "O Louco de Zaun",
    "lane": "barao",
    "secondaryLane": "selva",
    "tier": "A",
    "roleClass": "Tanque · Regeneração",
    "damageType": "Misto",
    "difficulty": "Média",
    "winRate": 51,
    "pickRate": 7,
    "banRate": 3.2,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/DrMundo.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Dr. Mundo (O Louco de Zaun) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · regeneração nas lutas de objetivo",
      "Build otimizada com foco em dano misto e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "fantasma"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "coracao_aco",
      "egide_fogo",
      "armadura_warmog",
      "semelhança_espiritual",
      "armadura_espinhos"
    ],
    "situationalItems": [
      {
        "itemId": "jak_sho",
        "reason": "Fica quase impossível de derrubar no fim do jogo."
      },
      {
        "itemId": "forca_natureza",
        "reason": "Velocidade e RM contra magos de poke."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Reduz dano de atiradores críticos."
      }
    ],
    "runes": {
      "keystone": "aperto_mortos",
      "primary": [
        "demolir",
        "ventos_revigorantes",
        "crescimento_excessivo"
      ],
      "secondary": "revitalizar"
    },
    "skills": [
      {
        "key": "1",
        "name": "Serra Infectada",
        "priority": 1,
        "description": "Dr. Mundo arremessa uma serra infectada, causando dano ao primeiro inimigo atingido com base na Vida atual do alvo e causando Lentidão a ele."
      },
      {
        "key": "2",
        "name": "Choquinho Cardíaco",
        "priority": 2,
        "description": "Dr. Mundo se eletrocuta, causando dano contínuo aos inimigos próximos e acumulando uma parte do dano sofrido. Ele causa uma explosão de dano aos inimigos próximos ao final da duração ou ao Reconjurar. Se atingir um inimigo, Dr. Mundo se curará em uma porcentagem do dano armazenado."
      },
      {
        "key": "3",
        "name": "Traumatismo",
        "priority": 3,
        "description": "Passivo: Dr. Mundo recebe Dano de Ataque adicional (que aumenta com base na própria Vida máxima). Ativo: Dr. Mundo golpeia o inimigo com sua maleta ''médica'', causando dano adicional com base na própria Vida perdida. Se o inimigo for abatido, será arremessado, causando dano aos inimigos que atravessar."
      },
      {
        "key": "R",
        "name": "Dosagem Máxima",
        "priority": 0,
        "description": "Dr. Mundo enche-se de produtos químicos, curando instantaneamente uma porcentagem da própria Vida perdida. Depois, ele recebe Velocidade de Movimento e regenera parte da própria Vida máxima ao longo da duração."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Urgot",
          "championId": "urgot",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Dr. Mundo tem ferramentas melhores para controlar o ritmo das trocas contra Urgot.",
          "tip": "Aproveite os primeiros níveis para pressionar Urgot e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Ambessa",
          "championId": "ambessa",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Dr. Mundo tem ferramentas melhores para controlar o ritmo das trocas contra Ambessa.",
          "tip": "Aproveite os primeiros níveis para pressionar Ambessa e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Darius",
          "championId": "darius",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Dr. Mundo tem ferramentas melhores para controlar o ritmo das trocas contra Darius.",
          "tip": "Aproveite os primeiros níveis para pressionar Darius e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Volibear",
          "championId": "volibear",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Volibear costuma punir erros de posicionamento e vence trocas prolongadas contra Dr. Mundo.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Sett",
          "championId": "sett",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Sett costuma punir erros de posicionamento e vence trocas prolongadas contra Dr. Mundo.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Gwen",
          "championId": "gwen",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Gwen costuma punir erros de posicionamento e vence trocas prolongadas contra Dr. Mundo.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Hwei",
      "Leona",
      "Mel",
      "Orianna"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Serra Infectada e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Dosagem Máxima no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "draven",
    "name": "Draven",
    "title": "O Carrasco de Noxus",
    "lane": "dragao",
    "tier": "A",
    "roleClass": "Atirador · Snowball",
    "damageType": "Físico",
    "difficulty": "Difícil",
    "winRate": 50.2,
    "pickRate": 4.7,
    "banRate": 1.4,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Draven.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Draven (O Carrasco de Noxus) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · snowball nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "sedenta_sangue",
      "a_coletora",
      "gume_infinito",
      "lembrete_mortal",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "arco_escudo_imortal",
        "reason": "Segura mergulho de assassinos."
      },
      {
        "itemId": "canhao_fumegante",
        "reason": "Alcance extra para machado fortalecido."
      },
      {
        "itemId": "lembranca_dominik",
        "reason": "Contra tanques pesados sem muita cura."
      }
    ],
    "runes": {
      "keystone": "fortalecimento",
      "primary": [
        "brutal",
        "lenda_linhagem",
        "golpe_misericordia"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Revolução do Machado",
        "priority": 1,
        "description": "O próximo ataque de Draven causará Dano Físico adicional. O machado ricocheteará do alvo em direção ao ar. Se Draven o apanhar, ele automaticamente irá preparar outra Revolução do Machado. Draven pode ter duas Revoluções do Machado simultaneamente em ação."
      },
      {
        "key": "2",
        "name": "Adrenalina",
        "priority": 2,
        "description": "Draven ganha um aumento de Velocidade de Movimento e de Ataque. O aumento na Velocidade de Movimento decai rapidamente ao longo da duração. Apanhar uma Revolução do Machado fará com que o Tempo de Recarga de Adrenalina seja zerado."
      },
      {
        "key": "3",
        "name": "Sai da Frente",
        "priority": 3,
        "description": "Draven arremessa seus machados, causando Dano Físico aos alvos atingidos e empurrando-os para o lado. Os alvos atingidos sofrem redução de velocidade."
      },
      {
        "key": "R",
        "name": "Reta da Morte",
        "priority": 0,
        "description": "Draven arremessa dois machados gigantes para causar Dano Físico a cada unidade atingida. Reta da Morte lentamente muda de direção e retorna a Draven após atingir um Campeão inimigo. Draven também pode ativar esta habilidade durante o percurso dos machados para fazer com que voltem antecipadamente. Causa menos dano para cada unidade atingida e zera quando os machados mudam de direção. Executa inimigos com Vida inferior ao número de acúmulos de Adoração do Draven."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Corki",
          "championId": "corki",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Draven tem ferramentas melhores para controlar o ritmo das trocas contra Corki.",
          "tip": "Aproveite os primeiros níveis para pressionar Corki e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Jinx",
          "championId": "jinx",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Draven tem ferramentas melhores para controlar o ritmo das trocas contra Jinx.",
          "tip": "Aproveite os primeiros níveis para pressionar Jinx e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kog'Maw",
          "championId": "kog_maw",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Draven tem ferramentas melhores para controlar o ritmo das trocas contra Kog'Maw.",
          "tip": "Aproveite os primeiros níveis para pressionar Kog'Maw e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Ezreal",
          "championId": "ezreal",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Ezreal costuma punir erros de posicionamento e vence trocas prolongadas contra Draven.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lucian",
          "championId": "lucian",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Lucian costuma punir erros de posicionamento e vence trocas prolongadas contra Draven.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Sivir",
          "championId": "sivir",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Sivir costuma punir erros de posicionamento e vence trocas prolongadas contra Draven.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Rek'Sai",
      "Shyvana",
      "Ambessa",
      "Hwei"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Revolução do Machado e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Reta da Morte no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "ekko",
    "name": "Ekko",
    "title": "O Rapaz que Estilhaçou o Tempo",
    "lane": "meio",
    "secondaryLane": "selva",
    "tier": "A",
    "roleClass": "Assassino Mágico",
    "damageType": "Mágico",
    "difficulty": "Difícil",
    "winRate": 50.6,
    "pickRate": 5.8,
    "banRate": 2.7,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ekko.png",
    "emblemType": "mace",
    "accentFrom": "#0F3D3E",
    "accentTo": "#14B8A6",
    "summary": "Ekko (O Rapaz que Estilhaçou o Tempo) atua como lutador mágico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como assassino mágico nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "perdicao_lich",
      "dente_nashor",
      "orbe_infinito",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "cinturao_hextec",
        "reason": "Gap-closer extra para estourar a passiva."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Combina perfeitamente com o R para outplay."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura contra curandeiros."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "impacto_repentino",
        "globos_oculares",
        "golpe_misericordia"
      ],
      "secondary": "transcendencia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Giratempo",
        "priority": 1,
        "description": "Ekko arremessa uma granada que se expande em um campo de distorção temporal ao atingir um Campeão inimigo, causando dano e reduzindo a velocidade de todos dentro de sua área de ação. Após um intervalo, a granada retorna em direção a Ekko, causando dano no trajeto de volta."
      },
      {
        "key": "2",
        "name": "Convergência Paralela",
        "priority": 2,
        "description": "Os ataques básicos de Ekko causam Dano Mágico adicional aos inimigos com Vida baixa. Ekko pode conjurar Convergência Paralela para separar a linha do tempo, causando uma anomalia após alguns segundos e reduzindo a velocidade de inimigos pegos por ela. Se Ekko adentrar a anomalia, ele receberá um escudo e acionará uma detonação que atordoa os inimigos, colocando-os em estase temporal."
      },
      {
        "key": "3",
        "name": "Mergulho Fásico",
        "priority": 3,
        "description": "Ekko faz um rolamento evasivo enquanto carrega seu Revo-Z. Seu próximo ataque causa dano adicional e distorce a realidade, teleportando-o a seu alvo."
      },
      {
        "key": "R",
        "name": "Cronoquebra",
        "priority": 0,
        "description": "Ekko estilhaça sua linha do tempo, tornando-se inalvejável e rebobinando para um ponto mais favorável no tempo. Ele retorna para qualquer ponto que esteve nos últimos segundos e se cura em um percentual do dano recebido nesta duração. Inimigos próximos a sua área de chegada recebem dano massivo."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Galio",
          "championId": "galio",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Ekko tem ferramentas melhores para controlar o ritmo das trocas contra Galio.",
          "tip": "Aproveite os primeiros níveis para pressionar Galio e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Irelia",
          "championId": "irelia",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Ekko tem ferramentas melhores para controlar o ritmo das trocas contra Irelia.",
          "tip": "Aproveite os primeiros níveis para pressionar Irelia e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Lissandra",
          "championId": "lissandra",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Ekko tem ferramentas melhores para controlar o ritmo das trocas contra Lissandra.",
          "tip": "Aproveite os primeiros níveis para pressionar Lissandra e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Heimerdinger",
          "championId": "heimerdinger",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Heimerdinger costuma punir erros de posicionamento e vence trocas prolongadas contra Ekko.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Vel'Koz",
          "championId": "vel_koz",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Vel'Koz costuma punir erros de posicionamento e vence trocas prolongadas contra Ekko.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Pantheon",
          "championId": "pantheon",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Pantheon costuma punir erros de posicionamento e vence trocas prolongadas contra Ekko.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Nidalee",
      "Shen",
      "Smolder",
      "Ambessa"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Giratempo e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Cronoquebra no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "evelynn",
    "name": "Evelynn",
    "title": "O Abraço da Agonia",
    "lane": "selva",
    "tier": "S",
    "roleClass": "Assassino Mágico · Selva",
    "damageType": "Mágico",
    "difficulty": "Difícil",
    "winRate": 52.4,
    "pickRate": 11.1,
    "banRate": 10,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Evelynn.png",
    "emblemType": "mace",
    "accentFrom": "#0F3D3E",
    "accentTo": "#14B8A6",
    "summary": "Evelynn (O Abraço da Agonia) atua como lutador mágico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como assassino mágico · selva nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "perdicao_lich",
      "orbe_infinito",
      "rabadon",
      "cajado_vazio",
      "tormenta_tempestade"
    ],
    "situationalItems": [
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Sobrevive enquanto espera o retorno do W."
      },
      {
        "itemId": "veu_banshee",
        "reason": "Bloqueia o primeiro CC ao sair da invisibilidade."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura situacional."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "impacto_repentino",
        "globos_oculares",
        "golpe_misericordia"
      ],
      "secondary": "cacador_incansavel"
    },
    "skills": [
      {
        "key": "1",
        "name": "Espinho de Ódio",
        "priority": 1,
        "description": "Evelynn ataca com seu Chicote, causando dano ao primeiro inimigo atingido. Depois, ela dispara uma linha de espinhos algumas vezes contra inimigos próximos."
      },
      {
        "key": "2",
        "name": "Fascinação",
        "priority": 2,
        "description": "Evelynn amaldiçoa seu alvo, fazendo com que o próximo ataque ou habilidade dela o encante e reduza sua Resistência Mágica depois um intervalo."
      },
      {
        "key": "3",
        "name": "Chicotada",
        "priority": 3,
        "description": "Evelynn açoita seu alvo com seu Chicote, causando dano. Depois, ela ganha Velocidade de Movimento por um breve período."
      },
      {
        "key": "R",
        "name": "Última Carícia",
        "priority": 0,
        "description": "Evelynn fica inalvejável por um breve período e dizima a área à sua frente antes de se mover uma longa distância para trás."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Fiddlesticks",
          "championId": "fiddlesticks",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Evelynn tem ferramentas melhores para controlar o ritmo das trocas contra Fiddlesticks.",
          "tip": "Aproveite os primeiros níveis para pressionar Fiddlesticks e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Jarvan IV",
          "championId": "jarvan_iv",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Evelynn tem ferramentas melhores para controlar o ritmo das trocas contra Jarvan IV.",
          "tip": "Aproveite os primeiros níveis para pressionar Jarvan IV e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kindred",
          "championId": "kindred",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Evelynn tem ferramentas melhores para controlar o ritmo das trocas contra Kindred.",
          "tip": "Aproveite os primeiros níveis para pressionar Kindred e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Graves",
          "championId": "graves",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Graves costuma punir erros de posicionamento e vence trocas prolongadas contra Evelynn.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lillia",
          "championId": "lillia",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Lillia costuma punir erros de posicionamento e vence trocas prolongadas contra Evelynn.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Nocturne",
          "championId": "nocturne",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Nocturne costuma punir erros de posicionamento e vence trocas prolongadas contra Evelynn.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ezreal",
      "Leona",
      "Mel",
      "Orianna"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Espinho de Ódio e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Última Carícia no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "ezreal",
    "name": "Ezreal",
    "title": "O Explorador Pródigo",
    "lane": "dragao",
    "tier": "S+",
    "roleClass": "Atirador · Poke",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 53.1,
    "pickRate": 12.7,
    "banRate": 17.7,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ezreal.png",
    "emblemType": "gauntlet",
    "accentFrom": "#0C4A6E",
    "accentTo": "#E6B34B",
    "summary": "Ezreal (O Explorador Pródigo) atua como atirador de habilidade no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · poke nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "forca_trindade",
      "muramana",
      "serracao_serylda",
      "espada_rei_destruido",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "manopla_glacinata",
        "reason": "Excelente contra times só de dano físico."
      },
      {
        "itemId": "mandibula_malmortius",
        "reason": "Protege contra magos de explosão."
      },
      {
        "itemId": "lembrete_mortal",
        "reason": "Corta-cura necessário contra healers."
      }
    ],
    "runes": {
      "keystone": "primeiro_ataque",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "golpe_misericordia"
      ],
      "secondary": "lenda_linhagem"
    },
    "skills": [
      {
        "key": "1",
        "name": "Disparo Místico",
        "priority": 1,
        "description": "Ezreal faz um disparo de energia que reduz um pouco o Tempo de Recarga de todas as suas habilidades caso atinja uma unidade inimiga."
      },
      {
        "key": "2",
        "name": "Fluxo Essencial",
        "priority": 2,
        "description": "Ezreal dispara um orbe que prende-se ao primeiro Campeão ou objetivo atingido. Caso atinja um inimigo preso com o orbe, ele detonará e causará dano."
      },
      {
        "key": "3",
        "name": "Translocação Arcana",
        "priority": 3,
        "description": "Ezreal teleporta-se para um local-alvo próximo e faz um disparo teleguiado na unidade inimiga mais próxima. Prioriza inimigos atingidos com Fluxo Essencial."
      },
      {
        "key": "R",
        "name": "Barragem Incendiária",
        "priority": 0,
        "description": "Ezreal carrega antes de disparar uma poderosa barragem de energia que causa dano massivo em cada unidade que atravessar (o dano é reduzido contra tropas e monstros não épicos)."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Jinx",
          "championId": "jinx",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Ezreal tem ferramentas melhores para controlar o ritmo das trocas contra Jinx.",
          "tip": "Aproveite os primeiros níveis para pressionar Jinx e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kog'Maw",
          "championId": "kog_maw",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Ezreal tem ferramentas melhores para controlar o ritmo das trocas contra Kog'Maw.",
          "tip": "Aproveite os primeiros níveis para pressionar Kog'Maw e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Nilah",
          "championId": "nilah",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Ezreal tem ferramentas melhores para controlar o ritmo das trocas contra Nilah.",
          "tip": "Aproveite os primeiros níveis para pressionar Nilah e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Kai'Sa",
          "championId": "kai_sa",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Kai'Sa costuma punir erros de posicionamento e vence trocas prolongadas contra Ezreal.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Samira",
          "championId": "samira",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Samira costuma punir erros de posicionamento e vence trocas prolongadas contra Ezreal.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Twitch",
          "championId": "twitch",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Twitch costuma punir erros de posicionamento e vence trocas prolongadas contra Ezreal.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Sylas",
      "Braum",
      "Lee Sin",
      "Lissandra"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Disparo Místico e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Barragem Incendiária no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "fiddlesticks",
    "name": "Fiddlesticks",
    "title": "O Terror Ancestral",
    "lane": "selva",
    "tier": "A",
    "roleClass": "Mago · Emboscada",
    "damageType": "Mágico",
    "difficulty": "Difícil",
    "winRate": 50.4,
    "pickRate": 5.3,
    "banRate": 1.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Fiddlesticks.png",
    "emblemType": "mace",
    "accentFrom": "#0F3D3E",
    "accentTo": "#14B8A6",
    "summary": "Fiddlesticks (O Terror Ancestral) atua como lutador mágico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · emboscada nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "maleficencia",
      "tocha_chama_negra",
      "rabadon",
      "ampulheta_zhonya",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "orbe_infinito",
        "reason": "Finaliza alvos com pouca vida durante o R."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Aplica corta-cura em área facilmente."
      },
      {
        "itemId": "liandry",
        "reason": "Derrete tanques com o Ultimate."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "golpe_baixo",
        "globos_oculares",
        "arcanista_axioma"
      ],
      "secondary": "transcendencia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Aterrorizar",
        "priority": 1,
        "description": "Ao causar dano a inimigos com habilidades enquanto não estiver sendo visto ou alvejar um inimigo com Aterrorizar, Fiddlesticks inflige medo em uma unidade-alvo inimiga, fazendo com que fuja aterrorizada por um curto período."
      },
      {
        "key": "2",
        "name": "Colheita Farta",
        "priority": 2,
        "description": "Fiddlesticks drena a Vida dos inimigos próximos, causando dano de execução adicional no fim da duração."
      },
      {
        "key": "3",
        "name": "Ceifar",
        "priority": 3,
        "description": "Fiddlesticks ceifa uma área com sua foice, reduzindo a velocidade de movimento de todos os inimigos atingidos e silenciando os atingidos no centro do corte."
      },
      {
        "key": "R",
        "name": "Tempestade de Corvos",
        "priority": 0,
        "description": "Uma revoada de corvos assassinos voa em volta de Fiddlesticks, causando dano por segundo a todas as unidades inimigas próximas."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Evelynn",
          "championId": "evelynn",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Fiddlesticks tem ferramentas melhores para controlar o ritmo das trocas contra Evelynn.",
          "tip": "Aproveite os primeiros níveis para pressionar Evelynn e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Jarvan IV",
          "championId": "jarvan_iv",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Fiddlesticks tem ferramentas melhores para controlar o ritmo das trocas contra Jarvan IV.",
          "tip": "Aproveite os primeiros níveis para pressionar Jarvan IV e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kindred",
          "championId": "kindred",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Fiddlesticks tem ferramentas melhores para controlar o ritmo das trocas contra Kindred.",
          "tip": "Aproveite os primeiros níveis para pressionar Kindred e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Graves",
          "championId": "graves",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Graves costuma punir erros de posicionamento e vence trocas prolongadas contra Fiddlesticks.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Nidalee",
          "championId": "nidalee",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Nidalee costuma punir erros de posicionamento e vence trocas prolongadas contra Fiddlesticks.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Nocturne",
          "championId": "nocturne",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Nocturne costuma punir erros de posicionamento e vence trocas prolongadas contra Fiddlesticks.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Yunara",
      "Braum",
      "Hwei",
      "Lissandra"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Aterrorizar e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Tempestade de Corvos no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "fiora",
    "name": "Fiora",
    "title": "A Grande Duelista",
    "lane": "barao",
    "tier": "S",
    "roleClass": "Duelista · Split-push",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 52.1,
    "pickRate": 10,
    "banRate": 7.8,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Fiora.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Fiora (A Grande Duelista) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como duelista · split-push nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "forca_trindade",
      "ceu_dividido",
      "hidra_raivosa",
      "danca_morte",
      "sinal_sterak"
    ],
    "situationalItems": [
      {
        "itemId": "quebracascos",
        "reason": "Derruba torres muito rápido no 1v1 lateral."
      },
      {
        "itemId": "ruptor_divino",
        "reason": "Cura e dano % de vida contra tanques pesados."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Seguro para fechar lutas decisivas."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "demolir"
    },
    "skills": [
      {
        "key": "1",
        "name": "Estocada",
        "priority": 1,
        "description": "Fiora avança em uma direção e golpeia um inimigo próximo, causando Dano Físico e aplicando efeitos de contato."
      },
      {
        "key": "2",
        "name": "Ripostar",
        "priority": 2,
        "description": "Fiora apara todo o dano e desarmes recebidos por um curto período de tempo, golpeando na direção alvo em seguida. Este golpe reduz a velocidade do primeiro campeão inimigo atingido. O golpe pode atordoar caso Fiora tenha bloqueado um efeito imobilizante com esta habilidade."
      },
      {
        "key": "3",
        "name": "Esgrima",
        "priority": 3,
        "description": "Fiora ganha aumento na Velocidade de Ataque pelos próximos dois ataques. O primeiro ataque reduz a velocidade do alvo e o segundo ataque causará acerto crítico."
      },
      {
        "key": "R",
        "name": "Desafio Grandioso",
        "priority": 0,
        "description": "Fiora revela todos os quatro Pontos Vitais de um Campeão inimigo e recebe Velocidade de Movimento enquanto estiver perto dele. Se atingir todos os quatro Pontos Vitais ou se o alvo morrer depois que ela atingir pelo menos um deles, Fiora e os aliados que estiverem na área serão curados pelos próximos segundos."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Ambessa",
          "championId": "ambessa",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Fiora tem ferramentas melhores para controlar o ritmo das trocas contra Ambessa.",
          "tip": "Aproveite os primeiros níveis para pressionar Ambessa e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Darius",
          "championId": "darius",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Fiora tem ferramentas melhores para controlar o ritmo das trocas contra Darius.",
          "tip": "Aproveite os primeiros níveis para pressionar Darius e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Gnar",
          "championId": "gnar",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Fiora tem ferramentas melhores para controlar o ritmo das trocas contra Gnar.",
          "tip": "Aproveite os primeiros níveis para pressionar Gnar e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Camille",
          "championId": "camille",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Camille costuma punir erros de posicionamento e vence trocas prolongadas contra Fiora.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Wukong",
          "championId": "wukong",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Wukong costuma punir erros de posicionamento e vence trocas prolongadas contra Fiora.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Kayle",
          "championId": "kayle",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Kayle costuma punir erros de posicionamento e vence trocas prolongadas contra Fiora.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Smolder",
      "Yunara",
      "Ezreal",
      "Lee Sin"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Estocada e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Desafio Grandioso no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "fizz",
    "name": "Fizz",
    "title": "O Trapaceiro das Marés",
    "lane": "meio",
    "tier": "A",
    "roleClass": "Assassino Mágico",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 50.9,
    "pickRate": 6.9,
    "banRate": 3.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Fizz.png",
    "emblemType": "fox",
    "accentFrom": "#1E1B4B",
    "accentTo": "#818CF8",
    "summary": "Fizz (O Trapaceiro das Marés) atua como assassino mágico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como assassino mágico nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "perdicao_lich",
      "orbe_infinito",
      "rabadon",
      "ampulheta_zhonya",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "eco_luden",
        "reason": "Alternativa boa para poke e pressão de onda."
      },
      {
        "itemId": "veu_banshee",
        "reason": "Proteção extra contra CC apontado."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura em lutas fechadas."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "impacto_repentino",
        "globos_oculares",
        "golpe_misericordia"
      ],
      "secondary": "transcendencia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Ataque do Ouriço",
        "priority": 1,
        "description": "Fizz avança em direção ao alvo, causando Dano Mágico e aplicando efeitos de contato."
      },
      {
        "key": "2",
        "name": "Tridente da Pedra do Mar",
        "priority": 2,
        "description": "Os ataques de Fizz fazem seus inimigos sangrarem, causando Dano Mágico por vários segundos. Fizz pode fortalecer seu próximo ataque para causar dano adicional e fortalecer os seguintes por um curto período."
      },
      {
        "key": "3",
        "name": "Brincalhão / Trapaceiro",
        "priority": 3,
        "description": "Fizz faz acrobacias no ar, aterrissando graciosamente sobre seu tridente e ficando inalvejável. Desta posição, ele pode tanto golpear o chão quanto pular novamente antes de cair de vez."
      },
      {
        "key": "R",
        "name": "Lançar Isca",
        "priority": 0,
        "description": "Fizz arremessa um peixe em determinada direção, que se prende a qualquer Campeão que tocar, reduzindo a velocidade do alvo. Após um curto intervalo, um tubarão emerge do chão, lançando o alvo ao ar e empurrando outros inimigos para trás. Todos os inimigos atingidos recebem Dano Mágico e têm sua velocidade reduzida."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Zed",
          "championId": "zed",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Fizz tem ferramentas melhores para controlar o ritmo das trocas contra Zed.",
          "tip": "Aproveite os primeiros níveis para pressionar Zed e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Zyra",
          "championId": "zyra",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Fizz tem ferramentas melhores para controlar o ritmo das trocas contra Zyra.",
          "tip": "Aproveite os primeiros níveis para pressionar Zyra e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Akali",
          "championId": "akali",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Fizz tem ferramentas melhores para controlar o ritmo das trocas contra Akali.",
          "tip": "Aproveite os primeiros níveis para pressionar Akali e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Ziggs",
          "championId": "ziggs",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Ziggs costuma punir erros de posicionamento e vence trocas prolongadas contra Fizz.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Viktor",
          "championId": "viktor",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Viktor costuma punir erros de posicionamento e vence trocas prolongadas contra Fizz.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Diana",
          "championId": "diana",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Diana costuma punir erros de posicionamento e vence trocas prolongadas contra Fizz.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Rek'Sai",
      "Shyvana",
      "Yunara",
      "Braum"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Ataque do Ouriço e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Lançar Isca no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "galio",
    "name": "Galio",
    "title": "O Colosso",
    "lane": "meio",
    "secondaryLane": "suporte",
    "tier": "A",
    "roleClass": "Tanque Mágico · Anti-AP",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 50,
    "pickRate": 4.1,
    "banRate": 1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Galio.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Galio (O Colosso) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque mágico · anti-ap nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "passos_mercurio",
    "enchantment": "enc_estase",
    "coreItems": [
      "bastao_eras",
      "orbe_infinito",
      "rabadon",
      "ampulheta_zhonya",
      "veu_banshee"
    ],
    "situationalItems": [
      {
        "itemId": "impulso_cosmico",
        "reason": "Mais aceleração para rodar combos e o R."
      },
      {
        "itemId": "armadura_espinhos",
        "reason": "Versão tanque contra muito dano físico."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura em área com Q e W."
      }
    ],
    "runes": {
      "keystone": "soberano_gelo",
      "primary": [
        "golpe_baixo",
        "coragem_colosso",
        "crescimento_excessivo"
      ],
      "secondary": "manto_nimbus"
    },
    "skills": [
      {
        "key": "1",
        "name": "Ventos de Guerra",
        "priority": 1,
        "description": "Galio dispara duas rajadas de vento que convergem em um grande tornado e causam dano ao longo do tempo."
      },
      {
        "key": "2",
        "name": "Escudo de Durand",
        "priority": 2,
        "description": "Galio carrega em postura defensiva, movendo-se lentamente. Ao soltar o carregamento, ele provocará e causará dano a inimigos próximos."
      },
      {
        "key": "3",
        "name": "Soco Justiceiro",
        "priority": 3,
        "description": "Galio dá um passo para trás e avança, arremessando ao ar o primeiro Campeão com que colidir."
      },
      {
        "key": "R",
        "name": "Entrada Heroica",
        "priority": 0,
        "description": "Galio marca a posição de um aliado como ponto de aterrissagem e concede um escudo mágico a todos os aliados na área. Após um intervalo, ele aterrissa no local, arremessando os inimigos próximos ao ar."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Vladimir",
          "championId": "vladimir",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Galio tem ferramentas melhores para controlar o ritmo das trocas contra Vladimir.",
          "tip": "Aproveite os primeiros níveis para pressionar Vladimir e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Zed",
          "championId": "zed",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Galio tem ferramentas melhores para controlar o ritmo das trocas contra Zed.",
          "tip": "Aproveite os primeiros níveis para pressionar Zed e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Zyra",
          "championId": "zyra",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Galio tem ferramentas melhores para controlar o ritmo das trocas contra Zyra.",
          "tip": "Aproveite os primeiros níveis para pressionar Zyra e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Yasuo",
          "championId": "yasuo",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Yasuo costuma punir erros de posicionamento e vence trocas prolongadas contra Galio.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Viktor",
          "championId": "viktor",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Viktor costuma punir erros de posicionamento e vence trocas prolongadas contra Galio.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Aurelion Sol",
          "championId": "aurelion_sol",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Aurelion Sol costuma punir erros de posicionamento e vence trocas prolongadas contra Galio.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shen",
      "Smolder",
      "Ambessa",
      "Ezreal"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Ventos de Guerra e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Entrada Heroica no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "garen",
    "name": "Garen",
    "title": "O Poder de Demacia",
    "lane": "barao",
    "tier": "A",
    "roleClass": "Colosso · Tanque",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 49.8,
    "pickRate": 3.5,
    "banRate": 1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Garen.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Garen (O Poder de Demacia) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como colosso · tanque nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "cutelo_negro",
      "couraca_defunto",
      "sinal_sterak",
      "forca_natureza",
      "jak_sho"
    ],
    "situationalItems": [
      {
        "itemId": "coracao_aco",
        "reason": "Vida gigante para durar mais nas lutas longas."
      },
      {
        "itemId": "armadura_espinhos",
        "reason": "Corta-cura contra times com muita regeneração."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Garante impacto final ao entrar na linha de frente."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "demolir",
        "ventos_revigorantes",
        "crescimento_excessivo"
      ],
      "secondary": "triunfo"
    },
    "skills": [
      {
        "key": "1",
        "name": "Acerto Decisivo",
        "priority": 1,
        "description": "Garen recebe um impulso de Velocidade de Movimento, libertando-se de todos os efeitos de Lentidão. Seu próximo ataque atinge uma área vital do inimigo, causando dano adicional e silenciando-o."
      },
      {
        "key": "2",
        "name": "Coragem",
        "priority": 2,
        "description": "Garen aumenta sua Armadura e Resistência Mágica passivamente ao abater inimigos. Ele também pode ativar essa habilidade para receber um escudo e Tenacidade por um breve período, seguido de uma quantidade menor de redução de dano com maior duração."
      },
      {
        "key": "3",
        "name": "Julgamento",
        "priority": 3,
        "description": "Garen gira rapidamente a espada ao redor do corpo dele, causando Dano Físico a inimigos próximos."
      },
      {
        "key": "R",
        "name": "Justiça Demaciana",
        "priority": 0,
        "description": "Garen evoca o Poder de Demacia para tentar executar um Campeão inimigo."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Tryndamere",
          "championId": "tryndamere",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Garen tem ferramentas melhores para controlar o ritmo das trocas contra Tryndamere.",
          "tip": "Aproveite os primeiros níveis para pressionar Tryndamere e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Aatrox",
          "championId": "aatrox",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Garen tem ferramentas melhores para controlar o ritmo das trocas contra Aatrox.",
          "tip": "Aproveite os primeiros níveis para pressionar Aatrox e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Cho'Gath",
          "championId": "cho_gath",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Garen tem ferramentas melhores para controlar o ritmo das trocas contra Cho'Gath.",
          "tip": "Aproveite os primeiros níveis para pressionar Cho'Gath e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Urgot",
          "championId": "urgot",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Urgot costuma punir erros de posicionamento e vence trocas prolongadas contra Garen.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Darius",
          "championId": "darius",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Darius costuma punir erros de posicionamento e vence trocas prolongadas contra Garen.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Gragas",
          "championId": "gragas",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Gragas costuma punir erros de posicionamento e vence trocas prolongadas contra Garen.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Nidalee",
      "Rek'Sai",
      "Smolder",
      "Yunara"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Acerto Decisivo e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Justiça Demaciana no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "gnar",
    "name": "Gnar",
    "title": "O Yordle Pré-Histórico",
    "lane": "barao",
    "tier": "A",
    "roleClass": "Lutador · Transformação",
    "damageType": "Físico",
    "difficulty": "Difícil",
    "winRate": 51,
    "pickRate": 7.1,
    "banRate": 3.2,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Gnar.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Gnar (O Yordle Pré-Histórico) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · transformação nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "forca_trindade",
      "cutelo_negro",
      "sinal_sterak",
      "forca_natureza",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "ruptor_divino",
        "reason": "Ótimo contra tanques na forma Mini e Mega."
      },
      {
        "itemId": "limite_razao",
        "reason": "Velocidade de ataque e RM contra magos."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Segura críticos na forma Mega Gnar."
      }
    ],
    "runes": {
      "keystone": "agilidade_pes",
      "primary": [
        "brutal",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Bumerangue / Pedregulho",
        "priority": 1,
        "description": "Gnar lança um bumerangue que causa dano e Lentidão a inimigos que atinge antes de retornar a ele. Caso apanhe o bumerangue, seu Tempo de Recarga é reduzido. Mega Gnar arremessa um pedregulho que para na primeira unidade atingida, causando dano e Lentidão a tudo o que estiver próximo. Em seguida, ele pode ser apanhado para reduzir o Tempo de Recarga."
      },
      {
        "key": "2",
        "name": "Hiperativo / Safanão",
        "priority": 2,
        "description": "Os ataques e habilidades de Gnar o animam, causando dano adicional e concedendo Velocidade de Movimento. Mega Gnar fica enfurecido demais para ficar hiperativo. Em vez disso, ele pode subir em duas patas e atingir a área à sua frente, atordoando inimigos em área."
      },
      {
        "key": "3",
        "name": "Pirueta / Encontrão",
        "priority": 3,
        "description": "Gnar salta em um local e atinge a cabeça de qualquer unidade em que aterrissar, deslocando-se ainda mais. Mega Gnar é grande demais para saltar e, em vez disso, aterrissa com força para quebrar o chão, causando dano em área ao seu redor."
      },
      {
        "key": "R",
        "name": "GNAR!",
        "priority": 0,
        "description": "Mega Gnar joga tudo o que estiver próximo de si em uma direção escolhida, causando dano e Lentidão. Qualquer inimigo que atingir uma parede fica atordoado e recebe dano adicional."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Sion",
          "championId": "sion",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Gnar tem ferramentas melhores para controlar o ritmo das trocas contra Sion.",
          "tip": "Aproveite os primeiros níveis para pressionar Sion e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Urgot",
          "championId": "urgot",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Gnar tem ferramentas melhores para controlar o ritmo das trocas contra Urgot.",
          "tip": "Aproveite os primeiros níveis para pressionar Urgot e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Ambessa",
          "championId": "ambessa",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Gnar tem ferramentas melhores para controlar o ritmo das trocas contra Ambessa.",
          "tip": "Aproveite os primeiros níveis para pressionar Ambessa e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Teemo",
          "championId": "teemo",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Teemo costuma punir erros de posicionamento e vence trocas prolongadas contra Gnar.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Darius",
          "championId": "darius",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Darius costuma punir erros de posicionamento e vence trocas prolongadas contra Gnar.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Fiora",
          "championId": "fiora",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Fiora costuma punir erros de posicionamento e vence trocas prolongadas contra Gnar.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Leona",
      "Mel",
      "Orianna",
      "Shyvana"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Bumerangue / Pedregulho e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use GNAR! no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "gragas",
    "name": "Gragas",
    "title": "O Badernista",
    "lane": "barao",
    "secondaryLane": "selva",
    "tier": "A",
    "roleClass": "Lutador · Mago AP",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 50.5,
    "pickRate": 5.4,
    "banRate": 2,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Gragas.png",
    "emblemType": "mace",
    "accentFrom": "#0F3D3E",
    "accentTo": "#14B8A6",
    "summary": "Gragas (O Badernista) atua como lutador mágico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · mago ap nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "perdicao_lich",
      "eco_luden",
      "orbe_infinito",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Permite iniciar com E+Flash e ficar seguro."
      },
      {
        "itemId": "bastao_eras",
        "reason": "Opção mais tanque para jogar na frente."
      },
      {
        "itemId": "impulso_cosmico",
        "reason": "Reduz recarga para usar mais combos."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "impacto_repentino",
        "globos_oculares",
        "golpe_misericordia"
      ],
      "secondary": "impeto_gradual"
    },
    "skills": [
      {
        "key": "1",
        "name": "Jogar o Barril",
        "priority": 1,
        "description": "Gragas rola seu barril até um local, podendo ativá-lo novamente para explodir. Caso isso não aconteça, o barril explodirá sozinho após 4s. A potência da explosão aumenta ao longo do tempo. Os inimigos atingidos pela explosão sofrem Lentidão."
      },
      {
        "key": "2",
        "name": "Fúria da Bebedeira",
        "priority": 2,
        "description": "Gragas prova sua mais nova bebida por 1 segundo. Ao terminar, ele fica agitado e briguento, causando Dano Mágico a todos os inimigos próximos em seu próximo ataque básico e reduzindo o dano recebido."
      },
      {
        "key": "3",
        "name": "Barrigada",
        "priority": 3,
        "description": "Gragas avança em direção a um local e colide com a primeira unidade inimiga que encontrar, causando dano a todas as unidades inimigas próximas e atordoando-as."
      },
      {
        "key": "R",
        "name": "Barril Explosivo",
        "priority": 0,
        "description": "Gragas arremessa seu barril em um local, causando dano e afastando os inimigos pegos no raio da explosão."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Camille",
          "championId": "camille",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Gragas tem ferramentas melhores para controlar o ritmo das trocas contra Camille.",
          "tip": "Aproveite os primeiros níveis para pressionar Camille e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Dr. Mundo",
          "championId": "dr_mundo",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Gragas tem ferramentas melhores para controlar o ritmo das trocas contra Dr. Mundo.",
          "tip": "Aproveite os primeiros níveis para pressionar Dr. Mundo e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Gnar",
          "championId": "gnar",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Gragas tem ferramentas melhores para controlar o ritmo das trocas contra Gnar.",
          "tip": "Aproveite os primeiros níveis para pressionar Gnar e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Cho'Gath",
          "championId": "cho_gath",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Cho'Gath costuma punir erros de posicionamento e vence trocas prolongadas contra Gragas.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Garen",
          "championId": "garen",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Garen costuma punir erros de posicionamento e vence trocas prolongadas contra Gragas.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Kennen",
          "championId": "kennen",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Kennen costuma punir erros de posicionamento e vence trocas prolongadas contra Gragas.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Yunara",
      "Ezreal",
      "Lee Sin",
      "Lissandra"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Jogar o Barril e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Barril Explosivo no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "graves",
    "name": "Graves",
    "title": "O Foragido",
    "lane": "selva",
    "tier": "A",
    "roleClass": "Atirador · Selva",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 49.9,
    "pickRate": 3.8,
    "banRate": 1.2,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Graves.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Graves (O Foragido) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · selva nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_estase",
    "coreItems": [
      "a_coletora",
      "gume_infinito",
      "sedenta_sangue",
      "lembrete_mortal",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "cutelo_negro",
        "reason": "Ótimo contra lutadores e tanques pesados."
      },
      {
        "itemId": "mandibula_malmortius",
        "reason": "Segura explosão mágica."
      },
      {
        "itemId": "eclipse",
        "reason": "Escudo e dano % de vida em duelos."
      }
    ],
    "runes": {
      "keystone": "agilidade_pes",
      "primary": [
        "brutal",
        "lenda_espontaneidade",
        "golpe_misericordia"
      ],
      "secondary": "triunfo"
    },
    "skills": [
      {
        "key": "1",
        "name": "Fim da Linha",
        "priority": 1,
        "description": "Graves dispara um projétil explosivo que detona após 1s ou ao colidir com terrenos."
      },
      {
        "key": "2",
        "name": "Cortina de Fumaça",
        "priority": 2,
        "description": "Graves atira uma bomba de fumaça na área-alvo, criando uma nuvem de fumaça que reduz o alcance de visão. Inimigos atingidos no impacto inicial sofrem Dano Mágico e têm sua Velocidade de Movimento reduzida por um curto período de tempo."
      },
      {
        "key": "3",
        "name": "Saque Rápido",
        "priority": 3,
        "description": "Graves avança, recebendo Armadura e Resistência Mágica adicionais por vários segundos. Se Graves avançar em direção a um Campeão inimigo, em vez disso ele recebe dois acúmulos de Bravura Indômita. Atingir inimigos com ataques básicos reduz o Tempo de Recarga dessa habilidade e redefine o efeito de resistência."
      },
      {
        "key": "R",
        "name": "Efeito Colateral",
        "priority": 0,
        "description": "Graves atira um projétil explosivo que causa muito dano ao primeiro campeão que acertar. Após atingir um campeão ou chegar ao seu alcance máximo, o projétil explode, causando dano em uma área em cone."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Amumu",
          "championId": "amumu",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Graves tem ferramentas melhores para controlar o ritmo das trocas contra Amumu.",
          "tip": "Aproveite os primeiros níveis para pressionar Amumu e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Hecarim",
          "championId": "hecarim",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Graves tem ferramentas melhores para controlar o ritmo das trocas contra Hecarim.",
          "tip": "Aproveite os primeiros níveis para pressionar Hecarim e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kha'Zix",
          "championId": "kha_zix",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Graves tem ferramentas melhores para controlar o ritmo das trocas contra Kha'Zix.",
          "tip": "Aproveite os primeiros níveis para pressionar Kha'Zix e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Evelynn",
          "championId": "evelynn",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Evelynn costuma punir erros de posicionamento e vence trocas prolongadas contra Graves.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Talon",
          "championId": "talon",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Talon costuma punir erros de posicionamento e vence trocas prolongadas contra Graves.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Nidalee",
          "championId": "nidalee",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Nidalee costuma punir erros de posicionamento e vence trocas prolongadas contra Graves.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Sylas",
      "Ambessa",
      "Ezreal",
      "Leona"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Fim da Linha e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Efeito Colateral no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "gwen",
    "name": "Gwen",
    "title": "A Costureira Encantada",
    "lane": "barao",
    "secondaryLane": "selva",
    "tier": "S",
    "roleClass": "Duelista Mágico",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 52.3,
    "pickRate": 10.8,
    "banRate": 9.8,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Gwen.png",
    "emblemType": "mace",
    "accentFrom": "#0F3D3E",
    "accentTo": "#14B8A6",
    "summary": "Gwen (A Costureira Encantada) atua como lutador mágico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como duelista mágico nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "dente_nashor",
      "criafendas",
      "orbe_infinito",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Permite resetar cooldowns dentro da névoa (W)."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura contra outros duelistas."
      },
      {
        "itemId": "impulso_cosmico",
        "reason": "Mobilidade extra para acompanhar alvos."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Corte e Recorte",
        "priority": 1,
        "description": "Gwen corta uma área em cone até seis vezes com a tesoura, causando Dano Mágico. Ela causa Dano Verdadeiro às unidades atingidas no centro e aplica a Passiva a cada corte."
      },
      {
        "key": "2",
        "name": "Névoa Sagrada",
        "priority": 2,
        "description": "Gwen invoca uma Névoa que a protege dos inimigos que estiverem do lado de fora. Ela só pode ser alvejada por inimigos que entrarem na área da Névoa."
      },
      {
        "key": "3",
        "name": "Avanço Afiado",
        "priority": 3,
        "description": "Gwen avança por uma curta distância e ganha Velocidade de Ataque, Alcance de Ataque e Dano Mágico ao contato por alguns segundos. Se ela atingir um inimigo durante esse período, o Tempo de Recarga da Habilidade será parcialmente restituído."
      },
      {
        "key": "R",
        "name": "Ponto-Cruz",
        "priority": 0,
        "description": "Gwen arremessa uma agulha que causa Dano Mágico e Lentidão, aplicando Mil Retalhos aos Campeões atingidos. A Habilidade pode ser conjurada mais duas vezes, e cada conjuração arremessa agulhas adicionais e causa mais dano."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Darius",
          "championId": "darius",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Gwen tem ferramentas melhores para controlar o ritmo das trocas contra Darius.",
          "tip": "Aproveite os primeiros níveis para pressionar Darius e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Garen",
          "championId": "garen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Gwen tem ferramentas melhores para controlar o ritmo das trocas contra Garen.",
          "tip": "Aproveite os primeiros níveis para pressionar Garen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Jax",
          "championId": "jax",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Gwen tem ferramentas melhores para controlar o ritmo das trocas contra Jax.",
          "tip": "Aproveite os primeiros níveis para pressionar Jax e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Dr. Mundo",
          "championId": "dr_mundo",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Dr. Mundo costuma punir erros de posicionamento e vence trocas prolongadas contra Gwen.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Gragas",
          "championId": "gragas",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Gragas costuma punir erros de posicionamento e vence trocas prolongadas contra Gwen.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Malphite",
          "championId": "malphite",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Malphite costuma punir erros de posicionamento e vence trocas prolongadas contra Gwen.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Yunara",
      "Ezreal",
      "Lee Sin",
      "Lissandra"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Corte e Recorte e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Ponto-Cruz no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "hecarim",
    "name": "Hecarim",
    "title": "A Sombra da Guerra",
    "lane": "selva",
    "tier": "S",
    "roleClass": "Lutador · Velocidade",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 52.9,
    "pickRate": 12.9,
    "banRate": 12.3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Hecarim.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Hecarim (A Sombra da Guerra) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · velocidade nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "fantasma",
      "golpear"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "forca_trindade",
      "muramana",
      "sinal_sterak",
      "danca_morte",
      "semelhança_espiritual"
    ],
    "situationalItems": [
      {
        "itemId": "cutelo_negro",
        "reason": "Mais vida e quebra-armadura para o time."
      },
      {
        "itemId": "couraca_defunto",
        "reason": "Velocidade extra que converte em AD pela passiva."
      },
      {
        "itemId": "forca_natureza",
        "reason": "Ótimo contra magos rápidos."
      }
    ],
    "runes": {
      "keystone": "impeto_gradual",
      "primary": [
        "manto_nimbus",
        "celeridade",
        "triunfo"
      ],
      "secondary": "lenda_aceleracao"
    },
    "skills": [
      {
        "key": "1",
        "name": "Enfurecido",
        "priority": 1,
        "description": "Hecarim golpeia inimigos próximos, causando Dano Físico. Caso ele cause dano a ao menos um inimigo, os usos subsequentes da habilidade causam mais dano e têm menor Tempo de Recarga."
      },
      {
        "key": "2",
        "name": "Espírito do Pavor",
        "priority": 2,
        "description": "Hecarim recebe Armadura e Resistência Mágica. Ele causa Dano Mágico a inimigos próximos e recebe Vida equivalente a um percentual de qualquer dano que esses inimigos receberem."
      },
      {
        "key": "3",
        "name": "Ataque Devastador",
        "priority": 3,
        "description": "Hecarim recebe Velocidade de Movimento crescente e ignora colisão com unidades por um curto período. O próximo Ataque dele empurra o alvo e causa Dano Físico adicional com base na distância percorrida desde a ativação da Habilidade."
      },
      {
        "key": "R",
        "name": "Massacre das Sombras",
        "priority": 0,
        "description": "Hecarim invoca cavaleiros espectrais e avança, causando Dano Mágico em linha reta. Hecarim desfere uma onda de choque ao terminar o ataque, fazendo com que inimigos próximos se afastem aterrorizados."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Lillia",
          "championId": "lillia",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Hecarim tem ferramentas melhores para controlar o ritmo das trocas contra Lillia.",
          "tip": "Aproveite os primeiros níveis para pressionar Lillia e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Nocturne",
          "championId": "nocturne",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Hecarim tem ferramentas melhores para controlar o ritmo das trocas contra Nocturne.",
          "tip": "Aproveite os primeiros níveis para pressionar Nocturne e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Rek'Sai",
          "championId": "rek_sai",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Hecarim tem ferramentas melhores para controlar o ritmo das trocas contra Rek'Sai.",
          "tip": "Aproveite os primeiros níveis para pressionar Rek'Sai e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Master Yi",
          "championId": "master_yi",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Master Yi costuma punir erros de posicionamento e vence trocas prolongadas contra Hecarim.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Viego",
          "championId": "viego",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Viego costuma punir erros de posicionamento e vence trocas prolongadas contra Hecarim.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Vi",
          "championId": "vi",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Vi costuma punir erros de posicionamento e vence trocas prolongadas contra Hecarim.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Braum",
      "Hwei",
      "Lissandra",
      "Mordekaiser"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Enfurecido e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Massacre das Sombras no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "heimerdinger",
    "name": "Heimerdinger",
    "title": "O Inventor Idolatrado",
    "lane": "meio",
    "secondaryLane": "barao",
    "tier": "B",
    "roleClass": "Mago · Controle de Zona",
    "damageType": "Mágico",
    "difficulty": "Difícil",
    "winRate": 49.3,
    "pickRate": 3.5,
    "banRate": 2.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Heimerdinger.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Heimerdinger (O Inventor Idolatrado) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · controle de zona nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "barreira"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "liandry",
      "eco_luden",
      "rabadon",
      "ampulheta_zhonya",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "cetro_rylai",
        "reason": "Deixa as torres aplicarem lentidão constante."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura fácil pelas torres."
      },
      {
        "itemId": "tocha_chama_negra",
        "reason": "Excelente em lutas de objetivo."
      }
    ],
    "runes": {
      "keystone": "cometa_arcano",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "chamuscar"
      ],
      "secondary": "tempestade_crescente"
    },
    "skills": [
      {
        "key": "1",
        "name": "Torre Evolutiva H-28G",
        "priority": 1,
        "description": "Heimerdinger posiciona um canhão-torre automático equipado com um ataque secundário de feixes perfurantes (canhões causam metade do dano a torres)."
      },
      {
        "key": "2",
        "name": "Micro-Mísseis Hextec",
        "priority": 2,
        "description": "Heimerdinger dispara mísseis de longo alcance que convergem na direção do cursor."
      },
      {
        "key": "3",
        "name": "Granada de Tempestade de Elétrons CH-2",
        "priority": 3,
        "description": "Heimerdinger lança uma granada em um local, causando dano a unidades inimigas, atordoando todos que forem diretamente atingidos e deixando as unidades próximas lentas."
      },
      {
        "key": "R",
        "name": "MELHORIA!!!",
        "priority": 0,
        "description": "Heimerdinger inventa um aprimoramento, fazendo com que sua próxima habilidade tenha efeitos adicionais."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Katarina",
          "championId": "katarina",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Heimerdinger tem ferramentas melhores para controlar o ritmo das trocas contra Katarina.",
          "tip": "Aproveite os primeiros níveis para pressionar Katarina e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Mel",
          "championId": "mel",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Heimerdinger tem ferramentas melhores para controlar o ritmo das trocas contra Mel.",
          "tip": "Aproveite os primeiros níveis para pressionar Mel e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Pantheon",
          "championId": "pantheon",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Heimerdinger tem ferramentas melhores para controlar o ritmo das trocas contra Pantheon.",
          "tip": "Aproveite os primeiros níveis para pressionar Pantheon e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Lissandra",
          "championId": "lissandra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Lissandra costuma punir erros de posicionamento e vence trocas prolongadas contra Heimerdinger.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Aurelion Sol",
          "championId": "aurelion_sol",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Aurelion Sol costuma punir erros de posicionamento e vence trocas prolongadas contra Heimerdinger.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Taliyah",
          "championId": "taliyah",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Taliyah costuma punir erros de posicionamento e vence trocas prolongadas contra Heimerdinger.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Rek'Sai",
      "Shyvana",
      "Yunara",
      "Braum"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Torre Evolutiva H-28G e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use MELHORIA!!! no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "hwei",
    "name": "Hwei",
    "title": "O Visionário",
    "lane": "meio",
    "secondaryLane": "suporte",
    "tier": "S+",
    "roleClass": "Mago · Artilharia / Controle",
    "damageType": "Mágico",
    "difficulty": "Difícil",
    "winRate": 53,
    "pickRate": 12,
    "banRate": 14.4,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Hwei.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Hwei (O Visionário) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · artilharia / controle nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "barreira"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "eco_luden",
      "cajado_arcanjo",
      "foco_horizonte",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "liandry",
        "reason": "Ótimo contra tanques agrupados."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Segurança contra assassinos."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Aplica corta-cura em área com QE/R."
      }
    ],
    "runes": {
      "keystone": "aery",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "tempestade_crescente"
      ],
      "secondary": "chamuscar"
    },
    "skills": [
      {
        "key": "1",
        "name": "Tema: Desastre",
        "priority": 1,
        "description": "Hwei vislumbra uma série de desastres, o que lhe permite pintar um golpe devastador. Substitui as Habilidades de Hwei por Habilidades de dano: Fogo Devastador, Raio Cortante e Fissura Derretida."
      },
      {
        "key": "2",
        "name": "Tema: Serenidade",
        "priority": 2,
        "description": "Hwei vislumbra uma série de serenidades, o que lhe permite pintar visões revigorantes. Substitui as Habilidades de Hwei por Habilidades de utilidade: Corrente Fugaz, Lagoa da Reflexão e Luzes Vivas."
      },
      {
        "key": "3",
        "name": "Tema: Tormento",
        "priority": 3,
        "description": "Hwei vislumbra uma série de tormentos, o que lhe permite pintar visões controladoras. Substitui as Habilidades de Hwei por Habilidades de Controle de Grupo: Semblante Sinistro, Olhar do Abismo e Gorja Esmagadora."
      },
      {
        "key": "R",
        "name": "Desespero Vertiginoso",
        "priority": 0,
        "description": "Hwei pinta uma paisagem de puro desespero. O primeiro Campeão inimigo atingido se torna o centro de uma pintura em expansão que causa dano e Lentidão aos inimigos próximos. A visão explode depois de atingir seu tamanho máximo ou quando o Campeão for abatido."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Irelia",
          "championId": "irelia",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Hwei tem ferramentas melhores para controlar o ritmo das trocas contra Irelia.",
          "tip": "Aproveite os primeiros níveis para pressionar Irelia e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Lissandra",
          "championId": "lissandra",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Hwei tem ferramentas melhores para controlar o ritmo das trocas contra Lissandra.",
          "tip": "Aproveite os primeiros níveis para pressionar Lissandra e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Morgana",
          "championId": "morgana",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Hwei tem ferramentas melhores para controlar o ritmo das trocas contra Morgana.",
          "tip": "Aproveite os primeiros níveis para pressionar Morgana e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Kassadin",
          "championId": "kassadin",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Kassadin costuma punir erros de posicionamento e vence trocas prolongadas contra Hwei.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Aurora",
          "championId": "aurora",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Aurora costuma punir erros de posicionamento e vence trocas prolongadas contra Hwei.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Sylas",
          "championId": "sylas",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Sylas costuma punir erros de posicionamento e vence trocas prolongadas contra Hwei.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shyvana",
      "Yunara",
      "Braum",
      "Lee Sin"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Tema: Desastre e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Desespero Vertiginoso no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "irelia",
    "name": "Irelia",
    "title": "A Dançarina das Lâminas",
    "lane": "meio",
    "tier": "A",
    "roleClass": "Duelista · Mobilidade",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 50.7,
    "pickRate": 6.3,
    "banRate": 2.6,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Irelia.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Irelia (A Dançarina das Lâminas) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como duelista · mobilidade nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "espada_rei_destruido",
      "forca_trindade",
      "limite_razao",
      "danca_morte",
      "sinal_sterak"
    ],
    "situationalItems": [
      {
        "itemId": "jak_sho",
        "reason": "Resistências altas para sobreviver no meio da luta."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Excelente último item ofensivo-defensivo."
      },
      {
        "itemId": "lembrete_mortal",
        "reason": "Corta-cura contra duelistas com sustain."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Surto da Lâmina",
        "priority": 1,
        "description": "Irelia avança para atingir o seu alvo e cura a si mesma. Se ele estiver marcado ou for abatido com Surto da Lâmina, o Tempo de Recarga será restaurado."
      },
      {
        "key": "2",
        "name": "Dança Desafiadora",
        "priority": 2,
        "description": "Irelia carrega um golpe que causa mais dano conforme o carregamento. Ela também recebe Dano Físico reduzido durante esse carregamento."
      },
      {
        "key": "3",
        "name": "Dueto Impecável",
        "priority": 3,
        "description": "Irelia lança duas lâminas que convergem uma em direção à outra. Inimigos no fogo cruzado sofrem dano, ficam atordoados e são marcados."
      },
      {
        "key": "R",
        "name": "Lâmina da Vanguarda",
        "priority": 0,
        "description": "Irelia lança uma série de lâminas que explodem ao atingir um Campeão inimigo. Inimigos atingidos pelas lâminas sofrem dano e são marcados. Depois, as lâminas formam uma parede que causa dano e reduz a velocidade dos inimigos que a atravessarem."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Sylas",
          "championId": "sylas",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Irelia tem ferramentas melhores para controlar o ritmo das trocas contra Sylas.",
          "tip": "Aproveite os primeiros níveis para pressionar Sylas e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Twisted Fate",
          "championId": "twisted_fate",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Irelia tem ferramentas melhores para controlar o ritmo das trocas contra Twisted Fate.",
          "tip": "Aproveite os primeiros níveis para pressionar Twisted Fate e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vex",
          "championId": "vex",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Irelia tem ferramentas melhores para controlar o ritmo das trocas contra Vex.",
          "tip": "Aproveite os primeiros níveis para pressionar Vex e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Syndra",
          "championId": "syndra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Syndra costuma punir erros de posicionamento e vence trocas prolongadas contra Irelia.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Brand",
          "championId": "brand",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Brand costuma punir erros de posicionamento e vence trocas prolongadas contra Irelia.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Zed",
          "championId": "zed",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Zed costuma punir erros de posicionamento e vence trocas prolongadas contra Irelia.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Nidalee",
      "Shen",
      "Smolder",
      "Ambessa"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Surto da Lâmina e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Lâmina da Vanguarda no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "janna",
    "name": "Janna",
    "title": "A Fúria da Tormenta",
    "lane": "suporte",
    "tier": "A",
    "roleClass": "Suporte · Desengaje / Escudo",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 51.2,
    "pickRate": 7.7,
    "banRate": 4.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Janna.png",
    "emblemType": "wand",
    "accentFrom": "#3B1D7A",
    "accentTo": "#C084FC",
    "summary": "Janna (A Fúria da Tormenta) atua como encantador · proteção no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como suporte · desengaje / escudo nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "exaustao"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_medalhao",
    "coreItems": [
      "eco_harmonico",
      "turibulo_ardente",
      "cajado_agua_fluida",
      "redencao",
      "nucleo_aurora"
    ],
    "situationalItems": [
      {
        "itemId": "bencao_mikael",
        "reason": "Essencial contra atordoamentos e prisões."
      },
      {
        "itemId": "hino_belico_shurelya",
        "reason": "Mais mobilidade para fugir ou perseguir."
      },
      {
        "itemId": "mandato_imperial",
        "reason": "Amplifica o dano do tornado e W."
      }
    ],
    "runes": {
      "keystone": "aery",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "revitalizar"
      ],
      "secondary": "fonte_vida"
    },
    "skills": [
      {
        "key": "1",
        "name": "Ventania Uivante",
        "priority": 1,
        "description": "Através de uma alteração pontual de temperatura e pressão, Janna consegue criar uma pequena tempestade que cresce em tamanho ao longo do tempo. Ela pode ativar a habilidade novamente para desferir a tempestade. Ao ser desferida, a tempestade se desloca em linha reta na direção em que foi conjurada, causando dano e arremessando ao ar quaisquer inimigos em seu caminho."
      },
      {
        "key": "2",
        "name": "Zéfiro",
        "priority": 2,
        "description": "Janna invoca um elemental do ar que aumenta passivamente sua Velocidade de Movimento e permite que ela atravesse unidades. Ela também pode ativar essa habilidade para causar dano e Lentidão a um inimigo."
      },
      {
        "key": "3",
        "name": "Olho da Tempestade",
        "priority": 3,
        "description": "Janna conjura uma ventania defensiva que protege um Campeão ou torre aliada do dano recebido e aumenta seu Dano de Ataque."
      },
      {
        "key": "R",
        "name": "Monção",
        "priority": 0,
        "description": "Janna se cerca de uma tempestade mágica, empurrando inimigos para trás. Assim que a tempestade se estabelece, ventos suaves curam os aliados próximos enquanto a habilidade estiver ativa."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Rell",
          "championId": "rell",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Janna tem ferramentas melhores para controlar o ritmo das trocas contra Rell.",
          "tip": "Aproveite os primeiros níveis para pressionar Rell e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Sona",
          "championId": "sona",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Janna tem ferramentas melhores para controlar o ritmo das trocas contra Sona.",
          "tip": "Aproveite os primeiros níveis para pressionar Sona e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Yuumi",
          "championId": "yuumi",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Janna tem ferramentas melhores para controlar o ritmo das trocas contra Yuumi.",
          "tip": "Aproveite os primeiros níveis para pressionar Yuumi e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Senna",
          "championId": "senna",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Senna costuma punir erros de posicionamento e vence trocas prolongadas contra Janna.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Leona",
          "championId": "leona",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Leona costuma punir erros de posicionamento e vence trocas prolongadas contra Janna.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Blitzcrank",
          "championId": "blitzcrank",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Blitzcrank costuma punir erros de posicionamento e vence trocas prolongadas contra Janna.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shen",
      "Smolder",
      "Yunara",
      "Ezreal"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Ventania Uivante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Monção no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "jarvan_iv",
    "name": "Jarvan IV",
    "title": "O Exemplo de Demacia",
    "lane": "selva",
    "secondaryLane": "barao",
    "tier": "A",
    "roleClass": "Lutador · Iniciação",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 50.6,
    "pickRate": 5.8,
    "banRate": 2.3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/JarvanIV.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Jarvan IV (O Exemplo de Demacia) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · iniciação nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "cutelo_negro",
      "ceu_dividido",
      "danca_morte",
      "sinal_sterak",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "eclipse",
        "reason": "Mais explosão para abater alvos frágeis."
      },
      {
        "itemId": "forca_natureza",
        "reason": "Sobrevivência contra dano mágico."
      },
      {
        "itemId": "armadura_espinhos",
        "reason": "Corta-cura na linha de frente."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "impacto_repentino",
        "triunfo",
        "golpe_misericordia"
      ],
      "secondary": "lenda_aceleracao"
    },
    "skills": [
      {
        "key": "1",
        "name": "Ataque do Dragão",
        "priority": 1,
        "description": "Jarvan IV estende sua lança, causando Dano Físico e reduzindo a Armadura de inimigos atingidos. Além disto, ela puxará Jarvan na direção de seu Estandarte Demaciano, arremessando inimigos em seu trajeto ao ar."
      },
      {
        "key": "2",
        "name": "Égide de Ouro",
        "priority": 2,
        "description": "Jarvan IV invoca os antigos reis de Demacia para protegê-lo do perigo e atrasar os inimigos próximos."
      },
      {
        "key": "3",
        "name": "Estandarte Demaciano",
        "priority": 3,
        "description": "Jarvan IV carrega o orgulho de Demacia, recebendo passivamente Velocidade de Ataque adicional. Ativar o Estandarte Demaciano permite a Jarvan IV posicionar uma bandeira demaciana que causa Dano Mágico e concede Velocidade de Ataque a campeões aliados próximos."
      },
      {
        "key": "R",
        "name": "Cataclisma",
        "priority": 0,
        "description": "Jarvan IV heroicamente salta em direção ao alvo com força o suficiente para deformar o terreno, criando uma arena ao seu redor. Os inimigos próximos recebem dano no momento do impacto."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Amumu",
          "championId": "amumu",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Jarvan IV tem ferramentas melhores para controlar o ritmo das trocas contra Amumu.",
          "tip": "Aproveite os primeiros níveis para pressionar Amumu e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Graves",
          "championId": "graves",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Jarvan IV tem ferramentas melhores para controlar o ritmo das trocas contra Graves.",
          "tip": "Aproveite os primeiros níveis para pressionar Graves e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kha'Zix",
          "championId": "kha_zix",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Jarvan IV tem ferramentas melhores para controlar o ritmo das trocas contra Kha'Zix.",
          "tip": "Aproveite os primeiros níveis para pressionar Kha'Zix e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Evelynn",
          "championId": "evelynn",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Evelynn costuma punir erros de posicionamento e vence trocas prolongadas contra Jarvan IV.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Kayn",
          "championId": "kayn",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Kayn costuma punir erros de posicionamento e vence trocas prolongadas contra Jarvan IV.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Nidalee",
          "championId": "nidalee",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Nidalee costuma punir erros de posicionamento e vence trocas prolongadas contra Jarvan IV.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Sylas",
      "Ambessa",
      "Ezreal",
      "Leona"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Ataque do Dragão e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Cataclisma no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "jax",
    "name": "Jax",
    "title": "O Grão-Mestre das Armas",
    "lane": "barao",
    "secondaryLane": "selva",
    "tier": "A",
    "roleClass": "Duelista · Hiper-escala",
    "damageType": "Misto",
    "difficulty": "Média",
    "winRate": 49.9,
    "pickRate": 3.9,
    "banRate": 0.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Jax.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Jax (O Grão-Mestre das Armas) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como duelista · hiper-escala nas lutas de objetivo",
      "Build otimizada com foco em dano misto e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "forca_trindade",
      "ceu_dividido",
      "dente_nashor",
      "sinal_sterak",
      "jak_sho"
    ],
    "situationalItems": [
      {
        "itemId": "espada_rei_destruido",
        "reason": "Melt de tanques e slow para grudar no alvo."
      },
      {
        "itemId": "limite_razao",
        "reason": "Ideal contra times de dano mágico."
      },
      {
        "itemId": "danca_morte",
        "reason": "Durabilidade extra contra explosão física."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Salto Atacante",
        "priority": 1,
        "description": "Jax salta em direção a uma unidade. Caso seja um inimigo, ele o atingirá com sua arma."
      },
      {
        "key": "2",
        "name": "Energizar",
        "priority": 2,
        "description": "Jax acumula energia em sua arma, fazendo com que seu próximo ataque básico ou Salto Atacante cause dano adicional."
      },
      {
        "key": "3",
        "name": "Contra-Ataque",
        "priority": 3,
        "description": "A proeza combatente de Jax lhe permite desviar de todos os ataques recebidos por um curto período de tempo, contra-atacando logo em seguida e atordoando os inimigos ao seu redor."
      },
      {
        "key": "R",
        "name": "Grão-Mestre de Armas",
        "priority": 0,
        "description": "Cada terceiro ataque consecutivo causa Dano Mágico adicional. Além disso, Jax pode ativar essa habilidade para causar dano ao redor de si e fortalecer a própria determinação, ganhando mais Armadura e Resistência Mágica por um curto período."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Shen",
          "championId": "shen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Jax tem ferramentas melhores para controlar o ritmo das trocas contra Shen.",
          "tip": "Aproveite os primeiros níveis para pressionar Shen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Teemo",
          "championId": "teemo",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Jax tem ferramentas melhores para controlar o ritmo das trocas contra Teemo.",
          "tip": "Aproveite os primeiros níveis para pressionar Teemo e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Volibear",
          "championId": "volibear",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Jax tem ferramentas melhores para controlar o ritmo das trocas contra Volibear.",
          "tip": "Aproveite os primeiros níveis para pressionar Volibear e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Singed",
          "championId": "singed",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Singed costuma punir erros de posicionamento e vence trocas prolongadas contra Jax.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Kennen",
          "championId": "kennen",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Kennen costuma punir erros de posicionamento e vence trocas prolongadas contra Jax.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Darius",
          "championId": "darius",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Darius costuma punir erros de posicionamento e vence trocas prolongadas contra Jax.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ezreal",
      "Lee Sin",
      "Lissandra",
      "Nidalee"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Salto Atacante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Grão-Mestre de Armas no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "jayce",
    "name": "Jayce",
    "title": "O Defensor do Amanhã",
    "lane": "barao",
    "secondaryLane": "meio",
    "tier": "A",
    "roleClass": "Lutador · Poke",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 50,
    "pickRate": 4.2,
    "banRate": 1.5,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Jayce.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Jayce (O Defensor do Amanhã) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · poke nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "muramana",
      "lamina_youmuu",
      "eclipse",
      "serracao_serylda",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "limiar_noite",
        "reason": "Escudo de feitiço para entrar com o martelo seguro."
      },
      {
        "itemId": "presa_serpente",
        "reason": "Anula escudos com o poke EQ."
      },
      {
        "itemId": "mandibula_malmortius",
        "reason": "Proteção contra burst mágico."
      }
    ],
    "runes": {
      "keystone": "impeto_gradual",
      "primary": [
        "impacto_repentino",
        "brutal",
        "golpe_misericordia"
      ],
      "secondary": "faixa_mana"
    },
    "skills": [
      {
        "key": "1",
        "name": "Aos Céus! / Disparo Chocante",
        "priority": 1,
        "description": "Empunhadura de Martelo: Salta na direção de um inimigo, causando Dano Físico e Lentidão. Empunhadura de Canhão: Dispara um orbe de eletricidade que detona ao atingir um inimigo (ou ao alcançar o fim de seu trajeto), causando Dano Físico a todos os inimigos atingidos."
      },
      {
        "key": "2",
        "name": "Campo Elétrico / Hipercarga",
        "priority": 2,
        "description": "Empunhadura de Martelo: Passivo: Restaura Mana a cada acerto. Ativo: Cria um campo elétrico que causa dano a inimigos próximos por muitos segundos. Empunhadura de Canhão: Recebe um impulso de energia, aumentando a Velocidade de Ataque para seu máximo por diversos ataques."
      },
      {
        "key": "3",
        "name": "Golpe Trovejante / Portão Acelerador",
        "priority": 3,
        "description": "Empunhadura de Martelo: causa Dano Mágico e empurra inimigos por uma curta distância. Empunhadura de Canhão: posiciona um Portão Acelerador que aumenta a Velocidade de Movimento dos Campeões aliados que o atravessarem. Se Disparo Chocante for usada através do portão, a velocidade, o alcance e o dano do projétil aumentarão."
      },
      {
        "key": "R",
        "name": "Canhão de Mercúrio / Martelo de Mercúrio",
        "priority": 0,
        "description": "Empunhadura de Martelo: Transforma o Martelo de Mercúrio em Canhão de Mercúrio, recebendo novas habilidades e ataques à distância. O primeiro ataque desta forma reduzirá a Armadura e a Resistência Mágica do alvo. Empunhadura de Canhão: Transforma o Canhão de Mercúrio em Martelo de Mercúrio, recebendo novas habilidades, aumentando a Resistência Mágica e a Armadura. O primeiro ataque desta forma causará Dano Mágico adicional."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Teemo",
          "championId": "teemo",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Jayce tem ferramentas melhores para controlar o ritmo das trocas contra Teemo.",
          "tip": "Aproveite os primeiros níveis para pressionar Teemo e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Volibear",
          "championId": "volibear",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Jayce tem ferramentas melhores para controlar o ritmo das trocas contra Volibear.",
          "tip": "Aproveite os primeiros níveis para pressionar Volibear e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Camille",
          "championId": "camille",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Jayce tem ferramentas melhores para controlar o ritmo das trocas contra Camille.",
          "tip": "Aproveite os primeiros níveis para pressionar Camille e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Tryndamere",
          "championId": "tryndamere",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Tryndamere costuma punir erros de posicionamento e vence trocas prolongadas contra Jayce.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Mordekaiser",
          "championId": "mordekaiser",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Mordekaiser costuma punir erros de posicionamento e vence trocas prolongadas contra Jayce.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Garen",
          "championId": "garen",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Garen costuma punir erros de posicionamento e vence trocas prolongadas contra Jayce.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mel",
      "Orianna",
      "Shyvana",
      "Sylas"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Aos Céus! / Disparo Chocante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Canhão de Mercúrio / Martelo de Mercúrio no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "jhin",
    "name": "Jhin",
    "title": "O Virtuoso",
    "lane": "dragao",
    "tier": "A",
    "roleClass": "Atirador · Explosão",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 50.8,
    "pickRate": 6.5,
    "banRate": 3.3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Jhin.png",
    "emblemType": "gauntlet",
    "accentFrom": "#0C4A6E",
    "accentTo": "#E6B34B",
    "summary": "Jhin (O Virtuoso) atua como atirador de habilidade no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · explosão nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "a_coletora",
      "gume_infinito",
      "canhao_fumegante",
      "lembrete_mortal",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "lembranca_dominik",
        "reason": "Mais dano contra tanques de armadura alta."
      },
      {
        "itemId": "lamina_youmuu",
        "reason": "Mobilidade para acompanhar lutas e ultar."
      },
      {
        "itemId": "arco_escudo_imortal",
        "reason": "Proteção extra contra dive."
      }
    ],
    "runes": {
      "keystone": "agilidade_pes",
      "primary": [
        "brutal",
        "tempestade_crescente",
        "golpe_misericordia"
      ],
      "secondary": "faixa_mana"
    },
    "skills": [
      {
        "key": "1",
        "name": "Granada Dançante",
        "priority": 1,
        "description": "Jhin lança um cartucho mágico em um inimigo. Ele pode atingir até quatro alvos e acumula dano a cada vez que causa um abate."
      },
      {
        "key": "2",
        "name": "Florescer Mortal",
        "priority": 2,
        "description": "Jhin brande sua bengala, fazendo um disparo único com incrível alcance. Ele atravessa tropas e monstros, mas para no primeiro Campeão atingido. Se o alvo foi recentemente atingido por aliados de Jhin, por Armadilhas de Lótus ou recebeu dano de Jhin, ele será enraizado."
      },
      {
        "key": "3",
        "name": "Audiência Cativa",
        "priority": 3,
        "description": "Jhin posiciona uma armadilha de lótus invisível que floresce ao ser pisada. Ela reduz a velocidade de inimigos próximos antes de causar dano com uma explosão de pétalas serrilhadas. Beleza em Morte - Quando Jhin abate um Campeão inimigo, uma armadilha de lótus florescerá próximo a seu cadáver."
      },
      {
        "key": "R",
        "name": "Aclamação",
        "priority": 0,
        "description": "Jhin canaliza, transformando a Sussurro em um mega-canhão de ombro. Ela é capaz de fazer 4 super disparos com extremo alcance que atravessam tropas e monstros, mas que param no primeiro campeão atingido. A Sussurro mutila os inimigos atingidos, o que reduz sua velocidade e aumenta o dano de execução. O 4º disparo é feito com perfeição, de poder épico e garante um acerto crítico."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Kalista",
          "championId": "kalista",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Jhin tem ferramentas melhores para controlar o ritmo das trocas contra Kalista.",
          "tip": "Aproveite os primeiros níveis para pressionar Kalista e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Miss Fortune",
          "championId": "miss_fortune",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Jhin tem ferramentas melhores para controlar o ritmo das trocas contra Miss Fortune.",
          "tip": "Aproveite os primeiros níveis para pressionar Miss Fortune e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Sivir",
          "championId": "sivir",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Jhin tem ferramentas melhores para controlar o ritmo das trocas contra Sivir.",
          "tip": "Aproveite os primeiros níveis para pressionar Sivir e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Kog'Maw",
          "championId": "kog_maw",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Kog'Maw costuma punir erros de posicionamento e vence trocas prolongadas contra Jhin.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Samira",
          "championId": "samira",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Samira costuma punir erros de posicionamento e vence trocas prolongadas contra Jhin.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Vayne",
          "championId": "vayne",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Vayne costuma punir erros de posicionamento e vence trocas prolongadas contra Jhin.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Lissandra",
      "Mordekaiser",
      "Orianna",
      "Shen"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Granada Dançante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Aclamação no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "jinx",
    "name": "Jinx",
    "title": "O Gatilho Desenfreado",
    "lane": "dragao",
    "tier": "S",
    "roleClass": "Atirador · Hiper-carry",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 52.7,
    "pickRate": 12.2,
    "banRate": 10.4,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Jinx.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Jinx (O Gatilho Desenfreado) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · hiper-carry nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "sedenta_sangue",
      "faca_statikk",
      "furacao_runaan",
      "gume_infinito",
      "lembrete_mortal"
    ],
    "situationalItems": [
      {
        "itemId": "canhao_fumegante",
        "reason": "Ainda mais alcance seguro para foguetes."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Evita perder a luta por um único abate."
      },
      {
        "itemId": "arco_escudo_imortal",
        "reason": "Escudo contra assassinos."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "brutal",
        "lenda_espontaneidade",
        "golpe_misericordia"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Trocando!",
        "priority": 1,
        "description": "Jinx modifica seus ataques básicos ao trocar entre Pow-Pow, sua metralhadora, e Fishbones, seu lança-mísseis. Ataques com Pow-Pow concedem Velocidade de Ataque, enquanto ataques com Fishbones causam dano em área de ação e recebem aumento de alcance, mas drenam Mana e reduzem a Velocidade de Ataque."
      },
      {
        "key": "2",
        "name": "Zap!",
        "priority": 2,
        "description": "Jinx usa Zapper, sua pistola de choques, para disparar um projétil que causa dano ao primeiro inimigo atingido, reduzindo sua velocidade e revelando-o."
      },
      {
        "key": "3",
        "name": "Mordidinha Flamejante!",
        "priority": 3,
        "description": "Jinx arremessa uma fileira de granadas-armadilha que explodem após 5 segundos, deixando os inimigos em chamas. As Mordidinhas Flamejantes morderão campeões inimigos que caminharem sobre elas, enraizando-os no local."
      },
      {
        "key": "R",
        "name": "Super Mega Míssil da Morte!",
        "priority": 0,
        "description": "Jinx dispara um super-míssil no mapa, que acumula dano ao longo de seu trajeto. O míssil explodirá ao colidir com um campeão inimigo, causando dano a ele e a inimigos ao seu redor, com base em sua Vida removida."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Caitlyn",
          "championId": "caitlyn",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Jinx tem ferramentas melhores para controlar o ritmo das trocas contra Caitlyn.",
          "tip": "Aproveite os primeiros níveis para pressionar Caitlyn e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Ezreal",
          "championId": "ezreal",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Jinx tem ferramentas melhores para controlar o ritmo das trocas contra Ezreal.",
          "tip": "Aproveite os primeiros níveis para pressionar Ezreal e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kalista",
          "championId": "kalista",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Jinx tem ferramentas melhores para controlar o ritmo das trocas contra Kalista.",
          "tip": "Aproveite os primeiros níveis para pressionar Kalista e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Corki",
          "championId": "corki",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Corki costuma punir erros de posicionamento e vence trocas prolongadas contra Jinx.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Tristana",
          "championId": "tristana",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Tristana costuma punir erros de posicionamento e vence trocas prolongadas contra Jinx.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Samira",
          "championId": "samira",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Samira costuma punir erros de posicionamento e vence trocas prolongadas contra Jinx.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mordekaiser",
      "Orianna",
      "Shen",
      "Sylas"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Trocando! e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Super Mega Míssil da Morte! no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "ksante",
    "name": "K'Sante",
    "title": "O Orgulho de Nazumah.",
    "lane": "barao",
    "tier": "S",
    "roleClass": "Tanque · Duelista",
    "damageType": "Físico",
    "difficulty": "Difícil",
    "winRate": 52.4,
    "pickRate": 11.1,
    "banRate": 10.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/KSante.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "K'Sante (O Orgulho de Nazumah.) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · duelista nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "fantasma"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "manopla_glacinata",
      "armadura_espinhos",
      "desespero_infinito",
      "forca_natureza",
      "jak_sho"
    ],
    "situationalItems": [
      {
        "itemId": "pressagio_randuin",
        "reason": "Ótimo contra atiradores de crítico."
      },
      {
        "itemId": "rookern_kaenic",
        "reason": "Escudo gigante contra magos de explosão."
      },
      {
        "itemId": "armadura_warmog",
        "reason": "Regeneração fora de combate."
      }
    ],
    "runes": {
      "keystone": "aperto_mortos",
      "primary": [
        "demolir",
        "ventos_revigorantes",
        "crescimento_excessivo"
      ],
      "secondary": "inabalavel"
    },
    "skills": [
      {
        "key": "1",
        "name": "Golpes de Ntofo",
        "priority": 1,
        "description": "K'Sante executa um golpe, causando dano e Lentidão aos inimigos em uma linha curta à frente. Ao contato, concede um acúmulo de Golpes de Ntofo. Com 2 acúmulos, ele dispara uma onda de choque que puxa os inimigos. Na Forma Irrestrita, o Tempo de Recarga é reduzido."
      },
      {
        "key": "2",
        "name": "Criador de Caminhos",
        "priority": 2,
        "description": "K'Sante carrega, sofrendo dano reduzido, e depois avança, empurrando e atordoando os inimigos. Na Forma Irrestrita, causa dano aumentado e não empurra nem atordoa mais."
      },
      {
        "key": "3",
        "name": "Passo Forte",
        "priority": 3,
        "description": "K'Sante avança e recebe um Escudo. Se o alvo for um aliado, K'Sante avança até o aliado com alcance aumentado e os dois recebem Escudo. Quando na Forma Irrestrita, o Tempo de Recarga é reduzido e a velocidade é aumentada."
      },
      {
        "key": "R",
        "name": "Forma Irrestrita",
        "priority": 0,
        "description": "K'Sante empurra um inimigo, fazendo-o atravessar qualquer parede no caminho. Depois, K'Sante assume a Forma Irrestrita e avança em direção ao inimigo, recebendo aumento de dano, cura e habilidades transformadas ao custo da redução das defesas."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Olaf",
          "championId": "olaf",
          "lane": "barao",
          "advantage": "forte",
          "reason": "K'Sante tem ferramentas melhores para controlar o ritmo das trocas contra Olaf.",
          "tip": "Aproveite os primeiros níveis para pressionar Olaf e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Renekton",
          "championId": "renekton",
          "lane": "barao",
          "advantage": "forte",
          "reason": "K'Sante tem ferramentas melhores para controlar o ritmo das trocas contra Renekton.",
          "tip": "Aproveite os primeiros níveis para pressionar Renekton e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Sett",
          "championId": "sett",
          "lane": "barao",
          "advantage": "forte",
          "reason": "K'Sante tem ferramentas melhores para controlar o ritmo das trocas contra Sett.",
          "tip": "Aproveite os primeiros níveis para pressionar Sett e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Ornn",
          "championId": "ornn",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Ornn costuma punir erros de posicionamento e vence trocas prolongadas contra K'Sante.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Nasus",
          "championId": "nasus",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Nasus costuma punir erros de posicionamento e vence trocas prolongadas contra K'Sante.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Tryndamere",
          "championId": "tryndamere",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Tryndamere costuma punir erros de posicionamento e vence trocas prolongadas contra K'Sante.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Hwei",
      "Leona",
      "Mel",
      "Orianna"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Golpes de Ntofo e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Forma Irrestrita no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "kai_sa",
    "name": "Kai'Sa",
    "title": "A Filha do Vazio",
    "lane": "dragao",
    "tier": "S",
    "roleClass": "Atirador · Híbrido",
    "damageType": "Misto",
    "difficulty": "Média",
    "winRate": 52.2,
    "pickRate": 10.4,
    "banRate": 8.3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Kaisa.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Kai'Sa (A Filha do Vazio) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · híbrido nas lutas de objetivo",
      "Build otimizada com foco em dano misto e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "mata_craquens",
      "lamina_guinsoo",
      "dente_nashor",
      "terminus",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "a_coletora",
        "reason": "Versão crítico explosiva contra alvos frágeis."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Sobrevive ao mergulhar com o Ultimate."
      },
      {
        "itemId": "lembrete_mortal",
        "reason": "Corta-cura contra curandeiros."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "brutal",
        "lenda_espontaneidade",
        "golpe_misericordia"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Chuva Icathiana",
        "priority": 1,
        "description": "Kai'Sa dispara uma chuva de projéteis que correm atrás de alvos próximos. Arma Viva: Chuva Icathiana é aprimorada e lança mais mísseis."
      },
      {
        "key": "2",
        "name": "Exploradora do Vazio",
        "priority": 2,
        "description": "Kai'Sa lança um projétil de longo alcance, marcando inimigos com sua passiva. Arma Viva: Exploradora do Vazio é aprimorada e aplica mais marcas passivas e tem o Tempo de Recarga reduzido ao acertar um Campeão."
      },
      {
        "key": "3",
        "name": "Sobrecarga",
        "priority": 3,
        "description": "Kai'Sa aumenta brevemente sua Velocidade de Movimento, depois aumenta sua Velocidade de Ataque. Arma Viva: Sobrecarga é aprimorada e concede Invisibilidade por um breve momento."
      },
      {
        "key": "R",
        "name": "Instinto Assassino",
        "priority": 0,
        "description": "Kai'Sa avança para perto de um Campeão inimigo."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Ashe",
          "championId": "ashe",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Kai'Sa tem ferramentas melhores para controlar o ritmo das trocas contra Ashe.",
          "tip": "Aproveite os primeiros níveis para pressionar Ashe e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Draven",
          "championId": "draven",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Kai'Sa tem ferramentas melhores para controlar o ritmo das trocas contra Draven.",
          "tip": "Aproveite os primeiros níveis para pressionar Draven e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Jinx",
          "championId": "jinx",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Kai'Sa tem ferramentas melhores para controlar o ritmo das trocas contra Jinx.",
          "tip": "Aproveite os primeiros níveis para pressionar Jinx e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Caitlyn",
          "championId": "caitlyn",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Caitlyn costuma punir erros de posicionamento e vence trocas prolongadas contra Kai'Sa.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Varus",
          "championId": "varus",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Varus costuma punir erros de posicionamento e vence trocas prolongadas contra Kai'Sa.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Nilah",
          "championId": "nilah",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Nilah costuma punir erros de posicionamento e vence trocas prolongadas contra Kai'Sa.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ambessa",
      "Hwei",
      "Leona",
      "Mel"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Chuva Icathiana e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Instinto Assassino no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "kalista",
    "name": "Kalista",
    "title": "A Lança da Vingança",
    "lane": "dragao",
    "tier": "A",
    "roleClass": "Atirador · Mobilidade",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 50.3,
    "pickRate": 4.9,
    "banRate": 2.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Kalista.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Kalista (A Lança da Vingança) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · mobilidade nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "espada_rei_destruido",
      "lamina_guinsoo",
      "furacao_runaan",
      "terminus",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "limite_razao",
        "reason": "RM e velocidade de ataque contra magos."
      },
      {
        "itemId": "sedenta_sangue",
        "reason": "Mais sustain em lutas longas."
      },
      {
        "itemId": "lembrete_mortal",
        "reason": "Corta-cura essencial."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "golpe_misericordia"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Perfurar",
        "priority": 1,
        "description": "Arremessa uma lança de movimento rápido que atravessa os inimigos que abate."
      },
      {
        "key": "2",
        "name": "Vigia",
        "priority": 2,
        "description": "Ganha dano adicional quando Kalista e seu aliado Em Juramento atingem o mesmo alvo. Ative para enviar uma alma para patrulhar um caminho, revelando a área à sua frente."
      },
      {
        "key": "3",
        "name": "Lacerar",
        "priority": 3,
        "description": "Os ataques empalam seus alvos com lanças. Ative para arrancar as lanças, causando Lentidão e dano crescente."
      },
      {
        "key": "R",
        "name": "Chamado do Destino",
        "priority": 0,
        "description": "Kalista teleporta o aliado em Juramento para si mesma. Eles recebem a capacidade de avançar em uma direção, empurrando para trás os inimigos atingidos."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Xayah",
          "championId": "xayah",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Kalista tem ferramentas melhores para controlar o ritmo das trocas contra Xayah.",
          "tip": "Aproveite os primeiros níveis para pressionar Xayah e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Ashe",
          "championId": "ashe",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Kalista tem ferramentas melhores para controlar o ritmo das trocas contra Ashe.",
          "tip": "Aproveite os primeiros níveis para pressionar Ashe e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Draven",
          "championId": "draven",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Kalista tem ferramentas melhores para controlar o ritmo das trocas contra Draven.",
          "tip": "Aproveite os primeiros níveis para pressionar Draven e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Yunara",
          "championId": "yunara",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Yunara costuma punir erros de posicionamento e vence trocas prolongadas contra Kalista.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Twitch",
          "championId": "twitch",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Twitch costuma punir erros de posicionamento e vence trocas prolongadas contra Kalista.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Kog'Maw",
          "championId": "kog_maw",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Kog'Maw costuma punir erros de posicionamento e vence trocas prolongadas contra Kalista.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Lee Sin",
      "Lissandra",
      "Mordekaiser",
      "Orianna"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Perfurar e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Chamado do Destino no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "karma",
    "name": "Karma",
    "title": "A Iluminada",
    "lane": "suporte",
    "secondaryLane": "meio",
    "tier": "S",
    "roleClass": "Suporte · Escudo / Poke",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 52.8,
    "pickRate": 12.8,
    "banRate": 11.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Karma.png",
    "emblemType": "wand",
    "accentFrom": "#3B1D7A",
    "accentTo": "#C084FC",
    "summary": "Karma (A Iluminada) atua como encantador · proteção no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como suporte · escudo / poke nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "exaustao"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_medalhao",
    "coreItems": [
      "eco_harmonico",
      "cajado_agua_fluida",
      "turibulo_ardente",
      "mandato_imperial",
      "nucleo_aurora"
    ],
    "situationalItems": [
      {
        "itemId": "redencao",
        "reason": "Cura em área forte junto com o E fortalecido."
      },
      {
        "itemId": "bencao_mikael",
        "reason": "Salva carregadores de CC pesado."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura fácil no Q."
      }
    ],
    "runes": {
      "keystone": "aery",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "chamuscar"
      ],
      "secondary": "revitalizar"
    },
    "skills": [
      {
        "key": "1",
        "name": "Chama Interior",
        "priority": 1,
        "description": "Karma dispara uma esfera de energia espiritual que explode e causa dano ao atingir uma unidade inimiga. Efeito de Mantra: Além da explosão, Mantra aumenta o poder destrutivo de sua Chama Interior, criando um cataclisma que causa dano depois de um breve intervalo."
      },
      {
        "key": "2",
        "name": "Decisão Absorta",
        "priority": 2,
        "description": "Karma cria um vínculo entre ela e o inimigo-alvo, causando dano e revelando-o. Se o vínculo não for quebrado, o inimigo será enraizado e sofrerá dano novamente. Efeito de Mantra: Karma fortalece o vínculo, se curando e prolongando a duração do enraizamento."
      },
      {
        "key": "3",
        "name": "Inspiração",
        "priority": 3,
        "description": "Karma invoca um escudo protetor que absorve o dano sofrido e aumenta a Velocidade de Movimento do aliado protegido. Efeito de Mantra: o alvo irradia energia, fortalecendo o Escudo inicial e aplicando Inspiração a Campeões aliados próximos."
      },
      {
        "key": "R",
        "name": "Mantra",
        "priority": 0,
        "description": "Karma fortalece sua próxima habilidade para dar um efeito adicional. Mantra está disponível no nível 1 e não exige um ponto de habilidade."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Soraka",
          "championId": "soraka",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Karma tem ferramentas melhores para controlar o ritmo das trocas contra Soraka.",
          "tip": "Aproveite os primeiros níveis para pressionar Soraka e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Zilean",
          "championId": "zilean",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Karma tem ferramentas melhores para controlar o ritmo das trocas contra Zilean.",
          "tip": "Aproveite os primeiros níveis para pressionar Zilean e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Bardo",
          "championId": "bardo",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Karma tem ferramentas melhores para controlar o ritmo das trocas contra Bardo.",
          "tip": "Aproveite os primeiros níveis para pressionar Bardo e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Thresh",
          "championId": "thresh",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Thresh costuma punir erros de posicionamento e vence trocas prolongadas contra Karma.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Seraphine",
          "championId": "seraphine",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Seraphine costuma punir erros de posicionamento e vence trocas prolongadas contra Karma.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lulu",
          "championId": "lulu",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Lulu costuma punir erros de posicionamento e vence trocas prolongadas contra Karma.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Yunara",
      "Ezreal",
      "Lee Sin",
      "Mel"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Chama Interior e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Mantra no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "kassadin",
    "name": "Kassadin",
    "title": "O Andarilho do Vazio",
    "lane": "meio",
    "tier": "S",
    "roleClass": "Assassino Mágico · Escala",
    "damageType": "Mágico",
    "difficulty": "Difícil",
    "winRate": 52,
    "pickRate": 9.6,
    "banRate": 8.3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Kassadin.png",
    "emblemType": "fox",
    "accentFrom": "#1E1B4B",
    "accentTo": "#818CF8",
    "summary": "Kassadin (O Andarilho do Vazio) atua como assassino mágico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como assassino mágico · escala nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "bastao_eras",
      "cajado_arcanjo",
      "rabadon",
      "perdicao_lich",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "maleficencia",
        "reason": "Excelente sinergia com os saltos curtos do R."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Permite entrar fundo e ganhar tempo para outro R."
      },
      {
        "itemId": "orbe_infinito",
        "reason": "Aumenta a execução em alvos frágeis."
      }
    ],
    "runes": {
      "keystone": "primeiro_ataque",
      "primary": [
        "impacto_repentino",
        "faixa_mana",
        "transcendencia"
      ],
      "secondary": "tempestade_crescente"
    },
    "skills": [
      {
        "key": "1",
        "name": "Esfera Nula",
        "priority": 1,
        "description": "Kassadin dispara um orbe de energia do Vazio em um alvo, causando dano e interrompendo canalizações. A energia excedente toma forma ao seu redor, concedendo um escudo temporário que absorve Dano Mágico."
      },
      {
        "key": "2",
        "name": "Lâmina Ínfera",
        "priority": 2,
        "description": "Passivo: Os ataques básicos de Kassadin causam Dano Mágico adicional. Ativo: O próximo ataque básico de Kassadin causa Dano Mágico adicional significativo e restaura Mana."
      },
      {
        "key": "3",
        "name": "Força de Pulso",
        "priority": 3,
        "description": "Kassadin drena energia de habilidades conjuradas nas proximidades. Ao estar carregado, Kassadin pode usar Força de Pulso para causar dano e reduzir a velocidade de inimigos em uma área em cone à sua frente."
      },
      {
        "key": "R",
        "name": "Caminhar na Fenda",
        "priority": 0,
        "description": "Kassadin se teleporta para um local próximo, causando dano a unidades inimigas próximas. Múltiplas conjurações de Caminhar na Fenda em um curto período custam Mana adicional e também causam dano adicional."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Heimerdinger",
          "championId": "heimerdinger",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Kassadin tem ferramentas melhores para controlar o ritmo das trocas contra Heimerdinger.",
          "tip": "Aproveite os primeiros níveis para pressionar Heimerdinger e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Katarina",
          "championId": "katarina",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Kassadin tem ferramentas melhores para controlar o ritmo das trocas contra Katarina.",
          "tip": "Aproveite os primeiros níveis para pressionar Katarina e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Mel",
          "championId": "mel",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Kassadin tem ferramentas melhores para controlar o ritmo das trocas contra Mel.",
          "tip": "Aproveite os primeiros níveis para pressionar Mel e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Hwei",
          "championId": "hwei",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Hwei costuma punir erros de posicionamento e vence trocas prolongadas contra Kassadin.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Pantheon",
          "championId": "pantheon",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Pantheon costuma punir erros de posicionamento e vence trocas prolongadas contra Kassadin.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Swain",
          "championId": "swain",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Swain costuma punir erros de posicionamento e vence trocas prolongadas contra Kassadin.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Nidalee",
      "Shen",
      "Smolder",
      "Ambessa"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Esfera Nula e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Caminhar na Fenda no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "katarina",
    "name": "Katarina",
    "title": "A Lâmina Sinistra",
    "lane": "meio",
    "tier": "A",
    "roleClass": "Assassino Mágico · Resets",
    "damageType": "Mágico",
    "difficulty": "Difícil",
    "winRate": 51.1,
    "pickRate": 7.3,
    "banRate": 3.4,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Katarina.png",
    "emblemType": "fox",
    "accentFrom": "#1E1B4B",
    "accentTo": "#818CF8",
    "summary": "Katarina (A Lâmina Sinistra) atua como assassino mágico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como assassino mágico · resets nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "orbe_infinito",
      "perdicao_lich",
      "rabadon",
      "dente_nashor",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "criafendas",
        "reason": "Sustentação forte contra times mais resistentes."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Espera resets ou tempo do time sem morrer."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura somado ao do Ultimate."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "impacto_repentino",
        "globos_oculares",
        "golpe_misericordia"
      ],
      "secondary": "triunfo"
    },
    "skills": [
      {
        "key": "1",
        "name": "Lâmina Saltitante",
        "priority": 1,
        "description": "Katarina arremessa uma Adaga no alvo. Ela salta em inimigos próximos antes de ricochetear e cair no chão."
      },
      {
        "key": "2",
        "name": "Preparação",
        "priority": 2,
        "description": "Katarina recebe um impulso de Velocidade de Movimento e joga uma Adaga para cima."
      },
      {
        "key": "3",
        "name": "Shunpo",
        "priority": 3,
        "description": "Katarina desloca-se em direção ao alvo, golpeando-o caso seja inimigo ou golpeando o inimigo mais próximo caso não seja."
      },
      {
        "key": "R",
        "name": "Lótus da Morte",
        "priority": 0,
        "description": "Katarina gira em torno de si mesma, disparando adagas muito rapidamente e causando muito Dano Mágico nos 3 Campeões inimigos mais próximos."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Ekko",
          "championId": "ekko",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Katarina tem ferramentas melhores para controlar o ritmo das trocas contra Ekko.",
          "tip": "Aproveite os primeiros níveis para pressionar Ekko e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Heimerdinger",
          "championId": "heimerdinger",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Katarina tem ferramentas melhores para controlar o ritmo das trocas contra Heimerdinger.",
          "tip": "Aproveite os primeiros níveis para pressionar Heimerdinger e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kassadin",
          "championId": "kassadin",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Katarina tem ferramentas melhores para controlar o ritmo das trocas contra Kassadin.",
          "tip": "Aproveite os primeiros níveis para pressionar Kassadin e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Fizz",
          "championId": "fizz",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Fizz costuma punir erros de posicionamento e vence trocas prolongadas contra Katarina.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Swain",
          "championId": "swain",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Swain costuma punir erros de posicionamento e vence trocas prolongadas contra Katarina.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Orianna",
          "championId": "orianna",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Orianna costuma punir erros de posicionamento e vence trocas prolongadas contra Katarina.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Lee Sin",
      "Mordekaiser",
      "Rek'Sai",
      "Shyvana"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Lâmina Saltitante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Lótus da Morte no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "kayle",
    "name": "Kayle",
    "title": "A Justa",
    "lane": "barao",
    "secondaryLane": "meio",
    "tier": "A",
    "roleClass": "Hiper-carry Mágico",
    "damageType": "Misto",
    "difficulty": "Média",
    "winRate": 50.3,
    "pickRate": 5.1,
    "banRate": 2.2,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Kayle.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Kayle (A Justa) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como hiper-carry mágico nas lutas de objetivo",
      "Build otimizada com foco em dano misto e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "fantasma"
    ],
    "boots": "grevas_berserker",
    "enchantment": "enc_estase",
    "coreItems": [
      "dente_nashor",
      "criafendas",
      "rabadon",
      "perdicao_lich",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "lamina_guinsoo",
        "reason": "Ótima opção para derreter tanques."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Combina com a invulnerabilidade do R."
      },
      {
        "itemId": "limite_razao",
        "reason": "Velocidade e RM em rotas difíceis contra AP."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "golpe_misericordia"
      ],
      "secondary": "tempestade_crescente"
    },
    "skills": [
      {
        "key": "1",
        "name": "Explosão Radiante",
        "priority": 1,
        "description": "Kayle conjura um portal, invocando uma espada celestial que atravessa os inimigos, causando dano e reduzindo a velocidade e as resistências de tudo que atingir."
      },
      {
        "key": "2",
        "name": "Bênção Celestial",
        "priority": 2,
        "description": "Abençoada pelas divindades, Kayle cura e concede Velocidade de Movimento a si mesma e ao aliado mais próximo."
      },
      {
        "key": "3",
        "name": "Lâmina de Fogo Estelar",
        "priority": 3,
        "description": "Passivo: a espada celestial de Kayle, Virtude, causa Dano Mágico adicional aos inimigos que ela ataca. Ativo: o próximo ataque de Kayle atinge seu alvo com fogo celestial, causando dano adicional proporcional à Vida perdida do alvo."
      },
      {
        "key": "R",
        "name": "Sentença Divina",
        "priority": 0,
        "description": "Kayle torna um aliado invulnerável e evoca os antigos Aspectos da Justiça para purificarem a área ao redor do seu alvo com uma chuva de espadas sagradas."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Fiora",
          "championId": "fiora",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Kayle tem ferramentas melhores para controlar o ritmo das trocas contra Fiora.",
          "tip": "Aproveite os primeiros níveis para pressionar Fiora e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Gragas",
          "championId": "gragas",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Kayle tem ferramentas melhores para controlar o ritmo das trocas contra Gragas.",
          "tip": "Aproveite os primeiros níveis para pressionar Gragas e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Jayce",
          "championId": "jayce",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Kayle tem ferramentas melhores para controlar o ritmo das trocas contra Jayce.",
          "tip": "Aproveite os primeiros níveis para pressionar Jayce e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Garen",
          "championId": "garen",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Garen costuma punir erros de posicionamento e vence trocas prolongadas contra Kayle.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Teemo",
          "championId": "teemo",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Teemo costuma punir erros de posicionamento e vence trocas prolongadas contra Kayle.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Mordekaiser",
          "championId": "mordekaiser",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Mordekaiser costuma punir erros de posicionamento e vence trocas prolongadas contra Kayle.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Hwei",
      "Leona",
      "Mel",
      "Orianna"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Explosão Radiante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Sentença Divina no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "kayn",
    "name": "Kayn",
    "title": "O Ceifador das Sombras",
    "lane": "selva",
    "tier": "S",
    "roleClass": "Assassino / Lutador · Selva",
    "damageType": "Físico",
    "difficulty": "Difícil",
    "winRate": 52.2,
    "pickRate": 10.2,
    "banRate": 7.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Kayn.png",
    "emblemType": "axe",
    "accentFrom": "#581C1C",
    "accentTo": "#F59E0B",
    "summary": "Kayn (O Ceifador das Sombras) atua como assassino físico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como assassino / lutador · selva nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_protobelt",
    "coreItems": [
      "lamina_youmuu",
      "eclipse",
      "cutelo_negro",
      "serracao_serylda",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "danca_morte",
        "reason": "Ideal na forma Rhaast (Vermelho) contra tanques."
      },
      {
        "itemId": "sinal_sterak",
        "reason": "Segura foco pesado nas lutas em grupo."
      },
      {
        "itemId": "limiar_noite",
        "reason": "Escudo para a forma Assassino das Sombras (Azul)."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "impacto_repentino",
        "triunfo",
        "ate_morte"
      ],
      "secondary": "lenda_aceleracao"
    },
    "skills": [
      {
        "key": "1",
        "name": "Corte Ceifador",
        "priority": 1,
        "description": "Kayn avança, depois ataca. Ambos dão dano."
      },
      {
        "key": "2",
        "name": "Alcance da Lâmina",
        "priority": 2,
        "description": "Kayn causa dano e reduz a velocidade dos alvos na linha de fogo."
      },
      {
        "key": "3",
        "name": "Passo das Sombras",
        "priority": 3,
        "description": "Kayn pode atravessar terrenos."
      },
      {
        "key": "R",
        "name": "Transgressão do Umbral",
        "priority": 0,
        "description": "Kayn se esconde no corpo de um inimigo e causa bastante dano quando rasga sua saída."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Graves",
          "championId": "graves",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Kayn tem ferramentas melhores para controlar o ritmo das trocas contra Graves.",
          "tip": "Aproveite os primeiros níveis para pressionar Graves e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kha'Zix",
          "championId": "kha_zix",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Kayn tem ferramentas melhores para controlar o ritmo das trocas contra Kha'Zix.",
          "tip": "Aproveite os primeiros níveis para pressionar Kha'Zix e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Lillia",
          "championId": "lillia",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Kayn tem ferramentas melhores para controlar o ritmo das trocas contra Lillia.",
          "tip": "Aproveite os primeiros níveis para pressionar Lillia e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Hecarim",
          "championId": "hecarim",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Hecarim costuma punir erros de posicionamento e vence trocas prolongadas contra Kayn.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Talon",
          "championId": "talon",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Talon costuma punir erros de posicionamento e vence trocas prolongadas contra Kayn.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Rammus",
          "championId": "rammus",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Rammus costuma punir erros de posicionamento e vence trocas prolongadas contra Kayn.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mel",
      "Orianna",
      "Smolder",
      "Yunara"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Corte Ceifador e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Transgressão do Umbral no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "kennen",
    "name": "Kennen",
    "title": "O Coração da Tempestade",
    "lane": "barao",
    "secondaryLane": "meio",
    "tier": "A",
    "roleClass": "Mago · Iniciação em Área",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 51,
    "pickRate": 7,
    "banRate": 3.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Kennen.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Kennen (O Coração da Tempestade) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · iniciação em área nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "cinturao_hextec",
      "orbe_infinito",
      "rabadon",
      "ampulheta_zhonya",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "liandry",
        "reason": "Bom contra times com bastante vida."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura em área durante o Ultimate."
      },
      {
        "itemId": "tormenta_tempestade",
        "reason": "Explosão gigante em alvos frágeis."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "impacto_repentino",
        "globos_oculares",
        "arcanista_axioma"
      ],
      "secondary": "manto_nimbus"
    },
    "skills": [
      {
        "key": "1",
        "name": "Shuriken Trovejante",
        "priority": 1,
        "description": "Kennen arremessa um shuriken de alta velocidade em um local, causando dano e adicionando uma Marca da Tormenta a qualquer oponente atingido."
      },
      {
        "key": "2",
        "name": "Surto Elétrico",
        "priority": 2,
        "description": "Kennen passivamente causa dano adicional e adiciona uma Marca da Tormenta a seu alvo a cada certo número de ataques. Ele pode ativar essa habilidade para causar dano e adicionar outra Marca da Tormenta a alvos que já estão marcados."
      },
      {
        "key": "3",
        "name": "Investida Relâmpago",
        "priority": 3,
        "description": "Kennen assume uma forma de relâmpago, permitindo que passe por unidades e aplique a Marca da Tormenta. Ele também ganha Velocidade de Movimento ao assumir essa forma e Velocidade de Ataque ao sair dela."
      },
      {
        "key": "R",
        "name": "Turbilhão Cortante",
        "priority": 0,
        "description": "Kennen invoca uma tempestade que atinge campeões inimigos próximos com Dano Mágico."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Jayce",
          "championId": "jayce",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Kennen tem ferramentas melhores para controlar o ritmo das trocas contra Jayce.",
          "tip": "Aproveite os primeiros níveis para pressionar Jayce e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Malphite",
          "championId": "malphite",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Kennen tem ferramentas melhores para controlar o ritmo das trocas contra Malphite.",
          "tip": "Aproveite os primeiros níveis para pressionar Malphite e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Nasus",
          "championId": "nasus",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Kennen tem ferramentas melhores para controlar o ritmo das trocas contra Nasus.",
          "tip": "Aproveite os primeiros níveis para pressionar Nasus e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Kayle",
          "championId": "kayle",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Kayle costuma punir erros de posicionamento e vence trocas prolongadas contra Kennen.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Urgot",
          "championId": "urgot",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Urgot costuma punir erros de posicionamento e vence trocas prolongadas contra Kennen.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Riven",
          "championId": "riven",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Riven costuma punir erros de posicionamento e vence trocas prolongadas contra Kennen.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Rek'Sai",
      "Smolder",
      "Yunara",
      "Ezreal"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Shuriken Trovejante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Turbilhão Cortante no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "kha_zix",
    "name": "Kha'Zix",
    "title": "O Ceifador do Vazio",
    "lane": "selva",
    "tier": "S",
    "roleClass": "Assassino · Isolamento",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 51.9,
    "pickRate": 9.2,
    "banRate": 7.8,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Khazix.png",
    "emblemType": "axe",
    "accentFrom": "#581C1C",
    "accentTo": "#F59E0B",
    "summary": "Kha'Zix (O Ceifador do Vazio) atua como assassino físico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como assassino · isolamento nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_dinamismo",
    "enchantment": "enc_protobelt",
    "coreItems": [
      "lamina_youmuu",
      "glaive_umbrial",
      "crepusculo_draktharr",
      "serracao_serylda",
      "limiar_noite"
    ],
    "situationalItems": [
      {
        "itemId": "presa_serpente",
        "reason": "Essencial contra times com escudos."
      },
      {
        "itemId": "arco_axioma",
        "reason": "Mais Ultimates nas lutas de objetivo."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Proteção para sair vivo após o abate."
      }
    ],
    "runes": {
      "keystone": "primeiro_ataque",
      "primary": [
        "impacto_repentino",
        "globos_oculares",
        "golpe_misericordia"
      ],
      "secondary": "cacador_incansavel"
    },
    "skills": [
      {
        "key": "1",
        "name": "Sabor de Medo",
        "priority": 1,
        "description": "Causa Dano Físico ao alvo. Dano aumentado em alvos Isolados. Caso ele escolha Evoluir Garras Aumentadas, recupera um percentual de seu Tempo de Recarga contra alvos Isolados. Kha'Zix também recebe aumento de alcance em seus ataques básicos e em Sabor de Medo."
      },
      {
        "key": "2",
        "name": "Espinho do Vazio",
        "priority": 2,
        "description": "Kha'Zix dispara espinhos explosivos que causam Dano Físico aos inimigos atingidos. Kha'Zix é curado caso esteja no raio da explosão. Caso escolha Evoluir Fileiras de Espinhos, Espinho do Vazio passa a disparar três espinhos em área de cone, reduz a velocidade dos inimigos atingidos e revela Campeões inimigos atingidos por 2 segundos. Alvos Isolados têm redução adicional de velocidade."
      },
      {
        "key": "3",
        "name": "Pulo",
        "priority": 3,
        "description": "Kha'Zix salta em uma área, causando Dano Físico ao aterrissar. Caso ele escolha Evoluir Asas, o alcance do Salto aumenta e o Tempo de Recarga zera ao conseguir uma assistência ou abater um Campeão."
      },
      {
        "key": "R",
        "name": "Massacre do Vazio",
        "priority": 0,
        "description": "Cada ranque permite que Kha'Zix evolua uma de suas habilidades, dando a elas um efeito único adicional. Quando ativada, Kha'Zix fica Invisível, acionando Ameaça Invisível e aumentando sua Velocidade de Movimento. Caso ele escolha Evoluir Camuflagem Adaptativa, Massacre do Vazio ganha maior duração de Invisibilidade e um uso adicional."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Kayn",
          "championId": "kayn",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Kha'Zix tem ferramentas melhores para controlar o ritmo das trocas contra Kayn.",
          "tip": "Aproveite os primeiros níveis para pressionar Kayn e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Lillia",
          "championId": "lillia",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Kha'Zix tem ferramentas melhores para controlar o ritmo das trocas contra Lillia.",
          "tip": "Aproveite os primeiros níveis para pressionar Lillia e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Nocturne",
          "championId": "nocturne",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Kha'Zix tem ferramentas melhores para controlar o ritmo das trocas contra Nocturne.",
          "tip": "Aproveite os primeiros níveis para pressionar Nocturne e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Kindred",
          "championId": "kindred",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Kindred costuma punir erros de posicionamento e vence trocas prolongadas contra Kha'Zix.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Viego",
          "championId": "viego",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Viego costuma punir erros de posicionamento e vence trocas prolongadas contra Kha'Zix.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Shyvana",
          "championId": "shyvana",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Shyvana costuma punir erros de posicionamento e vence trocas prolongadas contra Kha'Zix.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shen",
      "Sylas",
      "Ambessa",
      "Ezreal"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Sabor de Medo e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Massacre do Vazio no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "kindred",
    "name": "Kindred",
    "title": "Os Caçadores Eternos",
    "lane": "selva",
    "tier": "A",
    "roleClass": "Atirador · Selva",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 50,
    "pickRate": 4.2,
    "banRate": 1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Kindred.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Kindred (Os Caçadores Eternos) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · selva nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "mata_craquens",
      "furacao_runaan",
      "gume_infinito",
      "lembrete_mortal",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "limite_razao",
        "reason": "Ótimo contra dano mágico e on-hit."
      },
      {
        "itemId": "dancarino_fantasma",
        "reason": "Mais kiting e velocidade de ataque."
      },
      {
        "itemId": "espada_rei_destruido",
        "reason": "Sustentação contra tanques."
      }
    ],
    "runes": {
      "keystone": "fortalecimento",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "golpe_misericordia"
      ],
      "secondary": "dilacerar"
    },
    "skills": [
      {
        "key": "1",
        "name": "Dança de Flechas",
        "priority": 1,
        "description": "Os Kindred rolam e disparam até três flechas em alvos próximos."
      },
      {
        "key": "2",
        "name": "Frenesi do Lobo",
        "priority": 2,
        "description": "O Lobo se enraivece e ataca inimigos à sua volta. A Ovelha ganha acúmulos passivamente ao se mover e atacar. Quando totalmente carregado, o próximo ataque da Ovelha recupera Vida."
      },
      {
        "key": "3",
        "name": "Pesar Crescente",
        "priority": 3,
        "description": "A Ovelha faz um disparo cuidadoso, reduzindo a velocidade de seu alvo. Se a Ovelha atacar o alvo mais duas vezes, seu próximo ataque fará com que o Lobo salte no inimigo, golpeando-o e causando muito dano."
      },
      {
        "key": "R",
        "name": "Refúgio da Ovelha",
        "priority": 0,
        "description": "A Ovelha concede refúgio contra a morte para todos os seres vivos em uma área. Até que seu efeito acabe, nada pode morrer. No fim de sua duração, as unidades são curadas."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Shyvana",
          "championId": "shyvana",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Kindred tem ferramentas melhores para controlar o ritmo das trocas contra Shyvana.",
          "tip": "Aproveite os primeiros níveis para pressionar Shyvana e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vi",
          "championId": "vi",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Kindred tem ferramentas melhores para controlar o ritmo das trocas contra Vi.",
          "tip": "Aproveite os primeiros níveis para pressionar Vi e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Xin Zhao",
          "championId": "xin_zhao",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Kindred tem ferramentas melhores para controlar o ritmo das trocas contra Xin Zhao.",
          "tip": "Aproveite os primeiros níveis para pressionar Xin Zhao e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Skarner",
          "championId": "skarner",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Skarner costuma punir erros de posicionamento e vence trocas prolongadas contra Kindred.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Viego",
          "championId": "viego",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Viego costuma punir erros de posicionamento e vence trocas prolongadas contra Kindred.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Hecarim",
          "championId": "hecarim",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Hecarim costuma punir erros de posicionamento e vence trocas prolongadas contra Kindred.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shen",
      "Sylas",
      "Ambessa",
      "Ezreal"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Dança de Flechas e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Refúgio da Ovelha no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "kog_maw",
    "name": "Kog'Maw",
    "title": "A Boca do Abismo",
    "lane": "dragao",
    "tier": "B",
    "roleClass": "Atirador · Hiper-carry",
    "damageType": "Misto",
    "difficulty": "Média",
    "winRate": 49.1,
    "pickRate": 3.3,
    "banRate": 3.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/KogMaw.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Kog'Maw (A Boca do Abismo) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · hiper-carry nas lutas de objetivo",
      "Build otimizada com foco em dano misto e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "espada_rei_destruido",
      "lamina_guinsoo",
      "furacao_runaan",
      "limite_razao",
      "terminus"
    ],
    "situationalItems": [
      {
        "itemId": "jak_sho",
        "reason": "Defesa sólida já que não tem mobilidade."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Segunda chance contra assassinos."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Evita morrer para críticos."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "lenda_espontaneidade",
        "dilacerar",
        "triunfo"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Cusparada Cáustica",
        "priority": 1,
        "description": "Kog'Maw dispara um projétil corrosivo que causa Dano Mágico, corroendo a Armadura e Resistência Mágica do alvo por um curto período de tempo. Kog'Maw também recebe Velocidade de Ataque adicional."
      },
      {
        "key": "2",
        "name": "Barragem Bio-Arcana",
        "priority": 2,
        "description": "Os ataques de Kog'Maw recebem alcance e causam um percentual da Vida máxima do alvo como Dano Mágico %i:OnHit% ao contato."
      },
      {
        "key": "3",
        "name": "Gosma do Vazio",
        "priority": 3,
        "description": "Kog'Maw lança uma gosma que causa dano em todos os inimigos pelos quais ela passa, deixando um rastro que reduz a velocidade de inimigos que ficarem sobre ela."
      },
      {
        "key": "R",
        "name": "Artilharia Viva",
        "priority": 0,
        "description": "Kog'Maw dispara uma cápsula de artilharia a uma grande distância, causando Dano Mágico (aumentado drasticamente em inimigos com pouca Vida) e revelando alvos não invisíveis. Além disso, mais de uma Artilharia Viva em um curto período de tempo faz com que custem Mana adicional."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Tristana",
          "championId": "tristana",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Kog'Maw tem ferramentas melhores para controlar o ritmo das trocas contra Tristana.",
          "tip": "Aproveite os primeiros níveis para pressionar Tristana e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vayne",
          "championId": "vayne",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Kog'Maw tem ferramentas melhores para controlar o ritmo das trocas contra Vayne.",
          "tip": "Aproveite os primeiros níveis para pressionar Vayne e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Zeri",
          "championId": "zeri",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Kog'Maw tem ferramentas melhores para controlar o ritmo das trocas contra Zeri.",
          "tip": "Aproveite os primeiros níveis para pressionar Zeri e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Twitch",
          "championId": "twitch",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Twitch costuma punir erros de posicionamento e vence trocas prolongadas contra Kog'Maw.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Jinx",
          "championId": "jinx",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Jinx costuma punir erros de posicionamento e vence trocas prolongadas contra Kog'Maw.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Ezreal",
          "championId": "ezreal",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Ezreal costuma punir erros de posicionamento e vence trocas prolongadas contra Kog'Maw.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Sylas",
      "Braum",
      "Lee Sin",
      "Lissandra"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Cusparada Cáustica e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Artilharia Viva no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "lee_sin",
    "name": "Lee Sin",
    "title": "O Monge Cego",
    "lane": "selva",
    "tier": "S+",
    "roleClass": "Lutador · Mobilidade",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 54.3,
    "pickRate": 18.8,
    "banRate": 12,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/LeeSin.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Lee Sin (O Monge Cego) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · mobilidade nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "eclipse",
      "cutelo_negro",
      "ceu_dividido",
      "danca_morte",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "lamina_youmuu",
        "reason": "Excelente para snowball rápido no início."
      },
      {
        "itemId": "sinal_sterak",
        "reason": "Mais sobrevivência ao entrar com Q+R."
      },
      {
        "itemId": "mandibula_malmortius",
        "reason": "Proteção contra burst mágico."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "impacto_repentino",
        "triunfo",
        "golpe_misericordia"
      ],
      "secondary": "lenda_aceleracao"
    },
    "skills": [
      {
        "key": "1",
        "name": "Onda Sônica / Ataque Ressonante",
        "priority": 1,
        "description": "Onda Sônica: Lee Sin projeta uma onda sonora para localizar seus inimigos, causando Dano Físico ao primeiro que encontrar. Se Onda Sônica atingir um inimigo, Lee Sin pode conjurar Ataque Ressonante nos próximos 3 segundos. Ataque Ressonante: Lee Sin avança no inimigo atingido por Onda Sônica, causando Dano Físico baseado na Vida perdida do alvo."
      },
      {
        "key": "2",
        "name": "Proteger / Vontade de Ferro",
        "priority": 2,
        "description": "Proteger: Lee Sin avança até um aliado-alvo, protegendo-se do dano com um Escudo. Se o aliado for um Campeão, ele também é protegido pelo Escudo. Após usar Proteger, Lee Sin pode conjurar Vontade de Ferro. Vontade de Ferro: o treinamento intenso de Lee Sin permite que ele fique mais resistente em combate. Lee Sin recebe Vampirismo Universal."
      },
      {
        "key": "3",
        "name": "Tempestade / Mutilar",
        "priority": 3,
        "description": "Tempestade: Lee Sin golpeia o chão, enviando uma onda de choque que causa Dano Mágico e revela unidades inimigas atingidas. Se Tempestade atingir um inimigo, Lee Sin pode conjurar Mutilar. Mutilar: Lee Sin mutila inimigos próximos que tenham sido atingidos por Tempestade, reduzindo a Velocidade de Movimento deles. A Velocidade de Movimento é recuperada gradualmente ao longo da duração."
      },
      {
        "key": "R",
        "name": "Fúria do Dragão",
        "priority": 0,
        "description": "Lee Sin executa um poderoso chute giratório, arremessando seu alvo para trás e causando Dano Físico ao alvo e a qualquer inimigo com quem ele colidir. Esses inimigos são lançados ao ar durante um curto período. Essa técnica foi ensinada a ele por Jesse Perring, mas Lee Sin não chuta os jogadores para fora do mapa."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Rek'Sai",
          "championId": "rek_sai",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Lee Sin tem ferramentas melhores para controlar o ritmo das trocas contra Rek'Sai.",
          "tip": "Aproveite os primeiros níveis para pressionar Rek'Sai e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Skarner",
          "championId": "skarner",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Lee Sin tem ferramentas melhores para controlar o ritmo das trocas contra Skarner.",
          "tip": "Aproveite os primeiros níveis para pressionar Skarner e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Viego",
          "championId": "viego",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Lee Sin tem ferramentas melhores para controlar o ritmo das trocas contra Viego.",
          "tip": "Aproveite os primeiros níveis para pressionar Viego e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Rengar",
          "championId": "rengar",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Rengar costuma punir erros de posicionamento e vence trocas prolongadas contra Lee Sin.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Amumu",
          "championId": "amumu",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Amumu costuma punir erros de posicionamento e vence trocas prolongadas contra Lee Sin.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Fiddlesticks",
          "championId": "fiddlesticks",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Fiddlesticks costuma punir erros de posicionamento e vence trocas prolongadas contra Lee Sin.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mordekaiser",
      "Shen",
      "Sylas",
      "Ambessa"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Onda Sônica / Ataque Ressonante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Fúria do Dragão no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "leona",
    "name": "Leona",
    "title": "A Alvorada Radiante",
    "lane": "suporte",
    "tier": "S+",
    "roleClass": "Tanque · Iniciação",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 53.7,
    "pickRate": 15.8,
    "banRate": 21.2,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Leona.png",
    "emblemType": "ram",
    "accentFrom": "#1E3A5F",
    "accentTo": "#60A5FA",
    "summary": "Leona (A Alvorada Radiante) atua como tanque · iniciação no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · iniciação nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "convergencia_zeke",
      "promessa_protetor",
      "armadura_espinhos",
      "forca_natureza",
      "jak_sho"
    ],
    "situationalItems": [
      {
        "itemId": "couraca_defunto",
        "reason": "Ótima velocidade para encaixar o E."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Reduz dano crítico inimigo."
      },
      {
        "itemId": "redencao",
        "reason": "Utilidade forte em lutas pelo Dragão."
      }
    ],
    "runes": {
      "keystone": "soberano_gelo",
      "primary": [
        "hexflash",
        "coragem_colosso",
        "perseveranca"
      ],
      "secondary": "fonte_vida"
    },
    "skills": [
      {
        "key": "1",
        "name": "Proteção da Aurora",
        "priority": 1,
        "description": "Leona usa seu escudo para fazer seu próximo ataque básico, causando Dano Mágico adicional e atordoando o alvo."
      },
      {
        "key": "2",
        "name": "Eclipse",
        "priority": 2,
        "description": "Leona ergue seu escudo para receber redução de dano, Armadura e Resistência Mágica. Quando a duração chegar ao fim, caso haja inimigos próximos, ela causará Dano Mágico a eles e prolongará a duração do efeito."
      },
      {
        "key": "3",
        "name": "Lâmina Zênite",
        "priority": 3,
        "description": "Leona projeta uma imagem solar da sua espada, causando Dano Mágico a todos os inimigos em uma fila. Quando a imagem some, o último campeão inimigo a ser acertado fica imobilizado por um curto periodo e Leona o ataca."
      },
      {
        "key": "R",
        "name": "Labareda Solar",
        "priority": 0,
        "description": "Leona invoca um raio de energia solar do céu, causando dano aos inimigos em uma área. Inimigos no centro da área são atordoados, enquanto inimigos próximos à extremidade sofrem redução de velocidade."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Zilean",
          "championId": "zilean",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Leona tem ferramentas melhores para controlar o ritmo das trocas contra Zilean.",
          "tip": "Aproveite os primeiros níveis para pressionar Zilean e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Bardo",
          "championId": "bardo",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Leona tem ferramentas melhores para controlar o ritmo das trocas contra Bardo.",
          "tip": "Aproveite os primeiros níveis para pressionar Bardo e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Janna",
          "championId": "janna",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Leona tem ferramentas melhores para controlar o ritmo das trocas contra Janna.",
          "tip": "Aproveite os primeiros níveis para pressionar Janna e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Alistar",
          "championId": "alistar",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Alistar costuma punir erros de posicionamento e vence trocas prolongadas contra Leona.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Nautilus",
          "championId": "nautilus",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Nautilus costuma punir erros de posicionamento e vence trocas prolongadas contra Leona.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Nami",
          "championId": "nami",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Nami costuma punir erros de posicionamento e vence trocas prolongadas contra Leona.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Hwei",
      "Lissandra",
      "Mordekaiser",
      "Orianna"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Proteção da Aurora e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Labareda Solar no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "lillia",
    "name": "Lillia",
    "title": "O Florir Receoso",
    "lane": "selva",
    "tier": "S",
    "roleClass": "Lutador Mágico · Selva",
    "damageType": "Mágico",
    "difficulty": "Difícil",
    "winRate": 52.2,
    "pickRate": 10.3,
    "banRate": 8.2,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Lillia.png",
    "emblemType": "mace",
    "accentFrom": "#0F3D3E",
    "accentTo": "#14B8A6",
    "summary": "Lillia (O Florir Receoso) atua como lutador mágico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador mágico · selva nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "liandry",
      "criafendas",
      "cetro_rylai",
      "rabadon",
      "ampulheta_zhonya"
    ],
    "situationalItems": [
      {
        "itemId": "impulso_cosmico",
        "reason": "Deixa ainda mais rápida para caitar."
      },
      {
        "itemId": "forca_natureza",
        "reason": "Sobrevivência extra contra magos."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Aplica corta-cura fácil com a passiva."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "celeridade",
        "tempestade_crescente",
        "transcendencia"
      ],
      "secondary": "triunfo"
    },
    "skills": [
      {
        "key": "1",
        "name": "Golpes Florescentes",
        "priority": 1,
        "description": "Lillia ganha acúmulos de Velocidade de Movimento passivamente ao atingir inimigos com habilidades. Ela pode ativar esta habilidade para causar Dano Mágico aos inimigos próximos e Dano Verdadeiro adicional na porção externa do círculo."
      },
      {
        "key": "2",
        "name": "Cuidado! Iiip!",
        "priority": 2,
        "description": "Lillia causa dano em uma área próxima, com dano amplificado no centro."
      },
      {
        "key": "3",
        "name": "Semente Espiral",
        "priority": 3,
        "description": "Lillia lança uma semente que causa dano e reduz a velocidade dos inimigos atingidos. Caso não atinja nada, Semente Espiral continuará avançando até colidir com uma parede ou alvo."
      },
      {
        "key": "R",
        "name": "Cadência de Ninar",
        "priority": 0,
        "description": "Todos os inimigos com Pó dos Sonhos são afetados por Sonolência e adormecem em seguida. Esses inimigos sofrem dano adicional se forem acordados de forma abrupta por dano."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Kha'Zix",
          "championId": "kha_zix",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Lillia tem ferramentas melhores para controlar o ritmo das trocas contra Kha'Zix.",
          "tip": "Aproveite os primeiros níveis para pressionar Kha'Zix e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Master Yi",
          "championId": "master_yi",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Lillia tem ferramentas melhores para controlar o ritmo das trocas contra Master Yi.",
          "tip": "Aproveite os primeiros níveis para pressionar Master Yi e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Nunu e Willump",
          "championId": "nunu_e_willump",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Lillia tem ferramentas melhores para controlar o ritmo das trocas contra Nunu e Willump.",
          "tip": "Aproveite os primeiros níveis para pressionar Nunu e Willump e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Kindred",
          "championId": "kindred",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Kindred costuma punir erros de posicionamento e vence trocas prolongadas contra Lillia.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Fiddlesticks",
          "championId": "fiddlesticks",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Fiddlesticks costuma punir erros de posicionamento e vence trocas prolongadas contra Lillia.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Skarner",
          "championId": "skarner",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Skarner costuma punir erros de posicionamento e vence trocas prolongadas contra Lillia.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mordekaiser",
      "Shen",
      "Sylas",
      "Ambessa"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Golpes Florescentes e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Cadência de Ninar no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "lissandra",
    "name": "Lissandra",
    "title": "A Bruxa Gélida",
    "lane": "meio",
    "tier": "S+",
    "roleClass": "Mago · Iniciação / Controle",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 53.9,
    "pickRate": 16.7,
    "banRate": 23.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Lissandra.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Lissandra (A Bruxa Gélida) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · iniciação / controle nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "eco_luden",
      "orbe_infinito",
      "rabadon",
      "ampulheta_zhonya",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "maleficencia",
        "reason": "Mais ultimates e área de explosão."
      },
      {
        "itemId": "veu_banshee",
        "reason": "Evita ser interrompida ao entrar com o E."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura em lutas fechadas."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "golpe_baixo",
        "globos_oculares",
        "arcanista_axioma"
      ],
      "secondary": "transcendencia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Estilhaço de Gelo",
        "priority": 1,
        "description": "Arremessa uma lança de gelo que se estilhaça ao atingir um inimigo, causando Dano Mágico e reduzindo sua Velocidade de Movimento. Os estilhaços atravessam o alvo, causando o mesmo dano a outros inimigos atingidos."
      },
      {
        "key": "2",
        "name": "Círculo Ártico",
        "priority": 2,
        "description": "Prende inimigos próximos em gelo, causando-lhes Dano Mágico e enraizando-os."
      },
      {
        "key": "3",
        "name": "Caminho Glacial",
        "priority": 3,
        "description": "Lissandra cria uma garra de gelo que causa Dano Mágico. Reativar essa habilidade transporta Lissandra ao local atual da garra."
      },
      {
        "key": "R",
        "name": "Túmulo Congelado",
        "priority": 0,
        "description": "Se conjurada em um Campeão inimigo, o alvo será congelado e atordoado. Se conjurada em Lissandra, ela se protege em um bloco de gelo sombrio, curando a si mesma enquanto fica inalvejável e invulnerável. Em seguida, o gelo sombrio emana a partir do alvo, causando Dano Mágico e reduzindo a Velocidade de Movimento de inimigos."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Hwei",
          "championId": "hwei",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Lissandra tem ferramentas melhores para controlar o ritmo das trocas contra Hwei.",
          "tip": "Aproveite os primeiros níveis para pressionar Hwei e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Katarina",
          "championId": "katarina",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Lissandra tem ferramentas melhores para controlar o ritmo das trocas contra Katarina.",
          "tip": "Aproveite os primeiros níveis para pressionar Katarina e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Morgana",
          "championId": "morgana",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Lissandra tem ferramentas melhores para controlar o ritmo das trocas contra Morgana.",
          "tip": "Aproveite os primeiros níveis para pressionar Morgana e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Irelia",
          "championId": "irelia",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Irelia costuma punir erros de posicionamento e vence trocas prolongadas contra Lissandra.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Yasuo",
          "championId": "yasuo",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Yasuo costuma punir erros de posicionamento e vence trocas prolongadas contra Lissandra.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Sylas",
          "championId": "sylas",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Sylas costuma punir erros de posicionamento e vence trocas prolongadas contra Lissandra.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Braum",
      "Lee Sin",
      "Mordekaiser",
      "Rek'Sai"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Estilhaço de Gelo e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Túmulo Congelado no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "lucian",
    "name": "Lucian",
    "title": "O Purificador",
    "lane": "dragao",
    "secondaryLane": "meio",
    "tier": "S",
    "roleClass": "Atirador · Explosão",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 52.4,
    "pickRate": 11.1,
    "banRate": 9.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Lucian.png",
    "emblemType": "gauntlet",
    "accentFrom": "#0C4A6E",
    "accentTo": "#E6B34B",
    "summary": "Lucian (O Purificador) atua como atirador de habilidade no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · explosão nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "a_coletora",
      "colhedor_essencia",
      "laminas_navori",
      "gume_infinito",
      "lembrete_mortal"
    ],
    "situationalItems": [
      {
        "itemId": "sedenta_sangue",
        "reason": "Mais sustentabilidade em trocas curtas."
      },
      {
        "itemId": "arco_escudo_imortal",
        "reason": "Escudo contra assassinos."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Segurança extra para avançar com o E."
      }
    ],
    "runes": {
      "keystone": "fortalecimento",
      "primary": [
        "impacto_repentino",
        "brutal",
        "golpe_misericordia"
      ],
      "secondary": "faixa_mana"
    },
    "skills": [
      {
        "key": "1",
        "name": "Luz Perfurante",
        "priority": 1,
        "description": "Lucian faz um disparo de luz perfurante através de um alvo."
      },
      {
        "key": "2",
        "name": "Chama Ardente",
        "priority": 2,
        "description": "Lucian dispara um projétil que explode em formato de estrela, marcando e revelando brevemente os inimigos. Ele recebe Velocidade de Movimento por atacar inimigos marcados."
      },
      {
        "key": "3",
        "name": "Perseguição Implacável",
        "priority": 3,
        "description": "Lucian avança rapidamente uma curta distância. Disparo Iluminado reduz o Tempo de Recarga de Perseguição Implacável."
      },
      {
        "key": "R",
        "name": "O Expurgo",
        "priority": 0,
        "description": "Lucian desfere uma torrente de disparos de suas armas."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Yunara",
          "championId": "yunara",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Lucian tem ferramentas melhores para controlar o ritmo das trocas contra Yunara.",
          "tip": "Aproveite os primeiros níveis para pressionar Yunara e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Caitlyn",
          "championId": "caitlyn",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Lucian tem ferramentas melhores para controlar o ritmo das trocas contra Caitlyn.",
          "tip": "Aproveite os primeiros níveis para pressionar Caitlyn e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Ezreal",
          "championId": "ezreal",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Lucian tem ferramentas melhores para controlar o ritmo das trocas contra Ezreal.",
          "tip": "Aproveite os primeiros níveis para pressionar Ezreal e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Zeri",
          "championId": "zeri",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Zeri costuma punir erros de posicionamento e vence trocas prolongadas contra Lucian.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Sivir",
          "championId": "sivir",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Sivir costuma punir erros de posicionamento e vence trocas prolongadas contra Lucian.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Kog'Maw",
          "championId": "kog_maw",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Kog'Maw costuma punir erros de posicionamento e vence trocas prolongadas contra Lucian.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mel",
      "Nidalee",
      "Rek'Sai",
      "Shyvana"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Luz Perfurante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use O Expurgo no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "lulu",
    "name": "Lulu",
    "title": "A Fada Feiticeira",
    "lane": "suporte",
    "tier": "A",
    "roleClass": "Suporte · Encantador",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 51,
    "pickRate": 7,
    "banRate": 3.6,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Lulu.png",
    "emblemType": "wand",
    "accentFrom": "#3B1D7A",
    "accentTo": "#C084FC",
    "summary": "Lulu (A Fada Feiticeira) atua como encantador · proteção no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como suporte · encantador nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "exaustao"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_medalhao",
    "coreItems": [
      "turibulo_ardente",
      "eco_harmonico",
      "cajado_agua_fluida",
      "nucleo_aurora",
      "redencao"
    ],
    "situationalItems": [
      {
        "itemId": "bencao_mikael",
        "reason": "Remove CC pesado do seu atirador."
      },
      {
        "itemId": "hino_belico_shurelya",
        "reason": "Velocidade para ajudar o time a avançar."
      },
      {
        "itemId": "promessa_protetor",
        "reason": "Proteção extra contra assassinos."
      }
    ],
    "runes": {
      "keystone": "aery",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "revitalizar"
      ],
      "secondary": "fonte_vida"
    },
    "skills": [
      {
        "key": "1",
        "name": "Lança-Purpurina",
        "priority": 1,
        "description": "Pix e Lulu disparam um raio de energia mágica que causa dano e muita Lentidão aos inimigos atingidos."
      },
      {
        "key": "2",
        "name": "Caprichos",
        "priority": 2,
        "description": "Se conjurada sobre um aliado, ela lhe concede Velocidade de Movimento por um curto período de tempo. Se lançado sobre um inimigo, ele é transformado em um adorável bichinho que não pode atacar nem lançar feitiços."
      },
      {
        "key": "3",
        "name": "Socorro, Pix!",
        "priority": 3,
        "description": "Se conjurada em um aliado, ordena para que Pix pule nele e o proteja. Ela em seguida o segue e ajuda com seus ataques. Se conjurada em um inimigo, ordena para que Pix pule nele e o atinja. Ela o segue e lhe concede visão do inimigo."
      },
      {
        "key": "R",
        "name": "Crescimento Virente",
        "priority": 0,
        "description": "Lulu aumenta o tamanho de um aliado, arremessando ao ar inimigos próximos e concedendo ao aliado uma grande quantidade de Vida adicional. Pelos próximos segundos, tal aliado recebe uma aura que reduz a velocidade de inimigos próximos."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Nami",
          "championId": "nami",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Lulu tem ferramentas melhores para controlar o ritmo das trocas contra Nami.",
          "tip": "Aproveite os primeiros níveis para pressionar Nami e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Rakan",
          "championId": "rakan",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Lulu tem ferramentas melhores para controlar o ritmo das trocas contra Rakan.",
          "tip": "Aproveite os primeiros níveis para pressionar Rakan e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Seraphine",
          "championId": "seraphine",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Lulu tem ferramentas melhores para controlar o ritmo das trocas contra Seraphine.",
          "tip": "Aproveite os primeiros níveis para pressionar Seraphine e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Nautilus",
          "championId": "nautilus",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Nautilus costuma punir erros de posicionamento e vence trocas prolongadas contra Lulu.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Rell",
          "championId": "rell",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Rell costuma punir erros de posicionamento e vence trocas prolongadas contra Lulu.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Zilean",
          "championId": "zilean",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Zilean costuma punir erros de posicionamento e vence trocas prolongadas contra Lulu.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ambessa",
      "Hwei",
      "Lissandra",
      "Mordekaiser"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Lança-Purpurina e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Crescimento Virente no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "lux",
    "name": "Lux",
    "title": "A Dama da Luz",
    "lane": "meio",
    "secondaryLane": "suporte",
    "tier": "A",
    "roleClass": "Mago · Artilharia",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 51.3,
    "pickRate": 8,
    "banRate": 3.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Lux.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Lux (A Dama da Luz) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · artilharia nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "barreira"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "eco_luden",
      "foco_horizonte",
      "orbe_infinito",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "maleficencia",
        "reason": "Reduz recarga do Ultimate global."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Segurança contra mergulhos."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura de longa distância."
      }
    ],
    "runes": {
      "keystone": "primeiro_ataque",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "tempestade_crescente"
      ],
      "secondary": "golpe_misericordia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Ligação da Luz",
        "priority": 1,
        "description": "Lux atira uma esfera de luz que se prende e causa dano em até duas unidades inimigas."
      },
      {
        "key": "2",
        "name": "Barreira Prismática",
        "priority": 2,
        "description": "Lux lança sua varinha e uma luz envolve todos os aliados atingidos, protegendo-os contra dano inimigo."
      },
      {
        "key": "3",
        "name": "Singularidade Lucente",
        "priority": 3,
        "description": "Dispara uma luz irregular em uma área, reduzindo a velocidade de inimigos próximos. Lux pode detoná-la para causar dano aos inimigos na área de ação."
      },
      {
        "key": "R",
        "name": "Centelha Final",
        "priority": 0,
        "description": "Após acumular energia, Lux dispara um feixe de luz que causa dano a todos os inimigos na área. Além disso, ativa a habilidade passiva de Lux e reinicia a duração do efeito de Iluminação."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Aurelion Sol",
          "championId": "aurelion_sol",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Lux tem ferramentas melhores para controlar o ritmo das trocas contra Aurelion Sol.",
          "tip": "Aproveite os primeiros níveis para pressionar Aurelion Sol e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Diana",
          "championId": "diana",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Lux tem ferramentas melhores para controlar o ritmo das trocas contra Diana.",
          "tip": "Aproveite os primeiros níveis para pressionar Diana e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Galio",
          "championId": "galio",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Lux tem ferramentas melhores para controlar o ritmo das trocas contra Galio.",
          "tip": "Aproveite os primeiros níveis para pressionar Galio e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Aurora",
          "championId": "aurora",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Aurora costuma punir erros de posicionamento e vence trocas prolongadas contra Lux.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Ziggs",
          "championId": "ziggs",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Ziggs costuma punir erros de posicionamento e vence trocas prolongadas contra Lux.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Katarina",
          "championId": "katarina",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Katarina costuma punir erros de posicionamento e vence trocas prolongadas contra Lux.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shyvana",
      "Yunara",
      "Braum",
      "Lee Sin"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Ligação da Luz e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Centelha Final no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "malphite",
    "name": "Malphite",
    "title": "O Fragmento do Monolito",
    "lane": "barao",
    "secondaryLane": "suporte",
    "tier": "A",
    "roleClass": "Tanque · Iniciação",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 51.3,
    "pickRate": 8,
    "banRate": 4.3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Malphite.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Malphite (O Fragmento do Monolito) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · iniciação nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "manopla_glacinata",
      "armadura_espinhos",
      "coracao_congelado",
      "forca_natureza",
      "jak_sho"
    ],
    "situationalItems": [
      {
        "itemId": "egide_fogo",
        "reason": "Ajuda a limpar ondas e dar dano contínuo."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Reduz ainda mais dano físico e crítico."
      },
      {
        "itemId": "mascara_abissal",
        "reason": "Mais dano para o time mágico após o R."
      }
    ],
    "runes": {
      "keystone": "aperto_mortos",
      "primary": [
        "perseveranca",
        "ventos_revigorantes",
        "crescimento_excessivo"
      ],
      "secondary": "inabalavel"
    },
    "skills": [
      {
        "key": "1",
        "name": "Fragmento Sísmico",
        "priority": 1,
        "description": "Malphite arremessa um fragmento de terra no inimigo através do chão, causando dano ao impacto e roubando Velocidade de Movimento por 3s."
      },
      {
        "key": "2",
        "name": "Trovoada",
        "priority": 2,
        "description": "Malphite ataca com tamanha força que cria uma onda sônica. Pelos próximos segundos, seus ataques criam ondas de choque em sua frente."
      },
      {
        "key": "3",
        "name": "Estrondar Terreno",
        "priority": 3,
        "description": "Malphite golpeia o chão, enviando uma onda de choque que causa Dano Mágico com base em sua Armadura e reduz a Velocidade de Ataque dos inimigos por um curto período."
      },
      {
        "key": "R",
        "name": "Força Incontrolável",
        "priority": 0,
        "description": "Malphite se arremessa em alta velocidade até um local, causando dano aos inimigos e Arremessando-os ao ar."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Singed",
          "championId": "singed",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Malphite tem ferramentas melhores para controlar o ritmo das trocas contra Singed.",
          "tip": "Aproveite os primeiros níveis para pressionar Singed e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Tryndamere",
          "championId": "tryndamere",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Malphite tem ferramentas melhores para controlar o ritmo das trocas contra Tryndamere.",
          "tip": "Aproveite os primeiros níveis para pressionar Tryndamere e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Aatrox",
          "championId": "aatrox",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Malphite tem ferramentas melhores para controlar o ritmo das trocas contra Aatrox.",
          "tip": "Aproveite os primeiros níveis para pressionar Aatrox e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Sion",
          "championId": "sion",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Sion costuma punir erros de posicionamento e vence trocas prolongadas contra Malphite.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Gwen",
          "championId": "gwen",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Gwen costuma punir erros de posicionamento e vence trocas prolongadas contra Malphite.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Dr. Mundo",
          "championId": "dr_mundo",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Dr. Mundo costuma punir erros de posicionamento e vence trocas prolongadas contra Malphite.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Sylas",
      "Braum",
      "Hwei",
      "Leona"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Fragmento Sísmico e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Força Incontrolável no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "maokai",
    "name": "Maokai",
    "title": "O Ente Sinistro",
    "lane": "suporte",
    "secondaryLane": "selva",
    "tier": "A",
    "roleClass": "Tanque · Controle",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 49.9,
    "pickRate": 4,
    "banRate": 0.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Maokai.png",
    "emblemType": "ram",
    "accentFrom": "#1E3A5F",
    "accentTo": "#60A5FA",
    "summary": "Maokai (O Ente Sinistro) atua como tanque · iniciação no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · controle nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "exaustao"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "egide_fogo",
      "coracao_aco",
      "semelhança_espiritual",
      "armadura_espinhos",
      "forca_natureza"
    ],
    "situationalItems": [
      {
        "itemId": "jak_sho",
        "reason": "Resistências altas para ficar vivo com a passiva."
      },
      {
        "itemId": "liandry",
        "reason": "Mais dano nas mudas (E) se precisar de AP."
      },
      {
        "itemId": "convergencia_zeke",
        "reason": "Excelente quando jogar de suporte."
      }
    ],
    "runes": {
      "keystone": "soberano_gelo",
      "primary": [
        "coragem_colosso",
        "ventos_revigorantes",
        "crescimento_excessivo"
      ],
      "secondary": "revitalizar"
    },
    "skills": [
      {
        "key": "1",
        "name": "Esmagamento Espinhoso",
        "priority": 1,
        "description": "Maokai empurra inimigos próximos para trás com uma onda de choque, causando Dano Mágico e redução de velocidade."
      },
      {
        "key": "2",
        "name": "Avanço Retorcido",
        "priority": 2,
        "description": "Maokai se transforma em uma massa de raízes ambulante, ficando inalvejável e avançando até o alvo. Ao chegar, ele enraíza o alvo."
      },
      {
        "key": "3",
        "name": "Atirar Mudas",
        "priority": 3,
        "description": "Maokai arremessa uma muda na área-alvo para ficar de guarda, sendo mais eficiente em arbustos."
      },
      {
        "key": "R",
        "name": "Garras da Natureza",
        "priority": 0,
        "description": "Maokai invoca uma parede colossal de espinhos que avança lentamente, causando dano e enraizando inimigos no caminho."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Nami",
          "championId": "nami",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Maokai tem ferramentas melhores para controlar o ritmo das trocas contra Nami.",
          "tip": "Aproveite os primeiros níveis para pressionar Nami e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Rakan",
          "championId": "rakan",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Maokai tem ferramentas melhores para controlar o ritmo das trocas contra Rakan.",
          "tip": "Aproveite os primeiros níveis para pressionar Rakan e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Seraphine",
          "championId": "seraphine",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Maokai tem ferramentas melhores para controlar o ritmo das trocas contra Seraphine.",
          "tip": "Aproveite os primeiros níveis para pressionar Seraphine e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Nautilus",
          "championId": "nautilus",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Nautilus costuma punir erros de posicionamento e vence trocas prolongadas contra Maokai.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Soraka",
          "championId": "soraka",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Soraka costuma punir erros de posicionamento e vence trocas prolongadas contra Maokai.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Zilean",
          "championId": "zilean",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Zilean costuma punir erros de posicionamento e vence trocas prolongadas contra Maokai.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shyvana",
      "Sylas",
      "Ambessa",
      "Hwei"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Esmagamento Espinhoso e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Garras da Natureza no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "master_yi",
    "name": "Master Yi",
    "title": "O Espadachim Wuju",
    "lane": "selva",
    "tier": "B",
    "roleClass": "Hiper-carry · Velocidade",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 49.4,
    "pickRate": 3.7,
    "banRate": 3.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/MasterYi.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Master Yi (O Espadachim Wuju) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como hiper-carry · velocidade nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "espada_rei_destruido",
      "lamina_guinsoo",
      "limite_razao",
      "danca_morte",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "mata_craquens",
        "reason": "Ainda mais dano verdadeiro e DPS."
      },
      {
        "itemId": "dancarino_fantasma",
        "reason": "Alternativa crítica/velocidade."
      },
      {
        "itemId": "lembrete_mortal",
        "reason": "Corta-cura contra tanques e curandeiros."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "golpe_misericordia"
      ],
      "secondary": "ate_morte"
    },
    "skills": [
      {
        "key": "1",
        "name": "Ataque Alpha",
        "priority": 1,
        "description": "Master Yi se teleporta pelo campo de batalha tão rápido que não pode ser visto, causando Dano Físico a várias unidades pelo caminho enquanto fica inalvejável. O Ataque Alpha pode causar Acerto Crítico e Dano Físico adicional contra monstros. Ataques básicos reduzem o Tempo de Recarga de Ataque Alpha."
      },
      {
        "key": "2",
        "name": "Meditar",
        "priority": 2,
        "description": "Master Yi rejuvenesce seu corpo com a força da mente, restaurando Vida e recebendo dano reduzido por um curto período. Além disso, ele recebe acúmulos de Ataque Duplo e pausa a duração restante de Estilo Wuju e de Highlander para cada segundo de canalização."
      },
      {
        "key": "3",
        "name": "Estilo Wuju",
        "priority": 3,
        "description": "Concede Dano Verdadeiro adicional em ataques básicos."
      },
      {
        "key": "R",
        "name": "Highlander",
        "priority": 0,
        "description": "Master Yi se movimenta com extrema agilidade, aumentando temporariamente suas Velocidades de Ataque e de Movimento, tornando-se imune a todos os efeitos de Lentidão. Abates ou assistências de Campeões estendem a duração de Highlander enquanto a habilidade estiver ativa. Reduz passivamente o Tempo de Recarga das outras habilidades a cada abate ou assistência."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Nunu e Willump",
          "championId": "nunu_e_willump",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Master Yi tem ferramentas melhores para controlar o ritmo das trocas contra Nunu e Willump.",
          "tip": "Aproveite os primeiros níveis para pressionar Nunu e Willump e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Rengar",
          "championId": "rengar",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Master Yi tem ferramentas melhores para controlar o ritmo das trocas contra Rengar.",
          "tip": "Aproveite os primeiros níveis para pressionar Rengar e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Talon",
          "championId": "talon",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Master Yi tem ferramentas melhores para controlar o ritmo das trocas contra Talon.",
          "tip": "Aproveite os primeiros níveis para pressionar Talon e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Rammus",
          "championId": "rammus",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Rammus costuma punir erros de posicionamento e vence trocas prolongadas contra Master Yi.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lillia",
          "championId": "lillia",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Lillia costuma punir erros de posicionamento e vence trocas prolongadas contra Master Yi.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Amumu",
          "championId": "amumu",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Amumu costuma punir erros de posicionamento e vence trocas prolongadas contra Master Yi.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Sylas",
      "Ambessa",
      "Ezreal",
      "Leona"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Ataque Alpha e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Highlander no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "mel",
    "name": "Mel",
    "title": "O Reflexo da Alma",
    "lane": "meio",
    "secondaryLane": "suporte",
    "tier": "S+",
    "roleClass": "Mago · Execução / Controle",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 53.6,
    "pickRate": 14.9,
    "banRate": 21.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Mel.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Mel (O Reflexo da Alma) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · execução / controle nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "barreira"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "eco_luden",
      "orbe_infinito",
      "rabadon",
      "foco_horizonte",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "cajado_arcanjo",
        "reason": "Escudo extra e mana infinita."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Combina com o W para neutralizar assassinos."
      },
      {
        "itemId": "liandry",
        "reason": "Derrete tanques com as pilhas da passiva."
      }
    ],
    "runes": {
      "keystone": "colheita_sombria",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "golpe_misericordia"
      ],
      "secondary": "chamuscar"
    },
    "skills": [
      {
        "key": "1",
        "name": "Barragem Radiante",
        "priority": 1,
        "description": "Mel dispara uma rajada de projéteis que causam Dano Mágico. Atingir um Campeão inimigo reduzirá o Tempo de Recarga desta Habilidade."
      },
      {
        "key": "2",
        "name": "Refutação",
        "priority": 2,
        "description": "Mel dispara uma nova de refração que destrói projéteis inimigos com os quais colide, retaliando com mísseis mágicos. A nova também concede Escudo e Velocidade de Movimento a Mel e seus aliados."
      },
      {
        "key": "3",
        "name": "Armadilha Solar",
        "priority": 3,
        "description": "Mel dispara um orbe radiante à frente, enraizando quem for pego no centro e causando Lentidão e dano ao longo do tempo aos inimigos na área ao redor."
      },
      {
        "key": "R",
        "name": "Eclipse Dourado",
        "priority": 0,
        "description": "Mel ataca todos os inimigos marcados por Deslumbrar, independentemente da distância, causando dano adicional para cada acúmulo de Deslumbrar. O ranque de Eclipse Dourado aumenta o dano de Deslumbrar."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Katarina",
          "championId": "katarina",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Mel tem ferramentas melhores para controlar o ritmo das trocas contra Katarina.",
          "tip": "Aproveite os primeiros níveis para pressionar Katarina e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Morgana",
          "championId": "morgana",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Mel tem ferramentas melhores para controlar o ritmo das trocas contra Morgana.",
          "tip": "Aproveite os primeiros níveis para pressionar Morgana e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Ryze",
          "championId": "ryze",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Mel tem ferramentas melhores para controlar o ritmo das trocas contra Ryze.",
          "tip": "Aproveite os primeiros níveis para pressionar Ryze e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Lissandra",
          "championId": "lissandra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Lissandra costuma punir erros de posicionamento e vence trocas prolongadas contra Mel.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Akali",
          "championId": "akali",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Akali costuma punir erros de posicionamento e vence trocas prolongadas contra Mel.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Twisted Fate",
          "championId": "twisted_fate",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Twisted Fate costuma punir erros de posicionamento e vence trocas prolongadas contra Mel.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Nidalee",
      "Shen",
      "Smolder",
      "Ambessa"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Barragem Radiante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Eclipse Dourado no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "milio",
    "name": "Milio",
    "title": "A Chama Gentil",
    "lane": "suporte",
    "tier": "S",
    "roleClass": "Suporte · Cura / Alcance",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 52.2,
    "pickRate": 10.1,
    "banRate": 8,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Milio.png",
    "emblemType": "wand",
    "accentFrom": "#3B1D7A",
    "accentTo": "#C084FC",
    "summary": "Milio (A Chama Gentil) atua como encantador · proteção no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como suporte · cura / alcance nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "exaustao"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_medalhao",
    "coreItems": [
      "turibulo_ardente",
      "eco_harmonico",
      "cajado_agua_fluida",
      "nucleo_aurora",
      "redencao"
    ],
    "situationalItems": [
      {
        "itemId": "bencao_mikael",
        "reason": "Complementa o Ultimate para limpar CC."
      },
      {
        "itemId": "hino_belico_shurelya",
        "reason": "Velocidade extra para o atirador caitar."
      },
      {
        "itemId": "promessa_protetor",
        "reason": "Absorve burst contra assassinos."
      }
    ],
    "runes": {
      "keystone": "aery",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "revitalizar"
      ],
      "secondary": "fonte_vida"
    },
    "skills": [
      {
        "key": "1",
        "name": "Ultramega Chute Flamejante",
        "priority": 1,
        "description": "Milio chuta uma bola que empurra um inimigo. A bola é lançada para cima ao contato e cai na direção do alvo, causando dano e Lentidão aos inimigos que estiverem na área atingida."
      },
      {
        "key": "2",
        "name": "Fogueira Aconchegante",
        "priority": 2,
        "description": "Cria uma zona fortalecida que cura aliados e aumenta o Alcance de Ataque de quem estiver dentro dela. A zona acompanha o aliado mais próximo do local de conjuração."
      },
      {
        "key": "3",
        "name": "Abraços Quentinhos",
        "priority": 3,
        "description": "Milio concede um Escudo a um aliado, aumentando temporariamente a Velocidade de Movimento dele. Esta Habilidade tem 2 cargas."
      },
      {
        "key": "R",
        "name": "Sopro de Vida",
        "priority": 0,
        "description": "Milio libera uma onda de chamas reconfortantes que cura os aliados ao alcance, além de remover efeitos de controle de grupo."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Nami",
          "championId": "nami",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Milio tem ferramentas melhores para controlar o ritmo das trocas contra Nami.",
          "tip": "Aproveite os primeiros níveis para pressionar Nami e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Rakan",
          "championId": "rakan",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Milio tem ferramentas melhores para controlar o ritmo das trocas contra Rakan.",
          "tip": "Aproveite os primeiros níveis para pressionar Rakan e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Seraphine",
          "championId": "seraphine",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Milio tem ferramentas melhores para controlar o ritmo das trocas contra Seraphine.",
          "tip": "Aproveite os primeiros níveis para pressionar Seraphine e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Nautilus",
          "championId": "nautilus",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Nautilus costuma punir erros de posicionamento e vence trocas prolongadas contra Milio.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Alistar",
          "championId": "alistar",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Alistar costuma punir erros de posicionamento e vence trocas prolongadas contra Milio.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Zilean",
          "championId": "zilean",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Zilean costuma punir erros de posicionamento e vence trocas prolongadas contra Milio.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Sylas",
      "Ambessa",
      "Hwei",
      "Lissandra"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Ultramega Chute Flamejante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Sopro de Vida no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "miss_fortune",
    "name": "Miss Fortune",
    "title": "A Caçadora de Recompensas",
    "lane": "dragao",
    "tier": "S",
    "roleClass": "Atirador · Área / Ult",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 52.2,
    "pickRate": 10.8,
    "banRate": 9.6,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/MissFortune.png",
    "emblemType": "gauntlet",
    "accentFrom": "#0C4A6E",
    "accentTo": "#E6B34B",
    "summary": "Miss Fortune (A Caçadora de Recompensas) atua como atirador de habilidade no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · área / ult nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "a_coletora",
      "gume_infinito",
      "serracao_serylda",
      "sedenta_sangue",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "lembrete_mortal",
        "reason": "Corta-cura contra times de sustain."
      },
      {
        "itemId": "lamina_youmuu",
        "reason": "Versão letalidade para estourar no Ultimate."
      },
      {
        "itemId": "limiar_noite",
        "reason": "Protege o canal do Ultimate contra CC."
      }
    ],
    "runes": {
      "keystone": "primeiro_ataque",
      "primary": [
        "brutal",
        "tempestade_crescente",
        "golpe_misericordia"
      ],
      "secondary": "faixa_mana"
    },
    "skills": [
      {
        "key": "1",
        "name": "Dois por Um",
        "priority": 1,
        "description": "Miss Fortune dispara contra um inimigo, causando dano a ele e a um alvo atrás dele. Ambos os acertos também podem aplicar Batida do Amor."
      },
      {
        "key": "2",
        "name": "Desfilando",
        "priority": 2,
        "description": "Miss Fortune ganha Velocidade de Movimento passivamente quando não está sendo atacada. Esta habilidade pode ser ativada para conceder Velocidade de Ataque adicional por um curto período. Enquanto está em Tempo de Recarga, Batida do Amor reduz o Tempo de Recarga restante de Desfilando."
      },
      {
        "key": "3",
        "name": "Chuva de Disparos",
        "priority": 3,
        "description": "Miss Fortune revela uma área com uma saraivada de balas, causando ondas de dano e reduzindo a velocidade dos oponentes."
      },
      {
        "key": "R",
        "name": "Metendo Bala",
        "priority": 0,
        "description": "Miss Fortune canaliza uma saraivada de balas em formato de cone à sua frente, causando muito dano aos inimigos. Cada remessa de Metendo Bala pode causar Acerto Crítico."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Samira",
          "championId": "samira",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Miss Fortune tem ferramentas melhores para controlar o ritmo das trocas contra Samira.",
          "tip": "Aproveite os primeiros níveis para pressionar Samira e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Tristana",
          "championId": "tristana",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Miss Fortune tem ferramentas melhores para controlar o ritmo das trocas contra Tristana.",
          "tip": "Aproveite os primeiros níveis para pressionar Tristana e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vayne",
          "championId": "vayne",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Miss Fortune tem ferramentas melhores para controlar o ritmo das trocas contra Vayne.",
          "tip": "Aproveite os primeiros níveis para pressionar Vayne e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Sivir",
          "championId": "sivir",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Sivir costuma punir erros de posicionamento e vence trocas prolongadas contra Miss Fortune.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Corki",
          "championId": "corki",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Corki costuma punir erros de posicionamento e vence trocas prolongadas contra Miss Fortune.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Caitlyn",
          "championId": "caitlyn",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Caitlyn costuma punir erros de posicionamento e vence trocas prolongadas contra Miss Fortune.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Nidalee",
      "Rek'Sai",
      "Shyvana",
      "Ambessa"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Dois por Um e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Metendo Bala no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "mordekaiser",
    "name": "Mordekaiser",
    "title": "O Revenã de Ferro",
    "lane": "barao",
    "secondaryLane": "selva",
    "tier": "S+",
    "roleClass": "Colosso Mágico",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 54.2,
    "pickRate": 18.3,
    "banRate": 26,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Mordekaiser.png",
    "emblemType": "mace",
    "accentFrom": "#0F3D3E",
    "accentTo": "#14B8A6",
    "summary": "Mordekaiser (O Revenã de Ferro) atua como lutador mágico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como colosso mágico nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_estase",
    "coreItems": [
      "criafendas",
      "cetro_rylai",
      "liandry",
      "couraca_defunto",
      "semelhança_espiritual"
    ],
    "situationalItems": [
      {
        "itemId": "jak_sho",
        "reason": "Resistências imensas dentro do Reino da Morte (R)."
      },
      {
        "itemId": "armadura_espinhos",
        "reason": "Corta-cura obrigatório contra ADCs e lutadores."
      },
      {
        "itemId": "forca_natureza",
        "reason": "Segura magos com dano contínuo."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Obliterar",
        "priority": 1,
        "description": "Mordekaiser golpeia o chão com sua maça, causando dano a cada inimigo atingido. O dano é aumentado quando atingir um único inimigo."
      },
      {
        "key": "2",
        "name": "Indestrutível",
        "priority": 2,
        "description": "Mordekaiser armazena o dano que ele causa e recebe para criar um escudo. Ele pode consumir o escudo para se curar."
      },
      {
        "key": "3",
        "name": "Aperto Mortal",
        "priority": 3,
        "description": "Mordekaiser puxa todos os inimigos em uma área."
      },
      {
        "key": "R",
        "name": "Reino da Morte",
        "priority": 0,
        "description": "Mordekaiser arrasta sua vítima com ele para uma dimensão diferente e rouba uma porção de seus atributos. Se abater sua vítima, ele mantém os atributos até que ela ressurja."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Olaf",
          "championId": "olaf",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Mordekaiser tem ferramentas melhores para controlar o ritmo das trocas contra Olaf.",
          "tip": "Aproveite os primeiros níveis para pressionar Olaf e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Renekton",
          "championId": "renekton",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Mordekaiser tem ferramentas melhores para controlar o ritmo das trocas contra Renekton.",
          "tip": "Aproveite os primeiros níveis para pressionar Renekton e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Sett",
          "championId": "sett",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Mordekaiser tem ferramentas melhores para controlar o ritmo das trocas contra Sett.",
          "tip": "Aproveite os primeiros níveis para pressionar Sett e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Ornn",
          "championId": "ornn",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Ornn costuma punir erros de posicionamento e vence trocas prolongadas contra Mordekaiser.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Kayle",
          "championId": "kayle",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Kayle costuma punir erros de posicionamento e vence trocas prolongadas contra Mordekaiser.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Tryndamere",
          "championId": "tryndamere",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Tryndamere costuma punir erros de posicionamento e vence trocas prolongadas contra Mordekaiser.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Sylas",
      "Braum",
      "Hwei",
      "Leona"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Obliterar e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Reino da Morte no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "morgana",
    "name": "Morgana",
    "title": "A Caída",
    "lane": "meio",
    "secondaryLane": "suporte",
    "tier": "A",
    "roleClass": "Mago · Controle / Utilidade",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 51.4,
    "pickRate": 8.1,
    "banRate": 4.5,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Morgana.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Morgana (A Caída) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · controle / utilidade nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "liandry",
      "cetro_rylai",
      "ampulheta_zhonya",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura garantido no W em área."
      },
      {
        "itemId": "eco_luden",
        "reason": "Mais burst e limpeza rápida de ondas."
      },
      {
        "itemId": "maleficencia",
        "reason": "Excelente sinergia com o Ultimate."
      }
    ],
    "runes": {
      "keystone": "cometa_arcano",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "chamuscar"
      ],
      "secondary": "arcanista_axioma"
    },
    "skills": [
      {
        "key": "1",
        "name": "Ligação das Trevas",
        "priority": 1,
        "description": "Morgana prende um inimigo no lugar com magia sombria, forçando-o a sentir a dor que provocou e causando Dano Mágico."
      },
      {
        "key": "2",
        "name": "Sombra Atormentada",
        "priority": 2,
        "description": "Morgana conjura uma sombra amaldiçoada em uma área, causando dano aos inimigos que ousarem permanecer em seu círculo sombrio. Eles sofrem Dano Mágico ao longo do tempo, que aumenta quanto mais suas Vidas estiverem baixas."
      },
      {
        "key": "3",
        "name": "Escudo Negro",
        "priority": 3,
        "description": "Morgana abençoa um aliado com uma barreira protetora de fogo estelar que absorve Dano Mágico e efeitos de desarme até que quebre."
      },
      {
        "key": "R",
        "name": "Grilhões da Alma",
        "priority": 0,
        "description": "Morgana libera a força total de seu poder celestial conforme desprende suas asas e flutua acima do chão. Ela lança correntes de dor sombria nos Campeões inimigos próximos, ganhando Velocidade de Movimento. As correntes causam Lentidão e um dano inicial. Depois de um intervalo, atordoam quem não conseguir quebrá-las."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Pantheon",
          "championId": "pantheon",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Morgana tem ferramentas melhores para controlar o ritmo das trocas contra Pantheon.",
          "tip": "Aproveite os primeiros níveis para pressionar Pantheon e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Sylas",
          "championId": "sylas",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Morgana tem ferramentas melhores para controlar o ritmo das trocas contra Sylas.",
          "tip": "Aproveite os primeiros níveis para pressionar Sylas e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Twisted Fate",
          "championId": "twisted_fate",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Morgana tem ferramentas melhores para controlar o ritmo das trocas contra Twisted Fate.",
          "tip": "Aproveite os primeiros níveis para pressionar Twisted Fate e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Ryze",
          "championId": "ryze",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Ryze costuma punir erros de posicionamento e vence trocas prolongadas contra Morgana.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Brand",
          "championId": "brand",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Brand costuma punir erros de posicionamento e vence trocas prolongadas contra Morgana.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Vladimir",
          "championId": "vladimir",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Vladimir costuma punir erros de posicionamento e vence trocas prolongadas contra Morgana.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shyvana",
      "Yunara",
      "Braum",
      "Lee Sin"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Ligação das Trevas e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Grilhões da Alma no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "nami",
    "name": "Nami",
    "title": "A Conjuradora das Marés",
    "lane": "suporte",
    "tier": "S",
    "roleClass": "Suporte · Cura / Controle",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 52.9,
    "pickRate": 13.1,
    "banRate": 11.4,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Nami.png",
    "emblemType": "wand",
    "accentFrom": "#3B1D7A",
    "accentTo": "#C084FC",
    "summary": "Nami (A Conjuradora das Marés) atua como encantador · proteção no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como suporte · cura / controle nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "exaustao"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_medalhao",
    "coreItems": [
      "mandato_imperial",
      "eco_harmonico",
      "cajado_agua_fluida",
      "turibulo_ardente",
      "redencao"
    ],
    "situationalItems": [
      {
        "itemId": "nucleo_aurora",
        "reason": "Aumenta muito a cura das ondas (W)."
      },
      {
        "itemId": "bencao_mikael",
        "reason": "Contra times com muito controle de grupo."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura situacional."
      }
    ],
    "runes": {
      "keystone": "aery",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "chamuscar"
      ],
      "secondary": "fonte_vida"
    },
    "skills": [
      {
        "key": "1",
        "name": "Prisão Aquática",
        "priority": 1,
        "description": "Lança uma bolha na área-alvo, causando dano e atordoando todos os inimigos ao impacto."
      },
      {
        "key": "2",
        "name": "Vazante e Fluxo",
        "priority": 2,
        "description": "Desfere um jato de água que salta entre Campeões aliados e inimigos, curando os aliados e causando dano aos inimigos."
      },
      {
        "key": "3",
        "name": "Bênção da Conjuradora",
        "priority": 3,
        "description": "Fortalece um Campeão aliado por uma curta duração. Os ataques básicos e habilidades do aliado causam Dano Mágico adicional e reduzem a velocidade do alvo."
      },
      {
        "key": "R",
        "name": "Maré Violenta",
        "priority": 0,
        "description": "Invoca uma grande Maré Violenta que arremessa ao ar, reduz a velocidade e causa dano aos inimigos atingidos. Aliados atingidos recebem o efeito dobrado de Maré Oscilante."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Blitzcrank",
          "championId": "blitzcrank",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Nami tem ferramentas melhores para controlar o ritmo das trocas contra Blitzcrank.",
          "tip": "Aproveite os primeiros níveis para pressionar Blitzcrank e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Karma",
          "championId": "karma",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Nami tem ferramentas melhores para controlar o ritmo das trocas contra Karma.",
          "tip": "Aproveite os primeiros níveis para pressionar Karma e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Maokai",
          "championId": "maokai",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Nami tem ferramentas melhores para controlar o ritmo das trocas contra Maokai.",
          "tip": "Aproveite os primeiros níveis para pressionar Maokai e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Braum",
          "championId": "braum",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Braum costuma punir erros de posicionamento e vence trocas prolongadas contra Nami.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Leona",
          "championId": "leona",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Leona costuma punir erros de posicionamento e vence trocas prolongadas contra Nami.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Rell",
          "championId": "rell",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Rell costuma punir erros de posicionamento e vence trocas prolongadas contra Nami.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ezreal",
      "Lee Sin",
      "Mel",
      "Nidalee"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Prisão Aquática e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Maré Violenta no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "nasus",
    "name": "Nasus",
    "title": "O Curador das Areias",
    "lane": "barao",
    "tier": "B",
    "roleClass": "Colosso · Escalonamento",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 48.3,
    "pickRate": 2.1,
    "banRate": 1.4,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Nasus.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Nasus (O Curador das Areias) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como colosso · escalonamento nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "fantasma"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "forca_trindade",
      "coracao_congelado",
      "semelhança_espiritual",
      "armadura_espinhos",
      "jak_sho"
    ],
    "situationalItems": [
      {
        "itemId": "ruptor_divino",
        "reason": "Substitua a Trindade contra tanques com muita vida."
      },
      {
        "itemId": "forca_natureza",
        "reason": "Velocidade para não ser caitado por magos."
      },
      {
        "itemId": "hidra_titanica",
        "reason": "Aumenta dano do Q e limpa ondas rápido."
      }
    ],
    "runes": {
      "keystone": "aperto_mortos",
      "primary": [
        "demolir",
        "ventos_revigorantes",
        "crescimento_excessivo"
      ],
      "secondary": "triunfo"
    },
    "skills": [
      {
        "key": "1",
        "name": "Ataque Sifão",
        "priority": 1,
        "description": "Nasus ataca seu inimigo, causando dano e aumentando o poder do próximo Ataque Sifão se o alvo for abatido."
      },
      {
        "key": "2",
        "name": "Murchar",
        "priority": 2,
        "description": "Nasus envelhece um Campeão inimigo, reduzindo a Velocidade de Movimento e de Ataque do alvo ao longo do tempo."
      },
      {
        "key": "3",
        "name": "Fogo Espiritual",
        "priority": 3,
        "description": "Nasus libera uma chama espiritual em um local, causando dano e reduzindo a Armadura dos inimigos que pisarem nela."
      },
      {
        "key": "R",
        "name": "Fúria das Areias",
        "priority": 0,
        "description": "Nasus libera uma poderosa tempestade de areia que atinge inimigos próximos. Enquanto a tempestade estiver ativa, ele recebe Vida e Alcance de Ataque adicionais, causa dano a inimigos próximos, reduz o Tempo de Recarga de Ataque Sifão e recebe Armadura e Resistência Mágica adicionais."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Shen",
          "championId": "shen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Nasus tem ferramentas melhores para controlar o ritmo das trocas contra Shen.",
          "tip": "Aproveite os primeiros níveis para pressionar Shen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Teemo",
          "championId": "teemo",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Nasus tem ferramentas melhores para controlar o ritmo das trocas contra Teemo.",
          "tip": "Aproveite os primeiros níveis para pressionar Teemo e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Volibear",
          "championId": "volibear",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Nasus tem ferramentas melhores para controlar o ritmo das trocas contra Volibear.",
          "tip": "Aproveite os primeiros níveis para pressionar Volibear e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Singed",
          "championId": "singed",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Singed costuma punir erros de posicionamento e vence trocas prolongadas contra Nasus.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Olaf",
          "championId": "olaf",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Olaf costuma punir erros de posicionamento e vence trocas prolongadas contra Nasus.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Darius",
          "championId": "darius",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Darius costuma punir erros de posicionamento e vence trocas prolongadas contra Nasus.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Orianna",
      "Shyvana",
      "Sylas",
      "Braum"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Ataque Sifão e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Fúria das Areias no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "nautilus",
    "name": "Nautilus",
    "title": "O Titã das Profundezas",
    "lane": "suporte",
    "secondaryLane": "selva",
    "tier": "S",
    "roleClass": "Tanque · Iniciação",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 52.6,
    "pickRate": 11.8,
    "banRate": 11,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Nautilus.png",
    "emblemType": "ram",
    "accentFrom": "#1E3A5F",
    "accentTo": "#60A5FA",
    "summary": "Nautilus (O Titã das Profundezas) atua como tanque · iniciação no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · iniciação nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "aproximacao_inverno",
      "convergencia_zeke",
      "promessa_protetor",
      "armadura_espinhos",
      "forca_natureza"
    ],
    "situationalItems": [
      {
        "itemId": "mascara_abissal",
        "reason": "Aumenta dano mágico do time no alvo preso."
      },
      {
        "itemId": "coracao_congelado",
        "reason": "Reduz velocidade de ataque dos inimigos."
      },
      {
        "itemId": "jak_sho",
        "reason": "Segura muito dano após o Q+R."
      }
    ],
    "runes": {
      "keystone": "soberano_gelo",
      "primary": [
        "hexflash",
        "coragem_colosso",
        "perseveranca"
      ],
      "secondary": "fonte_vida"
    },
    "skills": [
      {
        "key": "1",
        "name": "Lançar Âncora",
        "priority": 1,
        "description": "Nautilus arremessa sua âncora à frente. Se acertar um inimigo, ele puxa a si mesmo e ao alvo para perto um do outro, causando Dano Mágico. Se acertar um terreno, Nautilus avança em direção a ele."
      },
      {
        "key": "2",
        "name": "Ira do Titã",
        "priority": 2,
        "description": "Nautilus recebe um Escudo temporário. Enquanto o Escudo persistir, seus Ataques causam dano ao longo do tempo ao alvo e a inimigos próximos."
      },
      {
        "key": "3",
        "name": "Correnteza",
        "priority": 3,
        "description": "Nautilus cria três ondas explosivas ao redor de si. Cada explosão causa dano e Lentidão aos inimigos."
      },
      {
        "key": "R",
        "name": "Carga de Profundidade",
        "priority": 0,
        "description": "Nautilus lança uma onda de choque na terra que persegue o oponente. Essa onda rasga a terra em cima dela, arremessando os inimigos ao ar. Quando ela alcança o oponente, a onda de choque explode, arremessando o alvo ao ar e atordoando ele."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Janna",
          "championId": "janna",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Nautilus tem ferramentas melhores para controlar o ritmo das trocas contra Janna.",
          "tip": "Aproveite os primeiros níveis para pressionar Janna e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Lulu",
          "championId": "lulu",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Nautilus tem ferramentas melhores para controlar o ritmo das trocas contra Lulu.",
          "tip": "Aproveite os primeiros níveis para pressionar Lulu e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Nami",
          "championId": "nami",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Nautilus tem ferramentas melhores para controlar o ritmo das trocas contra Nami.",
          "tip": "Aproveite os primeiros níveis para pressionar Nami e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Karma",
          "championId": "karma",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Karma costuma punir erros de posicionamento e vence trocas prolongadas contra Nautilus.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Maokai",
          "championId": "maokai",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Maokai costuma punir erros de posicionamento e vence trocas prolongadas contra Nautilus.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Seraphine",
          "championId": "seraphine",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Seraphine costuma punir erros de posicionamento e vence trocas prolongadas contra Nautilus.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ambessa",
      "Hwei",
      "Lissandra",
      "Mordekaiser"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Lançar Âncora e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Carga de Profundidade no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "nidalee",
    "name": "Nidalee",
    "title": "A Caçadora Bestial",
    "lane": "selva",
    "tier": "S+",
    "roleClass": "Assassino Mágico · Selva",
    "damageType": "Mágico",
    "difficulty": "Difícil",
    "winRate": 53.3,
    "pickRate": 13.6,
    "banRate": 19.3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Nidalee.png",
    "emblemType": "mace",
    "accentFrom": "#0F3D3E",
    "accentTo": "#14B8A6",
    "summary": "Nidalee (A Caçadora Bestial) atua como lutador mágico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como assassino mágico · selva nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "perdicao_lich",
      "orbe_infinito",
      "rabadon",
      "cajado_vazio",
      "ampulheta_zhonya"
    ],
    "situationalItems": [
      {
        "itemId": "foco_horizonte",
        "reason": "Amplifica lanças acertadas de longa distância."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura situacional."
      },
      {
        "itemId": "veu_banshee",
        "reason": "Segurança para entrar na forma Puma."
      }
    ],
    "runes": {
      "keystone": "colheita_sombria",
      "primary": [
        "impacto_repentino",
        "globos_oculares",
        "golpe_misericordia"
      ],
      "secondary": "transcendencia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Arremessar Lança / Bote",
        "priority": 1,
        "description": "Na forma humana, Nidalee arremessa uma lança perfurante em seu alvo, que acumula dano enquanto está no ar. Como puma, seu próximo ataque irá tentar ferir o inimigo de maneira letal, causando dano inversamente proporcional à Vida do alvo."
      },
      {
        "key": "2",
        "name": "Arapuca / Investida",
        "priority": 2,
        "description": "Na forma humana, Nidalee posiciona uma armadilha para seus oponentes descuidados que, quando ativada, causa dano e os revela. Em forma de puma, ela salta em uma direção, causando dano na área em que aterrissar."
      },
      {
        "key": "3",
        "name": "Ímpeto Selvagem / Patada",
        "priority": 3,
        "description": "Na forma humana, Nidalee canaliza o espírito do puma para curar seus aliados e lhes concede Velocidade de Ataque por um curto período de tempo. Em forma de puma, ela golpeia em uma direção, causando dano aos inimigos à sua frente."
      },
      {
        "key": "R",
        "name": "Aspecto do Puma",
        "priority": 0,
        "description": "Nidalee transforma-se em um puma, recebendo novas habilidades."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Fiddlesticks",
          "championId": "fiddlesticks",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Nidalee tem ferramentas melhores para controlar o ritmo das trocas contra Fiddlesticks.",
          "tip": "Aproveite os primeiros níveis para pressionar Fiddlesticks e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Jarvan IV",
          "championId": "jarvan_iv",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Nidalee tem ferramentas melhores para controlar o ritmo das trocas contra Jarvan IV.",
          "tip": "Aproveite os primeiros níveis para pressionar Jarvan IV e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kindred",
          "championId": "kindred",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Nidalee tem ferramentas melhores para controlar o ritmo das trocas contra Kindred.",
          "tip": "Aproveite os primeiros níveis para pressionar Kindred e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Graves",
          "championId": "graves",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Graves costuma punir erros de posicionamento e vence trocas prolongadas contra Nidalee.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Xin Zhao",
          "championId": "xin_zhao",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Xin Zhao costuma punir erros de posicionamento e vence trocas prolongadas contra Nidalee.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Nunu e Willump",
          "championId": "nunu_e_willump",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Nunu e Willump costuma punir erros de posicionamento e vence trocas prolongadas contra Nidalee.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mordekaiser",
      "Shen",
      "Sylas",
      "Ambessa"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Arremessar Lança / Bote e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Aspecto do Puma no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "nilah",
    "name": "Nilah",
    "title": "A Alegria Irrestrita",
    "lane": "dragao",
    "tier": "B",
    "roleClass": "Atirador · Corpo a Corpo",
    "damageType": "Físico",
    "difficulty": "Difícil",
    "winRate": 49.8,
    "pickRate": 4.4,
    "banRate": 4.2,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Nilah.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Nilah (A Alegria Irrestrita) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · corpo a corpo nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "a_coletora",
      "laminas_navori",
      "sedenta_sangue",
      "gume_infinito",
      "lembrete_mortal"
    ],
    "situationalItems": [
      {
        "itemId": "danca_morte",
        "reason": "Sustentação extrema no meio da luta."
      },
      {
        "itemId": "arco_escudo_imortal",
        "reason": "Escudo gigante somado à passiva."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Garante impacto no R."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Lâmina Sem Forma",
        "priority": 1,
        "description": "Com um estalo de sua lâmina-chicote, Nilah causa dano a qualquer inimigo que acertar em linha reta na direção escolhida. A habilidade também aumenta seu Alcance de Ataque por um curto período."
      },
      {
        "key": "2",
        "name": "Véu Jubiloso",
        "priority": 2,
        "description": "Nilah se envolve em névoa, aumentando sua Velocidade de Movimento e esquivando-se graciosamente de todos os ataques. Todos os aliados que ela tocar durante a duração da névoa também receberão esse efeito."
      },
      {
        "key": "3",
        "name": "Turbilhão",
        "priority": 3,
        "description": "Nilah avança com muito entusiasmo em direção ao alvo, causando dano a todos os inimigos que atravessar no caminho."
      },
      {
        "key": "R",
        "name": "Apoteose",
        "priority": 0,
        "description": "Girando sua lâmina-chicote com alegre exuberância, Nilah causa dano aos inimigos ao redor antes de puxá-los para perto com a arma."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Vayne",
          "championId": "vayne",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Nilah tem ferramentas melhores para controlar o ritmo das trocas contra Vayne.",
          "tip": "Aproveite os primeiros níveis para pressionar Vayne e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Zeri",
          "championId": "zeri",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Nilah tem ferramentas melhores para controlar o ritmo das trocas contra Zeri.",
          "tip": "Aproveite os primeiros níveis para pressionar Zeri e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Corki",
          "championId": "corki",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Nilah tem ferramentas melhores para controlar o ritmo das trocas contra Corki.",
          "tip": "Aproveite os primeiros níveis para pressionar Corki e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Xayah",
          "championId": "xayah",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Xayah costuma punir erros de posicionamento e vence trocas prolongadas contra Nilah.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lucian",
          "championId": "lucian",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Lucian costuma punir erros de posicionamento e vence trocas prolongadas contra Nilah.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Kai'Sa",
          "championId": "kai_sa",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Kai'Sa costuma punir erros de posicionamento e vence trocas prolongadas contra Nilah.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mel",
      "Nidalee",
      "Rek'Sai",
      "Shyvana"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Lâmina Sem Forma e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Apoteose no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "nocturne",
    "name": "Nocturne",
    "title": "O Eterno Pesadelo",
    "lane": "selva",
    "tier": "S",
    "roleClass": "Assassino · Global",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 52.8,
    "pickRate": 12.7,
    "banRate": 11,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Nocturne.png",
    "emblemType": "axe",
    "accentFrom": "#581C1C",
    "accentTo": "#F59E0B",
    "summary": "Nocturne (O Eterno Pesadelo) atua como assassino físico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como assassino · global nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_dinamismo",
    "enchantment": "enc_protobelt",
    "coreItems": [
      "lamina_youmuu",
      "crepusculo_draktharr",
      "limiar_noite",
      "serracao_serylda",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "espada_rei_destruido",
        "reason": "Duelo mais forte contra lutadores."
      },
      {
        "itemId": "arco_axioma",
        "reason": "Reduz recarga do Ultimate (Paranoia)."
      },
      {
        "itemId": "placa_hex_experimental",
        "reason": "Velocidade absurda logo após ultar."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "impacto_repentino",
        "triunfo",
        "golpe_misericordia"
      ],
      "secondary": "lenda_aceleracao"
    },
    "skills": [
      {
        "key": "1",
        "name": "Portador do Anoitecer",
        "priority": 1,
        "description": "Nocturne lança uma lâmina de sombras que causa dano, deixa um Rastro do Crepúsculo e faz com que os Campeões deixem um Rastro do Crepúsculo. Enquanto estiver no rastro, Nocturne ignora colisões com unidades e ganha aumento de Velocidade de Movimento e de Dano de Ataque."
      },
      {
        "key": "2",
        "name": "Proteção das Trevas",
        "priority": 2,
        "description": "Nocturne fortalece suas lâminas, ganhando Velocidade de Ataque passivamente. Ativar Proteção das Trevas permite que Nocturne desapareça em meio às sombras, criando uma barreira mágica que bloqueia uma única habilidade inimiga e dobra a Velocidade de Ataque passiva dele caso bem-sucedida."
      },
      {
        "key": "3",
        "name": "Horror Indescritível",
        "priority": 3,
        "description": "Nocturne coloca um pesadelo na mente de seu alvo, causando dano a cada segundo e aterrorizando-o caso ele não saia de seu alcance enquanto durar a habilidade."
      },
      {
        "key": "R",
        "name": "Paranoia",
        "priority": 0,
        "description": "Nocturne reduz o raio de visão de todos os Campeões inimigos e ainda remove a visão que eles têm dos aliados. Depois ele pode se arremessar contra um Campeão inimigo que estiver próximo."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Rammus",
          "championId": "rammus",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Nocturne tem ferramentas melhores para controlar o ritmo das trocas contra Rammus.",
          "tip": "Aproveite os primeiros níveis para pressionar Rammus e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Shyvana",
          "championId": "shyvana",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Nocturne tem ferramentas melhores para controlar o ritmo das trocas contra Shyvana.",
          "tip": "Aproveite os primeiros níveis para pressionar Shyvana e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vi",
          "championId": "vi",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Nocturne tem ferramentas melhores para controlar o ritmo das trocas contra Vi.",
          "tip": "Aproveite os primeiros níveis para pressionar Vi e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Rek'Sai",
          "championId": "rek_sai",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Rek'Sai costuma punir erros de posicionamento e vence trocas prolongadas contra Nocturne.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Fiddlesticks",
          "championId": "fiddlesticks",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Fiddlesticks costuma punir erros de posicionamento e vence trocas prolongadas contra Nocturne.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Evelynn",
          "championId": "evelynn",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Evelynn costuma punir erros de posicionamento e vence trocas prolongadas contra Nocturne.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mordekaiser",
      "Shen",
      "Sylas",
      "Ambessa"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Portador do Anoitecer e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Paranoia no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "norra",
    "name": "Norra",
    "title": "A Guardiã dos Portais",
    "lane": "meio",
    "secondaryLane": "suporte",
    "tier": "A",
    "roleClass": "Mago · Artilharia",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 50.3,
    "pickRate": 5.1,
    "banRate": 1.8,
    "image": "/src/assets/images/champ_norra.jpg",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Norra (A Guardiã dos Portais) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · artilharia nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "barreira"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "eco_luden",
      "orbe_infinito",
      "rabadon",
      "foco_horizonte",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Proteção segura contra mergulhos."
      },
      {
        "itemId": "liandry",
        "reason": "Ótimo contra linhas de frente pesadas."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura situacional."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "brutal",
        "faixa_mana",
        "transcendencia"
      ],
      "secondary": "tempestade_crescente"
    },
    "skills": [
      {
        "key": "1",
        "name": "Raio do Portal",
        "priority": 1,
        "description": "Dispara energia arcana pelo livro para desgastar inimigos de longe."
      },
      {
        "key": "2",
        "name": "Armadilha de Bugiganga",
        "priority": 2,
        "description": "Posiciona portais mágicos que causam lentidão e explosão em área."
      },
      {
        "key": "3",
        "name": "Fenda Mágica",
        "priority": 3,
        "description": "Cria um atalho rápido para escapar de ameaças ou reposicionar."
      },
      {
        "key": "R",
        "name": "Travessia dos Reinos",
        "priority": 0,
        "description": "Abre um portal gigante que causa dano em área e fortalece aliados."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Katarina",
          "championId": "katarina",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Norra tem ferramentas melhores para controlar o ritmo das trocas contra Katarina.",
          "tip": "Aproveite os primeiros níveis para pressionar Katarina e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Mel",
          "championId": "mel",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Norra tem ferramentas melhores para controlar o ritmo das trocas contra Mel.",
          "tip": "Aproveite os primeiros níveis para pressionar Mel e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Pantheon",
          "championId": "pantheon",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Norra tem ferramentas melhores para controlar o ritmo das trocas contra Pantheon.",
          "tip": "Aproveite os primeiros níveis para pressionar Pantheon e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Lissandra",
          "championId": "lissandra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Lissandra costuma punir erros de posicionamento e vence trocas prolongadas contra Norra.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Irelia",
          "championId": "irelia",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Irelia costuma punir erros de posicionamento e vence trocas prolongadas contra Norra.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Taliyah",
          "championId": "taliyah",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Taliyah costuma punir erros de posicionamento e vence trocas prolongadas contra Norra.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Nidalee",
      "Shen",
      "Smolder",
      "Ambessa"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Raio do Portal e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Travessia dos Reinos no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "nunu_e_willump",
    "name": "Nunu e Willump",
    "title": "O Garoto e seu Yeti",
    "lane": "selva",
    "tier": "A",
    "roleClass": "Tanque · Objetivos",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 50.4,
    "pickRate": 5.2,
    "banRate": 2.3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Nunu.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Nunu e Willump (O Garoto e seu Yeti) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · objetivos nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "egide_fogo",
      "couraca_defunto",
      "forca_natureza",
      "armadura_espinhos",
      "armadura_warmog"
    ],
    "situationalItems": [
      {
        "itemId": "semelhança_espiritual",
        "reason": "Cura ainda maior no Q."
      },
      {
        "itemId": "jak_sho",
        "reason": "Durabilidade extrema nas lutas finais."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Reduz dano de críticos."
      }
    ],
    "runes": {
      "keystone": "soberano_gelo",
      "primary": [
        "coragem_colosso",
        "ventos_revigorantes",
        "crescimento_excessivo"
      ],
      "secondary": "celeridade"
    },
    "skills": [
      {
        "key": "1",
        "name": "Consumir",
        "priority": 1,
        "description": "Willump dá uma mordida em uma tropa, monstro ou Campeão inimigo, causando dano e se curando."
      },
      {
        "key": "2",
        "name": "A Maior Bola de Neve de Todas!",
        "priority": 2,
        "description": "Willump cria uma bola de neve que aumenta em velocidade e tamanho conforme ele a rola. Ela causa dano a inimigos e os arremessa ao ar."
      },
      {
        "key": "3",
        "name": "Rajada de Bolas de Neve",
        "priority": 3,
        "description": "Nunu arremessa múltiplas bolas de neve que causam dano a inimigos. Ao terminar, Willump enraíza quaisquer Campeões ou monstros grandes que foram atingidos por uma delas."
      },
      {
        "key": "R",
        "name": "Zero Absoluto",
        "priority": 0,
        "description": "Nunu e Willump criam uma poderosa nevasca em uma área, causando lentidão aos inimigos e um dano massivo quando se encerrar."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Master Yi",
          "championId": "master_yi",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Nunu e Willump tem ferramentas melhores para controlar o ritmo das trocas contra Master Yi.",
          "tip": "Aproveite os primeiros níveis para pressionar Master Yi e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Rammus",
          "championId": "rammus",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Nunu e Willump tem ferramentas melhores para controlar o ritmo das trocas contra Rammus.",
          "tip": "Aproveite os primeiros níveis para pressionar Rammus e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Shyvana",
          "championId": "shyvana",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Nunu e Willump tem ferramentas melhores para controlar o ritmo das trocas contra Shyvana.",
          "tip": "Aproveite os primeiros níveis para pressionar Shyvana e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Nidalee",
          "championId": "nidalee",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Nidalee costuma punir erros de posicionamento e vence trocas prolongadas contra Nunu e Willump.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Graves",
          "championId": "graves",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Graves costuma punir erros de posicionamento e vence trocas prolongadas contra Nunu e Willump.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Warwick",
          "championId": "warwick",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Warwick costuma punir erros de posicionamento e vence trocas prolongadas contra Nunu e Willump.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ezreal",
      "Leona",
      "Mel",
      "Orianna"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Consumir e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Zero Absoluto no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "olaf",
    "name": "Olaf",
    "title": "O Berserker",
    "lane": "barao",
    "secondaryLane": "selva",
    "tier": "A",
    "roleClass": "Colosso · Anti-CC",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 50.2,
    "pickRate": 4.6,
    "banRate": 1.4,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Olaf.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Olaf (O Berserker) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como colosso · anti-cc nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "fantasma"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "espada_rei_destruido",
      "cutelo_negro",
      "sinal_sterak",
      "danca_morte",
      "semelhança_espiritual"
    ],
    "situationalItems": [
      {
        "itemId": "jak_sho",
        "reason": "Fica imortal correndo na backline com o R."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Reduz dano de atiradores críticos."
      },
      {
        "itemId": "forca_natureza",
        "reason": "Velocidade e RM contra magos."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "manto_nimbus"
    },
    "skills": [
      {
        "key": "1",
        "name": "Ressaca",
        "priority": 1,
        "description": "Olaf arremessa um machado no local-alvo, causando dano e reduzindo a Armadura e a Velocidade de Movimento dos inimigos que atravessar. Se Olaf apanhar o machado, o Tempo de Recarga da habilidade é redefinido."
      },
      {
        "key": "2",
        "name": "Duro na Queda",
        "priority": 2,
        "description": "Olaf recebe aumento de Velocidade de Ataque e um Escudo."
      },
      {
        "key": "3",
        "name": "Balanço Temerário",
        "priority": 3,
        "description": "Olaf ataca com tal força que causa Dano Verdadeiro a seu alvo e a si mesmo, recuperando o custo de Vida caso destrua o alvo."
      },
      {
        "key": "R",
        "name": "Ragnarok",
        "priority": 0,
        "description": "Olaf recebe Armadura e Resistência Mágica adicionais passivamente. Ele pode ativar essa habilidade para se tornar imune a desarmes enquanto continuar atacando."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Renekton",
          "championId": "renekton",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Olaf tem ferramentas melhores para controlar o ritmo das trocas contra Renekton.",
          "tip": "Aproveite os primeiros níveis para pressionar Renekton e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Sett",
          "championId": "sett",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Olaf tem ferramentas melhores para controlar o ritmo das trocas contra Sett.",
          "tip": "Aproveite os primeiros níveis para pressionar Sett e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Sion",
          "championId": "sion",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Olaf tem ferramentas melhores para controlar o ritmo das trocas contra Sion.",
          "tip": "Aproveite os primeiros níveis para pressionar Sion e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Riven",
          "championId": "riven",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Riven costuma punir erros de posicionamento e vence trocas prolongadas contra Olaf.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Tryndamere",
          "championId": "tryndamere",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Tryndamere costuma punir erros de posicionamento e vence trocas prolongadas contra Olaf.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Aatrox",
          "championId": "aatrox",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Aatrox costuma punir erros de posicionamento e vence trocas prolongadas contra Olaf.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Sylas",
      "Braum",
      "Hwei",
      "Leona"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Ressaca e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Ragnarok no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "orianna",
    "name": "Orianna",
    "title": "A Donzela Mecânica",
    "lane": "meio",
    "tier": "S+",
    "roleClass": "Mago · Controle",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 53,
    "pickRate": 12.2,
    "banRate": 15,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Orianna.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Orianna (A Donzela Mecânica) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · controle nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "barreira"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "cajado_arcanjo",
      "eco_luden",
      "impulso_cosmico",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "orbe_infinito",
        "reason": "Explosão ainda maior no Ultimate."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Essencial contra assassinos AD."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura fácil com a Bola."
      }
    ],
    "runes": {
      "keystone": "aery",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "tempestade_crescente"
      ],
      "secondary": "chamuscar"
    },
    "skills": [
      {
        "key": "1",
        "name": "Comando: Atacar",
        "priority": 1,
        "description": "Orianna comanda sua Esfera para avançar no local-alvo, causando Dano Mágico ao longo do caminho (causa menos dano a alvos subsequentes). A Esfera permanece no mesmo lugar após o comando."
      },
      {
        "key": "2",
        "name": "Comando: Dissonância",
        "priority": 2,
        "description": "Orianna comanda que sua Esfera desfira um pulso de energia, causando Dano Mágico ao seu redor. Isso deixa para trás um campo que aumenta a Velocidade de Movimento de aliados e causa Lentidão aos inimigos."
      },
      {
        "key": "3",
        "name": "Comando: Proteger",
        "priority": 3,
        "description": "Orianna comanda que sua Esfera se prenda a um Campeão aliado, concedendo a ele um Escudo e causando Dano Mágico a qualquer inimigo que ela atravessar em seu trajeto. Além disso, a Esfera concede Armadura e Resistência Mágica adicionais ao Campeão ao qual estiver presa."
      },
      {
        "key": "R",
        "name": "Comando: Onda de Choque",
        "priority": 0,
        "description": "Orianna comanda sua Esfera para desferir uma onda de choque, causando Dano Mágico e deslocando inimigos próximos em direção à Esfera após um curto intervalo."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Sylas",
          "championId": "sylas",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Orianna tem ferramentas melhores para controlar o ritmo das trocas contra Sylas.",
          "tip": "Aproveite os primeiros níveis para pressionar Sylas e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Twisted Fate",
          "championId": "twisted_fate",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Orianna tem ferramentas melhores para controlar o ritmo das trocas contra Twisted Fate.",
          "tip": "Aproveite os primeiros níveis para pressionar Twisted Fate e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vex",
          "championId": "vex",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Orianna tem ferramentas melhores para controlar o ritmo das trocas contra Vex.",
          "tip": "Aproveite os primeiros níveis para pressionar Vex e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Syndra",
          "championId": "syndra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Syndra costuma punir erros de posicionamento e vence trocas prolongadas contra Orianna.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lissandra",
          "championId": "lissandra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Lissandra costuma punir erros de posicionamento e vence trocas prolongadas contra Orianna.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Zed",
          "championId": "zed",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Zed costuma punir erros de posicionamento e vence trocas prolongadas contra Orianna.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ambessa",
      "Ezreal",
      "Leona",
      "Nidalee"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Comando: Atacar e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Comando: Onda de Choque no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "ornn",
    "name": "Ornn",
    "title": "O Fogo sob a Montanha",
    "lane": "barao",
    "tier": "S",
    "roleClass": "Tanque · Iniciação",
    "damageType": "Misto",
    "difficulty": "Média",
    "winRate": 52.3,
    "pickRate": 10.6,
    "banRate": 9.6,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ornn.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Ornn (O Fogo sob a Montanha) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · iniciação nas lutas de objetivo",
      "Build otimizada com foco em dano misto e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "coracao_aco",
      "egide_fogo",
      "armadura_espinhos",
      "forca_natureza",
      "jak_sho"
    ],
    "situationalItems": [
      {
        "itemId": "mascara_abissal",
        "reason": "Amplifica todo o dano mágico do combo."
      },
      {
        "itemId": "coracao_congelado",
        "reason": "Excelente contra atiradores rápidos."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Reduz dano crítico inimigo."
      }
    ],
    "runes": {
      "keystone": "aperto_mortos",
      "primary": [
        "demolir",
        "ventos_revigorantes",
        "crescimento_excessivo"
      ],
      "secondary": "inabalavel"
    },
    "skills": [
      {
        "key": "1",
        "name": "Ruptura Vulcânica",
        "priority": 1,
        "description": "Ornn bate no chão, dispersando uma fissura que causa dano e reduz a velocidade dos inimigos atingidos. Após um breve intervalo, um pilar de magma se forma no ponto final."
      },
      {
        "key": "2",
        "name": "Fôlego do Fole",
        "priority": 2,
        "description": "Ornn avança cuspindo fogo. Inimigos atingidos pelo último sopro de fogo tornam-se Frágeis."
      },
      {
        "key": "3",
        "name": "Investida Calcinante",
        "priority": 3,
        "description": "Ornn se lança em investida, causando dano aos inimigos sobre os quais passar. Se Ornn colidir com o terreno enquanto estiver em investida, o impacto criará uma onda de choque que causará dano e arremessará os inimigos ao ar."
      },
      {
        "key": "R",
        "name": "Chamado do Deus da Forja",
        "priority": 0,
        "description": "Ornn invoca um elemental gigante em um ponto, que viaja até ele cada vez mais rápido. Inimigos atropelados pelo elemental sofrem dano, têm a velocidade reduzida e ficam Frágeis. Ornn pode reconjurar a habilidade para dar uma investida no elemental para redirecioná-lo na direção em que ele o acertar, fazendo com que o elemental arremesse ao ar todos os inimigos que ele atingir, causando o mesmo dano e reaplicando Frágil."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Malphite",
          "championId": "malphite",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Ornn tem ferramentas melhores para controlar o ritmo das trocas contra Malphite.",
          "tip": "Aproveite os primeiros níveis para pressionar Malphite e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Nasus",
          "championId": "nasus",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Ornn tem ferramentas melhores para controlar o ritmo das trocas contra Nasus.",
          "tip": "Aproveite os primeiros níveis para pressionar Nasus e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Renekton",
          "championId": "renekton",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Ornn tem ferramentas melhores para controlar o ritmo das trocas contra Renekton.",
          "tip": "Aproveite os primeiros níveis para pressionar Renekton e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Wukong",
          "championId": "wukong",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Wukong costuma punir erros de posicionamento e vence trocas prolongadas contra Ornn.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Urgot",
          "championId": "urgot",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Urgot costuma punir erros de posicionamento e vence trocas prolongadas contra Ornn.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Singed",
          "championId": "singed",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Singed costuma punir erros de posicionamento e vence trocas prolongadas contra Ornn.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Smolder",
      "Yunara",
      "Ezreal",
      "Lee Sin"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Ruptura Vulcânica e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Chamado do Deus da Forja no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "pantheon",
    "name": "Pantheon",
    "title": "A Lança Indestrutível",
    "lane": "meio",
    "secondaryLane": "selva",
    "tier": "A",
    "roleClass": "Lutador · Explosão",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 51.5,
    "pickRate": 8.4,
    "banRate": 0.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Pantheon.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Pantheon (A Lança Indestrutível) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · explosão nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_dinamismo",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "eclipse",
      "cutelo_negro",
      "espada_rei_destruido",
      "danca_morte",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "lamina_youmuu",
        "reason": "Mais mobilidade para roaming e snowball."
      },
      {
        "itemId": "presa_serpente",
        "reason": "Corta escudos com o W fortalecido."
      },
      {
        "itemId": "sinal_sterak",
        "reason": "Sobrevivência extra ao saltar com o R."
      }
    ],
    "runes": {
      "keystone": "fortalecimento",
      "primary": [
        "impacto_repentino",
        "golpe_misericordia",
        "brutal"
      ],
      "secondary": "triunfo"
    },
    "skills": [
      {
        "key": "1",
        "name": "Lança Meteórica",
        "priority": 1,
        "description": "Pantheon pode fazer uma investida com sua lança ou arremessá-la na direção escolhida."
      },
      {
        "key": "2",
        "name": "Escudo-Cometa",
        "priority": 2,
        "description": "Pantheon avança em um alvo, causando dano e atordoando-o."
      },
      {
        "key": "3",
        "name": "Égide Impetuosa",
        "priority": 3,
        "description": "Pantheon posiciona seu escudo, ficando invulnerável a dano vindo de sua frente e atacando rapidamente com sua lança."
      },
      {
        "key": "R",
        "name": "Constelação Cadente",
        "priority": 0,
        "description": "Pantheon se prepara, salta para o ar e aterrissa como um cometa no local escolhido."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Twisted Fate",
          "championId": "twisted_fate",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Pantheon tem ferramentas melhores para controlar o ritmo das trocas contra Twisted Fate.",
          "tip": "Aproveite os primeiros níveis para pressionar Twisted Fate e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vex",
          "championId": "vex",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Pantheon tem ferramentas melhores para controlar o ritmo das trocas contra Vex.",
          "tip": "Aproveite os primeiros níveis para pressionar Vex e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Yasuo",
          "championId": "yasuo",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Pantheon tem ferramentas melhores para controlar o ritmo das trocas contra Yasuo.",
          "tip": "Aproveite os primeiros níveis para pressionar Yasuo e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Veigar",
          "championId": "veigar",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Veigar costuma punir erros de posicionamento e vence trocas prolongadas contra Pantheon.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Mel",
          "championId": "mel",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Mel costuma punir erros de posicionamento e vence trocas prolongadas contra Pantheon.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Zyra",
          "championId": "zyra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Zyra costuma punir erros de posicionamento e vence trocas prolongadas contra Pantheon.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shyvana",
      "Yunara",
      "Braum",
      "Lee Sin"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Lança Meteórica e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Constelação Cadente no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "poppy",
    "name": "Poppy",
    "title": "A Guardiã do Martelo",
    "lane": "barao",
    "secondaryLane": "selva",
    "tier": "A",
    "roleClass": "Tanque · Anti-dash",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 50.9,
    "pickRate": 6.7,
    "banRate": 3.4,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Poppy.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Poppy (A Guardiã do Martelo) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · anti-dash nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "coracao_aco",
      "egide_fogo",
      "armadura_espinhos",
      "forca_natureza",
      "jak_sho"
    ],
    "situationalItems": [
      {
        "itemId": "manopla_glacinata",
        "reason": "Slow extra para acertar o E na parede."
      },
      {
        "itemId": "couraca_defunto",
        "reason": "Velocidade para flanquear e empurrar alvos."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Corta críticos nas lutas longas."
      }
    ],
    "runes": {
      "keystone": "aperto_mortos",
      "primary": [
        "osso_revestido",
        "ventos_revigorantes",
        "inabalavel"
      ],
      "secondary": "demolir"
    },
    "skills": [
      {
        "key": "1",
        "name": "Choque do Martelo",
        "priority": 1,
        "description": "Poppy golpeia com o martelo, causando dano e criando uma área que reduz a velocidade de inimigos e explode após um intervalo."
      },
      {
        "key": "2",
        "name": "Presença Inabalável",
        "priority": 2,
        "description": "Poppy recebe Armadura e Resistência Mágica passivamente, que aumentam quando ela estiver com Vida baixa. Ela pode ativar Presença Inabalável para receber Velocidade de Movimento e impedir avanços inimigos ao seu redor, fazendo com que o inimigo impedido sofra redução de velocidade e fique preso ao chão."
      },
      {
        "key": "3",
        "name": "Investida Heroica",
        "priority": 3,
        "description": "Poppy avança até o alvo e o empurra para trás. Se o alvo colidir com uma parede, ele será atordoado."
      },
      {
        "key": "R",
        "name": "Veredito da Guardiã",
        "priority": 0,
        "description": "Poppy canaliza um golpe com o martelo que empurra inimigos para muito longe."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Garen",
          "championId": "garen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Poppy tem ferramentas melhores para controlar o ritmo das trocas contra Garen.",
          "tip": "Aproveite os primeiros níveis para pressionar Garen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Gwen",
          "championId": "gwen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Poppy tem ferramentas melhores para controlar o ritmo das trocas contra Gwen.",
          "tip": "Aproveite os primeiros níveis para pressionar Gwen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kayle",
          "championId": "kayle",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Poppy tem ferramentas melhores para controlar o ritmo das trocas contra Kayle.",
          "tip": "Aproveite os primeiros níveis para pressionar Kayle e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Gnar",
          "championId": "gnar",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Gnar costuma punir erros de posicionamento e vence trocas prolongadas contra Poppy.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Aatrox",
          "championId": "aatrox",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Aatrox costuma punir erros de posicionamento e vence trocas prolongadas contra Poppy.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Mordekaiser",
          "championId": "mordekaiser",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Mordekaiser costuma punir erros de posicionamento e vence trocas prolongadas contra Poppy.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Orianna",
      "Shyvana",
      "Sylas",
      "Braum"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Choque do Martelo e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Veredito da Guardiã no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "pyke",
    "name": "Pyke",
    "title": "O Estripador das Águas Sangrentas",
    "lane": "suporte",
    "tier": "A",
    "roleClass": "Suporte · Assassino",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 49.8,
    "pickRate": 8.5,
    "banRate": 4.2,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Pyke.png",
    "emblemType": "axe",
    "accentFrom": "#581C1C",
    "accentTo": "#F59E0B",
    "summary": "Pyke (O Estripador das Águas Sangrentas) atua como assassino físico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como suporte · assassino nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_rapidez",
    "enchantment": "enc_protobelt",
    "coreItems": [
      "lamina_youmuu",
      "glaive_umbrial",
      "limiar_noite",
      "arco_axioma",
      "presa_serpente"
    ],
    "situationalItems": [
      {
        "itemId": "anjo_guardiao",
        "reason": "Garante mais um Ultimate na luta."
      },
      {
        "itemId": "serracao_serylda",
        "reason": "Lentidão e penetração de armadura."
      },
      {
        "itemId": "crepusculo_draktharr",
        "reason": "Dano extra para garantir execuções."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "impacto_repentino",
        "globos_oculares",
        "cacador_incansavel"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Espeto de Osso",
        "priority": 1,
        "description": "Pyke esfaqueia um inimigo à sua frente ou puxa um inimigo em direção a si mesmo."
      },
      {
        "key": "2",
        "name": "Mergulho Fantasma",
        "priority": 2,
        "description": "Pyke entra em camuflagem e ganha Velocidade de Movimento significativa que decai ao longo do tempo."
      },
      {
        "key": "3",
        "name": "Ressaca Espectral",
        "priority": 3,
        "description": "Pyke avança e deixa para trás um fantasma, que avança até ele e atordoa os Campeões inimigos pelo caminho."
      },
      {
        "key": "R",
        "name": "Morte das Profundezas",
        "priority": 0,
        "description": "Pyke teleporta até inimigos com Vida baixa e os executa, permitindo que ele conjure a habilidade novamente e concedendo ouro adicional ao aliado que der assistência."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Annie",
          "championId": "annie",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Pyke tem ferramentas melhores para controlar o ritmo das trocas contra Annie.",
          "tip": "Aproveite os primeiros níveis para pressionar Annie e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Braum",
          "championId": "braum",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Pyke tem ferramentas melhores para controlar o ritmo das trocas contra Braum.",
          "tip": "Aproveite os primeiros níveis para pressionar Braum e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Leona",
          "championId": "leona",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Pyke tem ferramentas melhores para controlar o ritmo das trocas contra Leona.",
          "tip": "Aproveite os primeiros níveis para pressionar Leona e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Bardo",
          "championId": "bardo",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Bardo costuma punir erros de posicionamento e vence trocas prolongadas contra Pyke.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Alistar",
          "championId": "alistar",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Alistar costuma punir erros de posicionamento e vence trocas prolongadas contra Pyke.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Nautilus",
          "championId": "nautilus",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Nautilus costuma punir erros de posicionamento e vence trocas prolongadas contra Pyke.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mordekaiser",
      "Orianna",
      "Shen",
      "Smolder"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Espeto de Osso e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Morte das Profundezas no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "rakan",
    "name": "Rakan",
    "title": "O Charmoso",
    "lane": "suporte",
    "tier": "A",
    "roleClass": "Tanque / Utilidade · Iniciação",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 50,
    "pickRate": 4.2,
    "banRate": 1.5,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Rakan.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Rakan (O Charmoso) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque / utilidade · iniciação nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "convergencia_zeke",
      "promessa_protetor",
      "hino_belico_shurelya",
      "redencao",
      "forca_natureza"
    ],
    "situationalItems": [
      {
        "itemId": "mandato_imperial",
        "reason": "Mais dano no combo W+R."
      },
      {
        "itemId": "eco_harmonico",
        "reason": "Aumenta cura e escudos se jogar encantador."
      },
      {
        "itemId": "armadura_espinhos",
        "reason": "Corta-cura para a linha de frente."
      }
    ],
    "runes": {
      "keystone": "soberano_gelo",
      "primary": [
        "fonte_vida",
        "coragem_colosso",
        "transcendencia"
      ],
      "secondary": "celeridade"
    },
    "skills": [
      {
        "key": "1",
        "name": "Pena Reluzente",
        "priority": 1,
        "description": "Lança uma pluma mágica que causa Dano Mágico. Ao atingir um Campeão ou um monstro épico, Rakan pode curar seus aliados."
      },
      {
        "key": "2",
        "name": "Entrada Triunfal",
        "priority": 2,
        "description": "Avança para um local e, ao chegar, arremessa os inimigos próximos ao ar."
      },
      {
        "key": "3",
        "name": "Dança da Batalha",
        "priority": 3,
        "description": "Voa até um aliado e concede um escudo a ele. Pode ser conjurada novamente sem custo por um breve período."
      },
      {
        "key": "R",
        "name": "Rapidez",
        "priority": 0,
        "description": "Recebe Velocidade de Movimento, encantando e causando Dano Mágico ao tocar nos inimigos."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Thresh",
          "championId": "thresh",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Rakan tem ferramentas melhores para controlar o ritmo das trocas contra Thresh.",
          "tip": "Aproveite os primeiros níveis para pressionar Thresh e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Alistar",
          "championId": "alistar",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Rakan tem ferramentas melhores para controlar o ritmo das trocas contra Alistar.",
          "tip": "Aproveite os primeiros níveis para pressionar Alistar e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Blitzcrank",
          "championId": "blitzcrank",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Rakan tem ferramentas melhores para controlar o ritmo das trocas contra Blitzcrank.",
          "tip": "Aproveite os primeiros níveis para pressionar Blitzcrank e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Yuumi",
          "championId": "yuumi",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Yuumi costuma punir erros de posicionamento e vence trocas prolongadas contra Rakan.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Bardo",
          "championId": "bardo",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Bardo costuma punir erros de posicionamento e vence trocas prolongadas contra Rakan.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lulu",
          "championId": "lulu",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Lulu costuma punir erros de posicionamento e vence trocas prolongadas contra Rakan.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ambessa",
      "Hwei",
      "Lissandra",
      "Mordekaiser"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Pena Reluzente e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Rapidez no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "rammus",
    "name": "Rammus",
    "title": "O Tatu Blindado",
    "lane": "selva",
    "tier": "A",
    "roleClass": "Tanque · Anti-AD",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 51.5,
    "pickRate": 8.4,
    "banRate": 0.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Rammus.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Rammus (O Tatu Blindado) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · anti-ad nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "armadura_espinhos",
      "couraca_defunto",
      "egide_fogo",
      "jak_sho",
      "forca_natureza"
    ],
    "situationalItems": [
      {
        "itemId": "coracao_congelado",
        "reason": "Ótimo contra atiradores de muita velocidade de ataque."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Counter direto de críticos."
      },
      {
        "itemId": "armadura_warmog",
        "reason": "Regeneração para gankar sem parar."
      }
    ],
    "runes": {
      "keystone": "soberano_gelo",
      "primary": [
        "coragem_colosso",
        "perseveranca",
        "crescimento_excessivo"
      ],
      "secondary": "celeridade"
    },
    "skills": [
      {
        "key": "1",
        "name": "Bola do Poder",
        "priority": 1,
        "description": "Rammus acelera em forma de bola na direção de seus inimigos, causando dano e lentidão nos alvos afetados pelo impacto."
      },
      {
        "key": "2",
        "name": "Bola Curva Defensiva",
        "priority": 2,
        "description": "Rammus assume uma posição defensiva, aumentando bastante sua Armadura e sua Resistência Mágica e devolvendo dano aos inimigos que o atacarem."
      },
      {
        "key": "3",
        "name": "Provocação Enlouquecedora",
        "priority": 3,
        "description": "Rammus provoca um Campeão inimigo ou um monstro, fazendo com que o ataquem ferozmente."
      },
      {
        "key": "R",
        "name": "Colisão Ascendente",
        "priority": 0,
        "description": "Rammus salta e se joga com força na área-alvo, causando Dano Mágico e Lentidão aos inimigos atingidos. Se a Habilidade for conjurada enquanto Rammus estiver com Bola do Poder ativa, ele também arremessará ao ar os inimigos próximos ao centro."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Nocturne",
          "championId": "nocturne",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Rammus tem ferramentas melhores para controlar o ritmo das trocas contra Nocturne.",
          "tip": "Aproveite os primeiros níveis para pressionar Nocturne e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Rengar",
          "championId": "rengar",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Rammus tem ferramentas melhores para controlar o ritmo das trocas contra Rengar.",
          "tip": "Aproveite os primeiros níveis para pressionar Rengar e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Talon",
          "championId": "talon",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Rammus tem ferramentas melhores para controlar o ritmo das trocas contra Talon.",
          "tip": "Aproveite os primeiros níveis para pressionar Talon e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Nunu e Willump",
          "championId": "nunu_e_willump",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Nunu e Willump costuma punir erros de posicionamento e vence trocas prolongadas contra Rammus.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Nidalee",
          "championId": "nidalee",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Nidalee costuma punir erros de posicionamento e vence trocas prolongadas contra Rammus.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Amumu",
          "championId": "amumu",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Amumu costuma punir erros de posicionamento e vence trocas prolongadas contra Rammus.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Sylas",
      "Ambessa",
      "Ezreal",
      "Leona"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Bola do Poder e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Colisão Ascendente no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "rek_sai",
    "name": "Rek'Sai",
    "title": "A Escavadora do Vazio",
    "lane": "selva",
    "tier": "S+",
    "roleClass": "Lutador · Pressão Inicial",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 53.3,
    "pickRate": 13.9,
    "banRate": 20.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/RekSai.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Rek'Sai (A Escavadora do Vazio) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · pressão inicial nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "cutelo_negro",
      "hidra_titanica",
      "sinal_sterak",
      "danca_morte",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "limiar_noite",
        "reason": "Evita CC ao sair do túnel."
      },
      {
        "itemId": "eclipse",
        "reason": "Mais burst em ganks iniciais."
      },
      {
        "itemId": "forca_natureza",
        "reason": "Defesa contra magos."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "impacto_repentino",
        "triunfo",
        "ate_morte"
      ],
      "secondary": "celeridade"
    },
    "skills": [
      {
        "key": "1",
        "name": "Ira da Rainha / Sondar Presas",
        "priority": 1,
        "description": "Os próximos 3 ataques básicos de Rek'Sai causam Dano Físico adicional a inimigos próximos. Enquanto está enterrada, Rek'Sai lança uma rajada de terra carregada com o poder do Vazio que causa dano e revela os inimigos atingidos."
      },
      {
        "key": "2",
        "name": "Escavar / Emergir",
        "priority": 2,
        "description": "Rek'Sai se enterra no chão, recebendo novas Habilidades e Velocidade de Movimento aumentada. O alcance da visão é reduzido e ela não pode usar ataques básicos. Enquanto enterrada, Rek'Sai pode conjurar Emergir para causar dano e arremessar ao ar os inimigos próximos."
      },
      {
        "key": "3",
        "name": "Mordida Feroz / Túnel",
        "priority": 3,
        "description": "Rek'Sai morde o alvo, causando Dano Físico ou Dano Verdadeiro adicional se tiver o máximo de Fúria. Enquanto escavada, Rek'Sai cria um Túnel longo, duradouro e reutilizável. Inimigos podem destruí-lo ficando sobre uma das entradas."
      },
      {
        "key": "R",
        "name": "Investida do Vazio",
        "priority": 0,
        "description": "Rek'Sai marca seus alvos passivamente ao causar dano. Ela pode ativar essa habilidade para se tornar inalvejável brevemente e saltar até um alvo marcado, causando dano pesado com base na Vida máxima dele."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Nunu e Willump",
          "championId": "nunu_e_willump",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Rek'Sai tem ferramentas melhores para controlar o ritmo das trocas contra Nunu e Willump.",
          "tip": "Aproveite os primeiros níveis para pressionar Nunu e Willump e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Shyvana",
          "championId": "shyvana",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Rek'Sai tem ferramentas melhores para controlar o ritmo das trocas contra Shyvana.",
          "tip": "Aproveite os primeiros níveis para pressionar Shyvana e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vi",
          "championId": "vi",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Rek'Sai tem ferramentas melhores para controlar o ritmo das trocas contra Vi.",
          "tip": "Aproveite os primeiros níveis para pressionar Vi e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Rammus",
          "championId": "rammus",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Rammus costuma punir erros de posicionamento e vence trocas prolongadas contra Rek'Sai.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Nocturne",
          "championId": "nocturne",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Nocturne costuma punir erros de posicionamento e vence trocas prolongadas contra Rek'Sai.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Evelynn",
          "championId": "evelynn",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Evelynn costuma punir erros de posicionamento e vence trocas prolongadas contra Rek'Sai.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mel",
      "Orianna",
      "Smolder",
      "Yunara"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Ira da Rainha / Sondar Presas e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Investida do Vazio no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "rell",
    "name": "Rell",
    "title": "A Dama de Ferro",
    "lane": "suporte",
    "tier": "S",
    "roleClass": "Tanque · Iniciação",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 51.4,
    "pickRate": 7,
    "banRate": 4.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Rell.png",
    "emblemType": "ram",
    "accentFrom": "#1E3A5F",
    "accentTo": "#60A5FA",
    "summary": "Rell (A Dama de Ferro) atua como tanque · iniciação no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · iniciação nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "exaustao"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "convergencia_zeke",
      "promessa_protetor",
      "armadura_espinhos",
      "forca_natureza",
      "jak_sho"
    ],
    "situationalItems": [
      {
        "itemId": "couraca_defunto",
        "reason": "Velocidade para conectar o W+R."
      },
      {
        "itemId": "redencao",
        "reason": "Cura forte durante o controle em área."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Reduz dano de críticos inimigos."
      }
    ],
    "runes": {
      "keystone": "soberano_gelo",
      "primary": [
        "hexflash",
        "coragem_colosso",
        "perseveranca"
      ],
      "secondary": "fonte_vida"
    },
    "skills": [
      {
        "key": "1",
        "name": "Golpe Estilhaçador",
        "priority": 1,
        "description": "Rell causa Dano Mágico às unidades em linha reta, destruindo o Escudo delas e atordoando-as."
      },
      {
        "key": "2",
        "name": "Ferromante: Queda Esmagadora",
        "priority": 2,
        "description": "Montaria: Rell Desmonta, caindo com a armadura sobre os inimigos, Arremessando-os ao ar e recebendo um grande Escudo. Sem montaria, ela recebe Armadura, Resistência Mágica, Velocidade de Ataque e Alcance de Ataque, mas sofre Lentidão. Desmontada: Rell forja a Montaria, recebendo um impulso de velocidade e Arremessando ao ar o próximo inimigo que Atacar."
      },
      {
        "key": "3",
        "name": "Investida Absoluta",
        "priority": 3,
        "description": "Passivo: Rell recebe Velocidade de Movimento fora de combate. Ativo: Rell e um aliado recebem Velocidade de Movimento crescente, dobrada em direção aos inimigos e entre si. O próximo Ataque dela explode, causando Dano Mágico."
      },
      {
        "key": "R",
        "name": "Tempestade Magnética",
        "priority": 0,
        "description": "Rell explode em uma fúria magnética, Puxando violentamente os inimigos próximos em sua direção. Ela, então, Arrasta esses inimigos em direção a si por um curto período, causando Dano Mágico ao longo do tempo."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Pyke",
          "championId": "pyke",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Rell tem ferramentas melhores para controlar o ritmo das trocas contra Pyke.",
          "tip": "Aproveite os primeiros níveis para pressionar Pyke e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Seraphine",
          "championId": "seraphine",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Rell tem ferramentas melhores para controlar o ritmo das trocas contra Seraphine.",
          "tip": "Aproveite os primeiros níveis para pressionar Seraphine e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Thresh",
          "championId": "thresh",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Rell tem ferramentas melhores para controlar o ritmo das trocas contra Thresh.",
          "tip": "Aproveite os primeiros níveis para pressionar Thresh e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Rakan",
          "championId": "rakan",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Rakan costuma punir erros de posicionamento e vence trocas prolongadas contra Rell.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Janna",
          "championId": "janna",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Janna costuma punir erros de posicionamento e vence trocas prolongadas contra Rell.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Bardo",
          "championId": "bardo",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Bardo costuma punir erros de posicionamento e vence trocas prolongadas contra Rell.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shyvana",
      "Sylas",
      "Ambessa",
      "Hwei"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Golpe Estilhaçador e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Tempestade Magnética no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "renekton",
    "name": "Renekton",
    "title": "O Carniceiro das Areias",
    "lane": "barao",
    "tier": "A",
    "roleClass": "Lutador · Early Game",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 50.9,
    "pickRate": 6.7,
    "banRate": 2.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Renekton.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Renekton (O Carniceiro das Areias) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · early game nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "ceu_dividido",
      "cutelo_negro",
      "sinal_sterak",
      "danca_morte",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "eclipse",
        "reason": "Trocas curtas ainda mais fortes na rota."
      },
      {
        "itemId": "espada_rei_destruido",
        "reason": "Ótimo contra lutadores de muita vida."
      },
      {
        "itemId": "semelhança_espiritual",
        "reason": "Amplifica a cura do Q fortalecido."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "triunfo",
        "lenda_aceleracao",
        "ate_morte"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Abater os Indefesos",
        "priority": 1,
        "description": "Renekton brande sua lâmina, causando Dano Físico moderado em todos os alvos ao seu redor e curando-o em uma pequena quantia do dano causado. Caso tenha mais que 50 pontos de Fúria, seu dano e cura aumentam."
      },
      {
        "key": "2",
        "name": "Predador Desumano",
        "priority": 2,
        "description": "Renekton corta seu alvo duas vezes, causado Dano Físico moderado e atordoamento por 0,75s. Se Renekton tiver mais de 50 de Fúria, ele corta o inimigo três vezes, destruindo escudos de dano no alvo, causando Dano Físico alto e atordoando por 1,5s."
      },
      {
        "key": "3",
        "name": "Fatiar e Picar",
        "priority": 3,
        "description": "Renekton avança, causando dano a unidades em seu caminho. Fortalecido, Renekton causa dano adicional e reduz a Armadura das unidades atingidas."
      },
      {
        "key": "R",
        "name": "Dominus",
        "priority": 0,
        "description": "Renekton transforma-se em sua forma Tirana, recebendo Vida adicional e causando dano a inimigos ao seu redor. Enquanto estiver nessa forma, ele recebe Fúria periodicamente."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Jayce",
          "championId": "jayce",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Renekton tem ferramentas melhores para controlar o ritmo das trocas contra Jayce.",
          "tip": "Aproveite os primeiros níveis para pressionar Jayce e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "K'Sante",
          "championId": "ksante",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Renekton tem ferramentas melhores para controlar o ritmo das trocas contra K'Sante.",
          "tip": "Aproveite os primeiros níveis para pressionar K'Sante e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Mordekaiser",
          "championId": "mordekaiser",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Renekton tem ferramentas melhores para controlar o ritmo das trocas contra Mordekaiser.",
          "tip": "Aproveite os primeiros níveis para pressionar Mordekaiser e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Kayle",
          "championId": "kayle",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Kayle costuma punir erros de posicionamento e vence trocas prolongadas contra Renekton.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Fiora",
          "championId": "fiora",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Fiora costuma punir erros de posicionamento e vence trocas prolongadas contra Renekton.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Riven",
          "championId": "riven",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Riven costuma punir erros de posicionamento e vence trocas prolongadas contra Renekton.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Hwei",
      "Leona",
      "Mel",
      "Orianna"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Abater os Indefesos e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Dominus no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "rengar",
    "name": "Rengar",
    "title": "O Acossador da Alcateia",
    "lane": "selva",
    "secondaryLane": "barao",
    "tier": "A",
    "roleClass": "Assassino · Explosão",
    "damageType": "Físico",
    "difficulty": "Difícil",
    "winRate": 50.4,
    "pickRate": 5,
    "banRate": 1.7,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Rengar.png",
    "emblemType": "axe",
    "accentFrom": "#581C1C",
    "accentTo": "#F59E0B",
    "summary": "Rengar (O Acossador da Alcateia) atua como assassino físico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como assassino · explosão nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_dinamismo",
    "enchantment": "enc_protobelt",
    "coreItems": [
      "lamina_youmuu",
      "a_coletora",
      "gume_infinito",
      "lembranca_dominik",
      "sedenta_sangue"
    ],
    "situationalItems": [
      {
        "itemId": "limiar_noite",
        "reason": "Bloqueia o primeiro CC ao saltar do arbusto."
      },
      {
        "itemId": "lamina_youmuu",
        "reason": "Mais velocidade para caçar alvos isolados."
      },
      {
        "itemId": "presa_serpente",
        "reason": "Corta escudos de encantadores."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "impacto_repentino",
        "globos_oculares",
        "golpe_misericordia"
      ],
      "secondary": "cacador_incansavel"
    },
    "skills": [
      {
        "key": "1",
        "name": "Selvageria",
        "priority": 1,
        "description": "O próximo Ataque de Rengar desfere uma punhalada brutal que causa dano adicional. Efeito de Ferocidade: causa dano aumentado e concede Velocidade de Ataque."
      },
      {
        "key": "2",
        "name": "Rugido de Batalha",
        "priority": 2,
        "description": "Rengar solta um rugido de batalha, causando dano aos inimigos e curando parte do dano que ele tenha recebido recentemente. Efeito de Ferocidade: quebra efeitos de Controle de Grupo."
      },
      {
        "key": "3",
        "name": "Boleadeiras",
        "priority": 3,
        "description": "Rengar arremessa sua boleadeira, reduzindo a velocidade do primeiro alvo atingido por um curto período. Efeito de Ferocidade: enraíza o alvo."
      },
      {
        "key": "R",
        "name": "Furor da Caçada",
        "priority": 0,
        "description": "Rengar ativa seus instintos predatórios, ficando Camuflado e revelando o campeão inimigo mais próximo a ele em um amplo raio ao seu redor. Durante o Furor da Caçada, Rengar recebe Velocidade de Movimento e pode saltar no inimigo perseguido para reduzir sua armadura, mesmo sem estar no arbusto."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Rammus",
          "championId": "rammus",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Rengar tem ferramentas melhores para controlar o ritmo das trocas contra Rammus.",
          "tip": "Aproveite os primeiros níveis para pressionar Rammus e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Skarner",
          "championId": "skarner",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Rengar tem ferramentas melhores para controlar o ritmo das trocas contra Skarner.",
          "tip": "Aproveite os primeiros níveis para pressionar Skarner e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Viego",
          "championId": "viego",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Rengar tem ferramentas melhores para controlar o ritmo das trocas contra Viego.",
          "tip": "Aproveite os primeiros níveis para pressionar Viego e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Rek'Sai",
          "championId": "rek_sai",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Rek'Sai costuma punir erros de posicionamento e vence trocas prolongadas contra Rengar.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Talon",
          "championId": "talon",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Talon costuma punir erros de posicionamento e vence trocas prolongadas contra Rengar.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Fiddlesticks",
          "championId": "fiddlesticks",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Fiddlesticks costuma punir erros de posicionamento e vence trocas prolongadas contra Rengar.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ezreal",
      "Leona",
      "Mel",
      "Orianna"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Selvageria e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Furor da Caçada no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "riven",
    "name": "Riven",
    "title": "A Exilada",
    "lane": "barao",
    "secondaryLane": "selva",
    "tier": "A",
    "roleClass": "Lutador · Combos",
    "damageType": "Físico",
    "difficulty": "Difícil",
    "winRate": 50.1,
    "pickRate": 4.5,
    "banRate": 1.8,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Riven.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Riven (A Exilada) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · combos nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "eclipse",
      "ceu_dividido",
      "cutelo_negro",
      "danca_morte",
      "sinal_sterak"
    ],
    "situationalItems": [
      {
        "itemId": "anjo_guardiao",
        "reason": "Ideal para entrar na backline nas lutas finais."
      },
      {
        "itemId": "serracao_serylda",
        "reason": "Penetração pesada contra armadura."
      },
      {
        "itemId": "mandibula_malmortius",
        "reason": "Escudo mágico para duelar contra magos."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "impacto_repentino",
        "lenda_aceleracao",
        "ate_morte"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Asas Quebradas",
        "priority": 1,
        "description": "Riven faz uma série rápida de acertos. Esta habilidade pode ser reativada três vezes em um curto período de tempo. O terceiro golpe empurra para trás os inimigos próximos."
      },
      {
        "key": "2",
        "name": "Explosão de Ki",
        "priority": 2,
        "description": "Riven emite uma Explosão de Ki, causando dano e atordoamento a inimigos próximos."
      },
      {
        "key": "3",
        "name": "Valentia",
        "priority": 3,
        "description": "Riven avança uma curta distância e bloqueia o dano recebido."
      },
      {
        "key": "R",
        "name": "Lâmina do Exílio",
        "priority": 0,
        "description": "Riven fortalece sua arma de recordação com energia, recebendo Dano de Ataque e alcance. Durante este período, ela também pode usar Golpe de Vento, um poderoso ataque à distância, uma vez."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Olaf",
          "championId": "olaf",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Riven tem ferramentas melhores para controlar o ritmo das trocas contra Olaf.",
          "tip": "Aproveite os primeiros níveis para pressionar Olaf e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Renekton",
          "championId": "renekton",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Riven tem ferramentas melhores para controlar o ritmo das trocas contra Renekton.",
          "tip": "Aproveite os primeiros níveis para pressionar Renekton e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Shen",
          "championId": "shen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Riven tem ferramentas melhores para controlar o ritmo das trocas contra Shen.",
          "tip": "Aproveite os primeiros níveis para pressionar Shen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Ornn",
          "championId": "ornn",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Ornn costuma punir erros de posicionamento e vence trocas prolongadas contra Riven.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Gnar",
          "championId": "gnar",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Gnar costuma punir erros de posicionamento e vence trocas prolongadas contra Riven.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Urgot",
          "championId": "urgot",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Urgot costuma punir erros de posicionamento e vence trocas prolongadas contra Riven.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Hwei",
      "Leona",
      "Mel",
      "Orianna"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Asas Quebradas e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Lâmina do Exílio no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "rumble",
    "name": "Rumble",
    "title": "A Ameaça Mecânica",
    "lane": "barao",
    "secondaryLane": "selva",
    "tier": "A",
    "roleClass": "Lutador Mágico · Área",
    "damageType": "Mágico",
    "difficulty": "Difícil",
    "winRate": 50,
    "pickRate": 4,
    "banRate": 1.4,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Rumble.png",
    "emblemType": "mace",
    "accentFrom": "#0F3D3E",
    "accentTo": "#14B8A6",
    "summary": "Rumble (A Ameaça Mecânica) atua como lutador mágico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador mágico · área nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "liandry",
      "criafendas",
      "orbe_infinito",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Fica intocável queimando todos com o Q ligado."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura fácil no Equalizador (R)."
      },
      {
        "itemId": "cetro_rylai",
        "reason": "Mantém inimigos presos dentro do Ultimate."
      }
    ],
    "runes": {
      "keystone": "impeto_gradual",
      "primary": [
        "golpe_baixo",
        "tempestade_crescente",
        "transcendencia"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Cospe-Fogo",
        "priority": 1,
        "description": "Rumble incinera os inimigos à sua frente, causando Dano Mágico em área de cone por 3 segundos. O dano aumenta enquanto ele estiver na Zona de Perigo."
      },
      {
        "key": "2",
        "name": "Escudo de Sucata",
        "priority": 2,
        "description": "Rumble puxa um escudo que o protege de dano e lhe concede um rápido aumento de velocidade. Enquanto estiver na Zona de Perigo, a Resistência do Escudo e a velocidade adicional aumentam."
      },
      {
        "key": "3",
        "name": "Arpão Elétrico",
        "priority": 3,
        "description": "Rumble lança um arpão, eletrocutando o alvo com Dano Mágico, causando Lentidão e reduzindo a Resistência Mágica dele. Ele pode carregar 2 arpões por vez. O dano e o percentual de Lentidão aumentarão dentro da Zona de Perigo."
      },
      {
        "key": "R",
        "name": "O Equalizador",
        "priority": 0,
        "description": "Rumble dispara um grupo de mísseis, criando uma parede de fogo que causa dano e Lentidão a inimigos."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Olaf",
          "championId": "olaf",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Rumble tem ferramentas melhores para controlar o ritmo das trocas contra Olaf.",
          "tip": "Aproveite os primeiros níveis para pressionar Olaf e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Renekton",
          "championId": "renekton",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Rumble tem ferramentas melhores para controlar o ritmo das trocas contra Renekton.",
          "tip": "Aproveite os primeiros níveis para pressionar Renekton e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Shen",
          "championId": "shen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Rumble tem ferramentas melhores para controlar o ritmo das trocas contra Shen.",
          "tip": "Aproveite os primeiros níveis para pressionar Shen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Ornn",
          "championId": "ornn",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Ornn costuma punir erros de posicionamento e vence trocas prolongadas contra Rumble.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Gragas",
          "championId": "gragas",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Gragas costuma punir erros de posicionamento e vence trocas prolongadas contra Rumble.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Urgot",
          "championId": "urgot",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Urgot costuma punir erros de posicionamento e vence trocas prolongadas contra Rumble.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Lee Sin",
      "Lissandra",
      "Nidalee",
      "Rek'Sai"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Cospe-Fogo e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use O Equalizador no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "ryze",
    "name": "Ryze",
    "title": "O Mago Rúnico",
    "lane": "meio",
    "tier": "S",
    "roleClass": "Mago de Batalha · Mana",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 52.3,
    "pickRate": 10.8,
    "banRate": 8.7,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ryze.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Ryze (O Mago Rúnico) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago de batalha · mana nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "fantasma"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "bastao_eras",
      "cajado_arcanjo",
      "rabadon",
      "cajado_vazio",
      "criafendas"
    ],
    "situationalItems": [
      {
        "itemId": "impulso_cosmico",
        "reason": "Aceleração e velocidade para caitar sem parar."
      },
      {
        "itemId": "coracao_congelado",
        "reason": "Converte mana em dano e te deixa muito tanque."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Permite ultar fora de perigo com segurança."
      }
    ],
    "runes": {
      "keystone": "impeto_gradual",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "tempestade_crescente"
      ],
      "secondary": "manto_nimbus"
    },
    "skills": [
      {
        "key": "1",
        "name": "Sobrecarregar",
        "priority": 1,
        "description": "Passivamente, as outras habilidades básicas de Ryze redefinem o Tempo de Recarga de Sobrecarregar e carregam uma runa. Quando Ryze conjura Sobrecarregar com 2 runas carregadas, ele recebe um breve surto de Velocidade de Movimento. Ao conjurar, Ryze arremessa uma carga de energia pura em linha reta, causando dano ao primeiro inimigo atingido. Se o alvo estiver afetado por Fluxo, Sobrecarregar causa dano adicional e rebate para inimigos próximos atingidos por Fluxo."
      },
      {
        "key": "2",
        "name": "Prisão de Runa",
        "priority": 2,
        "description": "Ryze prende um alvo em uma prisão de runas, causando dano e reduzindo sua Velocidade de Movimento. Se o alvo estiver afetado por Fluxo, ele é enraizado."
      },
      {
        "key": "3",
        "name": "Fluxo de Feitiço",
        "priority": 3,
        "description": "Ryze lança um orbe de puro poder mágico que causa dano a um inimigo e um efeito negativo em todos os inimigos próximos. As habilidades de Ryze têm efeitos adicionais contra a unidade afetada."
      },
      {
        "key": "R",
        "name": "Portal de Reinos",
        "priority": 0,
        "description": "Passivamente, Sobrecarregar causa ainda mais dano contra alvos afetados por Fluxo. Ao conjurar, Ryze cria um portal para um local próximo. Após alguns segundos, aliados próximos ao portal são teleportados ao local alvo."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Akshan",
          "championId": "akshan",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Ryze tem ferramentas melhores para controlar o ritmo das trocas contra Akshan.",
          "tip": "Aproveite os primeiros níveis para pressionar Akshan e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Brand",
          "championId": "brand",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Ryze tem ferramentas melhores para controlar o ritmo das trocas contra Brand.",
          "tip": "Aproveite os primeiros níveis para pressionar Brand e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Fizz",
          "championId": "fizz",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Ryze tem ferramentas melhores para controlar o ritmo das trocas contra Fizz.",
          "tip": "Aproveite os primeiros níveis para pressionar Fizz e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Aurelion Sol",
          "championId": "aurelion_sol",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Aurelion Sol costuma punir erros de posicionamento e vence trocas prolongadas contra Ryze.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Yone",
          "championId": "yone",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Yone costuma punir erros de posicionamento e vence trocas prolongadas contra Ryze.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Kassadin",
          "championId": "kassadin",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Kassadin costuma punir erros de posicionamento e vence trocas prolongadas contra Ryze.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ezreal",
      "Leona",
      "Nidalee",
      "Shen"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Sobrecarregar e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Portal de Reinos no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "samira",
    "name": "Samira",
    "title": "A Rosa do Deserto",
    "lane": "dragao",
    "tier": "S",
    "roleClass": "Atirador · Combo / Ult",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 52.9,
    "pickRate": 12.9,
    "banRate": 12.2,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Samira.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Samira (A Rosa do Deserto) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · combo / ult nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "a_coletora",
      "gume_infinito",
      "sedenta_sangue",
      "lembrete_mortal",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "arco_escudo_imortal",
        "reason": "Ótimo contra explosão quando entrar com o R."
      },
      {
        "itemId": "danca_morte",
        "reason": "Sobrevive aos resets dentro do time inimigo."
      },
      {
        "itemId": "lembranca_dominik",
        "reason": "Contra tanques sem cura."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "triunfo",
        "lenda_linhagem",
        "ate_morte"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Talento Natural",
        "priority": 1,
        "description": "Samira dispara um projétil ou golpeia com a espada, causando dano. Se a habilidade for conjurada durante Ímpeto Indomável, ela atinge todos os inimigos no caminho."
      },
      {
        "key": "2",
        "name": "Voragem Afiada",
        "priority": 2,
        "description": "Samira gira a espada ao seu redor, causando dano e destruindo projéteis inimigos."
      },
      {
        "key": "3",
        "name": "Ímpeto Indomável",
        "priority": 3,
        "description": "Samira avança e atravessa um inimigo (incluindo estruturas), cortando os inimigos atravessados e recebendo Velocidade de Ataque. Abater um Campeão inimigo reinicia o Tempo de Recarga da habilidade."
      },
      {
        "key": "R",
        "name": "Gatilho Infernal",
        "priority": 0,
        "description": "Samira dispara uma saraivada de tiros, atingindo todos os inimigos ao redor dela."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Zeri",
          "championId": "zeri",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Samira tem ferramentas melhores para controlar o ritmo das trocas contra Zeri.",
          "tip": "Aproveite os primeiros níveis para pressionar Zeri e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Corki",
          "championId": "corki",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Samira tem ferramentas melhores para controlar o ritmo das trocas contra Corki.",
          "tip": "Aproveite os primeiros níveis para pressionar Corki e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Jhin",
          "championId": "jhin",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Samira tem ferramentas melhores para controlar o ritmo das trocas contra Jhin.",
          "tip": "Aproveite os primeiros níveis para pressionar Jhin e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Ashe",
          "championId": "ashe",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Ashe costuma punir erros de posicionamento e vence trocas prolongadas contra Samira.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Smolder",
          "championId": "smolder",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Smolder costuma punir erros de posicionamento e vence trocas prolongadas contra Samira.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lucian",
          "championId": "lucian",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Lucian costuma punir erros de posicionamento e vence trocas prolongadas contra Samira.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mordekaiser",
      "Orianna",
      "Shen",
      "Sylas"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Talento Natural e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Gatilho Infernal no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "senna",
    "name": "Senna",
    "title": "A Redentora",
    "lane": "suporte",
    "secondaryLane": "dragao",
    "tier": "A",
    "roleClass": "Suporte · Atirador",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 51.2,
    "pickRate": 7.5,
    "banRate": 3.6,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Senna.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Senna (A Redentora) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como suporte · atirador nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "botas_rapidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "cutelo_negro",
      "canhao_fumegante",
      "lembrete_mortal",
      "gume_infinito",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "glaive_umbrial",
        "reason": "Controle de visão excelente para suporte."
      },
      {
        "itemId": "presa_serpente",
        "reason": "Ótimo contra times cheios de escudos."
      },
      {
        "itemId": "serracao_serylda",
        "reason": "Lentidão fácil de longa distância."
      }
    ],
    "runes": {
      "keystone": "agilidade_pes",
      "primary": [
        "faixa_mana",
        "lenda_aceleracao",
        "tempestade_crescente"
      ],
      "secondary": "golpe_misericordia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Escuridão Perfurante",
        "priority": 1,
        "description": "Dos canos gêmeos de seu Canhão Relicário, Senna dispara um raio unificado de luz e sombra através do alvo, curando aliados e causando dano a inimigos."
      },
      {
        "key": "2",
        "name": "Abraço Final",
        "priority": 2,
        "description": "Senna dispara uma onda de Névoa Negra. Se atingir um inimigo, ela o aprisiona ferozmente, enraizando o alvo e tudo que estiver ao redor dele após um curto intervalo."
      },
      {
        "key": "3",
        "name": "Maldição da Névoa Negra",
        "priority": 3,
        "description": "Senna reúne a Névoa que ela armazenou em sua arma e a transforma em uma tempestade ao seu redor, abraçando a escuridão e se tornando um espectro. Os aliados que entram na área são camuflados e também tomam a forma de espectros enquanto a Névoa os envolve. Espectros têm sua Velocidade de Movimento aumentada, são inalvejáveis e escondem a própria identidade."
      },
      {
        "key": "R",
        "name": "Sombra da Alvorada",
        "priority": 0,
        "description": "Senna invoca as pedras relicárias dos Sentinelas caídos, dividindo seu canhão relicário em uma miríade de luz e sombra. Ela, então, dispara um raio global que concede escudo a aliados, enquanto causa dano aos inimigos atingidos no centro."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Janna",
          "championId": "janna",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Senna tem ferramentas melhores para controlar o ritmo das trocas contra Janna.",
          "tip": "Aproveite os primeiros níveis para pressionar Janna e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Lulu",
          "championId": "lulu",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Senna tem ferramentas melhores para controlar o ritmo das trocas contra Lulu.",
          "tip": "Aproveite os primeiros níveis para pressionar Lulu e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Nami",
          "championId": "nami",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Senna tem ferramentas melhores para controlar o ritmo das trocas contra Nami.",
          "tip": "Aproveite os primeiros níveis para pressionar Nami e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Karma",
          "championId": "karma",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Karma costuma punir erros de posicionamento e vence trocas prolongadas contra Senna.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Rell",
          "championId": "rell",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Rell costuma punir erros de posicionamento e vence trocas prolongadas contra Senna.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Seraphine",
          "championId": "seraphine",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Seraphine costuma punir erros de posicionamento e vence trocas prolongadas contra Senna.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Orianna",
      "Shen",
      "Smolder",
      "Yunara"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Escuridão Perfurante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Sombra da Alvorada no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "seraphine",
    "name": "Seraphine",
    "title": "A Cantora Sonhadora",
    "lane": "suporte",
    "secondaryLane": "meio",
    "tier": "A",
    "roleClass": "Suporte · Controle / Escudo",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 50.8,
    "pickRate": 6.4,
    "banRate": 3.2,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Seraphine.png",
    "emblemType": "wand",
    "accentFrom": "#3B1D7A",
    "accentTo": "#C084FC",
    "summary": "Seraphine (A Cantora Sonhadora) atua como encantador · proteção no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como suporte · controle / escudo nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "exaustao"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_medalhao",
    "coreItems": [
      "eco_harmonico",
      "cajado_agua_fluida",
      "mandato_imperial",
      "redencao",
      "cetro_rylai"
    ],
    "situationalItems": [
      {
        "itemId": "turibulo_ardente",
        "reason": "Forte se tiver 2+ atacantes rápidos no time."
      },
      {
        "itemId": "bencao_mikael",
        "reason": "Salva aliados de CC."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura em área fácil."
      }
    ],
    "runes": {
      "keystone": "aery",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "revitalizar"
      ],
      "secondary": "fonte_vida"
    },
    "skills": [
      {
        "key": "1",
        "name": "Nota Aguda",
        "priority": 1,
        "description": "Seraphine causa dano em uma área."
      },
      {
        "key": "2",
        "name": "Som Envolvente",
        "priority": 2,
        "description": "Seraphine concede Escudo e Aceleração aos aliados próximos. Caso ela já esteja protegida por um Escudo, também Curará os aliados próximos."
      },
      {
        "key": "3",
        "name": "Ritmo Contagiante",
        "priority": 3,
        "description": "Seraphine causa dano e debilita o movimento dos inimigos em linha reta."
      },
      {
        "key": "R",
        "name": "Bis",
        "priority": 0,
        "description": "Seraphine causa dano e Encanta os inimigos atingidos, ampliando o alcance a cada Campeão aliado ou inimigo atingido."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Pyke",
          "championId": "pyke",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Seraphine tem ferramentas melhores para controlar o ritmo das trocas contra Pyke.",
          "tip": "Aproveite os primeiros níveis para pressionar Pyke e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Senna",
          "championId": "senna",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Seraphine tem ferramentas melhores para controlar o ritmo das trocas contra Senna.",
          "tip": "Aproveite os primeiros níveis para pressionar Senna e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Thresh",
          "championId": "thresh",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Seraphine tem ferramentas melhores para controlar o ritmo das trocas contra Thresh.",
          "tip": "Aproveite os primeiros níveis para pressionar Thresh e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Rakan",
          "championId": "rakan",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Rakan costuma punir erros de posicionamento e vence trocas prolongadas contra Seraphine.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Rell",
          "championId": "rell",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Rell costuma punir erros de posicionamento e vence trocas prolongadas contra Seraphine.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Bardo",
          "championId": "bardo",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Bardo costuma punir erros de posicionamento e vence trocas prolongadas contra Seraphine.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Yunara",
      "Ezreal",
      "Lee Sin",
      "Mel"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Nota Aguda e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Bis no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "sett",
    "name": "Sett",
    "title": "O Chefe",
    "lane": "barao",
    "secondaryLane": "suporte",
    "tier": "S",
    "roleClass": "Colosso · Linha de Frente",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 51.9,
    "pickRate": 9.4,
    "banRate": 8.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Sett.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Sett (O Chefe) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como colosso · linha de frente nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "coracao_aco",
      "hidra_titanica",
      "sinal_sterak",
      "ceu_dividido",
      "sangue_senhor"
    ],
    "situationalItems": [
      {
        "itemId": "forca_natureza",
        "reason": "Velocidade e RM contra dano mágico."
      },
      {
        "itemId": "armadura_espinhos",
        "reason": "Corta-cura essencial contra ADCs."
      },
      {
        "itemId": "armadura_warmog",
        "reason": "Mais vida bruta para explodir com o W."
      }
    ],
    "runes": {
      "keystone": "aperto_mortos",
      "primary": [
        "demolir",
        "ventos_revigorantes",
        "crescimento_excessivo"
      ],
      "secondary": "ate_morte"
    },
    "skills": [
      {
        "key": "1",
        "name": "Pancadaria",
        "priority": 1,
        "description": "Os próximos dois ataques de Sett causam dano adicional com base na Vida máxima do alvo. Ele também recebe Velocidade de Movimento enquanto se move em direção a Campeões inimigos."
      },
      {
        "key": "2",
        "name": "Casca-Grossa",
        "priority": 2,
        "description": "O dano que Sett sofre é armazenado passivamente como Ousadia. Ao conjurar a habilidade, Sett consome toda a Ousadia armazenada em troca de um escudo e desfere um soco em uma área, causando Dano Verdadeiro no centro e Dano Físico nas laterais."
      },
      {
        "key": "3",
        "name": "Quebra-Crânio",
        "priority": 3,
        "description": "Sett puxa todos os inimigos de cada lado seu, causando dano e atordoando. Caso haja inimigos somente de um lado, eles sofrem redução de velocidade em vez de atordoamento."
      },
      {
        "key": "R",
        "name": "Hora do Show",
        "priority": 0,
        "description": "Sett carrega um Campeão inimigo pelos ares e o arremessa no chão, causando dano e redução de velocidade a todos os inimigos que estiverem próximos ao local de aterrissagem."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Nasus",
          "championId": "nasus",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Sett tem ferramentas melhores para controlar o ritmo das trocas contra Nasus.",
          "tip": "Aproveite os primeiros níveis para pressionar Nasus e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Poppy",
          "championId": "poppy",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Sett tem ferramentas melhores para controlar o ritmo das trocas contra Poppy.",
          "tip": "Aproveite os primeiros níveis para pressionar Poppy e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Rumble",
          "championId": "rumble",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Sett tem ferramentas melhores para controlar o ritmo das trocas contra Rumble.",
          "tip": "Aproveite os primeiros níveis para pressionar Rumble e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Olaf",
          "championId": "olaf",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Olaf costuma punir erros de posicionamento e vence trocas prolongadas contra Sett.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Kayle",
          "championId": "kayle",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Kayle costuma punir erros de posicionamento e vence trocas prolongadas contra Sett.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Tryndamere",
          "championId": "tryndamere",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Tryndamere costuma punir erros de posicionamento e vence trocas prolongadas contra Sett.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Braum",
      "Hwei",
      "Leona",
      "Mel"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Pancadaria e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Hora do Show no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "shen",
    "name": "Shen",
    "title": "O Olho do Crepúsculo",
    "lane": "barao",
    "secondaryLane": "suporte",
    "tier": "S+",
    "roleClass": "Tanque · Global",
    "damageType": "Misto",
    "difficulty": "Fácil",
    "winRate": 52.6,
    "pickRate": 10.4,
    "banRate": 13.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Shen.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Shen (O Olho do Crepúsculo) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · global nas lutas de objetivo",
      "Build otimizada com foco em dano misto e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "egide_fogo",
      "hidra_titanica",
      "armadura_espinhos",
      "forca_natureza",
      "armadura_warmog"
    ],
    "situationalItems": [
      {
        "itemId": "jak_sho",
        "reason": "Sobrevive após ultar na linha de frente."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Ótimo contra atiradores críticos."
      },
      {
        "itemId": "semelhança_espiritual",
        "reason": "Escudos maiores na passiva."
      }
    ],
    "runes": {
      "keystone": "aperto_mortos",
      "primary": [
        "demolir",
        "ventos_revigorantes",
        "crescimento_excessivo"
      ],
      "secondary": "transcendencia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Ataque Crepúsculo",
        "priority": 1,
        "description": "Shen chama sua espada espiritual para atacar com ela, causando dano com base na Vida máxima do alvo. Os ataques são fortalecidos drasticamente caso ela colida com um Campeão inimigo. Todos os Campeões com quem ela colide têm a velocidade reduzida enquanto fogem de Shen."
      },
      {
        "key": "2",
        "name": "Refúgio Espiritual",
        "priority": 2,
        "description": "Ataques que atingiriam Shen ou seus aliados próximos à sua espada espiritual são bloqueados."
      },
      {
        "key": "3",
        "name": "Corrida das Sombras",
        "priority": 3,
        "description": "Shen avança em uma direção, provocando inimigos em seu trajeto."
      },
      {
        "key": "R",
        "name": "Manter a União",
        "priority": 0,
        "description": "Shen protege o Campeão-alvo aliado do dano recebido e, em seguida, teleporta-se para seu local."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Ambessa",
          "championId": "ambessa",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Shen tem ferramentas melhores para controlar o ritmo das trocas contra Ambessa.",
          "tip": "Aproveite os primeiros níveis para pressionar Ambessa e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Darius",
          "championId": "darius",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Shen tem ferramentas melhores para controlar o ritmo das trocas contra Darius.",
          "tip": "Aproveite os primeiros níveis para pressionar Darius e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Garen",
          "championId": "garen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Shen tem ferramentas melhores para controlar o ritmo das trocas contra Garen.",
          "tip": "Aproveite os primeiros níveis para pressionar Garen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Camille",
          "championId": "camille",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Camille costuma punir erros de posicionamento e vence trocas prolongadas contra Shen.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Ornn",
          "championId": "ornn",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Ornn costuma punir erros de posicionamento e vence trocas prolongadas contra Shen.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Jayce",
          "championId": "jayce",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Jayce costuma punir erros de posicionamento e vence trocas prolongadas contra Shen.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shyvana",
      "Sylas",
      "Braum",
      "Hwei"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Ataque Crepúsculo e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Manter a União no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "shyvana",
    "name": "Shyvana",
    "title": "A Meio-Dragão",
    "lane": "selva",
    "secondaryLane": "barao",
    "tier": "S+",
    "roleClass": "Lutador · Dragão",
    "damageType": "Misto",
    "difficulty": "Fácil",
    "winRate": 52.6,
    "pickRate": 19.3,
    "banRate": 12.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Shyvana.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Shyvana (A Meio-Dragão) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · dragão nas lutas de objetivo",
      "Build otimizada com foco em dano misto e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "forca_trindade",
      "espada_rei_destruido",
      "hidra_titanica",
      "sinal_sterak",
      "jak_sho"
    ],
    "situationalItems": [
      {
        "itemId": "dente_nashor",
        "reason": "Para jogar com estilo híbrido/AP explosivo."
      },
      {
        "itemId": "couraca_defunto",
        "reason": "Velocidade para chegar no time inimigo."
      },
      {
        "itemId": "forca_natureza",
        "reason": "RM contra dano mágico contínuo."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "crescimento_excessivo"
    },
    "skills": [
      {
        "key": "1",
        "name": "Golpe de Brasas",
        "priority": 1,
        "description": "O próximo ataque de Shyvana atinge tanto o alvo quanto a área ao redor. A Habilidade pode ser reconjurada. Quando assume a Forma de Dragão, ela ganha uma reconjuração adicional, causando muito dano a um único alvo."
      },
      {
        "key": "2",
        "name": "Égide Infernal",
        "priority": 2,
        "description": "Shyvana recebe Escudo e Velocidade de Movimento. Depois de um curto intervalo, a área ao redor dela detona. Durante a Forma de Dragão, a explosão a curará se atingir um Campeão inimigo."
      },
      {
        "key": "3",
        "name": "Explosão Incandescente",
        "priority": 3,
        "description": "Shyvana lança uma bola de fogo que explode ao atingir um alvo grande, causando Lentidão. Na Forma de Dragão, ela atravessa e explode ao atingir inimigos grandes, deixando um rastro de fogo por onde passa."
      },
      {
        "key": "R",
        "name": "Descida do Dragão",
        "priority": 0,
        "description": "Shyvana se transforma em um Dragão e avança, fazendo os inimigos no caminho fugirem. Durante a Forma de Dragão, ela fica maior e suas habilidades básicas são fortalecidas."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Skarner",
          "championId": "skarner",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Shyvana tem ferramentas melhores para controlar o ritmo das trocas contra Skarner.",
          "tip": "Aproveite os primeiros níveis para pressionar Skarner e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Viego",
          "championId": "viego",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Shyvana tem ferramentas melhores para controlar o ritmo das trocas contra Viego.",
          "tip": "Aproveite os primeiros níveis para pressionar Viego e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Amumu",
          "championId": "amumu",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Shyvana tem ferramentas melhores para controlar o ritmo das trocas contra Amumu.",
          "tip": "Aproveite os primeiros níveis para pressionar Amumu e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Talon",
          "championId": "talon",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Talon costuma punir erros de posicionamento e vence trocas prolongadas contra Shyvana.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Kha'Zix",
          "championId": "kha_zix",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Kha'Zix costuma punir erros de posicionamento e vence trocas prolongadas contra Shyvana.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Jarvan IV",
          "championId": "jarvan_iv",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Jarvan IV costuma punir erros de posicionamento e vence trocas prolongadas contra Shyvana.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Orianna",
      "Smolder",
      "Yunara",
      "Braum"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Golpe de Brasas e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Descida do Dragão no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "singed",
    "name": "Singed",
    "title": "O Químico Louco",
    "lane": "barao",
    "tier": "B",
    "roleClass": "Tanque Mágico · Disruptor",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 49.2,
    "pickRate": 3.5,
    "banRate": 3.3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Singed.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Singed (O Químico Louco) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque mágico · disruptor nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "fantasma"
    ],
    "boots": "botas_rapidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "cetro_rylai",
      "liandry",
      "jak_sho",
      "couraca_defunto",
      "forca_natureza"
    ],
    "situationalItems": [
      {
        "itemId": "criafendas",
        "reason": "Sustain forte se estiver na frente do jogo."
      },
      {
        "itemId": "armadura_espinhos",
        "reason": "Corta-cura contra curandeiros e ADCs."
      },
      {
        "itemId": "armadura_warmog",
        "reason": "Mais pressão para proxy e lutas longas."
      }
    ],
    "runes": {
      "keystone": "impeto_gradual",
      "primary": [
        "celeridade",
        "manto_nimbus",
        "crescimento_excessivo"
      ],
      "secondary": "triunfo"
    },
    "skills": [
      {
        "key": "1",
        "name": "Rastro de Veneno",
        "priority": 1,
        "description": "Deixa um rastro de veneno atrás de Singed, causando dano aos inimigos que passam por este caminho."
      },
      {
        "key": "2",
        "name": "Mega Adesivo",
        "priority": 2,
        "description": "Joga um frasco de Mega Adesivo no chão, reduzindo a velocidade e prendendo os inimigos que pisam nele."
      },
      {
        "key": "3",
        "name": "Lançar",
        "priority": 3,
        "description": "Causa dano ao inimigo alvo e o arremessa pelo ar para trás de Singed. Se o alvo que Singed arremessar aterrissar em seu Mega Adesivo, ele ficará enraizado."
      },
      {
        "key": "R",
        "name": "Poção da Insanidade",
        "priority": 0,
        "description": "Singed bebe uma mistura de compostos químicos potentes que concede a ele atributos de combate aumentados e faz com que o Rastro de Veneno aplique Feridas Dolorosas."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Garen",
          "championId": "garen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Singed tem ferramentas melhores para controlar o ritmo das trocas contra Garen.",
          "tip": "Aproveite os primeiros níveis para pressionar Garen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Gwen",
          "championId": "gwen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Singed tem ferramentas melhores para controlar o ritmo das trocas contra Gwen.",
          "tip": "Aproveite os primeiros níveis para pressionar Gwen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kayle",
          "championId": "kayle",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Singed tem ferramentas melhores para controlar o ritmo das trocas contra Kayle.",
          "tip": "Aproveite os primeiros níveis para pressionar Kayle e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Gnar",
          "championId": "gnar",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Gnar costuma punir erros de posicionamento e vence trocas prolongadas contra Singed.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Renekton",
          "championId": "renekton",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Renekton costuma punir erros de posicionamento e vence trocas prolongadas contra Singed.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Mordekaiser",
          "championId": "mordekaiser",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Mordekaiser costuma punir erros de posicionamento e vence trocas prolongadas contra Singed.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Leona",
      "Mel",
      "Orianna",
      "Shyvana"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Rastro de Veneno e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Poção da Insanidade no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "sion",
    "name": "Sion",
    "title": "O Colosso Morto-Vivo",
    "lane": "barao",
    "secondaryLane": "suporte",
    "tier": "A",
    "roleClass": "Tanque · Split-push",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 50.4,
    "pickRate": 5.2,
    "banRate": 2.3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Sion.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Sion (O Colosso Morto-Vivo) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · split-push nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "coracao_aco",
      "egide_fogo",
      "hidra_titanica",
      "armadura_warmog",
      "jak_sho"
    ],
    "situationalItems": [
      {
        "itemId": "armadura_espinhos",
        "reason": "Corta-cura contra duelistas de sustain."
      },
      {
        "itemId": "quebracascos",
        "reason": "Derruba torres em segundos."
      },
      {
        "itemId": "forca_natureza",
        "reason": "RM contra dano mágico contínuo."
      }
    ],
    "runes": {
      "keystone": "aperto_mortos",
      "primary": [
        "demolir",
        "ventos_revigorantes",
        "crescimento_excessivo"
      ],
      "secondary": "inabalavel"
    },
    "skills": [
      {
        "key": "1",
        "name": "Golpe Demolidor",
        "priority": 1,
        "description": "Sion carrega um poderoso golpe em uma área à sua frente que causará dano a inimigos quando lançado. Caso carregue por tempo suficiente, também arremessará ao ar e atordoará os inimigos atingidos."
      },
      {
        "key": "2",
        "name": "Fornalha da Alma",
        "priority": 2,
        "description": "Sion se protege e pode reativar após 3 segundos para causar Dano Mágico a inimigos próximos. Quando Sion abate inimigos, ele recebe Vida máxima passivamente."
      },
      {
        "key": "3",
        "name": "Urro do Assassino",
        "priority": 3,
        "description": "Sion dispara uma onda de choque de curto alcance que causa dano e reduz a velocidade e Armadura do primeiro inimigo atingido. Se ela atingir uma tropa ou monstro, o mesmo será arremessado para trás, causando dano e reduzindo a velocidade e Armadura de todos os inimigos que atravessar."
      },
      {
        "key": "R",
        "name": "Investida Incontrolável",
        "priority": 0,
        "description": "Sion avança em linha reta, acelerando ao longo do tempo. Ele pode guiar levemente sua investida com o cursor do mouse na posição. Ao colidir com um inimigo, ele causa dano e o arremessa ao ar com base na distância percorrida."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Jayce",
          "championId": "jayce",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Sion tem ferramentas melhores para controlar o ritmo das trocas contra Jayce.",
          "tip": "Aproveite os primeiros níveis para pressionar Jayce e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "K'Sante",
          "championId": "ksante",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Sion tem ferramentas melhores para controlar o ritmo das trocas contra K'Sante.",
          "tip": "Aproveite os primeiros níveis para pressionar K'Sante e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Mordekaiser",
          "championId": "mordekaiser",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Sion tem ferramentas melhores para controlar o ritmo das trocas contra Mordekaiser.",
          "tip": "Aproveite os primeiros níveis para pressionar Mordekaiser e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Kayle",
          "championId": "kayle",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Kayle costuma punir erros de posicionamento e vence trocas prolongadas contra Sion.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Riven",
          "championId": "riven",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Riven costuma punir erros de posicionamento e vence trocas prolongadas contra Sion.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Renekton",
          "championId": "renekton",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Renekton costuma punir erros de posicionamento e vence trocas prolongadas contra Sion.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Nidalee",
      "Rek'Sai",
      "Smolder",
      "Yunara"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Golpe Demolidor e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Investida Incontrolável no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "sivir",
    "name": "Sivir",
    "title": "A Mestra da Batalha",
    "lane": "dragao",
    "tier": "A",
    "roleClass": "Atirador · Área / Crítico",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 51,
    "pickRate": 6.8,
    "banRate": 3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Sivir.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Sivir (A Mestra da Batalha) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · área / crítico nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "colhedor_essencia",
      "laminas_navori",
      "gume_infinito",
      "dancarino_fantasma",
      "lembrete_mortal"
    ],
    "situationalItems": [
      {
        "itemId": "sedenta_sangue",
        "reason": "Sustentação forte para jogar segura."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Proteção final."
      },
      {
        "itemId": "furacao_runaan",
        "reason": "Limpeza de ondas ainda mais rápida."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "lenda_espontaneidade",
        "golpe_misericordia",
        "faixa_mana"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Lâmina Bumerangue",
        "priority": 1,
        "description": "Sivir arremessa sua lâmina como um bumerangue, causando dano tanto na ida quanto na volta."
      },
      {
        "key": "2",
        "name": "Ricochete",
        "priority": 2,
        "description": "Os próximos ataques básicos de Sivir recebem Velocidade de Ataque adicional e ricocheteiam em alvos próximos, causando dano reduzido enquanto rebatem."
      },
      {
        "key": "3",
        "name": "Escudo de Feitiço",
        "priority": 3,
        "description": "Cria uma barreira mágica que bloqueia a habilidade de um único inimigo lançada em Sivir. Ela recebe Vida e uma explosão de Velocidade de Movimento se uma habilidade for bloqueada."
      },
      {
        "key": "R",
        "name": "Na Caçada",
        "priority": 0,
        "description": "Sivir conduz os aliados até a batalha, concedendo uma explosão de Velocidade de Movimento a eles por um curto período. Além disso, os ataques de Sivir reduzem o Tempo de Recarga das habilidades."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Kai'Sa",
          "championId": "kai_sa",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Sivir tem ferramentas melhores para controlar o ritmo das trocas contra Kai'Sa.",
          "tip": "Aproveite os primeiros níveis para pressionar Kai'Sa e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Lucian",
          "championId": "lucian",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Sivir tem ferramentas melhores para controlar o ritmo das trocas contra Lucian.",
          "tip": "Aproveite os primeiros níveis para pressionar Lucian e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Samira",
          "championId": "samira",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Sivir tem ferramentas melhores para controlar o ritmo das trocas contra Samira.",
          "tip": "Aproveite os primeiros níveis para pressionar Samira e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Kalista",
          "championId": "kalista",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Kalista costuma punir erros de posicionamento e vence trocas prolongadas contra Sivir.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Caitlyn",
          "championId": "caitlyn",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Caitlyn costuma punir erros de posicionamento e vence trocas prolongadas contra Sivir.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Vayne",
          "championId": "vayne",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Vayne costuma punir erros de posicionamento e vence trocas prolongadas contra Sivir.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shen",
      "Sylas",
      "Braum",
      "Lee Sin"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Lâmina Bumerangue e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Na Caçada no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "skarner",
    "name": "Skarner",
    "title": "O Soberano Primordial",
    "lane": "selva",
    "tier": "A",
    "roleClass": "Tanque · Iniciação",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 50.9,
    "pickRate": 6.7,
    "banRate": 3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Skarner.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Skarner (O Soberano Primordial) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · iniciação nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "coracao_aco",
      "egide_fogo",
      "armadura_espinhos",
      "forca_natureza",
      "jak_sho"
    ],
    "situationalItems": [
      {
        "itemId": "manopla_glacinata",
        "reason": "Mais controle após puxar o alvo."
      },
      {
        "itemId": "couraca_defunto",
        "reason": "Velocidade para capturar carregadores."
      },
      {
        "itemId": "armadura_warmog",
        "reason": "Regeneração entre objetivos."
      }
    ],
    "runes": {
      "keystone": "soberano_gelo",
      "primary": [
        "coragem_colosso",
        "perseveranca",
        "crescimento_excessivo"
      ],
      "secondary": "transcendencia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Terra Arrasada/Sublevação",
        "priority": 1,
        "description": "Skarner arranca um pedregulho do chão que fortalece seus Ataques e pode ser arremessado como um projétil poderoso."
      },
      {
        "key": "2",
        "name": "Bastião Sísmico",
        "priority": 2,
        "description": "Skarner recebe um Escudo e cria um terremoto cuja onda de choque causa dano e Lentidão aos inimigos."
      },
      {
        "key": "3",
        "name": "Impacto de Ixtal",
        "priority": 3,
        "description": "Skarner avança e atravessa o terreno. Se colidir com um Campeão ou monstro grande, ele o empurrará contra uma parede próxima para causar dano e atordoá-lo."
      },
      {
        "key": "R",
        "name": "Empalar",
        "priority": 0,
        "description": "As caudas de Skarner atacam e suprimem Campeões inimigos. Após serem suprimidas, as vítimas serão arrastadas por Skarner enquanto ele se movimenta."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Nunu e Willump",
          "championId": "nunu_e_willump",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Skarner tem ferramentas melhores para controlar o ritmo das trocas contra Nunu e Willump.",
          "tip": "Aproveite os primeiros níveis para pressionar Nunu e Willump e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Rengar",
          "championId": "rengar",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Skarner tem ferramentas melhores para controlar o ritmo das trocas contra Rengar.",
          "tip": "Aproveite os primeiros níveis para pressionar Rengar e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vi",
          "championId": "vi",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Skarner tem ferramentas melhores para controlar o ritmo das trocas contra Vi.",
          "tip": "Aproveite os primeiros níveis para pressionar Vi e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Rammus",
          "championId": "rammus",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Rammus costuma punir erros de posicionamento e vence trocas prolongadas contra Skarner.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lillia",
          "championId": "lillia",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Lillia costuma punir erros de posicionamento e vence trocas prolongadas contra Skarner.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Evelynn",
          "championId": "evelynn",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Evelynn costuma punir erros de posicionamento e vence trocas prolongadas contra Skarner.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Leona",
      "Mel",
      "Orianna",
      "Smolder"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Terra Arrasada/Sublevação e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Empalar no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "smolder",
    "name": "Smolder",
    "title": "O Filhote Flamejante",
    "lane": "dragao",
    "secondaryLane": "meio",
    "tier": "S+",
    "roleClass": "Atirador · Escalonamento",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 52.7,
    "pickRate": 10.4,
    "banRate": 28.7,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Smolder.png",
    "emblemType": "gauntlet",
    "accentFrom": "#0C4A6E",
    "accentTo": "#E6B34B",
    "summary": "Smolder (O Filhote Flamejante) atua como atirador de habilidade no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · escalonamento nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "barreira"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "colhedor_essencia",
      "laminas_navori",
      "canhao_fumegante",
      "sedenta_sangue",
      "lembrete_mortal"
    ],
    "situationalItems": [
      {
        "itemId": "forca_trindade",
        "reason": "Ótimo combo de poke se preferir mais vida."
      },
      {
        "itemId": "serracao_serylda",
        "reason": "Lentidão e penetração no fim do jogo."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Proteção essencial após escalar."
      }
    ],
    "runes": {
      "keystone": "agilidade_pes",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "tempestade_crescente"
      ],
      "secondary": "golpe_misericordia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Super-Hálito Flamejante",
        "priority": 1,
        "description": "Smolder cospe fogo em um inimigo. Conforme obtém mais acúmulos, a Habilidade se torna ainda mais poderosa."
      },
      {
        "key": "2",
        "name": "Atchim!",
        "priority": 2,
        "description": "Smolder dá um adorável espirro flamejante que explode ao atingir Campeões inimigos."
      },
      {
        "key": "3",
        "name": "Voa, Voa, Voa",
        "priority": 3,
        "description": "Smolder voa, ignorando os terrenos e bombardeando o inimigo com a Vida mais baixa."
      },
      {
        "key": "R",
        "name": "MANHÊÊÊ!",
        "priority": 0,
        "description": "Smolder chama sua mãe para cuspir fogo das alturas, causando dano adicional e Lentidão aos inimigos no centro das chamas."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Lucian",
          "championId": "lucian",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Smolder tem ferramentas melhores para controlar o ritmo das trocas contra Lucian.",
          "tip": "Aproveite os primeiros níveis para pressionar Lucian e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Samira",
          "championId": "samira",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Smolder tem ferramentas melhores para controlar o ritmo das trocas contra Samira.",
          "tip": "Aproveite os primeiros níveis para pressionar Samira e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Twitch",
          "championId": "twitch",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Smolder tem ferramentas melhores para controlar o ritmo das trocas contra Twitch.",
          "tip": "Aproveite os primeiros níveis para pressionar Twitch e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Miss Fortune",
          "championId": "miss_fortune",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Miss Fortune costuma punir erros de posicionamento e vence trocas prolongadas contra Smolder.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Draven",
          "championId": "draven",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Draven costuma punir erros de posicionamento e vence trocas prolongadas contra Smolder.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Zeri",
          "championId": "zeri",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Zeri costuma punir erros de posicionamento e vence trocas prolongadas contra Smolder.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Hwei",
      "Leona",
      "Mel",
      "Nidalee"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Super-Hálito Flamejante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use MANHÊÊÊ! no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "sona",
    "name": "Sona",
    "title": "A Mestra das Cordas",
    "lane": "suporte",
    "tier": "B",
    "roleClass": "Suporte · Auras / Escala",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 49.5,
    "pickRate": 4,
    "banRate": 3.5,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Sona.png",
    "emblemType": "wand",
    "accentFrom": "#3B1D7A",
    "accentTo": "#C084FC",
    "summary": "Sona (A Mestra das Cordas) atua como encantador · proteção no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como suporte · auras / escala nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "exaustao"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_medalhao",
    "coreItems": [
      "cajado_arcanjo",
      "eco_harmonico",
      "cajado_agua_fluida",
      "turibulo_ardente",
      "nucleo_aurora"
    ],
    "situationalItems": [
      {
        "itemId": "redencao",
        "reason": "Mais cura e escudo em área no fim do jogo."
      },
      {
        "itemId": "bencao_mikael",
        "reason": "Contra controle de grupo pesado."
      },
      {
        "itemId": "hino_belico_shurelya",
        "reason": "Acelera ainda mais a equipe."
      }
    ],
    "runes": {
      "keystone": "aery",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "tempestade_crescente"
      ],
      "secondary": "revitalizar"
    },
    "skills": [
      {
        "key": "1",
        "name": "Hino do Valor",
        "priority": 1,
        "description": "Sona toca o Hino do Valor, conjurando rajadas de som, causando Dano Mágico a dois inimigos próximos, priorizando Campeões e monstros. Sona recebe uma aura temporária que concede dano adicional no próximo ataque de aliados próximos contra inimigos."
      },
      {
        "key": "2",
        "name": "Ária da Perseverança",
        "priority": 2,
        "description": "Sona toca a Ária da Perseverança, conjurando melodias protetoras, curando a si mesma e a um aliado ferido próximo. Sona recebe uma aura temporária que concede um escudo momentâneo a aliados marcados pela área."
      },
      {
        "key": "3",
        "name": "Canção da Celeridade",
        "priority": 3,
        "description": "Sona toca a Canção da Celeridade, concedendo Velocidade de Movimento adicional a aliados próximos. Sona recebe uma aura temporária que concede Velocidade de Movimento adicional a Campeões aliados marcados pela área."
      },
      {
        "key": "R",
        "name": "Crescendo",
        "priority": 0,
        "description": "Sona toca o seu melhor acorde, causando Dano Mágico, atordoando Campeões inimigos e forçando-os a dançar."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Rell",
          "championId": "rell",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Sona tem ferramentas melhores para controlar o ritmo das trocas contra Rell.",
          "tip": "Aproveite os primeiros níveis para pressionar Rell e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Soraka",
          "championId": "soraka",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Sona tem ferramentas melhores para controlar o ritmo das trocas contra Soraka.",
          "tip": "Aproveite os primeiros níveis para pressionar Soraka e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Zilean",
          "championId": "zilean",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Sona tem ferramentas melhores para controlar o ritmo das trocas contra Zilean.",
          "tip": "Aproveite os primeiros níveis para pressionar Zilean e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Senna",
          "championId": "senna",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Senna costuma punir erros de posicionamento e vence trocas prolongadas contra Sona.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Janna",
          "championId": "janna",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Janna costuma punir erros de posicionamento e vence trocas prolongadas contra Sona.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Braum",
          "championId": "braum",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Braum costuma punir erros de posicionamento e vence trocas prolongadas contra Sona.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Sylas",
      "Ambessa",
      "Hwei",
      "Lissandra"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Hino do Valor e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Crescendo no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "soraka",
    "name": "Soraka",
    "title": "A Filha das Estrelas",
    "lane": "suporte",
    "tier": "A",
    "roleClass": "Suporte · Cura Pura",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 50.6,
    "pickRate": 6.1,
    "banRate": 2.5,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Soraka.png",
    "emblemType": "wand",
    "accentFrom": "#3B1D7A",
    "accentTo": "#C084FC",
    "summary": "Soraka (A Filha das Estrelas) atua como encantador · proteção no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como suporte · cura pura nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "exaustao"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_medalhao",
    "coreItems": [
      "eco_harmonico",
      "armadura_warmog",
      "redencao",
      "cajado_agua_fluida",
      "nucleo_aurora"
    ],
    "situationalItems": [
      {
        "itemId": "bencao_mikael",
        "reason": "Salva seu carregador de atordoamentos."
      },
      {
        "itemId": "turibulo_ardente",
        "reason": "Excelente com hiper-carrys de ataque básico."
      },
      {
        "itemId": "promessa_protetor",
        "reason": "Ajuda a não morrer se for focada."
      }
    ],
    "runes": {
      "keystone": "aery",
      "primary": [
        "fonte_vida",
        "revitalizar",
        "transcendencia"
      ],
      "secondary": "faixa_mana"
    },
    "skills": [
      {
        "key": "1",
        "name": "Chamado Estelar",
        "priority": 1,
        "description": "Uma estrela cai do céu no local-alvo, causando Dano Mágico e reduzindo a velocidade de inimigos. Se um Campeão inimigo for atingido por Chamado Estelar, Soraka regenera Vida."
      },
      {
        "key": "2",
        "name": "Infusão Astral",
        "priority": 2,
        "description": "Soraka sacrifica parte de sua própria Vida para curar outro Campeão aliado."
      },
      {
        "key": "3",
        "name": "Equinócio",
        "priority": 3,
        "description": "Cria uma área em um local, silenciando todos os inimigos dentro dela. Quando a área expira, os que ainda estiverem dentro são enraizados."
      },
      {
        "key": "R",
        "name": "Desejo",
        "priority": 0,
        "description": "Soraka enche seus aliados de esperança, instantaneamente restaurando Vida para si mesma e todos os Campeões aliados."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Blitzcrank",
          "championId": "blitzcrank",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Soraka tem ferramentas melhores para controlar o ritmo das trocas contra Blitzcrank.",
          "tip": "Aproveite os primeiros níveis para pressionar Blitzcrank e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Karma",
          "championId": "karma",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Soraka tem ferramentas melhores para controlar o ritmo das trocas contra Karma.",
          "tip": "Aproveite os primeiros níveis para pressionar Karma e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Maokai",
          "championId": "maokai",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Soraka tem ferramentas melhores para controlar o ritmo das trocas contra Maokai.",
          "tip": "Aproveite os primeiros níveis para pressionar Maokai e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Braum",
          "championId": "braum",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Braum costuma punir erros de posicionamento e vence trocas prolongadas contra Soraka.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lulu",
          "championId": "lulu",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Lulu costuma punir erros de posicionamento e vence trocas prolongadas contra Soraka.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Rakan",
          "championId": "rakan",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Rakan costuma punir erros de posicionamento e vence trocas prolongadas contra Soraka.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shyvana",
      "Sylas",
      "Ambessa",
      "Hwei"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Chamado Estelar e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Desejo no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "swain",
    "name": "Swain",
    "title": "O Grande General Noxiano",
    "lane": "meio",
    "secondaryLane": "suporte",
    "tier": "A",
    "roleClass": "Mago · Dreno / Linha de Frente",
    "damageType": "Mágico",
    "difficulty": "Difícil",
    "winRate": 50.4,
    "pickRate": 5.2,
    "banRate": 2.3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Swain.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Swain (O Grande General Noxiano) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · dreno / linha de frente nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "fantasma"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "bastao_eras",
      "liandry",
      "criafendas",
      "cetro_rylai",
      "ampulheta_zhonya"
    ],
    "situationalItems": [
      {
        "itemId": "rabadon",
        "reason": "Mais dano e cura quando estiver à frente."
      },
      {
        "itemId": "semelhança_espiritual",
        "reason": "Amplifica muito a cura da passiva e do R."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Aplica corta-cura em área durante o Ultimate."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "triunfo",
        "lenda_aceleracao",
        "ate_morte"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Mão da Morte",
        "priority": 1,
        "description": "Swain dispara vários raios de poder sombrio que perfuram os inimigos. Inimigos atingidos sofrem mais dano para cada raio que os atingir."
      },
      {
        "key": "2",
        "name": "Visão do Império",
        "priority": 2,
        "description": "Swain abre um olho demoníaco que causa dano e reduz a velocidade dos inimigos. Campeões atingidos são revelados e concedem um Fragmento de Alma a Swain."
      },
      {
        "key": "3",
        "name": "Nuncamova",
        "priority": 3,
        "description": "Swain lança uma onda de poder demoníaco à frente. Em seguida, a onda retorna para Swain e enraíza os inimigos que atingir. Swain pode escolher puxar todos os Campeões inimigos enraizados para perto. Esta Habilidade tem Tempo de Recarga reduzido durante Ascensão Demoníaca."
      },
      {
        "key": "R",
        "name": "Ascensão Demoníaca",
        "priority": 0,
        "description": "Swain se transforma em demônio e drena Vida de Campeões, tropas e monstros neutros próximos. Swain pode conjurar Chama Demoníaca para dizimar e causar Lentidão a inimigos próximos com uma explosão de fogo espiritual. Essa forma é indefinida enquanto Swain drenar Campeões inimigos."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Katarina",
          "championId": "katarina",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Swain tem ferramentas melhores para controlar o ritmo das trocas contra Katarina.",
          "tip": "Aproveite os primeiros níveis para pressionar Katarina e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Mel",
          "championId": "mel",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Swain tem ferramentas melhores para controlar o ritmo das trocas contra Mel.",
          "tip": "Aproveite os primeiros níveis para pressionar Mel e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Pantheon",
          "championId": "pantheon",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Swain tem ferramentas melhores para controlar o ritmo das trocas contra Pantheon.",
          "tip": "Aproveite os primeiros níveis para pressionar Pantheon e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Lissandra",
          "championId": "lissandra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Lissandra costuma punir erros de posicionamento e vence trocas prolongadas contra Swain.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Galio",
          "championId": "galio",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Galio costuma punir erros de posicionamento e vence trocas prolongadas contra Swain.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Twisted Fate",
          "championId": "twisted_fate",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Twisted Fate costuma punir erros de posicionamento e vence trocas prolongadas contra Swain.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Nidalee",
      "Shen",
      "Smolder",
      "Ambessa"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Mão da Morte e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Ascensão Demoníaca no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "sylas",
    "name": "Sylas",
    "title": "O Abjugado",
    "lane": "meio",
    "secondaryLane": "selva",
    "tier": "S+",
    "roleClass": "Lutador Mágico · Mobilidade",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 53.4,
    "pickRate": 13.9,
    "banRate": 17.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Sylas.png",
    "emblemType": "mace",
    "accentFrom": "#0F3D3E",
    "accentTo": "#14B8A6",
    "summary": "Sylas (O Abjugado) atua como lutador mágico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador mágico · mobilidade nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "perdicao_lich",
      "criafendas",
      "rabadon",
      "ampulheta_zhonya",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "impulso_cosmico",
        "reason": "Reduz recarga do W para curar sem parar."
      },
      {
        "itemId": "orbe_infinito",
        "reason": "Explosão maior contra alvos frágeis."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura essencial em trocas longas."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "impacto_repentino",
        "lenda_aceleracao",
        "ate_morte"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Correntes-Chicote",
        "priority": 1,
        "description": "Sylas chicoteia com suas correntes, que se intersectam no local-alvo, causando dano e reduzindo a velocidade dos inimigos. Após um intervalo, há uma explosão de energia mágica no ponto da intersecção, causando dano."
      },
      {
        "key": "2",
        "name": "Regicida",
        "priority": 2,
        "description": "Sylas avança em um inimigo com uma força mágica, causando dano e curando-se contra Campeões inimigos."
      },
      {
        "key": "3",
        "name": "Evasão / Abdução",
        "priority": 3,
        "description": "Sylas avança por uma curta distância, podendo reconjurar a habilidade para arremessar suas correntes e se arrastar na direção do inimigo atingido."
      },
      {
        "key": "R",
        "name": "Usurpar",
        "priority": 0,
        "description": "Sylas rouba a habilidade ultimate do inimigo e pode conjurá-la sem custo."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Taliyah",
          "championId": "taliyah",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Sylas tem ferramentas melhores para controlar o ritmo das trocas contra Taliyah.",
          "tip": "Aproveite os primeiros níveis para pressionar Taliyah e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vel'Koz",
          "championId": "vel_koz",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Sylas tem ferramentas melhores para controlar o ritmo das trocas contra Vel'Koz.",
          "tip": "Aproveite os primeiros níveis para pressionar Vel'Koz e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vladimir",
          "championId": "vladimir",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Sylas tem ferramentas melhores para controlar o ritmo das trocas contra Vladimir.",
          "tip": "Aproveite os primeiros níveis para pressionar Vladimir e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Twisted Fate",
          "championId": "twisted_fate",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Twisted Fate costuma punir erros de posicionamento e vence trocas prolongadas contra Sylas.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Heimerdinger",
          "championId": "heimerdinger",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Heimerdinger costuma punir erros de posicionamento e vence trocas prolongadas contra Sylas.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Zoe",
          "championId": "zoe",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Zoe costuma punir erros de posicionamento e vence trocas prolongadas contra Sylas.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Leona",
      "Nidalee",
      "Shen",
      "Smolder"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Correntes-Chicote e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Usurpar no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "syndra",
    "name": "Syndra",
    "title": "A Soberana Sombria",
    "lane": "meio",
    "tier": "S",
    "roleClass": "Mago · Explosão",
    "damageType": "Mágico",
    "difficulty": "Difícil",
    "winRate": 53,
    "pickRate": 13.5,
    "banRate": 4.4,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Syndra.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Syndra (A Soberana Sombria) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · explosão nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "barreira"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "eco_luden",
      "orbe_infinito",
      "rabadon",
      "tormenta_tempestade",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Proteção contra assassinos."
      },
      {
        "itemId": "veu_banshee",
        "reason": "Impede ser pega fora de posição."
      },
      {
        "itemId": "cajado_arcanjo",
        "reason": "Mais mana e escudo contra burst."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "golpe_misericordia"
      ],
      "secondary": "globos_oculares"
    },
    "skills": [
      {
        "key": "1",
        "name": "Esfera Negra",
        "priority": 1,
        "description": "Syndra conjura uma Esfera Negra, causando Dano Mágico. A esfera permanece em seu lugar e pode ser manipulada por seus outros poderes."
      },
      {
        "key": "2",
        "name": "Força de Vontade",
        "priority": 2,
        "description": "Syndra apanha e arremessa uma Esfera Negra ou tropa inimiga, causando Dano Mágico e reduzindo a Velocidade de Movimento de inimigos."
      },
      {
        "key": "3",
        "name": "Dispersar os Fracos",
        "priority": 3,
        "description": "Syndra afasta inimigos e Esferas Negras, causando Dano Mágico. Inimigos atingidos pelas Esferas Negras ficam atordoados."
      },
      {
        "key": "R",
        "name": "Poder Irrestrito",
        "priority": 0,
        "description": "Syndra bombardeia um Campeão inimigo com todas as suas Esferas Negras."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Hwei",
          "championId": "hwei",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Syndra tem ferramentas melhores para controlar o ritmo das trocas contra Hwei.",
          "tip": "Aproveite os primeiros níveis para pressionar Hwei e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Katarina",
          "championId": "katarina",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Syndra tem ferramentas melhores para controlar o ritmo das trocas contra Katarina.",
          "tip": "Aproveite os primeiros níveis para pressionar Katarina e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Mel",
          "championId": "mel",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Syndra tem ferramentas melhores para controlar o ritmo das trocas contra Mel.",
          "tip": "Aproveite os primeiros níveis para pressionar Mel e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Irelia",
          "championId": "irelia",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Irelia costuma punir erros de posicionamento e vence trocas prolongadas contra Syndra.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Kassadin",
          "championId": "kassadin",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Kassadin costuma punir erros de posicionamento e vence trocas prolongadas contra Syndra.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Swain",
          "championId": "swain",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Swain costuma punir erros de posicionamento e vence trocas prolongadas contra Syndra.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shyvana",
      "Yunara",
      "Braum",
      "Lee Sin"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Esfera Negra e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Poder Irrestrito no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "taliyah",
    "name": "Taliyah",
    "title": "A Tecelã de Pedras",
    "lane": "meio",
    "secondaryLane": "selva",
    "tier": "S",
    "roleClass": "Mago · Controle / Roaming",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 51.2,
    "pickRate": 6.6,
    "banRate": 4.7,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Taliyah.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Taliyah (A Tecelã de Pedras) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · controle / roaming nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "eco_luden",
      "cajado_arcanjo",
      "impulso_cosmico",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "liandry",
        "reason": "Ótimo contra times tanques."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Seguro após entrar com o muro (R)."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura fácil com o Q."
      }
    ],
    "runes": {
      "keystone": "colheita_sombria",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "celeridade"
      ],
      "secondary": "golpe_misericordia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Voleio Entrelaçado",
        "priority": 1,
        "description": "Taliyah arremessa uma rajada de pedras na direção-alvo, movimentando-se livremente durante a conjuração. Isso cria um Terreno Manipulado sob ela. Se Taliyah conjurar Voleio Entrelaçado em Terreno Manipulado, ela consome o terreno para arremessar um pedregulho fortalecido que causa Lentidão a inimigos."
      },
      {
        "key": "2",
        "name": "Empurrão Sísmico",
        "priority": 2,
        "description": "Taliyah faz com que uma área do terreno irrompa e arremesse inimigos na direção de sua escolha."
      },
      {
        "key": "3",
        "name": "Terra Desfiada",
        "priority": 3,
        "description": "Taliyah cria um campo minado de Lentidão. Caso inimigos avancem ou sejam arremessados através dele, as minas explodem, atordoando-os."
      },
      {
        "key": "R",
        "name": "Muro da Tecelã",
        "priority": 0,
        "description": "Taliyah cria uma parede comprida e desliza sobre ela."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Veigar",
          "championId": "veigar",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Taliyah tem ferramentas melhores para controlar o ritmo das trocas contra Veigar.",
          "tip": "Aproveite os primeiros níveis para pressionar Veigar e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Viktor",
          "championId": "viktor",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Taliyah tem ferramentas melhores para controlar o ritmo das trocas contra Viktor.",
          "tip": "Aproveite os primeiros níveis para pressionar Viktor e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Yone",
          "championId": "yone",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Taliyah tem ferramentas melhores para controlar o ritmo das trocas contra Yone.",
          "tip": "Aproveite os primeiros níveis para pressionar Yone e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Vel'Koz",
          "championId": "vel_koz",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Vel'Koz costuma punir erros de posicionamento e vence trocas prolongadas contra Taliyah.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Irelia",
          "championId": "irelia",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Irelia costuma punir erros de posicionamento e vence trocas prolongadas contra Taliyah.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Norra",
          "championId": "norra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Norra costuma punir erros de posicionamento e vence trocas prolongadas contra Taliyah.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Leona",
      "Nidalee",
      "Shen",
      "Smolder"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Voleio Entrelaçado e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Muro da Tecelã no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "talon",
    "name": "Talon",
    "title": "A Sombra da Lâmina",
    "lane": "selva",
    "secondaryLane": "meio",
    "tier": "A",
    "roleClass": "Assassino · Mobilidade",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 50.2,
    "pickRate": 4.7,
    "banRate": 1.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Talon.png",
    "emblemType": "axe",
    "accentFrom": "#581C1C",
    "accentTo": "#F59E0B",
    "summary": "Talon (A Sombra da Lâmina) atua como assassino físico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como assassino · mobilidade nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_dinamismo",
    "enchantment": "enc_protobelt",
    "coreItems": [
      "lamina_youmuu",
      "crepusculo_draktharr",
      "limiar_noite",
      "serracao_serylda",
      "arco_axioma"
    ],
    "situationalItems": [
      {
        "itemId": "presa_serpente",
        "reason": "Essencial contra times cheios de escudos."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Garante sobrevivência após assassinar o ADC."
      },
      {
        "itemId": "muramana",
        "reason": "Dano extra forte no fim de jogo."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "impacto_repentino",
        "globos_oculares",
        "golpe_misericordia"
      ],
      "secondary": "cacador_incansavel"
    },
    "skills": [
      {
        "key": "1",
        "name": "Diplomacia Noxiana",
        "priority": 1,
        "description": "Talon apunhala a unidade alvo. Caso eles estejam próximos o suficiente para um ataque corpo a corpo, o ataque causa dano crítico. Caso estejam fora do alcance corpo a corpo, Talon saltará no alvo e o apunhalará. Talon recupera um pouco da vida e do Tempo de Recarga caso sua habilidade abata o alvo."
      },
      {
        "key": "2",
        "name": "Ancinho",
        "priority": 2,
        "description": "Talon envia um voleio de adagas que retorna a ele, causando Dano Físico a cada vez que passar por um inimigo. As lâminas que retornarem causam dano adicional e reduzem a velocidade da unidade."
      },
      {
        "key": "3",
        "name": "Caminho do Assassino",
        "priority": 3,
        "description": "Talon salta sobre quaisquer terrenos ou estruturas, até uma distância máxima. Esta habilidade possui um Tempo de Recarga baixo, mas deixa o terreno inutilizável por um longo período de tempo."
      },
      {
        "key": "R",
        "name": "Ataque das Sombras",
        "priority": 0,
        "description": "Talon dispara um anel de lâminas e fica Invisível ao mesmo tempo em que recebe Velocidade de Movimento adicional. Quando Talon surge da Invisibilidade, as lâminas convergem em sua direção. A cada vez que a lâmina se move, Ataque das Sombras causa Dano Físico aos inimigos atingidos por ao menos uma lâmina."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Nunu e Willump",
          "championId": "nunu_e_willump",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Talon tem ferramentas melhores para controlar o ritmo das trocas contra Nunu e Willump.",
          "tip": "Aproveite os primeiros níveis para pressionar Nunu e Willump e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Rengar",
          "championId": "rengar",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Talon tem ferramentas melhores para controlar o ritmo das trocas contra Rengar.",
          "tip": "Aproveite os primeiros níveis para pressionar Rengar e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vi",
          "championId": "vi",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Talon tem ferramentas melhores para controlar o ritmo das trocas contra Vi.",
          "tip": "Aproveite os primeiros níveis para pressionar Vi e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Rammus",
          "championId": "rammus",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Rammus costuma punir erros de posicionamento e vence trocas prolongadas contra Talon.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Warwick",
          "championId": "warwick",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Warwick costuma punir erros de posicionamento e vence trocas prolongadas contra Talon.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Evelynn",
          "championId": "evelynn",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Evelynn costuma punir erros de posicionamento e vence trocas prolongadas contra Talon.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shen",
      "Sylas",
      "Ambessa",
      "Ezreal"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Diplomacia Noxiana e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Ataque das Sombras no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "teemo",
    "name": "Teemo",
    "title": "O Explorador Veloz",
    "lane": "barao",
    "secondaryLane": "meio",
    "tier": "B",
    "roleClass": "Atirador Mágico · Armadilhas",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 49.8,
    "pickRate": 4.4,
    "banRate": 4.2,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Teemo.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Teemo (O Explorador Veloz) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador mágico · armadilhas nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "dente_nashor",
      "liandry",
      "rabadon",
      "orbe_infinito",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "criafendas",
        "reason": "Melhor contra tanques na rota do Barão."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Faz os cogumelos cortarem cura."
      },
      {
        "itemId": "maleficencia",
        "reason": "Recarga menor nos cogumelos e mais queima."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "golpe_baixo",
        "chamuscar",
        "globos_oculares"
      ],
      "secondary": "transcendencia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Dardo Ofuscante",
        "priority": 1,
        "description": "Obscurece a visão de um inimigo com um poderoso veneno, causando dano e cegueira ao alvo pela duração do efeito."
      },
      {
        "key": "2",
        "name": "Mover Depressa",
        "priority": 2,
        "description": "Teemo corre por aí, aumentando passivamente sua Velocidade de Movimento até ser atingido por um Campeão ou torre inimiga. Ele pode sair em disparada para receber Velocidade de Movimento adicional (que não é interrompida por ataques) por um breve período."
      },
      {
        "key": "3",
        "name": "Tiro Tóxico",
        "priority": 3,
        "description": "Cada um dos ataques de Teemo envenenará o alvo %i:OnHit% ao contato, causando dano no impacto e a cada segundo seguinte por 4s."
      },
      {
        "key": "R",
        "name": "Armadilha Venenosa",
        "priority": 0,
        "description": "Teemo arremessa uma armadilha venenosa explosiva usando um dos cogumelos que guardou na mochila. Se um inimigo pisa na armadilha, ela solta uma nuvem venenosa que causa Lentidão e dano ao longo do tempo. Se Teemo arremessar um cogumelo em cima de outro, ele saltará, recebendo alcance adicional."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Gwen",
          "championId": "gwen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Teemo tem ferramentas melhores para controlar o ritmo das trocas contra Gwen.",
          "tip": "Aproveite os primeiros níveis para pressionar Gwen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kayle",
          "championId": "kayle",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Teemo tem ferramentas melhores para controlar o ritmo das trocas contra Kayle.",
          "tip": "Aproveite os primeiros níveis para pressionar Kayle e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Malphite",
          "championId": "malphite",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Teemo tem ferramentas melhores para controlar o ritmo das trocas contra Malphite.",
          "tip": "Aproveite os primeiros níveis para pressionar Malphite e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Jax",
          "championId": "jax",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Jax costuma punir erros de posicionamento e vence trocas prolongadas contra Teemo.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Ambessa",
          "championId": "ambessa",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Ambessa costuma punir erros de posicionamento e vence trocas prolongadas contra Teemo.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Ornn",
          "championId": "ornn",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Ornn costuma punir erros de posicionamento e vence trocas prolongadas contra Teemo.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mel",
      "Orianna",
      "Shyvana",
      "Sylas"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Dardo Ofuscante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Armadilha Venenosa no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "thresh",
    "name": "Thresh",
    "title": "O Guardião das Correntes",
    "lane": "suporte",
    "tier": "S",
    "roleClass": "Tanque · Utilidade / Puxão",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 51.4,
    "pickRate": 7.4,
    "banRate": 5.6,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Thresh.png",
    "emblemType": "ram",
    "accentFrom": "#1E3A5F",
    "accentTo": "#60A5FA",
    "summary": "Thresh (O Guardião das Correntes) atua como tanque · iniciação no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como tanque · utilidade / puxão nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "exaustao"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "convergencia_zeke",
      "promessa_protetor",
      "couraca_defunto",
      "armadura_espinhos",
      "forca_natureza"
    ],
    "situationalItems": [
      {
        "itemId": "redencao",
        "reason": "Ajuda o time após um bom gancho."
      },
      {
        "itemId": "coracao_congelado",
        "reason": "Segura atiradores rápidos."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Ótimo contra atiradores críticos."
      }
    ],
    "runes": {
      "keystone": "soberano_gelo",
      "primary": [
        "hexflash",
        "fonte_vida",
        "coragem_colosso"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Sentença",
        "priority": 1,
        "description": "Thresh prende um inimigo em suas correntes e puxa em sua direção. Ativar essa habilidade uma segunda vez puxa Thresh em direção ao inimigo."
      },
      {
        "key": "2",
        "name": "Passagem Sombria",
        "priority": 2,
        "description": "Thresh arremessa uma lanterna que protege Campeões aliados próximos contra danos. Aliados podem tocar na lanterna para avançar na direção de Thresh."
      },
      {
        "key": "3",
        "name": "Esfolar",
        "priority": 3,
        "description": "Os ataques de Thresh são fortalecidos, causando mais dano quanto mais tempo ele esperar entre ataques. Ao ativar, Thresh arrasta sua corrente e empurra todos os inimigos atingidos na direção do golpe."
      },
      {
        "key": "R",
        "name": "A Caixa",
        "priority": 0,
        "description": "Uma prisão de paredes que causam dano e Lentidão se quebradas."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Senna",
          "championId": "senna",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Thresh tem ferramentas melhores para controlar o ritmo das trocas contra Senna.",
          "tip": "Aproveite os primeiros níveis para pressionar Senna e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Soraka",
          "championId": "soraka",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Thresh tem ferramentas melhores para controlar o ritmo das trocas contra Soraka.",
          "tip": "Aproveite os primeiros níveis para pressionar Soraka e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Alistar",
          "championId": "alistar",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Thresh tem ferramentas melhores para controlar o ritmo das trocas contra Alistar.",
          "tip": "Aproveite os primeiros níveis para pressionar Alistar e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Seraphine",
          "championId": "seraphine",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Seraphine costuma punir erros de posicionamento e vence trocas prolongadas contra Thresh.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Rakan",
          "championId": "rakan",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Rakan costuma punir erros de posicionamento e vence trocas prolongadas contra Thresh.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Janna",
          "championId": "janna",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Janna costuma punir erros de posicionamento e vence trocas prolongadas contra Thresh.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Rek'Sai",
      "Shyvana",
      "Sylas",
      "Ambessa"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Sentença e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use A Caixa no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "tristana",
    "name": "Tristana",
    "title": "A Artilheira Yordle",
    "lane": "dragao",
    "secondaryLane": "meio",
    "tier": "S",
    "roleClass": "Atirador · Explosão / Torres",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 52.4,
    "pickRate": 10.9,
    "banRate": 8.8,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Tristana.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Tristana (A Artilheira Yordle) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · explosão / torres nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "sedenta_sangue",
      "gume_infinito",
      "laminas_navori",
      "furacao_runaan",
      "lembrete_mortal"
    ],
    "situationalItems": [
      {
        "itemId": "canhao_fumegante",
        "reason": "Alcance extra para explodir a bomba (E)."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Permite pular com mais segurança."
      },
      {
        "itemId": "arco_escudo_imortal",
        "reason": "Escudo contra mergulhos."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "brutal",
        "lenda_espontaneidade",
        "golpe_misericordia"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Tiro Rápido",
        "priority": 1,
        "description": "Tristana dispara rapidamente com seu canhão, aumentando sua Velocidade de Ataque por um curto período de tempo."
      },
      {
        "key": "2",
        "name": "Salto-foguete",
        "priority": 2,
        "description": "Tristana dispara no chão para lançar-se ao local-alvo, causando dano e reduzindo a Velocidade de Movimento das unidades ao seu redor por um breve momento ao aterrissar."
      },
      {
        "key": "3",
        "name": "Carga Explosiva",
        "priority": 3,
        "description": "Quando Tristana abate uma unidade, seus projéteis explodem com estilhaços, causando dano a inimigos próximos. Isso pode ser ativado para posicionar uma bomba em um alvo inimigo, que explodirá após uma curta duração, causando dano a unidades ao seu redor."
      },
      {
        "key": "R",
        "name": "Tiro Destruidor",
        "priority": 0,
        "description": "Tristana carrega uma gigantesca bala de canhão em sua arma e a dispara em uma unidade inimiga. Isso causa Dano Mágico e empurra o alvo para trás. Se o alvo estiver carregando uma bomba da Carga Explosiva, o raio de explosão da bomba é dobrado."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Nilah",
          "championId": "nilah",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Tristana tem ferramentas melhores para controlar o ritmo das trocas contra Nilah.",
          "tip": "Aproveite os primeiros níveis para pressionar Nilah e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Smolder",
          "championId": "smolder",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Tristana tem ferramentas melhores para controlar o ritmo das trocas contra Smolder.",
          "tip": "Aproveite os primeiros níveis para pressionar Smolder e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vayne",
          "championId": "vayne",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Tristana tem ferramentas melhores para controlar o ritmo das trocas contra Vayne.",
          "tip": "Aproveite os primeiros níveis para pressionar Vayne e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Samira",
          "championId": "samira",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Samira costuma punir erros de posicionamento e vence trocas prolongadas contra Tristana.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Varus",
          "championId": "varus",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Varus costuma punir erros de posicionamento e vence trocas prolongadas contra Tristana.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Caitlyn",
          "championId": "caitlyn",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Caitlyn costuma punir erros de posicionamento e vence trocas prolongadas contra Tristana.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Hwei",
      "Leona",
      "Mel",
      "Nidalee"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Tiro Rápido e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Tiro Destruidor no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "tryndamere",
    "name": "Tryndamere",
    "title": "O Rei Bárbaro",
    "lane": "barao",
    "secondaryLane": "selva",
    "tier": "B",
    "roleClass": "Duelista · Crítico",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 48.7,
    "pickRate": 2.6,
    "banRate": 2.2,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Tryndamere.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Tryndamere (O Rei Bárbaro) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como duelista · crítico nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "fantasma"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "laminas_navori",
      "gume_infinito",
      "espada_rei_destruido",
      "lembrete_mortal",
      "dancarino_fantasma"
    ],
    "situationalItems": [
      {
        "itemId": "quebracascos",
        "reason": "Excelente para split-push implacável."
      },
      {
        "itemId": "danca_morte",
        "reason": "Mais sobrevivência após acabar o Ultimate."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Pressão extra nas lutas finais."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "ventos_revigorantes"
    },
    "skills": [
      {
        "key": "1",
        "name": "Sanguinário",
        "priority": 1,
        "description": "Tryndamere prospera com o calor do combate, aumentando seu próprio Dano de Ataque conforme for ficando mais e mais ferido. Ele pode conjurar Sanguinário para consumir sua Fúria e curar a si mesmo."
      },
      {
        "key": "2",
        "name": "Grito Zombador",
        "priority": 2,
        "description": "Tryndamere solta um grito insultante, diminuindo o Dano de Ataque dos Campeões próximos. Inimigos que estiverem de costas para Tryndamere também têm sua Velocidade de Movimento reduzida."
      },
      {
        "key": "3",
        "name": "Corte Giratório",
        "priority": 3,
        "description": "Tryndamere avança em direção a uma unidade-alvo, causando dano aos inimigos em seu trajeto."
      },
      {
        "key": "R",
        "name": "Fúria Sem Fim",
        "priority": 0,
        "description": "O desejo de Tryndamere pela batalha se torna tão forte que ele fica incapaz de morrer, não importa o quão ferido ele esteja."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Shen",
          "championId": "shen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Tryndamere tem ferramentas melhores para controlar o ritmo das trocas contra Shen.",
          "tip": "Aproveite os primeiros níveis para pressionar Shen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Teemo",
          "championId": "teemo",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Tryndamere tem ferramentas melhores para controlar o ritmo das trocas contra Teemo.",
          "tip": "Aproveite os primeiros níveis para pressionar Teemo e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Aatrox",
          "championId": "aatrox",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Tryndamere tem ferramentas melhores para controlar o ritmo das trocas contra Aatrox.",
          "tip": "Aproveite os primeiros níveis para pressionar Aatrox e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Singed",
          "championId": "singed",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Singed costuma punir erros de posicionamento e vence trocas prolongadas contra Tryndamere.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Fiora",
          "championId": "fiora",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Fiora costuma punir erros de posicionamento e vence trocas prolongadas contra Tryndamere.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Dr. Mundo",
          "championId": "dr_mundo",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Dr. Mundo costuma punir erros de posicionamento e vence trocas prolongadas contra Tryndamere.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Lissandra",
      "Nidalee",
      "Rek'Sai",
      "Smolder"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Sanguinário e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Fúria Sem Fim no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "twisted_fate",
    "name": "Twisted Fate",
    "title": "O Mestre das Cartas",
    "lane": "meio",
    "tier": "A",
    "roleClass": "Mago · Controle Global",
    "damageType": "Mágico",
    "difficulty": "Difícil",
    "winRate": 50,
    "pickRate": 4.1,
    "banRate": 1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/TwistedFate.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Twisted Fate (O Mestre das Cartas) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · controle global nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "fantasma"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "bastao_eras",
      "perdicao_lich",
      "canhao_fumegante",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "eco_luden",
        "reason": "Mais burst imediato em vez de Bastão das Eras."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Essencial após chegar de Ultimate."
      },
      {
        "itemId": "impulso_cosmico",
        "reason": "Mais cartas douradas nas lutas."
      }
    ],
    "runes": {
      "keystone": "primeiro_ataque",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "manto_nimbus"
      ],
      "secondary": "celeridade"
    },
    "skills": [
      {
        "key": "1",
        "name": "Curingas",
        "priority": 1,
        "description": "Twisted Fate arremessa três cartas, causando dano a cada inimigo que elas atravessam."
      },
      {
        "key": "2",
        "name": "Escolha uma Carta",
        "priority": 2,
        "description": "Twisted Fate escolhe uma carta mágica de seu baralho e a usa em seu próximo ataque, causando efeitos adicionais."
      },
      {
        "key": "3",
        "name": "Baralho Marcado",
        "priority": 3,
        "description": "A cada 4 ataques, Twisted Fate causa dano adicional. Além disso, sua Velocidade de Ataque aumenta."
      },
      {
        "key": "R",
        "name": "Destino",
        "priority": 0,
        "description": "Twisted Fate prevê o futuro de seus adversários, revelando todos os Campeões inimigos e habilitando o uso de Portal, que o teleporta para qualquer local-alvo em 1,5s."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Viktor",
          "championId": "viktor",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Twisted Fate tem ferramentas melhores para controlar o ritmo das trocas contra Viktor.",
          "tip": "Aproveite os primeiros níveis para pressionar Viktor e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Yone",
          "championId": "yone",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Twisted Fate tem ferramentas melhores para controlar o ritmo das trocas contra Yone.",
          "tip": "Aproveite os primeiros níveis para pressionar Yone e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Zoe",
          "championId": "zoe",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Twisted Fate tem ferramentas melhores para controlar o ritmo das trocas contra Zoe.",
          "tip": "Aproveite os primeiros níveis para pressionar Zoe e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Vladimir",
          "championId": "vladimir",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Vladimir costuma punir erros de posicionamento e vence trocas prolongadas contra Twisted Fate.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Norra",
          "championId": "norra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Norra costuma punir erros de posicionamento e vence trocas prolongadas contra Twisted Fate.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Akshan",
          "championId": "akshan",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Akshan costuma punir erros de posicionamento e vence trocas prolongadas contra Twisted Fate.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Yunara",
      "Braum",
      "Lee Sin",
      "Mordekaiser"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Curingas e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Destino no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "twitch",
    "name": "Twitch",
    "title": "O Semeador da Peste",
    "lane": "dragao",
    "secondaryLane": "selva",
    "tier": "B",
    "roleClass": "Atirador · Emboscada",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 49.3,
    "pickRate": 3.6,
    "banRate": 3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Twitch.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Twitch (O Semeador da Peste) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · emboscada nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "espada_rei_destruido",
      "furacao_runaan",
      "gume_infinito",
      "lembrete_mortal",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "dente_nashor",
        "reason": "Para jogar build AP de veneno explosivo."
      },
      {
        "itemId": "sedenta_sangue",
        "reason": "Mais sustain em lutas abertas."
      },
      {
        "itemId": "limite_razao",
        "reason": "RM contra dano mágico."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "brutal",
        "lenda_espontaneidade",
        "golpe_misericordia"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Emboscada",
        "priority": 1,
        "description": "Twitch fica Camuflado por um curto período e recebe Velocidade de Movimento. Ao sair da Camuflagem, Twitch recebe Velocidade de Ataque por um curto período. Quando um Campeão inimigo com Veneno Mortal é abatido, o Tempo de Recarga de Emboscada é reiniciado."
      },
      {
        "key": "2",
        "name": "Tonel de Veneno",
        "priority": 2,
        "description": "Twitch joga um tonel de veneno que explode em uma área, causando Lentidão e veneno mortal aos alvos."
      },
      {
        "key": "3",
        "name": "Contaminar",
        "priority": 3,
        "description": "Twitch causa ainda mais destruição em inimigos envenenados com uma explosão de suas pestes."
      },
      {
        "key": "R",
        "name": "Passando Fogo",
        "priority": 0,
        "description": "Twitch desfere o poder total de sua besta, fazendo disparos de longuíssimo alcance que perfuram todos os inimigos pegos em seu trajeto."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Zeri",
          "championId": "zeri",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Twitch tem ferramentas melhores para controlar o ritmo das trocas contra Zeri.",
          "tip": "Aproveite os primeiros níveis para pressionar Zeri e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Corki",
          "championId": "corki",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Twitch tem ferramentas melhores para controlar o ritmo das trocas contra Corki.",
          "tip": "Aproveite os primeiros níveis para pressionar Corki e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Jhin",
          "championId": "jhin",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Twitch tem ferramentas melhores para controlar o ritmo das trocas contra Jhin.",
          "tip": "Aproveite os primeiros níveis para pressionar Jhin e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Ashe",
          "championId": "ashe",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Ashe costuma punir erros de posicionamento e vence trocas prolongadas contra Twitch.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Yunara",
          "championId": "yunara",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Yunara costuma punir erros de posicionamento e vence trocas prolongadas contra Twitch.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lucian",
          "championId": "lucian",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Lucian costuma punir erros de posicionamento e vence trocas prolongadas contra Twitch.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Braum",
      "Lee Sin",
      "Lissandra",
      "Mordekaiser"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Emboscada e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Passando Fogo no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "urgot",
    "name": "Urgot",
    "title": "O Encouraçado",
    "lane": "barao",
    "tier": "A",
    "roleClass": "Colosso · Dano Contínuo",
    "damageType": "Físico",
    "difficulty": "Difícil",
    "winRate": 51.4,
    "pickRate": 8.2,
    "banRate": 4.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Urgot.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Urgot (O Encouraçado) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como colosso · dano contínuo nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "cutelo_negro",
      "sinal_sterak",
      "danca_morte",
      "armadura_espinhos",
      "forca_natureza"
    ],
    "situationalItems": [
      {
        "itemId": "hidra_titanica",
        "reason": "Sinergia absurda com os tiros rápidos do W."
      },
      {
        "itemId": "jak_sho",
        "reason": "Resistências para segurar a linha de frente."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Reduz dano crítico inimigo."
      }
    ],
    "runes": {
      "keystone": "fortalecimento",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "crescimento_excessivo"
    },
    "skills": [
      {
        "key": "1",
        "name": "Carga Corrosiva",
        "priority": 1,
        "description": "Detona uma carga explosiva no local-alvo, causando Dano Físico e reduzindo a velocidade dos inimigos atingidos pela explosão."
      },
      {
        "key": "2",
        "name": "Expurgar",
        "priority": 2,
        "description": "Urgot reduz sua velocidade enquanto descarrega sua arma contra inimigos próximos. Prioriza Campeões inimigos que tenha atingido recentemente com outras habilidades e aciona Chamas Ecoantes."
      },
      {
        "key": "3",
        "name": "Desdém",
        "priority": 3,
        "description": "Urgot avança em uma direção, protegendo-se com um escudo e pisoteando inimigos não Campeões. Se atingir um Campeão inimigo, ele para e o arremessa para fora de seu caminho."
      },
      {
        "key": "R",
        "name": "Pior que a Morte",
        "priority": 0,
        "description": "Urgot dispara uma broca química que perfura o primeiro Campeão inimigo atingido. Se esse Campeão ficar abaixo de um limite mínimo de Vida, Urgot o julgará fraco e o executará."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Aatrox",
          "championId": "aatrox",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Urgot tem ferramentas melhores para controlar o ritmo das trocas contra Aatrox.",
          "tip": "Aproveite os primeiros níveis para pressionar Aatrox e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Cho'Gath",
          "championId": "cho_gath",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Urgot tem ferramentas melhores para controlar o ritmo das trocas contra Cho'Gath.",
          "tip": "Aproveite os primeiros níveis para pressionar Cho'Gath e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Fiora",
          "championId": "fiora",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Urgot tem ferramentas melhores para controlar o ritmo das trocas contra Fiora.",
          "tip": "Aproveite os primeiros níveis para pressionar Fiora e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Ambessa",
          "championId": "ambessa",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Ambessa costuma punir erros de posicionamento e vence trocas prolongadas contra Urgot.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Jayce",
          "championId": "jayce",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Jayce costuma punir erros de posicionamento e vence trocas prolongadas contra Urgot.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Jax",
          "championId": "jax",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Jax costuma punir erros de posicionamento e vence trocas prolongadas contra Urgot.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ezreal",
      "Lee Sin",
      "Lissandra",
      "Nidalee"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Carga Corrosiva e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Pior que a Morte no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "varus",
    "name": "Varus",
    "title": "A Flecha da Vingança",
    "lane": "dragao",
    "secondaryLane": "meio",
    "tier": "A",
    "roleClass": "Atirador · Híbrido / Poke",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 50.4,
    "pickRate": 5.3,
    "banRate": 1.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Varus.png",
    "emblemType": "gauntlet",
    "accentFrom": "#0C4A6E",
    "accentTo": "#E6B34B",
    "summary": "Varus (A Flecha da Vingança) atua como atirador de habilidade no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · híbrido / poke nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "espada_rei_destruido",
      "lamina_guinsoo",
      "furacao_runaan",
      "terminus",
      "limite_razao"
    ],
    "situationalItems": [
      {
        "itemId": "muramana",
        "reason": "Para build de poke/letalidade com Q."
      },
      {
        "itemId": "lamina_youmuu",
        "reason": "Mobilidade e letalidade no poke."
      },
      {
        "itemId": "serracao_serylda",
        "reason": "Lentidão no Q à distância."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "brutal",
        "lenda_espontaneidade",
        "dilacerar"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Flecha Perfurante",
        "priority": 1,
        "description": "Varus prepara um poderoso disparo, que ganha alcance e dano extra quanto mais demorar para ser lançado."
      },
      {
        "key": "2",
        "name": "Aljava da Ruína",
        "priority": 2,
        "description": "Passivo: Os ataques básicos de Varus causam Dano Mágico adicional e aplicam Arruinar. As outras habilidades de Varus detonam os acúmulos de Arruinar, causando Dano Mágico com base na Vida máxima do alvo. Ativo: Varus fortalece sua próxima Flecha Perfurante."
      },
      {
        "key": "3",
        "name": "Chuva de Flechas",
        "priority": 3,
        "description": "Varus dispara uma chuva de flechas que causa Dano Físico e profana o terreno. Terrenos profanados reduzem a Velocidade de Movimento, autocura e regeneração dos inimigos."
      },
      {
        "key": "R",
        "name": "Corrente da Corrupção",
        "priority": 0,
        "description": "Varus lança um tentáculo de corrupção que causa dano e imobiliza o primeiro Campeão inimigo atingido, espalhando-se ainda para os Campeões inimigos próximos que ainda não estiverem infectados, imobilizando-os ao contato."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Miss Fortune",
          "championId": "miss_fortune",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Varus tem ferramentas melhores para controlar o ritmo das trocas contra Miss Fortune.",
          "tip": "Aproveite os primeiros níveis para pressionar Miss Fortune e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Sivir",
          "championId": "sivir",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Varus tem ferramentas melhores para controlar o ritmo das trocas contra Sivir.",
          "tip": "Aproveite os primeiros níveis para pressionar Sivir e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Twitch",
          "championId": "twitch",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Varus tem ferramentas melhores para controlar o ritmo das trocas contra Twitch.",
          "tip": "Aproveite os primeiros níveis para pressionar Twitch e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Nilah",
          "championId": "nilah",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Nilah costuma punir erros de posicionamento e vence trocas prolongadas contra Varus.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Corki",
          "championId": "corki",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Corki costuma punir erros de posicionamento e vence trocas prolongadas contra Varus.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Ashe",
          "championId": "ashe",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Ashe costuma punir erros de posicionamento e vence trocas prolongadas contra Varus.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Braum",
      "Lee Sin",
      "Lissandra",
      "Mordekaiser"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Flecha Perfurante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Corrente da Corrupção no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "vayne",
    "name": "Vayne",
    "title": "A Caçadora Noturna",
    "lane": "dragao",
    "secondaryLane": "barao",
    "tier": "S",
    "roleClass": "Atirador · Anti-tanque",
    "damageType": "Físico",
    "difficulty": "Difícil",
    "winRate": 51.8,
    "pickRate": 9.1,
    "banRate": 6.5,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Vayne.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Vayne (A Caçadora Noturna) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · anti-tanque nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "fantasma"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "espada_rei_destruido",
      "lamina_guinsoo",
      "limite_razao",
      "dancarino_fantasma",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "terminus",
        "reason": "Penetração dupla e resistências extras."
      },
      {
        "itemId": "arco_escudo_imortal",
        "reason": "Segura explosão de assassinos."
      },
      {
        "itemId": "pressagio_randuin",
        "reason": "Ótimo item defensivo se já tiver dano de sobra."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "dilacerar"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Rolamento",
        "priority": 1,
        "description": "Vayne dá uma cambalhota, equilibrando-se para efetuar seu próximo disparo. Seu próximo ataque causará dano adicional."
      },
      {
        "key": "2",
        "name": "Dardos de Prata",
        "priority": 2,
        "description": "Vayne aprimora suas flechas com um metal raro, tóxico a qualquer coisa maligna. A cada terceiro ataque consecutivo ou habilidade contra o mesmo alvo causa um percentual da Vida máxima do alvo como Dano Verdadeiro adicional."
      },
      {
        "key": "3",
        "name": "Condenar",
        "priority": 3,
        "description": "Vayne puxa uma pesada besta de suas costas e dispara um gigantesco projétil em seu alvo, arremessando-o para trás e causando dano. Caso colida com terreno, ele fica empalado, o que lhe causa dano adicional e atordoamento."
      },
      {
        "key": "R",
        "name": "Hora Final",
        "priority": 0,
        "description": "Preparando-se para um confronto épico, Vayne recebe Dano de Ataque aumentado, invisibilidade durante o Rolamento, Tempo de Recarga do Rolamento reduzido e mais Velocidade de Movimento adicional de Caçadora Noturna"
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Xayah",
          "championId": "xayah",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Vayne tem ferramentas melhores para controlar o ritmo das trocas contra Xayah.",
          "tip": "Aproveite os primeiros níveis para pressionar Xayah e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Ashe",
          "championId": "ashe",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Vayne tem ferramentas melhores para controlar o ritmo das trocas contra Ashe.",
          "tip": "Aproveite os primeiros níveis para pressionar Ashe e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Draven",
          "championId": "draven",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Vayne tem ferramentas melhores para controlar o ritmo das trocas contra Draven.",
          "tip": "Aproveite os primeiros níveis para pressionar Draven e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Yunara",
          "championId": "yunara",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Yunara costuma punir erros de posicionamento e vence trocas prolongadas contra Vayne.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Ezreal",
          "championId": "ezreal",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Ezreal costuma punir erros de posicionamento e vence trocas prolongadas contra Vayne.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Kalista",
          "championId": "kalista",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Kalista costuma punir erros de posicionamento e vence trocas prolongadas contra Vayne.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Braum",
      "Lee Sin",
      "Lissandra",
      "Mordekaiser"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Rolamento e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Hora Final no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "veigar",
    "name": "Veigar",
    "title": "O Pequeno Mestre do Mal",
    "lane": "meio",
    "tier": "A",
    "roleClass": "Mago · Escalonamento",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 49.9,
    "pickRate": 3.7,
    "banRate": 4.4,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Veigar.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Veigar (O Pequeno Mestre do Mal) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · escalonamento nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "barreira"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "cajado_arcanjo",
      "eco_luden",
      "rabadon",
      "orbe_infinito",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Segurança máxima no fim de jogo."
      },
      {
        "itemId": "veu_banshee",
        "reason": "Evita pick-off enquanto carrega AP."
      },
      {
        "itemId": "impulso_cosmico",
        "reason": "Mais gaiolas (E) por luta."
      }
    ],
    "runes": {
      "keystone": "primeiro_ataque",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "tempestade_crescente"
      ],
      "secondary": "biscoitos"
    },
    "skills": [
      {
        "key": "1",
        "name": "Golpe Maligno",
        "priority": 1,
        "description": "Veigar faz um disparo de energia das trevas que causa Dano Mágico aos dois primeiros inimigos atingidos. Unidades abatidas por este disparo concedem a ele um pouco de Poder de Habilidade permanentemente."
      },
      {
        "key": "2",
        "name": "Matéria Escura",
        "priority": 2,
        "description": "Veigar invoca uma grande massa de Matéria Escura que cai do céu sobre o local-alvo, causando Dano Mágico ao chegar no chão. Os acúmulos de Poder Maligno Fenomenal reduzem o Tempo de Recarga de Matéria Escura."
      },
      {
        "key": "3",
        "name": "Horizonte de Eventos",
        "priority": 3,
        "description": "Veigar distorce os limites do espaço, criando uma prisão que Atordoa os inimigos que a atravessam."
      },
      {
        "key": "R",
        "name": "Explosão Primordial",
        "priority": 0,
        "description": "Explode o Campeão-alvo inimigo, causando uma grande quantia de Dano Mágico, que aumenta com base na Vida perdida do alvo."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Vladimir",
          "championId": "vladimir",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Veigar tem ferramentas melhores para controlar o ritmo das trocas contra Vladimir.",
          "tip": "Aproveite os primeiros níveis para pressionar Vladimir e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Zed",
          "championId": "zed",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Veigar tem ferramentas melhores para controlar o ritmo das trocas contra Zed.",
          "tip": "Aproveite os primeiros níveis para pressionar Zed e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Zyra",
          "championId": "zyra",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Veigar tem ferramentas melhores para controlar o ritmo das trocas contra Zyra.",
          "tip": "Aproveite os primeiros níveis para pressionar Zyra e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Yasuo",
          "championId": "yasuo",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Yasuo costuma punir erros de posicionamento e vence trocas prolongadas contra Veigar.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Sylas",
          "championId": "sylas",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Sylas costuma punir erros de posicionamento e vence trocas prolongadas contra Veigar.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Aurelion Sol",
          "championId": "aurelion_sol",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Aurelion Sol costuma punir erros de posicionamento e vence trocas prolongadas contra Veigar.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ezreal",
      "Leona",
      "Nidalee",
      "Shen"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Golpe Maligno e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Explosão Primordial no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "vel_koz",
    "name": "Vel'Koz",
    "title": "O Olho do Vazio",
    "lane": "meio",
    "secondaryLane": "suporte",
    "tier": "A",
    "roleClass": "Mago · Artilharia",
    "damageType": "Mágico",
    "difficulty": "Difícil",
    "winRate": 51.4,
    "pickRate": 8.4,
    "banRate": 0.9,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Velkoz.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Vel'Koz (O Olho do Vazio) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · artilharia nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "barreira"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "eco_luden",
      "foco_horizonte",
      "liandry",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Proteção enquanto joga recuado."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura em área no W e R."
      },
      {
        "itemId": "veu_banshee",
        "reason": "Evita ser puxado ou atordoado."
      }
    ],
    "runes": {
      "keystone": "cometa_arcano",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "chamuscar"
      ],
      "secondary": "golpe_misericordia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Fissão Plasmática",
        "priority": 1,
        "description": "Vel'Koz dispara um projétil de plasma que se divide em dois ao ser reativado ou ao atingir um inimigo. O projétil causa dano e redução de velocidade a inimigos ao contato."
      },
      {
        "key": "2",
        "name": "Fenda do Vazio",
        "priority": 2,
        "description": "Vel'Koz abre uma fenda ao Vazio que causa uma rajada inicial de dano, explodindo em seguida para causar mais dano após um breve intervalo."
      },
      {
        "key": "3",
        "name": "Ruptura Tectônica",
        "priority": 3,
        "description": "Vel'Koz faz com que uma área exploda, arremessando inimigos ao ar e afastando inimigos próximos."
      },
      {
        "key": "R",
        "name": "Raio Desintegrador de Formas de Vida",
        "priority": 0,
        "description": "Vel'Koz desfere um raio canalizado que segue o cursor por 2,5s, causando Dano Mágico. Desconstrução Orgânica pesquisa Campeões inimigos, fazendo com que recebam Dano Verdadeiro em vez de Dano Mágico."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Akshan",
          "championId": "akshan",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Vel'Koz tem ferramentas melhores para controlar o ritmo das trocas contra Akshan.",
          "tip": "Aproveite os primeiros níveis para pressionar Akshan e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Brand",
          "championId": "brand",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Vel'Koz tem ferramentas melhores para controlar o ritmo das trocas contra Brand.",
          "tip": "Aproveite os primeiros níveis para pressionar Brand e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Fizz",
          "championId": "fizz",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Vel'Koz tem ferramentas melhores para controlar o ritmo das trocas contra Fizz.",
          "tip": "Aproveite os primeiros níveis para pressionar Fizz e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Aurelion Sol",
          "championId": "aurelion_sol",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Aurelion Sol costuma punir erros de posicionamento e vence trocas prolongadas contra Vel'Koz.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Vex",
          "championId": "vex",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Vex costuma punir erros de posicionamento e vence trocas prolongadas contra Vel'Koz.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Kassadin",
          "championId": "kassadin",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Kassadin costuma punir erros de posicionamento e vence trocas prolongadas contra Vel'Koz.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Nidalee",
      "Shen",
      "Smolder",
      "Ambessa"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Fissão Plasmática e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Raio Desintegrador de Formas de Vida no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "vex",
    "name": "Vex",
    "title": "A Melancolista",
    "lane": "meio",
    "tier": "A",
    "roleClass": "Mago · Anti-mobilidade",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 51.3,
    "pickRate": 8,
    "banRate": 4.4,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Vex.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Vex (A Melancolista) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · anti-mobilidade nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "eco_luden",
      "orbe_infinito",
      "rabadon",
      "cajado_vazio",
      "ampulheta_zhonya"
    ],
    "situationalItems": [
      {
        "itemId": "veu_banshee",
        "reason": "Excelente para voar no R sem tomar CC."
      },
      {
        "itemId": "maleficencia",
        "reason": "Mais ultimates e resets."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura situacional."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "impacto_repentino",
        "globos_oculares",
        "golpe_misericordia"
      ],
      "secondary": "faixa_mana"
    },
    "skills": [
      {
        "key": "1",
        "name": "Rajada Mistral",
        "priority": 1,
        "description": "Lança um projétil que causa dano e acelera no meio do trajeto."
      },
      {
        "key": "2",
        "name": "Espaço Pessoal",
        "priority": 2,
        "description": "Recebe um Escudo e causa dano a inimigos próximos."
      },
      {
        "key": "3",
        "name": "Penumbra Iminente",
        "priority": 3,
        "description": "Invoca uma área que causa dano e Lentidão aos inimigos, além de aplicar Escuridão."
      },
      {
        "key": "R",
        "name": "Onda Sombria",
        "priority": 0,
        "description": "Dispara um projétil que marca um Campeão inimigo. Reconjure para avançar até o alvo e causar dano."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Zoe",
          "championId": "zoe",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Vex tem ferramentas melhores para controlar o ritmo das trocas contra Zoe.",
          "tip": "Aproveite os primeiros níveis para pressionar Zoe e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Ahri",
          "championId": "ahri",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Vex tem ferramentas melhores para controlar o ritmo das trocas contra Ahri.",
          "tip": "Aproveite os primeiros níveis para pressionar Ahri e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Aurelion Sol",
          "championId": "aurelion_sol",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Vex tem ferramentas melhores para controlar o ritmo das trocas contra Aurelion Sol.",
          "tip": "Aproveite os primeiros níveis para pressionar Aurelion Sol e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Zyra",
          "championId": "zyra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Zyra costuma punir erros de posicionamento e vence trocas prolongadas contra Vex.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Veigar",
          "championId": "veigar",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Veigar costuma punir erros de posicionamento e vence trocas prolongadas contra Vex.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Fizz",
          "championId": "fizz",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Fizz costuma punir erros de posicionamento e vence trocas prolongadas contra Vex.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Lee Sin",
      "Mordekaiser",
      "Rek'Sai",
      "Shyvana"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Rajada Mistral e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Onda Sombria no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "vi",
    "name": "Vi",
    "title": "A Defensora de Piltover",
    "lane": "selva",
    "tier": "S",
    "roleClass": "Lutador · Iniciação",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 52.1,
    "pickRate": 9.8,
    "banRate": 7.5,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Vi.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Vi (A Defensora de Piltover) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · iniciação nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "forca_trindade",
      "ceu_dividido",
      "sinal_sterak",
      "danca_morte",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "cutelo_negro",
        "reason": "Excelente contra 2+ tanques inimigos."
      },
      {
        "itemId": "forca_natureza",
        "reason": "Sobrevive após ultar na backline."
      },
      {
        "itemId": "placa_hex_experimental",
        "reason": "Aceleração extra no Ultimate."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "impacto_repentino",
        "triunfo",
        "ate_morte"
      ],
      "secondary": "lenda_aceleracao"
    },
    "skills": [
      {
        "key": "1",
        "name": "Quebra-Cofres",
        "priority": 1,
        "description": "Vi carrega suas manoplas e desfere um soco capaz de quebrar cofres, empurrando-a para frente. Os inimigos que ela atingir são empurrados para trás e recebem um acúmulo de Pancada Certeira."
      },
      {
        "key": "2",
        "name": "Pancada Certeira",
        "priority": 2,
        "description": "Os socos de Vi quebram a Armadura de seu oponente, causando dano adicional e concedendo a ela Velocidade de Ataque."
      },
      {
        "key": "3",
        "name": "Força Implacável",
        "priority": 3,
        "description": "O próximo ataque de Vi atravessará seu alvo, causando dano aos inimigos atrás dele."
      },
      {
        "key": "R",
        "name": "Saque e Enterrada",
        "priority": 0,
        "description": "Vi persegue um inimigo em alta velocidade, empurrando para longe qualquer um em seu trajeto. Ao alcançar o alvo, ela o arremessa ao ar, salta atrás dele e o golpeia de volta ao chão."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Kha'Zix",
          "championId": "kha_zix",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Vi tem ferramentas melhores para controlar o ritmo das trocas contra Kha'Zix.",
          "tip": "Aproveite os primeiros níveis para pressionar Kha'Zix e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Lillia",
          "championId": "lillia",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Vi tem ferramentas melhores para controlar o ritmo das trocas contra Lillia.",
          "tip": "Aproveite os primeiros níveis para pressionar Lillia e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Nocturne",
          "championId": "nocturne",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Vi tem ferramentas melhores para controlar o ritmo das trocas contra Nocturne.",
          "tip": "Aproveite os primeiros níveis para pressionar Nocturne e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Kindred",
          "championId": "kindred",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Kindred costuma punir erros de posicionamento e vence trocas prolongadas contra Vi.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Rammus",
          "championId": "rammus",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Rammus costuma punir erros de posicionamento e vence trocas prolongadas contra Vi.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Shyvana",
          "championId": "shyvana",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Shyvana costuma punir erros de posicionamento e vence trocas prolongadas contra Vi.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Ezreal",
      "Leona",
      "Mel",
      "Orianna"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Quebra-Cofres e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Saque e Enterrada no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "viego",
    "name": "Viego",
    "title": "O Rei Destruído",
    "lane": "selva",
    "tier": "S",
    "roleClass": "Escaramuçador · Resets",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 52.8,
    "pickRate": 12.8,
    "banRate": 11.2,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Viego.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Viego (O Rei Destruído) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como escaramuçador · resets nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "espada_rei_destruido",
      "forca_trindade",
      "ceu_dividido",
      "danca_morte",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "limite_razao",
        "reason": "Ótimo contra times com muito dano mágico."
      },
      {
        "itemId": "sinal_sterak",
        "reason": "Segura explosão até conseguir o primeiro reset."
      },
      {
        "itemId": "lembrete_mortal",
        "reason": "Corta-cura essencial contra sustain."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "globos_oculares"
    },
    "skills": [
      {
        "key": "1",
        "name": "Espada do Rei Destruído",
        "priority": 1,
        "description": "A lâmina espectral de Viego causa uma porcentagem da Vida atual do alvo como dano adicional ao contato de forma passiva e atinge duas vezes os inimigos recentemente afetados por uma Habilidade, roubando Vida. Viego pode ativar essa Habilidade para golpear, perfurando inimigos à frente."
      },
      {
        "key": "2",
        "name": "Posse Espectral",
        "priority": 2,
        "description": "Viego carrega antes de avançar, lançando uma esfera de Névoa Negra concentrada que atordoa o primeiro inimigo atingido."
      },
      {
        "key": "3",
        "name": "Domínio Atormentado",
        "priority": 3,
        "description": "Viego ordena que a Névoa Negra assombre e cerque uma porção de terreno. Ele pode se esconder na Névoa como um Espectro, recebendo Camuflagem, Velocidade de Movimento e Velocidade de Ataque."
      },
      {
        "key": "R",
        "name": "Destruidor de Corações",
        "priority": 0,
        "description": "Viego teleporta-se para um local próximo e executa um Campeão inimigo ao chegar, atravessando seu coração e liberando uma onda de choque destrutiva que empurra os inimigos."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Lillia",
          "championId": "lillia",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Viego tem ferramentas melhores para controlar o ritmo das trocas contra Lillia.",
          "tip": "Aproveite os primeiros níveis para pressionar Lillia e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Nocturne",
          "championId": "nocturne",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Viego tem ferramentas melhores para controlar o ritmo das trocas contra Nocturne.",
          "tip": "Aproveite os primeiros níveis para pressionar Nocturne e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Rek'Sai",
          "championId": "rek_sai",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Viego tem ferramentas melhores para controlar o ritmo das trocas contra Rek'Sai.",
          "tip": "Aproveite os primeiros níveis para pressionar Rek'Sai e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Master Yi",
          "championId": "master_yi",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Master Yi costuma punir erros de posicionamento e vence trocas prolongadas contra Viego.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Rammus",
          "championId": "rammus",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Rammus costuma punir erros de posicionamento e vence trocas prolongadas contra Viego.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Vi",
          "championId": "vi",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Vi costuma punir erros de posicionamento e vence trocas prolongadas contra Viego.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Lissandra",
      "Mordekaiser",
      "Shen",
      "Sylas"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Espada do Rei Destruído e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Destruidor de Corações no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "viktor",
    "name": "Viktor",
    "title": "O Arauto do Arcano",
    "lane": "meio",
    "tier": "S",
    "roleClass": "Mago · Controle / Área",
    "damageType": "Mágico",
    "difficulty": "Difícil",
    "winRate": 52.9,
    "pickRate": 13.3,
    "banRate": 11.7,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Viktor.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Viktor (O Arauto do Arcano) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · controle / área nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "barreira"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "eco_luden",
      "cajado_arcanjo",
      "perdicao_lich",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "liandry",
        "reason": "Excelente contra times com muita vida."
      },
      {
        "itemId": "impulso_cosmico",
        "reason": "Mais velocidade para caitar no R."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Segurança contra mergulhos."
      }
    ],
    "runes": {
      "keystone": "primeiro_ataque",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "tempestade_crescente"
      ],
      "secondary": "chamuscar"
    },
    "skills": [
      {
        "key": "1",
        "name": "Poder do Sifão",
        "priority": 1,
        "description": "Viktor explode uma unidade inimiga com Dano Mágico, recebendo um Escudo e fortalecendo seu próximo ataque básico. Aprimoramento: o Escudo de Poder do Sifão aumenta em 60% e Viktor recebe Velocidade de Movimento adicional depois de conjurar a habilidade."
      },
      {
        "key": "2",
        "name": "Campo Gravítico",
        "priority": 2,
        "description": "Viktor conjura um campo gravitacional pesado que causa Lentidão a inimigos atingidos pelo seu raio de ação. Inimigos que permanecem tempo demais no campo são atordoados. Aprimoramento: as habilidades de Viktor causam Lentidão a inimigos atingidos."
      },
      {
        "key": "3",
        "name": "Raio Hextec",
        "priority": 3,
        "description": "Viktor usa seu braço biomecânico para disparar um Raio Hextec que corta o campo em linha reta, causando dano a todos os inimigos no trajeto. Aprimoramento: uma explosão segue o rastro do Raio Hextec, causando Dano Mágico."
      },
      {
        "key": "R",
        "name": "Tempestade Arcana",
        "priority": 0,
        "description": "Viktor conjura uma Tempestade Arcana no campo, causando Dano Mágico e interrompendo canalizações inimigas. A Tempestade causa Dano Mágico periodicamente a todos os inimigos próximos e pode ser redirecionada por Viktor. Aprimoramento: A Tempestade Arcana se move 25% mais rapidamente e, sempre que Campeões morrem após sofrer dano dela, aumenta de tamanho e duração."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Taliyah",
          "championId": "taliyah",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Viktor tem ferramentas melhores para controlar o ritmo das trocas contra Taliyah.",
          "tip": "Aproveite os primeiros níveis para pressionar Taliyah e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vel'Koz",
          "championId": "vel_koz",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Viktor tem ferramentas melhores para controlar o ritmo das trocas contra Vel'Koz.",
          "tip": "Aproveite os primeiros níveis para pressionar Vel'Koz e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Yasuo",
          "championId": "yasuo",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Viktor tem ferramentas melhores para controlar o ritmo das trocas contra Yasuo.",
          "tip": "Aproveite os primeiros níveis para pressionar Yasuo e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Twisted Fate",
          "championId": "twisted_fate",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Twisted Fate costuma punir erros de posicionamento e vence trocas prolongadas contra Viktor.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Vladimir",
          "championId": "vladimir",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Vladimir costuma punir erros de posicionamento e vence trocas prolongadas contra Viktor.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Zyra",
          "championId": "zyra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Zyra costuma punir erros de posicionamento e vence trocas prolongadas contra Viktor.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Yunara",
      "Braum",
      "Lee Sin",
      "Mordekaiser"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Poder do Sifão e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Tempestade Arcana no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "vladimir",
    "name": "Vladimir",
    "title": "O Sanguinário Escarlate",
    "lane": "meio",
    "secondaryLane": "barao",
    "tier": "A",
    "roleClass": "Mago de Batalha · Dreno",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 51.2,
    "pickRate": 7.6,
    "banRate": 4.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Vladimir.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Vladimir (O Sanguinário Escarlate) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago de batalha · dreno nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "fantasma"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_estase",
    "coreItems": [
      "tormenta_tempestade",
      "impulso_cosmico",
      "rabadon",
      "orbe_infinito",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "criafendas",
        "reason": "Sustentação extra contra composições de muita vida."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Combina perfeitamente com a Poça de Sangue (W)."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura em área no combo E+R."
      }
    ],
    "runes": {
      "keystone": "impeto_gradual",
      "primary": [
        "manto_nimbus",
        "transcendencia",
        "tempestade_crescente"
      ],
      "secondary": "ate_morte"
    },
    "skills": [
      {
        "key": "1",
        "name": "Transfusão",
        "priority": 1,
        "description": "Vladimir rouba vida do inimigo-alvo. Quando sua reserva estiver cheia, Transfusão terá os benefícios de dano e cura drasticamente aumentados por um breve período."
      },
      {
        "key": "2",
        "name": "Poça de Sangue",
        "priority": 2,
        "description": "Vladimir mergulha numa poça de sangue, tornando-se inalvejável por 2s. Além disso, inimigos na poça sofrem redução de Velocidade de Movimento e Vladimir drena Vida deles."
      },
      {
        "key": "3",
        "name": "Maré de Sangue",
        "priority": 3,
        "description": "Vladimir paga com a própria Vida para carregar uma reserva de sangue que, quando desferida, causa dano em área ao seu redor, mas pode ser bloqueada por unidades inimigas."
      },
      {
        "key": "R",
        "name": "Hemopraga",
        "priority": 0,
        "description": "Vladimir infecta uma área com uma praga virulenta. Inimigos afetados recebem dano crescente enquanto durar o efeito. Depois de alguns segundos, Hemopraga causa Dano Mágico aos inimigos infectados e cura Vladimir a cada Campeão inimigo atingido."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Pantheon",
          "championId": "pantheon",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Vladimir tem ferramentas melhores para controlar o ritmo das trocas contra Pantheon.",
          "tip": "Aproveite os primeiros níveis para pressionar Pantheon e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Sylas",
          "championId": "sylas",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Vladimir tem ferramentas melhores para controlar o ritmo das trocas contra Sylas.",
          "tip": "Aproveite os primeiros níveis para pressionar Sylas e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Twisted Fate",
          "championId": "twisted_fate",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Vladimir tem ferramentas melhores para controlar o ritmo das trocas contra Twisted Fate.",
          "tip": "Aproveite os primeiros níveis para pressionar Twisted Fate e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Ryze",
          "championId": "ryze",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Ryze costuma punir erros de posicionamento e vence trocas prolongadas contra Vladimir.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Zed",
          "championId": "zed",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Zed costuma punir erros de posicionamento e vence trocas prolongadas contra Vladimir.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Yasuo",
          "championId": "yasuo",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Yasuo costuma punir erros de posicionamento e vence trocas prolongadas contra Vladimir.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Leona",
      "Nidalee",
      "Shen",
      "Smolder"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Transfusão e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Hemopraga no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "volibear",
    "name": "Volibear",
    "title": "A Tempestade Implacável",
    "lane": "barao",
    "secondaryLane": "selva",
    "tier": "A",
    "roleClass": "Lutador · Tanque",
    "damageType": "Misto",
    "difficulty": "Fácil",
    "winRate": 50.9,
    "pickRate": 6.8,
    "banRate": 3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Volibear.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Volibear (A Tempestade Implacável) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · tanque nas lutas de objetivo",
      "Build otimizada com foco em dano misto e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "ruptor_divino",
      "dente_nashor",
      "semelhança_espiritual",
      "armadura_espinhos",
      "jak_sho"
    ],
    "situationalItems": [
      {
        "itemId": "manopla_glacinata",
        "reason": "Opção mais tanque contra times de dano físico."
      },
      {
        "itemId": "criafendas",
        "reason": "Forte para duelos prolongados."
      },
      {
        "itemId": "forca_natureza",
        "reason": "RM e velocidade para alcançar alvos."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "crescimento_excessivo"
    },
    "skills": [
      {
        "key": "1",
        "name": "Esmagamento Trovejante",
        "priority": 1,
        "description": "Volibear ganha velocidade ao correr na direção dos inimigos, Atordoando e causando dano ao primeiro que Atacar."
      },
      {
        "key": "2",
        "name": "Fúria Selvagem",
        "priority": 2,
        "description": "Volibear causa dano a um inimigo, marcando-o e aplicando efeitos ao contato. Conjurar a habilidade novamente no mesmo alvo causa dano adicional e cura Volibear."
      },
      {
        "key": "3",
        "name": "Divisor de Céus",
        "priority": 3,
        "description": "Volibear invoca um relâmpago em um local, causando dano e Lentidão aos inimigos. Ele também ganhará um Escudo se estiver no raio da explosão."
      },
      {
        "key": "R",
        "name": "Emissário da Tempestade",
        "priority": 0,
        "description": "Volibear salta até um local-alvo, causando dano e Lentidão aos inimigos sob ele, além de receber Vida adicional. Torres inimigas próximas ao local de pouso são temporariamente Desabilitadas."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Shen",
          "championId": "shen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Volibear tem ferramentas melhores para controlar o ritmo das trocas contra Shen.",
          "tip": "Aproveite os primeiros níveis para pressionar Shen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Teemo",
          "championId": "teemo",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Volibear tem ferramentas melhores para controlar o ritmo das trocas contra Teemo.",
          "tip": "Aproveite os primeiros níveis para pressionar Teemo e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Aatrox",
          "championId": "aatrox",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Volibear tem ferramentas melhores para controlar o ritmo das trocas contra Aatrox.",
          "tip": "Aproveite os primeiros níveis para pressionar Aatrox e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Singed",
          "championId": "singed",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Singed costuma punir erros de posicionamento e vence trocas prolongadas contra Volibear.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Olaf",
          "championId": "olaf",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Olaf costuma punir erros de posicionamento e vence trocas prolongadas contra Volibear.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Dr. Mundo",
          "championId": "dr_mundo",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Dr. Mundo costuma punir erros de posicionamento e vence trocas prolongadas contra Volibear.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Sylas",
      "Braum",
      "Hwei",
      "Leona"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Esmagamento Trovejante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Emissário da Tempestade no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "warwick",
    "name": "Warwick",
    "title": "A Ira Desimpedida de Zaun",
    "lane": "selva",
    "secondaryLane": "barao",
    "tier": "A",
    "roleClass": "Lutador · Sustentação",
    "damageType": "Misto",
    "difficulty": "Fácil",
    "winRate": 51.4,
    "pickRate": 8.2,
    "banRate": 4.5,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Warwick.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Warwick (A Ira Desimpedida de Zaun) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · sustentação nas lutas de objetivo",
      "Build otimizada com foco em dano misto e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "espada_rei_destruido",
      "ruptor_divino",
      "hidra_titanica",
      "semelhança_espiritual",
      "armadura_espinhos"
    ],
    "situationalItems": [
      {
        "itemId": "danca_morte",
        "reason": "Aumenta muito a sobrevivência em pouca vida."
      },
      {
        "itemId": "limite_razao",
        "reason": "Combina com o dano mágico da passiva e Q."
      },
      {
        "itemId": "jak_sho",
        "reason": "Resistências altas para lutar na frente."
      }
    ],
    "runes": {
      "keystone": "fortalecimento",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "revitalizar"
    },
    "skills": [
      {
        "key": "1",
        "name": "Presas da Fera",
        "priority": 1,
        "description": "Warwick lança-se à frente e morde seu alvo, causando dano com base em sua Vida máxima e curando a si mesmo com o dano causado."
      },
      {
        "key": "2",
        "name": "Caçada Sangrenta",
        "priority": 2,
        "description": "Warwick detecta inimigos com menos de 50% de Vida, recebendo Velocidade de Movimento ao deslocar-se na direção deles e Velocidade de Ataque ao atacá-los. Quando eles ficarem com menos de 25% de Vida, Warwick entrará em frenesi e esses efeitos triplicarão."
      },
      {
        "key": "3",
        "name": "Uivo Primitivo",
        "priority": 3,
        "description": "Warwick recebe redução de dano por 2,5 segundos. Ao fim do efeito, ou caso seja reativado, ele uiva, fazendo com que inimigos próximos fujam por 1 segundo."
      },
      {
        "key": "R",
        "name": "Coerção Infinita",
        "priority": 0,
        "description": "Warwick salta em uma direção (escalando com a Velocidade de Movimento adicional dele), suprimindo o primeiro Campeão atingido por 1,5s."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Rek'Sai",
          "championId": "rek_sai",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Warwick tem ferramentas melhores para controlar o ritmo das trocas contra Rek'Sai.",
          "tip": "Aproveite os primeiros níveis para pressionar Rek'Sai e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Skarner",
          "championId": "skarner",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Warwick tem ferramentas melhores para controlar o ritmo das trocas contra Skarner.",
          "tip": "Aproveite os primeiros níveis para pressionar Skarner e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Viego",
          "championId": "viego",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Warwick tem ferramentas melhores para controlar o ritmo das trocas contra Viego.",
          "tip": "Aproveite os primeiros níveis para pressionar Viego e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Rengar",
          "championId": "rengar",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Rengar costuma punir erros de posicionamento e vence trocas prolongadas contra Warwick.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Talon",
          "championId": "talon",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Talon costuma punir erros de posicionamento e vence trocas prolongadas contra Warwick.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Graves",
          "championId": "graves",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Graves costuma punir erros de posicionamento e vence trocas prolongadas contra Warwick.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mel",
      "Orianna",
      "Smolder",
      "Yunara"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Presas da Fera e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Coerção Infinita no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "wukong",
    "name": "Wukong",
    "title": "O Macaco Rei",
    "lane": "barao",
    "secondaryLane": "selva",
    "tier": "A",
    "roleClass": "Lutador · Teamfight",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 51.3,
    "pickRate": 7.8,
    "banRate": 4.2,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/MonkeyKing.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Wukong (O Macaco Rei) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · teamfight nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "ruptor_divino",
      "cutelo_negro",
      "sinal_sterak",
      "danca_morte",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "eclipse",
        "reason": "Burst forte em rotas mais frágeis."
      },
      {
        "itemId": "forca_natureza",
        "reason": "Protege contra magos no meio do Ultimate."
      },
      {
        "itemId": "armadura_espinhos",
        "reason": "Corta-cura contra composições de sustain."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "impacto_repentino",
        "triunfo",
        "ate_morte"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Golpe Destruidor",
        "priority": 1,
        "description": "O próximo ataque de Wukong recebe Alcance de Ataque, causa dano adicional e reduz a Armadura do alvo por alguns segundos."
      },
      {
        "key": "2",
        "name": "Guerreiro Trapaceiro",
        "priority": 2,
        "description": "Wukong fica Invisível e avança em uma direção, deixando para trás um clone que atacará inimigos próximos."
      },
      {
        "key": "3",
        "name": "Resplendor das Nuvens",
        "priority": 3,
        "description": "Wukong avança em direção ao inimigo-alvo e conjura imagens de si próprio para atacar inimigos próximos, causando dano aos atingidos."
      },
      {
        "key": "R",
        "name": "Ciclone",
        "priority": 0,
        "description": "Wukong estende seu cajado e gira repetidamente, recebendo Velocidade de Movimento. Inimigos atingidos sofrem dano e são arremessados ao ar."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Garen",
          "championId": "garen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Wukong tem ferramentas melhores para controlar o ritmo das trocas contra Garen.",
          "tip": "Aproveite os primeiros níveis para pressionar Garen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Gwen",
          "championId": "gwen",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Wukong tem ferramentas melhores para controlar o ritmo das trocas contra Gwen.",
          "tip": "Aproveite os primeiros níveis para pressionar Gwen e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kayle",
          "championId": "kayle",
          "lane": "barao",
          "advantage": "forte",
          "reason": "Wukong tem ferramentas melhores para controlar o ritmo das trocas contra Kayle.",
          "tip": "Aproveite os primeiros níveis para pressionar Kayle e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Gnar",
          "championId": "gnar",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Gnar costuma punir erros de posicionamento e vence trocas prolongadas contra Wukong.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Rumble",
          "championId": "rumble",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Rumble costuma punir erros de posicionamento e vence trocas prolongadas contra Wukong.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Nasus",
          "championId": "nasus",
          "lane": "barao",
          "advantage": "fraco",
          "reason": "Nasus costuma punir erros de posicionamento e vence trocas prolongadas contra Wukong.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Rek'Sai",
      "Smolder",
      "Yunara",
      "Ezreal"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Golpe Destruidor e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Ciclone no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "xayah",
    "name": "Xayah",
    "title": "A Rebelde",
    "lane": "dragao",
    "tier": "S",
    "roleClass": "Atirador · Crítico / Controle",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 51.7,
    "pickRate": 8.2,
    "banRate": 5.6,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Xayah.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Xayah (A Rebelde) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · crítico / controle nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "sedenta_sangue",
      "laminas_navori",
      "gume_infinito",
      "lembrete_mortal",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "dancarino_fantasma",
        "reason": "Velocidade de ataque e kiting extra."
      },
      {
        "itemId": "arco_escudo_imortal",
        "reason": "Proteção extra além do R."
      },
      {
        "itemId": "canhao_fumegante",
        "reason": "Alcance para enraizar mais fácil."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "brutal",
        "lenda_espontaneidade",
        "golpe_misericordia"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Punhais Duplos",
        "priority": 1,
        "description": "Xayah arremessa dois punhais que causam dano e deixam cair Plumas que podem retornar para ela."
      },
      {
        "key": "2",
        "name": "Plumagem Mortífera",
        "priority": 2,
        "description": "Xayah cria uma tempestade de lâminas que aumenta seu dano e sua Velocidade de Ataque, além de conceder Velocidade de Movimento ao atacar um Campeão."
      },
      {
        "key": "3",
        "name": "Invocadora das Lâminas",
        "priority": 3,
        "description": "Xayah recolhe todas as Plumas que caíram, causando dano e enraizando os inimigos."
      },
      {
        "key": "R",
        "name": "Tempestade de Plumas",
        "priority": 0,
        "description": "Xayah salta pelo ar, ficando inalvejável e arremessando um leque de punhais, além de deixar cair Plumas que podem voltar para ela."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Miss Fortune",
          "championId": "miss_fortune",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Xayah tem ferramentas melhores para controlar o ritmo das trocas contra Miss Fortune.",
          "tip": "Aproveite os primeiros níveis para pressionar Miss Fortune e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Sivir",
          "championId": "sivir",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Xayah tem ferramentas melhores para controlar o ritmo das trocas contra Sivir.",
          "tip": "Aproveite os primeiros níveis para pressionar Sivir e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Twitch",
          "championId": "twitch",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Xayah tem ferramentas melhores para controlar o ritmo das trocas contra Twitch.",
          "tip": "Aproveite os primeiros níveis para pressionar Twitch e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Nilah",
          "championId": "nilah",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Nilah costuma punir erros de posicionamento e vence trocas prolongadas contra Xayah.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Varus",
          "championId": "varus",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Varus costuma punir erros de posicionamento e vence trocas prolongadas contra Xayah.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Ashe",
          "championId": "ashe",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Ashe costuma punir erros de posicionamento e vence trocas prolongadas contra Xayah.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mordekaiser",
      "Orianna",
      "Shen",
      "Sylas"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Punhais Duplos e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Tempestade de Plumas no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "xin_zhao",
    "name": "Xin Zhao",
    "title": "O Senescal de Demacia",
    "lane": "selva",
    "tier": "A",
    "roleClass": "Lutador · Duelo Inicial",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 50,
    "pickRate": 4.1,
    "banRate": 1.5,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/XinZhao.png",
    "emblemType": "mummy",
    "accentFrom": "#0F3D3E",
    "accentTo": "#34D399",
    "summary": "Xin Zhao (O Senescal de Demacia) atua como tanque · linha de frente no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como lutador · duelo inicial nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "golpear"
    ],
    "boots": "botas_aco",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "forca_trindade",
      "ceu_dividido",
      "sinal_sterak",
      "danca_morte",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "eclipse",
        "reason": "Mais burst e escudo em ganks rápidos."
      },
      {
        "itemId": "cutelo_negro",
        "reason": "Ajuda o time contra tanques."
      },
      {
        "itemId": "forca_natureza",
        "reason": "RM contra dano mágico pesado."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "impacto_repentino",
        "triunfo",
        "ate_morte"
      ],
      "secondary": "lenda_espontaneidade"
    },
    "skills": [
      {
        "key": "1",
        "name": "Golpe de Três Garras",
        "priority": 1,
        "description": "O próximos 3 ataques normais de Xin Zhao causam mais dano. O último arremessa o oponente ao ar."
      },
      {
        "key": "2",
        "name": "Vento Vira Relâmpago",
        "priority": 2,
        "description": "Xin Zhao golpeia à frente com a lança, causando Lentidão e marcando os inimigos atingidos como Desafiados."
      },
      {
        "key": "3",
        "name": "Investida Audaciosa",
        "priority": 3,
        "description": "Xin Zhao avança na direção de um inimigo, ganhando Velocidade de Ataque e causando dano e Lentidão a todos os inimigos na área temporariamente. Esta Habilidade recebe alcance aumentado contra alvos Desafiados."
      },
      {
        "key": "R",
        "name": "Guarda Crescente",
        "priority": 0,
        "description": "Xin Zhao desafia passivamente um inimigo a quem tenha causado dano recentemente. Ao ativar, ele causa dano a inimigos próximos com base na Vida atual deles e Arremessa alvos não Desafiados para trás, tornando-se imune a qualquer dano causado por Campeões fora do círculo criado."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Amumu",
          "championId": "amumu",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Xin Zhao tem ferramentas melhores para controlar o ritmo das trocas contra Amumu.",
          "tip": "Aproveite os primeiros níveis para pressionar Amumu e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Graves",
          "championId": "graves",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Xin Zhao tem ferramentas melhores para controlar o ritmo das trocas contra Graves.",
          "tip": "Aproveite os primeiros níveis para pressionar Graves e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kayn",
          "championId": "kayn",
          "lane": "selva",
          "advantage": "forte",
          "reason": "Xin Zhao tem ferramentas melhores para controlar o ritmo das trocas contra Kayn.",
          "tip": "Aproveite os primeiros níveis para pressionar Kayn e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Evelynn",
          "championId": "evelynn",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Evelynn costuma punir erros de posicionamento e vence trocas prolongadas contra Xin Zhao.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Fiddlesticks",
          "championId": "fiddlesticks",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Fiddlesticks costuma punir erros de posicionamento e vence trocas prolongadas contra Xin Zhao.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Master Yi",
          "championId": "master_yi",
          "lane": "selva",
          "advantage": "fraco",
          "reason": "Master Yi costuma punir erros de posicionamento e vence trocas prolongadas contra Xin Zhao.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Mel",
      "Orianna",
      "Smolder",
      "Yunara"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Golpe de Três Garras e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Guarda Crescente no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "yasuo",
    "name": "Yasuo",
    "title": "O Imperdoável",
    "lane": "meio",
    "secondaryLane": "barao",
    "tier": "A",
    "roleClass": "Escaramuçador · Crítico",
    "damageType": "Físico",
    "difficulty": "Difícil",
    "winRate": 51.3,
    "pickRate": 7.9,
    "banRate": 4.3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Yasuo.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Yasuo (O Imperdoável) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como escaramuçador · crítico nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "dancarino_fantasma",
      "gume_infinito",
      "arco_escudo_imortal",
      "danca_morte",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "espada_rei_destruido",
        "reason": "Excelente contra lutadores/tanques com muita vida."
      },
      {
        "itemId": "limite_razao",
        "reason": "RM e velocidade de ataque contra magos."
      },
      {
        "itemId": "lembrete_mortal",
        "reason": "Corta-cura sem perder crítico."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "ventos_revigorantes"
    },
    "skills": [
      {
        "key": "1",
        "name": "Tempestade de Aço",
        "priority": 1,
        "description": "Golpeia à frente, causando dano a todos os inimigos em linha reta. Ao contato, Tempestade de Aço concede um acúmulo de Tempestade Crescente por alguns segundos. Com 2 acúmulos, Tempestade de Aço desfere um tornado que arremessa inimigos ao ar. Tempestade de Aço é tratada como ataque básico e escala com as mesmas coisas."
      },
      {
        "key": "2",
        "name": "Parede de Vento",
        "priority": 2,
        "description": "Cria uma parede movediça que bloqueia todos os projéteis inimigos por 4 segundos."
      },
      {
        "key": "3",
        "name": "Espada Ágil",
        "priority": 3,
        "description": "Avança e atravessa o inimigo-alvo, causando Dano Mágico. Cada conjuração aumenta o dano do próximo avanço, até um limite máximo. Não pode ser conjurada novamente no mesmo inimigo por alguns segundos. Se Tempestade de Aço for conjurada durante o avanço, o Ataque será circular."
      },
      {
        "key": "R",
        "name": "Último Suspiro",
        "priority": 0,
        "description": "Teletransporta-se para um Campeão inimigo arremessado ao ar, causando Dano Físico e mantendo no ar todos os inimigos da área que foram arremessados ao ar. Concede o máximo de Fluxo, mas zera todos os acúmulos de Tempestade Crescente Por um período moderado a seguir, os Acertos Críticos de Yasuo recebem Penetração de Armadura adicional significativa."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Vex",
          "championId": "vex",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Yasuo tem ferramentas melhores para controlar o ritmo das trocas contra Vex.",
          "tip": "Aproveite os primeiros níveis para pressionar Vex e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Yone",
          "championId": "yone",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Yasuo tem ferramentas melhores para controlar o ritmo das trocas contra Yone.",
          "tip": "Aproveite os primeiros níveis para pressionar Yone e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Zoe",
          "championId": "zoe",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Yasuo tem ferramentas melhores para controlar o ritmo das trocas contra Zoe.",
          "tip": "Aproveite os primeiros níveis para pressionar Zoe e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Viktor",
          "championId": "viktor",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Viktor costuma punir erros de posicionamento e vence trocas prolongadas contra Yasuo.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Aurelion Sol",
          "championId": "aurelion_sol",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Aurelion Sol costuma punir erros de posicionamento e vence trocas prolongadas contra Yasuo.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Akshan",
          "championId": "akshan",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Akshan costuma punir erros de posicionamento e vence trocas prolongadas contra Yasuo.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shyvana",
      "Yunara",
      "Braum",
      "Lee Sin"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Tempestade de Aço e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Último Suspiro no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "yone",
    "name": "Yone",
    "title": "O Inesquecido",
    "lane": "meio",
    "secondaryLane": "barao",
    "tier": "S",
    "roleClass": "Escaramuçador · Crítico",
    "damageType": "Misto",
    "difficulty": "Difícil",
    "winRate": 51.6,
    "pickRate": 7.8,
    "banRate": 5.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Yone.png",
    "emblemType": "knight",
    "accentFrom": "#1E3A5F",
    "accentTo": "#E6B34B",
    "summary": "Yone (O Inesquecido) atua como lutador · duelo no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como escaramuçador · crítico nas lutas de objetivo",
      "Build otimizada com foco em dano misto e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_gargolitica",
    "coreItems": [
      "espada_rei_destruido",
      "dancarino_fantasma",
      "gume_infinito",
      "arco_escudo_imortal",
      "danca_morte"
    ],
    "situationalItems": [
      {
        "itemId": "limite_razao",
        "reason": "Velocidade de ataque e RM contra magos."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Garante impacto seguro com o combo E+R."
      },
      {
        "itemId": "lembrete_mortal",
        "reason": "Corta-cura contra tanques e curandeiros."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "triunfo",
        "lenda_espontaneidade",
        "ate_morte"
      ],
      "secondary": "ventos_revigorantes"
    },
    "skills": [
      {
        "key": "1",
        "name": "Aço Mortal",
        "priority": 1,
        "description": "Golpeia à frente, causando dano a todos os inimigos em linha reta. Ao contato, ganha um acúmulo de Tempestade Crescente por alguns segundos. Com dois acúmulos, Aço Mortal faz Yone avançar com o vento, Arremessando ao ar os inimigos."
      },
      {
        "key": "2",
        "name": "Fenda Espiritual",
        "priority": 2,
        "description": "Ataca à frente, causando dano a todos os inimigos em uma área de cone. Concede um escudo a Yone. O valor do escudo aumenta com base no número de Campeões atingidos pelo golpe. O Tempo de Recarga e o tempo de conjuração de Fenda Espiritual escalam com Velocidade de Ataque."
      },
      {
        "key": "3",
        "name": "Desatar da Alma",
        "priority": 3,
        "description": "O espírito de Yone deixa seu corpo para trás e recebe Velocidade de Movimento. Quando essa habilidade termina, o espírito de Yone volta ao corpo e ele repete parte do dano causado na forma espiritual."
      },
      {
        "key": "R",
        "name": "Destino Selado",
        "priority": 0,
        "description": "Yone teleporta-se para trás do último Campeão em uma linha, desferindo um golpe tão poderoso que puxa na direção dele todos os inimigos atingidos."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Taliyah",
          "championId": "taliyah",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Yone tem ferramentas melhores para controlar o ritmo das trocas contra Taliyah.",
          "tip": "Aproveite os primeiros níveis para pressionar Taliyah e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vel'Koz",
          "championId": "vel_koz",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Yone tem ferramentas melhores para controlar o ritmo das trocas contra Vel'Koz.",
          "tip": "Aproveite os primeiros níveis para pressionar Vel'Koz e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Vladimir",
          "championId": "vladimir",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Yone tem ferramentas melhores para controlar o ritmo das trocas contra Vladimir.",
          "tip": "Aproveite os primeiros níveis para pressionar Vladimir e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Twisted Fate",
          "championId": "twisted_fate",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Twisted Fate costuma punir erros de posicionamento e vence trocas prolongadas contra Yone.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Aurelion Sol",
          "championId": "aurelion_sol",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Aurelion Sol costuma punir erros de posicionamento e vence trocas prolongadas contra Yone.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Zyra",
          "championId": "zyra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Zyra costuma punir erros de posicionamento e vence trocas prolongadas contra Yone.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Yunara",
      "Braum",
      "Lee Sin",
      "Mordekaiser"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Aço Mortal e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Destino Selado no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "yunara",
    "name": "Yunara",
    "title": "A Fé Inabalável",
    "lane": "dragao",
    "tier": "S+",
    "roleClass": "Atirador · Crítico",
    "damageType": "Físico",
    "difficulty": "Fácil",
    "winRate": 54.3,
    "pickRate": 18.8,
    "banRate": 28.6,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Yunara.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Yunara (A Fé Inabalável) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · crítico nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "curar"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "mata_craquens",
      "furacao_runaan",
      "gume_infinito",
      "lembrete_mortal",
      "anjo_guardiao"
    ],
    "situationalItems": [
      {
        "itemId": "sedenta_sangue",
        "reason": "Sustentação excelente para trocas longas."
      },
      {
        "itemId": "dancarino_fantasma",
        "reason": "Mais kiting e velocidade de ataque."
      },
      {
        "itemId": "arco_escudo_imortal",
        "reason": "Escudo salva-vidas contra explosão."
      }
    ],
    "runes": {
      "keystone": "ritmo_fatal",
      "primary": [
        "brutal",
        "lenda_espontaneidade",
        "golpe_misericordia"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Cultivação do Espírito",
        "priority": 1,
        "description": "Yunara recebe Velocidade de Ataque, dano adicional ao contato, e os ataques dela atingem inimigos próximos."
      },
      {
        "key": "2",
        "name": "Arco do Julgamento | Arco da Ruína",
        "priority": 2,
        "description": "Yunara lança uma conta de oração rodopiante que causa dano e Lentidão a inimigos. Se estiver no Estado de Transcendência, Yunara dispara um laser que causa dano e Lentidão a inimigos."
      },
      {
        "key": "3",
        "name": "Passos de Kanmei | Sombra Intocável",
        "priority": 3,
        "description": "Yunara recebe Velocidade de Movimento e efeito Fantasma. Se estiver no Estado de Transcendência, Yunara avançará em uma direção."
      },
      {
        "key": "R",
        "name": "Transcendência do Eu",
        "priority": 0,
        "description": "Yunara entra em um Estado de Transcendência que aprimora suas habilidades básicas."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Varus",
          "championId": "varus",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Yunara tem ferramentas melhores para controlar o ritmo das trocas contra Varus.",
          "tip": "Aproveite os primeiros níveis para pressionar Varus e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Zeri",
          "championId": "zeri",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Yunara tem ferramentas melhores para controlar o ritmo das trocas contra Zeri.",
          "tip": "Aproveite os primeiros níveis para pressionar Zeri e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Corki",
          "championId": "corki",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Yunara tem ferramentas melhores para controlar o ritmo das trocas contra Corki.",
          "tip": "Aproveite os primeiros níveis para pressionar Corki e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Vayne",
          "championId": "vayne",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Vayne costuma punir erros de posicionamento e vence trocas prolongadas contra Yunara.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Ashe",
          "championId": "ashe",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Ashe costuma punir erros de posicionamento e vence trocas prolongadas contra Yunara.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Kai'Sa",
          "championId": "kai_sa",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Kai'Sa costuma punir erros de posicionamento e vence trocas prolongadas contra Yunara.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shyvana",
      "Ambessa",
      "Hwei",
      "Leona"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Cultivação do Espírito e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Transcendência do Eu no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "yuumi",
    "name": "Yuumi",
    "title": "A Gata Mágica",
    "lane": "suporte",
    "tier": "S",
    "roleClass": "Suporte · Encantador",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 51.2,
    "pickRate": 6.6,
    "banRate": 12.1,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Yuumi.png",
    "emblemType": "wand",
    "accentFrom": "#3B1D7A",
    "accentTo": "#C084FC",
    "summary": "Yuumi (A Gata Mágica) atua como encantador · proteção no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como suporte · encantador nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "exaustao",
      "incendiar"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_medalhao",
    "coreItems": [
      "eco_harmonico",
      "turibulo_ardente",
      "cajado_agua_fluida",
      "nucleo_aurora",
      "rabadon"
    ],
    "situationalItems": [
      {
        "itemId": "redencao",
        "reason": "Cura em área poderosa sem sair do aliado."
      },
      {
        "itemId": "bencao_mikael",
        "reason": "Limpa CC do carregador no momento certo."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura aplicado fácil com o Q."
      }
    ],
    "runes": {
      "keystone": "aery",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "revitalizar"
      ],
      "secondary": "tempestade_crescente"
    },
    "skills": [
      {
        "key": "1",
        "name": "Projétil Errante",
        "priority": 1,
        "description": "Yuumi dispara um projétil, causando dano e Lentidão ao primeiro alvo que atingir. O projétil causa dano adicional e a Lentidão é fortalecida se demorar pelo menos 1,35s para chegar até o alvo. Enquanto Yuumi estiver com o Melhor Amigo, a Lentidão sempre será fortalecida e a Campeã concederá dano adicional ao contato para o aliado. Enquanto ela estiver Conectada, o projétil poderá ser controlado pelo cursor do mouse por um breve período."
      },
      {
        "key": "2",
        "name": "Você e Eu!",
        "priority": 2,
        "description": "Yuumi avança em direção a um aliado-alvo, tornando-se inalvejável por qualquer ataque, exceto de torres. Enquanto Conectada ao Melhor Amigo, ela recebe Resistência do Escudo e Cura, e concede cura ao contato para o aliado."
      },
      {
        "key": "3",
        "name": "Frenética",
        "priority": 3,
        "description": "Protege Yuumi com um Escudo e aumenta a Velocidade de Movimento e a Velocidade de Ataque. Se ela estiver conectada, isso afetará o aliado em vez dela."
      },
      {
        "key": "R",
        "name": "Capítulo Final",
        "priority": 0,
        "description": "Yuumi canaliza cinco ondas que causam dano a inimigos e curam aliados. Ela também pode se mover, se conectar e conjurar Frenética! durante a canalização. Enquanto estiver com o Melhor Amigo, esta Habilidade também seguirá o cursor do mouse."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Soraka",
          "championId": "soraka",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Yuumi tem ferramentas melhores para controlar o ritmo das trocas contra Soraka.",
          "tip": "Aproveite os primeiros níveis para pressionar Soraka e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Alistar",
          "championId": "alistar",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Yuumi tem ferramentas melhores para controlar o ritmo das trocas contra Alistar.",
          "tip": "Aproveite os primeiros níveis para pressionar Alistar e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Blitzcrank",
          "championId": "blitzcrank",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Yuumi tem ferramentas melhores para controlar o ritmo das trocas contra Blitzcrank.",
          "tip": "Aproveite os primeiros níveis para pressionar Blitzcrank e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Thresh",
          "championId": "thresh",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Thresh costuma punir erros de posicionamento e vence trocas prolongadas contra Yuumi.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Bardo",
          "championId": "bardo",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Bardo costuma punir erros de posicionamento e vence trocas prolongadas contra Yuumi.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Lulu",
          "championId": "lulu",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Lulu costuma punir erros de posicionamento e vence trocas prolongadas contra Yuumi.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Yunara",
      "Ezreal",
      "Lee Sin",
      "Mel"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Projétil Errante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Capítulo Final no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "zed",
    "name": "Zed",
    "title": "O Mestre das Sombras",
    "lane": "meio",
    "secondaryLane": "selva",
    "tier": "S",
    "roleClass": "Assassino · Sombras",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 52,
    "pickRate": 9.7,
    "banRate": 8.5,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Zed.png",
    "emblemType": "axe",
    "accentFrom": "#581C1C",
    "accentTo": "#F59E0B",
    "summary": "Zed (O Mestre das Sombras) atua como assassino físico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como assassino · sombras nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_protobelt",
    "coreItems": [
      "lamina_youmuu",
      "a_coletora",
      "serracao_serylda",
      "limiar_noite",
      "arco_axioma"
    ],
    "situationalItems": [
      {
        "itemId": "presa_serpente",
        "reason": "Anula escudos que salvam o alvo do R."
      },
      {
        "itemId": "crepusculo_draktharr",
        "reason": "Mais explosão imediata em alvos frágeis."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Proteção final contra foco."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "impacto_repentino",
        "globos_oculares",
        "golpe_misericordia"
      ],
      "secondary": "transcendencia"
    },
    "skills": [
      {
        "key": "1",
        "name": "Shuriken Laminado",
        "priority": 1,
        "description": "Zed e suas sombras arremessam seus shurikens. Cada shuriken causa dano em todos os inimigos atingidos."
      },
      {
        "key": "2",
        "name": "Sombra Viva",
        "priority": 2,
        "description": "Efeito passivo: Zed recebe energia sempre que ele e suas sombras atingem um inimigo com a mesma habilidade. A energia só pode ser recebida uma vez a cada conjuração de habilidade. Ativo: A sombra de Zed avança e fica no mesmo lugar por alguns segundos. Quando Sombra Viva é reativada, Zed troca de posição com sua sombra."
      },
      {
        "key": "3",
        "name": "Corte Sombrio",
        "priority": 3,
        "description": "Zed e as Sombras dele atacam, causando dano a inimigos próximos. Inimigos atingidos pelo corte de uma Sombra sofrem Lentidão."
      },
      {
        "key": "R",
        "name": "Marca Fatal",
        "priority": 0,
        "description": "Zed se torna inalvejável e avança contra um Campeão inimigo para marcá-lo. Após 3 segundos, a marca é ativada, repetindo parte de todo o dano que Zed causou ao alvo enquanto ele estava marcado."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Orianna",
          "championId": "orianna",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Zed tem ferramentas melhores para controlar o ritmo das trocas contra Orianna.",
          "tip": "Aproveite os primeiros níveis para pressionar Orianna e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Swain",
          "championId": "swain",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Zed tem ferramentas melhores para controlar o ritmo das trocas contra Swain.",
          "tip": "Aproveite os primeiros níveis para pressionar Swain e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Taliyah",
          "championId": "taliyah",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Zed tem ferramentas melhores para controlar o ritmo das trocas contra Taliyah.",
          "tip": "Aproveite os primeiros níveis para pressionar Taliyah e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Pantheon",
          "championId": "pantheon",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Pantheon costuma punir erros de posicionamento e vence trocas prolongadas contra Zed.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Diana",
          "championId": "diana",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Diana costuma punir erros de posicionamento e vence trocas prolongadas contra Zed.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Viktor",
          "championId": "viktor",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Viktor costuma punir erros de posicionamento e vence trocas prolongadas contra Zed.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Yunara",
      "Braum",
      "Lee Sin",
      "Mordekaiser"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Shuriken Laminado e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Marca Fatal no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "zeri",
    "name": "Zeri",
    "title": "A Faísca de Zaun",
    "lane": "dragao",
    "tier": "S",
    "roleClass": "Atirador · Mobilidade",
    "damageType": "Físico",
    "difficulty": "Média",
    "winRate": 52.2,
    "pickRate": 10.7,
    "banRate": 9.7,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Zeri.png",
    "emblemType": "rocket",
    "accentFrom": "#581C87",
    "accentTo": "#EC4899",
    "summary": "Zeri (A Faísca de Zaun) atua como atirador de crítico no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como atirador · mobilidade nas lutas de objetivo",
      "Build otimizada com foco em dano físico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "fantasma"
    ],
    "boots": "grevas_vorazes",
    "enchantment": "enc_estase",
    "coreItems": [
      "forca_trindade",
      "lamina_tempestade",
      "gume_infinito",
      "lembrete_mortal",
      "sedenta_sangue"
    ],
    "situationalItems": [
      {
        "itemId": "furacao_runaan",
        "reason": "Ótima sinergia com o Ultimate em área."
      },
      {
        "itemId": "arco_escudo_imortal",
        "reason": "Sobrevive ao mergulhar no R."
      },
      {
        "itemId": "anjo_guardiao",
        "reason": "Último item seguro."
      }
    ],
    "runes": {
      "keystone": "conquistador",
      "primary": [
        "lenda_espontaneidade",
        "dilacerar",
        "triunfo"
      ],
      "secondary": "osso_revestido"
    },
    "skills": [
      {
        "key": "1",
        "name": "Rajada Reluzente",
        "priority": 1,
        "description": "Rajada Reluzente dispara 7 projéteis que causam Dano de Ataque ao primeiro inimigo atingido. Esta Habilidade é considerada um Ataque."
      },
      {
        "key": "2",
        "name": "Laser de Ultrachoque",
        "priority": 2,
        "description": "Zeri dispara um pulso elétrico que causa dano e Lentidão ao primeiro inimigo atingido. Se o pulso atingir uma parede, ele se transforma em um laser de longo alcance."
      },
      {
        "key": "3",
        "name": "Faísca Acelerada",
        "priority": 3,
        "description": "Zeri avança por uma curta distância e energiza Rajada Reluzente para atravessar os inimigos. Ela pode saltar e deslizar por qualquer terreno que tocar."
      },
      {
        "key": "R",
        "name": "Impacto Eletrizante",
        "priority": 0,
        "description": "Zeri descarrega uma grande explosão elétrica e se sobrecarrega, recebendo dano aumentado e Velocidade de Movimento cumulativa que se redefine e aumenta sempre que atinge um Campeão inimigo. Durante esse período, Rajada Reluzente se transforma em um disparo triplo mais rápido que faz ricochetear relâmpagos entre os inimigos."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Corki",
          "championId": "corki",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Zeri tem ferramentas melhores para controlar o ritmo das trocas contra Corki.",
          "tip": "Aproveite os primeiros níveis para pressionar Corki e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Jhin",
          "championId": "jhin",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Zeri tem ferramentas melhores para controlar o ritmo das trocas contra Jhin.",
          "tip": "Aproveite os primeiros níveis para pressionar Jhin e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Kalista",
          "championId": "kalista",
          "lane": "dragao",
          "advantage": "forte",
          "reason": "Zeri tem ferramentas melhores para controlar o ritmo das trocas contra Kalista.",
          "tip": "Aproveite os primeiros níveis para pressionar Kalista e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Draven",
          "championId": "draven",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Draven costuma punir erros de posicionamento e vence trocas prolongadas contra Zeri.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Jinx",
          "championId": "jinx",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Jinx costuma punir erros de posicionamento e vence trocas prolongadas contra Zeri.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Samira",
          "championId": "samira",
          "lane": "dragao",
          "advantage": "fraco",
          "reason": "Samira costuma punir erros de posicionamento e vence trocas prolongadas contra Zeri.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Nidalee",
      "Rek'Sai",
      "Shyvana",
      "Ambessa"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Rajada Reluzente e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Impacto Eletrizante no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "ziggs",
    "name": "Ziggs",
    "title": "O Especialista em Hexplosivos",
    "lane": "meio",
    "tier": "B",
    "roleClass": "Mago · Cerco / Torres",
    "damageType": "Mágico",
    "difficulty": "Fácil",
    "winRate": 49.5,
    "pickRate": 3.8,
    "banRate": 3.3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ziggs.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Ziggs (O Especialista em Hexplosivos) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · cerco / torres nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "barreira"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "eco_luden",
      "foco_horizonte",
      "liandry",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "perdicao_lich",
        "reason": "Destrói torres ainda mais rápido com a passiva."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura de longa distância."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Sobrevivência contra assassinos."
      }
    ],
    "runes": {
      "keystone": "cometa_arcano",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "chamuscar"
      ],
      "secondary": "demolir"
    },
    "skills": [
      {
        "key": "1",
        "name": "Bomba Saltitante",
        "priority": 1,
        "description": "Ziggs arremessa uma bomba que causa Dano Mágico."
      },
      {
        "key": "2",
        "name": "Carga Concentrada",
        "priority": 2,
        "description": "Ziggs arremessa uma carga explosiva que detona depois de um intervalo ou quando a Habilidade é ativada novamente. A explosão causa Dano Mágico a inimigos, arremessando-os para longe. Ziggs também é empurrado, mas não sofre dano. Ziggs pode também usar Carga para Hexplodir torres inimigas vulneráveis."
      },
      {
        "key": "3",
        "name": "Campo Minado de Hexplosivos",
        "priority": 3,
        "description": "Ziggs espalha minas de proximidade que detonam ao contato com inimigos, causando Dano Mágico e redução de velocidade. Várias detonações de minas no mesmo alvo causam dano reduzido."
      },
      {
        "key": "R",
        "name": "Bomba Megainfernal",
        "priority": 0,
        "description": "Ziggs põe para funcionar sua maior criação, a Bomba Megainfernal, arremessando-a de uma enorme distância. Inimigos no centro da detonação recebem mais dano do que aqueles mais distantes."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Lux",
          "championId": "lux",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Ziggs tem ferramentas melhores para controlar o ritmo das trocas contra Lux.",
          "tip": "Aproveite os primeiros níveis para pressionar Lux e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Orianna",
          "championId": "orianna",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Ziggs tem ferramentas melhores para controlar o ritmo das trocas contra Orianna.",
          "tip": "Aproveite os primeiros níveis para pressionar Orianna e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Swain",
          "championId": "swain",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Ziggs tem ferramentas melhores para controlar o ritmo das trocas contra Swain.",
          "tip": "Aproveite os primeiros níveis para pressionar Swain e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Mel",
          "championId": "mel",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Mel costuma punir erros de posicionamento e vence trocas prolongadas contra Ziggs.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Fizz",
          "championId": "fizz",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Fizz costuma punir erros de posicionamento e vence trocas prolongadas contra Ziggs.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Veigar",
          "championId": "veigar",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Veigar costuma punir erros de posicionamento e vence trocas prolongadas contra Ziggs.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Shen",
      "Smolder",
      "Ambessa",
      "Ezreal"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Bomba Saltitante e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Bomba Megainfernal no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "zilean",
    "name": "Zilean",
    "title": "O Guardião do Tempo",
    "lane": "suporte",
    "secondaryLane": "meio",
    "tier": "S",
    "roleClass": "Suporte · Utilidade / Reviver",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 53,
    "pickRate": 6.5,
    "banRate": 4.6,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Zilean.png",
    "emblemType": "wand",
    "accentFrom": "#3B1D7A",
    "accentTo": "#C084FC",
    "summary": "Zilean (O Guardião do Tempo) atua como encantador · proteção no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como suporte · utilidade / reviver nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "exaustao"
    ],
    "boots": "botas_lucidez",
    "enchantment": "enc_medalhao",
    "coreItems": [
      "cajado_arcanjo",
      "impulso_cosmico",
      "mandato_imperial",
      "redencao",
      "hino_belico_shurelya"
    ],
    "situationalItems": [
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Garante sobrevivência se guardarem o foco em você."
      },
      {
        "itemId": "morellonomicon",
        "reason": "Corta-cura em área nas bombas."
      },
      {
        "itemId": "rabadon",
        "reason": "Aumenta muito a vida devolvida pelo R."
      }
    ],
    "runes": {
      "keystone": "aery",
      "primary": [
        "faixa_mana",
        "transcendencia",
        "arcanista_axioma"
      ],
      "secondary": "biscoitos"
    },
    "skills": [
      {
        "key": "1",
        "name": "Bomba-relógio",
        "priority": 1,
        "description": "Arremessa uma bomba no local-alvo, que gruda em unidades que se aproximarem (priorizando Campeões). Ela detona após 3 segundos, causando dano em área. Se uma Bomba-relógio for detonada antecipadamente por outra, o efeito também atordoa inimigos."
      },
      {
        "key": "2",
        "name": "Retroceder",
        "priority": 2,
        "description": "Zilean pode se preparar para confrontos futuros, reduzindo o Tempo de Recarga de suas outras habilidades básicas."
      },
      {
        "key": "3",
        "name": "Distorção no Tempo",
        "priority": 3,
        "description": "Zilean manipula o tempo ao redor de qualquer unidade, causando Lentidão a um inimigo ou concedendo Velocidade de Movimento a um aliado por um curto período."
      },
      {
        "key": "R",
        "name": "Alteração Temporal",
        "priority": 0,
        "description": "Zilean coloca uma runa protetora do tempo em um Campeão aliado, teletransportando-o de volta no tempo se ele receber um dano letal."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Janna",
          "championId": "janna",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Zilean tem ferramentas melhores para controlar o ritmo das trocas contra Janna.",
          "tip": "Aproveite os primeiros níveis para pressionar Janna e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Lulu",
          "championId": "lulu",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Zilean tem ferramentas melhores para controlar o ritmo das trocas contra Lulu.",
          "tip": "Aproveite os primeiros níveis para pressionar Lulu e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Nami",
          "championId": "nami",
          "lane": "suporte",
          "advantage": "forte",
          "reason": "Zilean tem ferramentas melhores para controlar o ritmo das trocas contra Nami.",
          "tip": "Aproveite os primeiros níveis para pressionar Nami e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Karma",
          "championId": "karma",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Karma costuma punir erros de posicionamento e vence trocas prolongadas contra Zilean.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Leona",
          "championId": "leona",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Leona costuma punir erros de posicionamento e vence trocas prolongadas contra Zilean.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Senna",
          "championId": "senna",
          "lane": "suporte",
          "advantage": "fraco",
          "reason": "Senna costuma punir erros de posicionamento e vence trocas prolongadas contra Zilean.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Sylas",
      "Ambessa",
      "Hwei",
      "Lissandra"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Bomba-relógio e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Alteração Temporal no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "zoe",
    "name": "Zoe",
    "title": "O Aspecto do Crepúsculo",
    "lane": "meio",
    "tier": "A",
    "roleClass": "Mago · Artilharia / Pick",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 51.4,
    "pickRate": 8.2,
    "banRate": 0.8,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Zoe.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Zoe (O Aspecto do Crepúsculo) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · artilharia / pick nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "eco_luden",
      "foco_horizonte",
      "orbe_infinito",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "perdicao_lich",
        "reason": "Excelente para fechar dano com a passiva."
      },
      {
        "itemId": "tormenta_tempestade",
        "reason": "Explosão brutal em um único Q."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Salva caso erre a bolha (E)."
      }
    ],
    "runes": {
      "keystone": "eletrocutar",
      "primary": [
        "golpe_baixo",
        "faixa_mana",
        "transcendencia"
      ],
      "secondary": "chamuscar"
    },
    "skills": [
      {
        "key": "1",
        "name": "Estrela Desviada!",
        "priority": 1,
        "description": "Zoe dispara um projétil que pode ser redirecionado durante o percurso. Causa mais dano quanto maior for a distância percorrida em linha reta."
      },
      {
        "key": "2",
        "name": "Roubo Arcano",
        "priority": 2,
        "description": "Zoe pode apanhar os vestígios das conjurações de Feitiço de Invocador ou de itens ativos do inimigo para que ela mesma os conjure. Sempre que ela conjura um Feitiço de Invocador, ela ganha 3 projéteis que são disparados contra o alvo mais próximo."
      },
      {
        "key": "3",
        "name": "Bolha do Soninho",
        "priority": 3,
        "description": "Faz com que o alvo fique sonolento e depois adormeça. Enquanto estiver adormecido, a Resistência Mágica do alvo é reduzida. A primeira fonte de dano que interromper o sono é dobrada, até determinado limite."
      },
      {
        "key": "R",
        "name": "Salto Dimensional",
        "priority": 0,
        "description": "Teleporta-se para uma posição próxima por 1s, depois se teleporta de volta."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Viktor",
          "championId": "viktor",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Zoe tem ferramentas melhores para controlar o ritmo das trocas contra Viktor.",
          "tip": "Aproveite os primeiros níveis para pressionar Viktor e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Yone",
          "championId": "yone",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Zoe tem ferramentas melhores para controlar o ritmo das trocas contra Yone.",
          "tip": "Aproveite os primeiros níveis para pressionar Yone e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Zyra",
          "championId": "zyra",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Zoe tem ferramentas melhores para controlar o ritmo das trocas contra Zyra.",
          "tip": "Aproveite os primeiros níveis para pressionar Zyra e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Vladimir",
          "championId": "vladimir",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Vladimir costuma punir erros de posicionamento e vence trocas prolongadas contra Zoe.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Hwei",
          "championId": "hwei",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Hwei costuma punir erros de posicionamento e vence trocas prolongadas contra Zoe.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Aurelion Sol",
          "championId": "aurelion_sol",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Aurelion Sol costuma punir erros de posicionamento e vence trocas prolongadas contra Zoe.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Smolder",
      "Ambessa",
      "Ezreal",
      "Leona"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Estrela Desviada! e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Salto Dimensional no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  },
  {
    "id": "zyra",
    "name": "Zyra",
    "title": "A Ascensão dos Espinhos",
    "lane": "meio",
    "secondaryLane": "suporte",
    "tier": "A",
    "roleClass": "Mago · Controle de Área",
    "damageType": "Mágico",
    "difficulty": "Média",
    "winRate": 50.7,
    "pickRate": 6.1,
    "banRate": 3,
    "image": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Zyra.png",
    "emblemType": "clock",
    "accentFrom": "#172554",
    "accentTo": "#60A5FA",
    "summary": "Zyra (A Ascensão dos Espinhos) atua como mago de controle no Wild Rift. Use a build recomendada abaixo para extrair o máximo do campeão no meta do Patch 7.3.",
    "strengths": [
      "Boa presença como mago · controle de área nas lutas de objetivo",
      "Build otimizada com foco em dano mágico e consistência",
      "Sinergia forte com escolhas S+ do Patch 7.3"
    ],
    "weaknesses": [
      "Adapte itens situacionais e posicionamento conforme a composição inimiga",
      "Vulnerável quando fica fora de posição ou sem os feitiços prontos"
    ],
    "spells": [
      "flash",
      "incendiar"
    ],
    "boots": "botas_mana",
    "enchantment": "enc_estase",
    "coreItems": [
      "liandry",
      "cetro_rylai",
      "tocha_chama_negra",
      "rabadon",
      "cajado_vazio"
    ],
    "situationalItems": [
      {
        "itemId": "morellonomicon",
        "reason": "As plantas mantêm corta-cura ativo o tempo todo."
      },
      {
        "itemId": "ampulheta_zhonya",
        "reason": "Fica segura após soltar E+R."
      },
      {
        "itemId": "mandato_imperial",
        "reason": "Ótimo item barato quando jogar suporte."
      }
    ],
    "runes": {
      "keystone": "cometa_arcano",
      "primary": [
        "chamuscar",
        "faixa_mana",
        "transcendencia"
      ],
      "secondary": "golpe_baixo"
    },
    "skills": [
      {
        "key": "1",
        "name": "Farpas Mortais",
        "priority": 1,
        "description": "Vinhas espessas se espalham pelo chão e explodem em farpas, causando Dano Mágico a inimigos dentro da área. Se conjurada perto de uma semente, Farpas Mortais faz surgir uma planta Cospe-Espinhos, que dispara contra inimigos distantes."
      },
      {
        "key": "2",
        "name": "Crescimento Desenfreado",
        "priority": 2,
        "description": "Zyra planta uma semente com duração de 60s. Conjurar Farpas Mortais e Pântano das Raízes perto das sementes fará surgir plantas que lutam por Zyra. Zyra pode armazenar várias sementes ao mesmo tempo, e abater inimigos reduz o tempo de recarga de Crescimento Desenfreado."
      },
      {
        "key": "3",
        "name": "Pântano das Raízes",
        "priority": 3,
        "description": "Zyra lança vinhas pelo chão para prenderem seu alvo, causando dano e enraizando inimigos atingidos. Se conjurada próxima a uma semente, Pântano das Raízes faz surgir Vinhas Ásperas com ataques de curta distância que reduzem a Velocidade de Movimento do inimigo."
      },
      {
        "key": "R",
        "name": "Espinhos Sufocantes",
        "priority": 0,
        "description": "Zyra invoca raízes retorcidas no local-alvo, causando dano a inimigos conforme elas se expandem e arremessando-os ao ar quando se contraem. Plantas ao alcance das raízes ficam enfurecidas."
      }
    ],
    "matchups": {
      "strongAgainst": [
        {
          "championName": "Zoe",
          "championId": "zoe",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Zyra tem ferramentas melhores para controlar o ritmo das trocas contra Zoe.",
          "tip": "Aproveite os primeiros níveis para pressionar Zoe e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Akali",
          "championId": "akali",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Zyra tem ferramentas melhores para controlar o ritmo das trocas contra Akali.",
          "tip": "Aproveite os primeiros níveis para pressionar Akali e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        },
        {
          "championName": "Aurora",
          "championId": "aurora",
          "lane": "meio",
          "advantage": "forte",
          "reason": "Zyra tem ferramentas melhores para controlar o ritmo das trocas contra Aurora.",
          "tip": "Aproveite os primeiros níveis para pressionar Aurora e controle os objetivos do rio.",
          "archetypeColor": "#34D399"
        }
      ],
      "weakAgainst": [
        {
          "championName": "Norra",
          "championId": "norra",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Norra costuma punir erros de posicionamento e vence trocas prolongadas contra Zyra.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Katarina",
          "championId": "katarina",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Katarina costuma punir erros de posicionamento e vence trocas prolongadas contra Zyra.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        },
        {
          "championName": "Galio",
          "championId": "galio",
          "lane": "meio",
          "advantage": "fraco",
          "reason": "Galio costuma punir erros de posicionamento e vence trocas prolongadas contra Zyra.",
          "tip": "Jogue com paciência perto da torre e peça apoio do caçador antes de avançar.",
          "archetypeColor": "#FB7185"
        }
      ]
    },
    "synergies": [
      "Smolder",
      "Ambessa",
      "Ezreal",
      "Leona"
    ],
    "gamePlan": [
      {
        "phase": "Início",
        "timeRange": "0–5 min",
        "title": "Segurança e ouro inicial",
        "tip": "Priorize farmar bem, faça trocas curtas usando Farpas Mortais e garanta visão antes dos primeiros objetivos."
      },
      {
        "phase": "Meio",
        "timeRange": "5–12 min",
        "title": "Lutar pelos Dragões",
        "tip": "Com seus dois primeiros itens prontos, participe das lutas pelo rio e ajude o time a derrubar torres."
      },
      {
        "phase": "Fim de jogo",
        "timeRange": "12+ min",
        "title": "Executar sua função na luta",
        "tip": "Use Espinhos Sufocantes no momento certo junto da sua equipe e use seus itens defensivos e posicionamento para sobreviver."
      }
    ],
    "patchNote": "Build e runas revisadas para máxima sinergia no Patch 7.3 (Wild Rift)."
  }
];
