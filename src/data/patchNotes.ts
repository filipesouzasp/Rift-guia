export type BalanceChangeType = 'buff' | 'nerf' | 'ajuste' | 'novo' | 'removido';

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

export interface ChampionBalanceChange {
  championId: string;
  subPatch: string;
  type: 'buff' | 'nerf' | 'ajuste';
  detail: string;
}

export interface ItemBalanceChange {
  itemId?: string;
  name: string;
  subPatch: string;
  type: BalanceChangeType;
  detail: string;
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
  championChanges: ChampionBalanceChange[];
  itemChanges: ItemBalanceChange[];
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
      'Grande atualização voltada aos atiradores (ADC), reformulação da Selva e do Golpear, chegada de Hwei, Sylas e Rek’Sai e vários ajustes de balanceamento (7.3a até 7.3h).',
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
          'O Golpear virou queimadura de dano verdadeiro escalonada; o Teleporte teve recarga aumentada (150s → 180s) no 7.3h.',
      },
      {
        category: 'Ranqueada e Modos',
        title: 'Temporada S23 e Rift Rumble',
        description:
          '5 banimentos já do Platina ao Diamante e o novo modo 3v3v3 Rift Rumble, além de novos Aprimoramentos no AAA ARAM.',
      },
    ],
    championChanges: [
      { championId: 'rek_sai', subPatch: '7.3h', type: 'buff', detail: 'Mais velocidade de movimento base, escalonamento de vel. de ataque, fúria mais estável e menor recarga na Habilidade 1.' },
      { championId: 'tryndamere', subPatch: '7.3h', type: 'buff', detail: 'Recarga da Habilidade 1 caiu (12s → 10,5s) e geração de fúria da Habilidade 3 por inimigo dobrou (2 → 4).' },
      { championId: 'fizz', subPatch: '7.3h', type: 'buff', detail: 'Armadura base aumentada (30 → 34) e mais dano base na Ultimate.' },
      { championId: 'viego', subPatch: '7.3h', type: 'buff', detail: 'Dano de ataque base subiu de 60 para 64 (já havia recebido buff no 7.3a).' },
      { championId: 'nasus', subPatch: '7.3h', type: 'buff', detail: 'Acúmulos ganhos na Habilidade 1 subiram para 6 por abate.' },
      { championId: 'lulu', subPatch: '7.3h', type: 'buff', detail: 'Pequenos ajustes para melhorar o desgaste (poke) na rota.' },
      { championId: 'tristana', subPatch: '7.3h', type: 'ajuste', detail: 'Menos crescimento de ataque por nível em troca de maior alcance base (recebeu buff no 7.3a).' },
      { championId: 'hwei', subPatch: '7.3a / 7.3b / 7.3h', type: 'nerf', detail: 'Reduzido em três rodadas seguidas por causa do domínio no Meio e alto índice de banimentos.' },
      { championId: 'vladimir', subPatch: '7.3h', type: 'nerf', detail: 'Enfraquecido pela alta presença e taxa de vitória no fim de jogo.' },
      { championId: 'nocturne', subPatch: '7.3b / 7.3h', type: 'nerf', detail: 'Dano e pressão de abate reduzidos para conter o controle na Selva.' },
      { championId: 'garen', subPatch: '7.3g', type: 'buff', detail: 'Fortalecido para melhorar trocas e presença na Rota do Barão.' },
      { championId: 'vayne', subPatch: '7.3g', type: 'buff', detail: 'Reforço para acompanhar os demais atiradores após a reforma do crítico.' },
      { championId: 'irelia', subPatch: '7.3g', type: 'buff', detail: 'Mais força nas trocas e consistência no meio da partida.' },
      { championId: 'sylas', subPatch: '7.3g', type: 'buff', detail: 'Ajustes positivos pós-lançamento para equilibrar o desempenho.' },
      { championId: 'smolder', subPatch: '7.3g', type: 'nerf', detail: 'Enfraquecido para conter a dominância extrema no fim de jogo.' },
      { championId: 'yasuo', subPatch: '7.3b / 7.3f', type: 'buff', detail: 'Recebeu melhorias para se manter forte na rota e nas lutas.' },
      { championId: 'lucian', subPatch: '7.3f', type: 'buff', detail: 'Mais força na fase inicial e trocas rápidas.' },
      { championId: 'graves', subPatch: '7.3f', type: 'buff', detail: 'Melhoria de ritmo e dano na Selva.' },
      { championId: 'akshan', subPatch: '7.3f', type: 'buff', detail: 'Ajuste positivo para pressões de rota e rotações.' },
      { championId: 'rumble', subPatch: '7.3f', type: 'buff', detail: 'Mais consistência nas lutas de objetivo.' },
      { championId: 'kalista', subPatch: '7.3f', type: 'nerf', detail: 'Redução de força para diminuir vantagem excessiva no início.' },
      { championId: 'shen', subPatch: '7.3f', type: 'nerf', detail: 'Ajuste negativo devido à forte presença global.' },
      { championId: 'kassadin', subPatch: '7.3f', type: 'nerf', detail: 'Contido por escalar forte demais no fim de jogo.' },
      { championId: 'draven', subPatch: '7.3a', type: 'buff', detail: 'Fortalecido logo na estreia da reforma dos atiradores.' },
      { championId: 'samira', subPatch: '7.3a', type: 'buff', detail: 'Mais dano e impacto nas lutas de equipe.' },
      { championId: 'swain', subPatch: '7.3a', type: 'buff', detail: 'Melhoria após a redução sofrida no final do 7.2.' },
      { championId: 'volibear', subPatch: '7.3b', type: 'buff', detail: 'Mais presença em lutas prolongadas.' },
      { championId: 'jhin', subPatch: '7.3b', type: 'buff', detail: 'Fortalecido para acompanhar o novo meta de crítico.' },
      { championId: 'caitlyn', subPatch: '7.3a', type: 'nerf', detail: 'Pressão inicial reduzida por causa do alcance e crítico.' },
      { championId: 'malphite', subPatch: '7.3a', type: 'nerf', detail: 'Redução defensiva pela alta taxa de vitória no 7.3.' },
      { championId: 'rammus', subPatch: '7.3a', type: 'nerf', detail: 'Enfraquecido contra composições físicas.' },
      { championId: 'senna', subPatch: '7.3a / 7.3b', type: 'nerf', detail: 'Escala de longo alcance ajustada para baixo em dois mini-patches.' },
      { championId: 'syndra', subPatch: '7.3a', type: 'nerf', detail: 'Dano explosivo reduzido no Meio.' },
      { championId: 'yuumi', subPatch: '7.3a', type: 'nerf', detail: 'Redução de utilidade por causa do alto impacto com os novos ADCs.' },
      { championId: 'yunara', subPatch: '7.3b', type: 'nerf', detail: 'Dano ajustado para baixo por se destacar demais no novo crítico.' },
    ],
    itemChanges: [
      { name: 'Espada do Rei Destruído', subPatch: '7.3h', type: 'buff', detail: 'Dano adicional corpo a corpo aumentado de 8% para 9%.' },
      { name: 'Cinzas Predestinadas', subPatch: '7.3h', type: 'ajuste', detail: 'Custo reduzido e Poder Mágico ajustado de 40 para 30.' },
      { itemId: 'yun_tal', name: 'Flechas de Yun Tal', subPatch: '7.3a', type: 'buff', detail: 'Fortalecido como primeira compra de crítico após a reforma de atiradores.' },
      { itemId: 'eco_luden', name: 'Eco de Luden', subPatch: '7.3f', type: 'buff', detail: 'Dano e consistência melhorados para magos de explosão.' },
      { name: 'Bastão das Eras', subPatch: '7.3f', type: 'buff', detail: 'Atributos fortalecidos para magos de escala.' },
      { name: 'Perdição de Lich', subPatch: '7.3f', type: 'buff', detail: 'Mais impacto para magos e assassinos que intercalam ataques básicos.' },
      { itemId: 'morellonomicon', name: 'Morellonomicon', subPatch: '7.3f', type: 'buff', detail: 'Ajuste positivo para tornar o corta-cura mágico mais atraente.' },
      { itemId: 'enc_protobelt', name: 'Protocinturão Hextec', subPatch: '7.3f', type: 'buff', detail: 'Fortalecido para ampliar opções ofensivas de mobilidade.' },
      { name: 'Hemodrenário', subPatch: '7.3f', type: 'buff', detail: 'Melhorias de sustentação para lutadores corpo a corpo.' },
      { itemId: 'danca_morte', name: 'Dança da Morte', subPatch: '7.3a', type: 'nerf', detail: 'Redução de resistência por continuar dominante entre lutadores.' },
      { itemId: 'liandry', name: 'Tormento de Liandry', subPatch: '7.3f', type: 'nerf', detail: 'Queimadura ajustada para baixo devido à eficiência alta contra tanques.' },
      { itemId: 'eclipse', name: 'Eclipse', subPatch: '7.3f', type: 'nerf', detail: 'Pressão inicial reduzida para assassinos e lutadores.' },
      { itemId: 'turibulo_ardente', name: 'Turíbulo Ardente', subPatch: '7.3g', type: 'nerf', detail: 'Pequena redução de velocidade de ataque fornecida aos aliados.' },
      { name: 'Lâmina da Fúria de Guinsoo', subPatch: '7.3g', type: 'nerf', detail: 'Pequeno corte na velocidade de ataque.' },
      { itemId: 'grevas_vorazes', name: 'Grevas Vorazes / Atacante', subPatch: '7.3g', type: 'nerf', detail: 'Velocidade de ataque das botas ofensivas levemente ajustada para baixo.' },
      { itemId: 'lamina_youmuu', name: 'Lâmina Fantasma de Youmuu', subPatch: '7.3b', type: 'ajuste', detail: 'Rebalanceada para conter o ritmo excessivo de assassinos no início.' },
      { itemId: 'armadura_espinhos', name: 'Armadura de Espinhos', subPatch: '7.3b', type: 'ajuste', detail: 'Ajustes defensivos frente à nova curva de dano dos atiradores.' },
      { name: 'Armadura de Warmog', subPatch: '7.3b', type: 'ajuste', detail: 'Equilíbrio de regeneração e custo para tanques.' },
      { name: 'Faca de Statikk', subPatch: '7.3b', type: 'ajuste', detail: 'Dano em área ajustado com o novo limite de velocidade de ataque.' },
      { name: 'Diadema das Canções', subPatch: '7.3a', type: 'nerf', detail: 'Redução de força para suportes encantadores.' },
      { name: 'Argola Sussurrante', subPatch: '7.3a', type: 'nerf', detail: 'Enfraquecida para equilibrar a fase inicial de suportes.' },
    ],
    subPatches:
      'Inclui destaques de 7.3a, 7.3b, 7.3c–7.3e (sistema/AAA ARAM), 7.3f, 7.3g e 7.3h.',
    officialUrl: 'https://wildrift.leagueoflegends.com/pt-br/news/game-updates/',
  },
  {
    version: '7.2',
    title: 'Reforma de Itens de Mago e Botas',
    releaseDate: 'Julho – Setembro de 2026',
    season: 'Temporada Ranqueada S22',
    summary:
      'Fim dos encantamentos universais de botas, reforma nos itens de mago, chegada de Yunara e Cho’Gath e atualização visual completa da Ahri.',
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
          'Efeitos ativos antes ligados às botas passaram a disputar espaço como itens completos na loja, e botas de nível 2/3 foram rebalanceadas.',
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
          'Skin de recompensa Renekton Eminência Gloriosa e revisão do sistema de progressão das ranqueadas (fim de Fortitude).',
      },
    ],
    championChanges: [
      { championId: 'aurora', subPatch: '7.2b', type: 'buff', detail: 'Fortalecida para aumentar sua presença nas lutas.' },
      { championId: 'ekko', subPatch: '7.2b', type: 'buff', detail: 'Melhoria de desempenho no Meio e na Selva.' },
      { championId: 'lee_sin', subPatch: '7.2b', type: 'buff', detail: 'Ajustes positivos para manter o impacto no início do jogo.' },
      { championId: 'nidalee', subPatch: '7.2b', type: 'nerf', detail: 'Redução de força devido ao domínio na Selva.' },
      { championId: 'ambessa', subPatch: '7.2b', type: 'nerf', detail: 'Ajustada para baixo por pressionar demais as rotas.' },
      { championId: 'kayle', subPatch: '7.2b', type: 'nerf', detail: 'Escala reduzida para frear o crescimento exagerado.' },
      { championId: 'jayce', subPatch: '7.2b', type: 'nerf', detail: 'Pressão de rota reduzida.' },
      { championId: 'hecarim', subPatch: '7.2b', type: 'nerf', detail: 'Ritmo de limpeza e dano diminuídos na Selva.' },
      { championId: 'sona', subPatch: '7.2b', type: 'nerf', detail: 'Cura e utilidade contidas em lutas longas.' },
      { championId: 'zilean', subPatch: '7.2b', type: 'nerf', detail: 'Enfraquecido pela alta prioridade como suporte.' },
      { championId: 'cho_gath', subPatch: '7.2c', type: 'buff', detail: 'Mais dano, escalonamento e menor recarga na Ultimate (Banquete).' },
      { championId: 'jinx', subPatch: '7.2c', type: 'buff', detail: 'Dano base e velocidade de ataque ao ativar a passiva aumentados.' },
      { championId: 'nilah', subPatch: '7.2c', type: 'nerf', detail: 'Penetração por crítico e dano contínuo da Ultimate reduzidos.' },
      { championId: 'nasus', subPatch: '7.2c', type: 'nerf', detail: 'Ajustado para baixo por crescer seguro demais.' },
      { championId: 'ryze', subPatch: '7.2c', type: 'nerf', detail: 'Dano e escala contidos no Meio.' },
      { championId: 'warwick', subPatch: '7.2c', type: 'nerf', detail: 'Cura e pressão inicial reduzidas na Selva.' },
      { championId: 'kog_maw', subPatch: '7.2c', type: 'nerf', detail: 'Versão AP enfraquecida pelo alcance excessivo.' },
      { championId: 'leona', subPatch: '7.2c', type: 'ajuste', detail: 'Perfil de poder redistribuído para equilibrar iniciações.' },
      { championId: 'rumble', subPatch: '7.2c', type: 'ajuste', detail: 'Ajustes de troca nas lutas de objetivo.' },
      { championId: 'syndra', subPatch: '7.2d', type: 'buff', detail: 'Melhorias de dano e escala no Meio.' },
      { championId: 'yuumi', subPatch: '7.2d', type: 'buff', detail: 'Pequeno reforço de utilidade na rota.' },
      { championId: 'vladimir', subPatch: '7.2d', type: 'buff', detail: 'Mais força para chegar melhor ao fim do jogo.' },
      { championId: 'veigar', subPatch: '7.2d', type: 'buff', detail: 'Escala e recargas ajustadas positivamente.' },
      { championId: 'mordekaiser', subPatch: '7.2d', type: 'buff', detail: 'Fortalecido para duelos na Rota do Barão.' },
      { championId: 'fiora', subPatch: '7.2d', type: 'buff', detail: 'Melhorias de dano nas laterais.' },
      { championId: 'renekton', subPatch: '7.2d', type: 'buff', detail: 'Mais pressão no início e meio de jogo.' },
      { championId: 'caitlyn', subPatch: '7.2d', type: 'buff', detail: 'Ajuda para competir melhor na Rota do Dragão.' },
      { championId: 'pantheon', subPatch: '7.2d', type: 'nerf', detail: 'Pressão inicial diminuída.' },
      { championId: 'twisted_fate', subPatch: '7.2d', type: 'nerf', detail: 'Controle de mapa ajustado para baixo.' },
      { championId: 'gwen', subPatch: '7.2d', type: 'nerf', detail: 'Dano contra tanques moderado.' },
      { championId: 'yone', subPatch: '7.2d', type: 'nerf', detail: 'Ajuste negativo devido à força em trocas.' },
      { championId: 'thresh', subPatch: '7.2d', type: 'nerf', detail: 'Contido pelo alto impacto em todos os elos.' },
      { championId: 'janna', subPatch: '7.2e', type: 'buff', detail: 'Força do escudo consideravelmente aumentada.' },
      { championId: 'nautilus', subPatch: '7.2e', type: 'buff', detail: 'Mais resistência e utilidade como suporte/iniciador.' },
      { championId: 'malphite', subPatch: '7.2e', type: 'buff', detail: 'Reforços defensivos para a linha de frente.' },
      { championId: 'vi', subPatch: '7.2e', type: 'nerf', detail: 'Dano da Habilidade 1 reduzido e recarga da Ultimate aumentada (60–50s → 80–60s).' },
      { championId: 'swain', subPatch: '7.2e', type: 'nerf', detail: 'Escalonamento AP de dano e cura por segundo na Ultimate reduzido.' },
    ],
    itemChanges: [
      { itemId: 'veu_banshee', name: 'Véu da Banshee', subPatch: '7.2', type: 'ajuste', detail: 'Absorveu a função defensiva da antiga Coroa da Rainha Despedaçada.' },
      { name: 'Coroa da Rainha Despedaçada', subPatch: '7.2', type: 'removido', detail: 'Removida da loja para simplificar os itens defensivos de mago.' },
      { itemId: 'eco_luden', name: 'Eco de Luden', subPatch: '7.2b', type: 'buff', detail: 'Grande aumento no dano explosivo em área.' },
      { name: 'Explosor Magnético', subPatch: '7.2b', type: 'buff', detail: 'Ganhou +5 de Dano de Ataque.' },
      { name: 'Lembranças do Lorde Dominik', subPatch: '7.2b', type: 'buff', detail: 'Ganhou +5 de Dano de Ataque.' },
      { name: 'Adagas Rápidas Navori', subPatch: '7.2b', type: 'buff', detail: 'Custo reduzido para fechar mais cedo.' },
      { name: 'Manopla dos Glacinatas', subPatch: '7.2b', type: 'buff', detail: 'Ficou mais barata e recebeu mais Vida.' },
      { itemId: 'egide_fogo', name: 'Égide de Fogo Solar', subPatch: '7.2c', type: 'ajuste', detail: 'Menos Vida, porém bem mais Armadura contra dano físico.' },
      { name: 'Quebrapassos', subPatch: '7.2c', type: 'buff', detail: 'Velocidade de ataque subiu de 15% para 25%.' },
      { name: 'Bênção de Mikael', subPatch: '7.2c', type: 'buff', detail: 'Cura/escudo mais fortes e menor recarga na limpeza.' },
      { name: 'Rookern Caênico', subPatch: '7.2c', type: 'buff', detail: 'Ganhou mais Resistência Mágica.' },
      { itemId: 'passos_mercurio', name: 'Botas Nível 2 (Aço, Mercúrio, Atacante)', subPatch: '7.2c', type: 'buff', detail: 'Versões nível 2 fortalecidas, enquanto melhorias nível 3 tiveram atributos moderados.' },
    ],
    subPatches:
      'Inclui destaques dos mini-patches 7.2b, 7.2c, 7.2d e 7.2e.',
    officialUrl: 'https://wildrift.leagueoflegends.com/pt-br/news/game-updates/',
  },
  {
    version: '7.1',
    title: 'Flat Out (Temporada de Velocidade)',
    releaseDate: 'Abril – Junho de 2026',
    season: 'Temporada Ranqueada S21',
    summary:
      'Atualização do motor gráfico do jogo, grande revisão no sistema de runas e chegada de K’Sante, Taliyah e Skarner.',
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
          'Novas runas essenciais (como Guardião) e remoção ou rework de opções antigas (Aprimoramento Glacial e ajustes em Pós-choque).',
      },
      {
        category: 'Ranqueada e Modos',
        title: 'AAA ARAM e Arena',
        description:
          'Novos Aprimoramentos temáticos de velocidade no AAA ARAM e suporte ampliado para grupos de até 6 jogadores na Arena.',
      },
    ],
    championChanges: [
      { championId: 'corki', subPatch: '7.1', type: 'buff', detail: 'Fortalecido na estreia da temporada.' },
      { championId: 'shyvana', subPatch: '7.1', type: 'buff', detail: 'Mais impacto na Selva (ajustada depois no 7.1e).' },
      { championId: 'zoe', subPatch: '7.1', type: 'buff', detail: 'Melhoria de dano de longo alcance.' },
      { championId: 'fiora', subPatch: '7.1', type: 'nerf', detail: 'Dano de duelo moderado.' },
      { championId: 'irelia', subPatch: '7.1', type: 'nerf', detail: 'Contida por dominar rotas solo.' },
      { championId: 'mel', subPatch: '7.1', type: 'nerf', detail: 'Primeiro ajuste negativo após estreia no 7.0d.' },
      { championId: 'rakan', subPatch: '7.1', type: 'nerf', detail: 'Mobilidade e iniciação moderadas.' },
      { championId: 'renekton', subPatch: '7.1', type: 'nerf', detail: 'Pressão inicial reduzida.' },
      { championId: 'yasuo', subPatch: '7.1', type: 'nerf', detail: 'Ajuste para baixo no Meio e Barão.' },
      { championId: 'talon', subPatch: '7.1b', type: 'buff', detail: 'Dano em área e contra monstros aumentado para ajudar na Selva.' },
      { championId: 'fizz', subPatch: '7.1b', type: 'buff', detail: 'Escalonamento AP da Habilidade 1 aumentado para maior explosão.' },
      { championId: 'jax', subPatch: '7.1b', type: 'buff', detail: 'Mais armadura, vel. de ataque por nível e dano pela vida máxima no Contra-Ataque.' },
      { championId: 'varus', subPatch: '7.1b', type: 'buff', detail: 'Passiva garante mais velocidade de ataque ao abater tropas e campeões.' },
      { championId: 'twitch', subPatch: '7.1b', type: 'buff', detail: 'Velocidade de ataque no máximo de cargas bastante aumentada.' },
      { championId: 'rammus', subPatch: '7.1b', type: 'nerf', detail: 'Escalonamento de armadura da Habilidade 2 reduzido.' },
      { championId: 'garen', subPatch: '7.1e', type: 'nerf', detail: 'Dano base e redução de armadura do Giro (3) diminuídos.' },
      { championId: 'kayle', subPatch: '7.1f', type: 'buff', detail: 'Ataque base subiu (50 → 54), mais regeneração de mana e cura na Habilidade 2.' },
      { championId: 'taliyah', subPatch: '7.1f / 7.1h', type: 'ajuste', detail: 'Nerf de alcance e dano no 7.1f, seguido de compensação no 7.1h.' },
      { championId: 'ambessa', subPatch: '7.1f', type: 'nerf', detail: 'Escudo base da Habilidade 2 reduzido para diminuir a segurança inicial.' },
      { championId: 'thresh', subPatch: '7.1h', type: 'buff', detail: 'Melhorias de desempenho no meio da temporada.' },
      { championId: 'nunu_e_willump', subPatch: '7.1h', type: 'buff', detail: 'Mais presença na Selva e em objetivos.' },
      { championId: 'seraphine', subPatch: '7.1h', type: 'buff', detail: 'Reforço para Meio e Suporte.' },
      { championId: 'skarner', subPatch: '7.1h', type: 'buff', detail: 'Ajustes positivos logo após o lançamento.' },
      { championId: 'nautilus', subPatch: '7.1h', type: 'buff', detail: 'Fortalecido para iniciar lutas.' },
      { championId: 'gnar', subPatch: '7.1h', type: 'buff', detail: 'Mais consistência na Rota do Barão.' },
      { championId: 'sona', subPatch: '7.1h', type: 'buff', detail: 'Melhoria nas auras e utilidade.' },
    ],
    itemChanges: [
      { name: 'Lembranças do Lorde Dominik', subPatch: '7.1', type: 'novo', detail: 'Adicionado à loja como opção de penetração de armadura e crítico.' },
      { name: 'Perdição de Lich', subPatch: '7.1', type: 'buff', detail: 'Fortalecido na atualização principal.' },
      { itemId: 'eco_luden', name: 'Eco de Luden', subPatch: '7.1', type: 'buff', detail: 'Melhorias de dano para magos.' },
      { name: 'Promessa do Protetor', subPatch: '7.1', type: 'removido', detail: 'Removida no rework de suporte do 7.1 e substituída pelo Juramento do Cavaleiro.' },
      { itemId: 'botas_aco', name: 'Todas as botas nível 2', subPatch: '7.1', type: 'nerf', detail: 'Atributos das botas (Aço, Mercúrio, Lucidez, Mana, Vorazes e Dinamismo) reduzidos em bloco.' },
      { name: 'Presa da Serpente', subPatch: '7.1', type: 'nerf', detail: 'Redução de eficiência contra escudos.' },
      { name: 'A Coletora', subPatch: '7.1', type: 'nerf', detail: 'Ajustada para baixo por aparecer em excesso.' },
      { name: 'Quimiosserra', subPatch: '7.1h', type: 'ajuste', detail: 'Corta-cura físico ajustado para se alinhar ao meta.' },
    ],
    subPatches:
      'Inclui destaques do 7.1 principal e mini-patches 7.1b, 7.1c (modos), 7.1e, 7.1f e 7.1h.',
    officialUrl: 'https://wildrift.leagueoflegends.com/pt-br/news/game-updates/',
  },
  {
    version: '7.0',
    title: 'Celebrações de Ionia',
    releaseDate: 'Janeiro – Março de 2026',
    season: 'Temporada Ranqueada S20',
    summary:
      'Início do ciclo 7.x com o novo mapa temático de Ionia, AAA ARAM permanente e lançamento de Smolder, Norra e Mel.',
    newChampions: [
      {
        id: 'smolder',
        date: '22 jan 2026',
        note: 'Atirador dragão de escala que acumula cargas na Habilidade 1 até executar inimigos fracos.',
      },
      {
        id: 'norra',
        date: 'Ciclo 7.0',
        note: 'Maga Yordle exclusiva do Wild Rift focada em portais e controle de espaço.',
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
          'Lançada em 23 jan 2026 com a skin Teemo Eminência Gloriosa, interface de recompensas renovada e novos títulos.',
      },
    ],
    championChanges: [
      { championId: 'fiddlesticks', subPatch: '7.0d', type: 'ajuste', detail: 'Grande reformulação: abates passam a invocar efígies de espantalho que avançam até o inimigo mais próximo.' },
      { championId: 'mordekaiser', subPatch: '7.0d', type: 'buff', detail: 'Habilidade 1 (Obliterar) passou a escalar com 120% de Dano de Ataque bônus, abrindo builds híbridas/AD.' },
      { championId: 'akali', subPatch: '7.0f', type: 'buff', detail: 'Furtividade da Habilidade 2 ativa mais rápido (0,8s → 0,67s) e a Habilidade 3 pode marcar a fumaça.' },
      { championId: 'jax', subPatch: '7.0f', type: 'buff', detail: 'Ultimate aumenta ainda mais a conversão de dano em Armadura (40% → 50%) e Res. Mágica (24% → 30%).' },
      { championId: 'tristana', subPatch: '7.0f', type: 'buff', detail: 'Recarga da Habilidade 1 (Tiro Rápido) reduzida.' },
      { championId: 'rell', subPatch: '7.0f', type: 'buff', detail: 'Recargas da Habilidade 2 diminuídas para facilitar a troca de forma.' },
      { championId: 'smolder', subPatch: '7.0f', type: 'nerf', detail: 'Crescimento de AD e dano bônus da Habilidade 1 reduzidos (40% → 30%).' },
      { championId: 'norra', subPatch: '7.0f', type: 'nerf', detail: 'Recarga da Habilidade 2 aumentada (18–15s → 23–20s) para reduzir spam de portais.' },
    ],
    itemChanges: [
      { itemId: 'danca_morte', name: 'Dança da Morte', subPatch: '7.0f', type: 'nerf', detail: 'Cura ao eliminar inimigos caiu de 10% para 8% da vida máxima e sangramento foi ajustado.' },
      { name: 'Novos/Rework (7.0d)', subPatch: '7.0d', type: 'novo', detail: 'Chegada/ajustes de Armadura Sangrenta do Suserano, Desespero Eterno, Hexoplaca Experimental, Juramento do Cavaleiro e Mata-Cráquens.' },
    ],
    subPatches:
      'Inclui destaques dos mini-patches 7.0a–7.0f; o 7.0g foi apenas correção de bugs sem mudanças de balanceamento 5x5.',
    officialUrl: 'https://wildrift.leagueoflegends.com/pt-br/news/game-updates/',
  },
];
