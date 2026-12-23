export interface PatchChampionRelease {
  id: string;
  date: string;
  note: string;
}

export interface PatchHighlight {
  category: 'Itens e Runas' | 'Gameplay e Mapa' | 'Ranqueada e Modos' | 'Visual';
  title: string;
  description: string;
}

export interface PatchNoteEntry {
  version: '7.3' | '7.2' | '7.1' | '7.0';
  title: string;
  releaseDate: string;
  season: string;
  isCurrent?: boolean;
  summary: string;
  newChampions: PatchChampionRelease[];
  highlights: PatchHighlight[];
  subPatches: string;
  officialUrl: string;
}

export const PATCH_NOTES: PatchNoteEntry[] = [
  {
    version: '7.3',
    title: 'Reforma dos Atiradores e Novos Modos',
    releaseDate: 'Setembro – Dezembro de 2026',
    season: 'Temporada Ranqueada S23',
    isCurrent: true,
    summary:
      'Grande atualização voltada aos atiradores (ADC), reformulação da Selva e do Golpear, chegada de Hwei, Sylas e Rek’Sai e novos ajustes de balanceamento.',
    newChampions: [
      {
        id: 'hwei',
        date: '22 set 2026',
        note: 'Mago de longo alcance com várias combinações de habilidades para dano, controle e utilidade.',
      },
      {
        id: 'sylas',
        date: '12 nov 2026',
        note: 'Mago/lutador explosivo que rouba e usa a Ultimate dos campeões inimigos.',
      },
      {
        id: 'rek_sai',
        date: '04 dez 2026',
        note: 'Caçadora da Selva focada em mobilidade com túneis, rastreamento e iniciação rápida.',
      },
    ],
    highlights: [
      {
        category: 'Itens e Runas',
        title: 'Reforma dos atiradores e crítico',
        description:
          'O dano base de acerto crítico subiu de 175% para 200%, o limite de velocidade de ataque aumentou de 2,5 para 3,0 e a loja de itens ADC foi reorganizada.',
      },
      {
        category: 'Itens e Runas',
        title: 'Nova runa Lenda: Aceleração',
        description:
          'Substituiu Lenda: Tenacidade para reduzir o excesso de imunidade a controle de grupo e dar Aceleração de Habilidade progressiva.',
      },
      {
        category: 'Gameplay e Mapa',
        title: 'Selva, Golpear e Teleporte',
        description:
          'O Golpear passou a causar dano verdadeiro escalonado conforme os atributos do jogador, monstros épicos ficaram mais resistentes e o Teleporte recebeu ajustes na Rota do Barão.',
      },
      {
        category: 'Ranqueada e Modos',
        title: 'Temporada S23 e Rift Rumble',
        description:
          'A S23 trouxe 5 banimentos já em elos intermediários (Platina a Diamante) e o novo modo 3v3v3 Rift Rumble, além de novos Aprimoramentos no AAA ARAM.',
      },
    ],
    subPatches:
      'Mini-patches 7.3a até 7.3i: ajustes contínuos em Ezreal, Kayle, Fizz, Viego, Tristana, Seraphine e Rek’Sai.',
    officialUrl: 'https://wildrift.leagueoflegends.com/pt-br/news/game-updates/',
  },
  {
    version: '7.2',
    title: 'Reforma de Itens de Mago e Botas',
    releaseDate: 'Julho – Setembro de 2026',
    season: 'Temporada Ranqueada S22',
    summary:
      'Um dos patches que mais mudou o jogo no ano: fim dos encantamentos universais de botas, reforma nos itens de mago, chegada de Yunara e Cho’Gath e atualização visual da Ahri.',
    newChampions: [
      {
        id: 'yunara',
        date: '09 jul 2026',
        note: 'Atiradora de Ionia com dano misto (físico e mágico) forte contra composições de tanques.',
      },
      {
        id: 'cho_gath',
        date: 'Julho 2026',
        note: 'Tanque do Vazio que cresce de tamanho e acumula vida permanente com a Ultimate.',
      },
    ],
    highlights: [
      {
        category: 'Itens e Runas',
        title: 'Coroa removida e fundida ao Véu da Banshee',
        description:
          'A Coroa da Rainha Despedaçada saiu da loja; seu papel defensivo contra explosão e pick-offs foi incorporado ao Véu da Banshee.',
      },
      {
        category: 'Itens e Runas',
        title: 'Mudança nos encantamentos e botas',
        description:
          'Efeitos ativos antes ligados às botas passaram a disputar espaço como itens completos na loja, e botas de nível 2/3 foram rebalanceadas (como o retorno de tenacidade aos Passos de Mercúrio).',
      },
      {
        category: 'Visual',
        title: 'Atualização visual (ASU) da Ahri',
        description:
          'Modelo reconstruído, animações mais naturais nas caudas, efeitos mais limpos nas habilidades e skins antigas atualizadas.',
      },
      {
        category: 'Ranqueada e Modos',
        title: 'Temporada S22',
        description:
          'Skin de recompensa Renekton Eminência Gloriosa e revisão do sistema de progressão das ranqueadas (fim de mecânicas antigas como Fortitude).',
      },
    ],
    subPatches:
      'Mini-patches 7.2b até 7.2e: fortalecimentos em Cho’Gath, Jinx, Syndra, Janna e Nautilus; ajustes em Nilah, Vi e Swain.',
    officialUrl: 'https://wildrift.leagueoflegends.com/pt-br/news/game-updates/',
  },
  {
    version: '7.1',
    title: 'Flat Out (Temporada de Velocidade)',
    releaseDate: 'Abril – Junho de 2026',
    season: 'Temporada Ranqueada S21',
    summary:
      'Atualização do motor gráfico do jogo, grande revisão no sistema de runas e chegada de K’Sante, Taliyah e Skarner ao Wild Rift.',
    newChampions: [
      {
        id: 'ksante',
        date: '09 abr 2026',
        note: 'Tanque e duelista técnico da Rota do Barão que alterna entre defesa e forma agressiva.',
      },
      {
        id: 'taliyah',
        date: 'Maio 2026',
        note: 'Maga de controle lançada no 7.1e, forte em rotações pelo mapa com sua parede.',
      },
      {
        id: 'skarner',
        date: '12 jun 2026',
        note: 'Tanque iniciador da Selva com bastante controle de grupo para lutas em equipe.',
      },
    ],
    highlights: [
      {
        category: 'Gameplay e Mapa',
        title: 'Atualização do motor gráfico',
        description:
          'Melhorias de desempenho, efeitos visuais aprimorados em várias skins e menos travamentos durante as partidas.',
      },
      {
        category: 'Itens e Runas',
        title: 'Revisão do sistema de runas',
        description:
          'Runas reorganizadas com novas opções de árvore e remoção/rework de runas antigas (como Aprimoramento Glacial) para abrir mais variedade de builds.',
      },
      {
        category: 'Ranqueada e Modos',
        title: 'AAA ARAM e Arena',
        description:
          'Novos Aprimoramentos temáticos de velocidade no AAA ARAM e suporte ampliado para grupos de até 6 jogadores (3 duplas) na Arena.',
      },
    ],
    subPatches:
      'Mini-patches 7.1c até 7.1h: balanceamentos em Garen, Vayne, Urgot, itens e runas.',
    officialUrl: 'https://wildrift.leagueoflegends.com/pt-br/news/game-updates/',
  },
  {
    version: '7.0',
    title: 'Celebrações de Ionia',
    releaseDate: 'Janeiro – Março de 2026',
    season: 'Temporada Ranqueada S20',
    summary:
      'Início do ciclo 7.x com o novo mapa temático de Ionia, AAA ARAM virando modo permanente e lançamento de Smolder e Mel.',
    newChampions: [
      {
        id: 'smolder',
        date: '22 jan 2026',
        note: 'Atirador dragão de escala que acumula cargas na Habilidade 1 até executar inimigos fracos.',
      },
      {
        id: 'mel',
        date: '13 mar 2026',
        note: 'Maga de longo alcance para Meio e Suporte com mecânica de refletir ataques inimigos.',
      },
    ],
    highlights: [
      {
        category: 'Gameplay e Mapa',
        title: 'Novo Rift de Ionia',
        description:
          'Mapa com visual inspirado em Ionia, incluindo Zonas de Vento e ajustes em torres e ritmo das partidas.',
      },
      {
        category: 'Ranqueada e Modos',
        title: 'AAA ARAM permanente',
        description:
          'Após boa aceitação da comunidade, o modo AAA ARAM ficou disponível permanentemente com novos Aprimoramentos.',
      },
      {
        category: 'Ranqueada e Modos',
        title: 'Temporada Ranqueada S20',
        description:
          'Lançada em 23 jan 2026 com a skin Teemo Eminência Gloriosa, interface de recompensas renovada e novos títulos para Desafiante e Soberano.',
      },
    ],
    subPatches:
      'Mini-patches 7.0a até 7.0g: ajustes iniciais em Smolder, Vayne, Nidalee, Fizz, Norra, Ryze, Ahri, Tristana, Rell e Jax.',
    officialUrl: 'https://wildrift.leagueoflegends.com/pt-br/news/game-updates/',
  },
];
