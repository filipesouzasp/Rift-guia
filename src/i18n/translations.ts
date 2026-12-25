import {
  DamageType,
  Difficulty,
  ItemCategory,
  Lane,
  Tier,
} from '../data/types';

export type Language = 'pt' | 'en';
export type Theme = 'dark' | 'light';

export interface TranslationDict {
  // Navigation
  navChampions: string;
  navTierList: string;
  navCounters: string;
  navItems: string;
  navModes: string;
  navPatches: string;
  navCommunity: string;
  navCommunityShort: string;
  navChampionsShort: string;
  navTierListShort: string;
  navCountersShort: string;
  navFavorites: string;
  navAriaMain: string;
  navAriaMobile: string;
  toggleThemeToLight: string;
  toggleThemeToDark: string;
  toggleLangLabel: string;

  // Hero
  heroMeta: (count: number) => string;
  heroTitle: string;
  heroSubtitle: string;
  heroSearchPlaceholder: string;
  heroClearSearch: string;
  heroExampleBtn: string;
  heroImgAlt: string;

  // Filters & Home Grid
  allLanes: string;
  allTiers: string;
  tierPrefix: string;
  showingFavorites: (count: number) => string;
  showingCount: (shown: number, total: number) => string;
  showingTopMain: (shown: number, total: number) => string;
  showAllCountBtn: (total: number) => string;
  showMainOnlyBtn: string;
  sortMeta: string;
  sortAZ: string;
  clearFilters: string;
  emptyFavoritesTitle: string;
  emptyFavoritesDesc: string;
  emptySearchTitle: string;
  emptySearchDesc: string;
  seeAllChampions: string;
  winLabel: string;
  openBuild: string;
  strongAgainst: string;
  weakAgainst: string;
  addFavoriteAria: (name: string) => string;
  removeFavoriteAria: (name: string) => string;

  // Footer & Cookie Banner & Offline
  footerLine: string;
  footerPrivacy: string;
  footerLegal: string;
  cookieAria: string;
  cookieText: string;
  cookieLink: string;
  cookieEssential: string;
  cookieAccept: string;
  offlineBanner: string;

  // Champion Detail
  backToChampions: string;
  miniGuide: string;
  savedFavorite: string;
  saveChampion: string;
  damageLabel: (type: string) => string;
  difficultyLabel: (diff: string) => string;
  winRateLabel: string;
  pickRateLabel: string;
  banRateLabel: string;
  metaEstimateLabel: string;
  editorialEstimateNote: string;
  tabBuild: string;
  tabMatchups: string;
  tabSkills: string;
  tabPlan: string;
  coreBuildTitle: string;
  coreBuildSubtitle: string;
  itemOrder: (n: number) => string;
  goldSuffix: string;
  goldOf: string;
  recommendedBoots: string;
  bootEnchantment: string;
  whenToBuy: string;
  situationalTitle: string;
  situationalSubtitle: string;
  summonerSpellsTitle: string;
  runesTitle: string;
  runesSubtitle: string;
  keystoneLabel: string;
  secondaryRuneLabel: string;
  champStrongTitle: (name: string) => string;
  champStrongSubtitle: string;
  champWeakTitle: (name: string) => string;
  champWeakSubtitle: string;
  advantageLabel: string;
  disadvantageLabel: string;
  seeGuide: string;
  seeCounter: string;
  tipLabel: string;
  howToDealLabel: string;
  synergyTitle: string;
  synergySubtitle: (name: string) => string;
  skillsOrderTitle: string;
  skillsOrderSubtitle: string;
  ultimateNote: string;
  priorityOrdinal: (n: number) => string;
  gamePlanTitle: (name: string) => string;
  gamePlanSubtitle: string;
  strengthsTitle: string;
  weaknessesTitle: string;

  // Tier List
  tierMetaEyebrow: string;
  tierListTitle: string;
  tierListSubtitle: string;

  // Counters
  countersEyebrow: (count: number) => string;
  countersTitle: string;
  countersSubtitle: string;
  countersSelectEnemy: string;
  countersSearchPlaceholder: string;
  countersShowLess: string;
  countersShowAll: (count: number) => string;
  countersViewBuild: (name: string) => string;
  countersBestTitle: (name: string) => string;
  countersBestSubtitle: (name: string) => string;
  countersCounterOf: (name: string) => string;
  countersAvoidTitle: (name: string) => string;
  countersAvoidSubtitle: (name: string) => string;
  countersDisadvantageVs: (name: string) => string;

  // Items Catalog
  itemsEyebrow: string;
  itemsTitle: string;
  itemsSubtitle: string;
  itemsSearchPlaceholder: string;
  itemsEmpty: (q: string) => string;
  itemsShowAll: string;
  itemsWhenToUse: string;

  // Patch Notes
  patchesEyebrow: string;
  patchesTitle: string;
  patchesSubtitle: string;
  patchesCurrentBadge: string;
  patchesSeeAll: string;
  patchesFilterAll: string;
  patchesFilterBuffs: string;
  patchesFilterNerfs: string;
  patchesFilterItems: string;
  patchesBuffsCount: (n: number) => string;
  patchesNerfsCount: (n: number) => string;
  patchesItemsCount: (n: number) => string;
  patchesOfficialBtn: string;
  patchesNewChampsTitle: string;
  patchesChampBuffsTitle: string;
  patchesChampNerfsTitle: string;
  patchesChampAllTitle: string;
  patchesItemBuffsTitle: string;
  patchesItemNerfsTitle: string;
  patchesItemAllTitle: string;
  patchesSystemsTitle: string;
  patchesSummaryLabel: string;
  patchesFooterNote: string;
  patchesNoteLanguageHint: string;

  // Install Banner & Mini Guide
  installReadyTitle: string;
  installPromptTitle: string;
  installReadyDesc: string;
  installPromptDesc: string;
  installAppBtn: string;
  installModalTitle: string;
  installModalSub: string;
  installTipTitle: string;
  installTipBody: string;
  installGotIt: string;
  closeLabel: string;
  miniSwapChamp: string;
  miniExit: string;
  miniSearchPlaceholder: string;
  miniBuildOrder: string;
  miniBoot: string;
  miniEnchant: string;
  miniKeystone: string;
  miniMaxOrder: string;
  miniFloatingTitle: string;
  miniFloatingBody: string;
  miniFloatingNote: string;

  // Affiliate section
  affTitle: string;
  affDisclosure: string;
  affDesc: string;
  affSeeAt: (store: string) => string;
  affComingSoon: string;

  // Privacy Modal
  privTitle: string;
  privUpdated: (date: string) => string;
  privCurrentChoice: string;
  privChoiceAccepted: string;
  privChoiceEssential: string;
  privChoiceUnset: string;
  privClose: string;

  // Game Modes View
  modesEyebrow: string;
  modesTitle: string;
  modesSubtitle: string;
  modesPermanent: string;
  modesRotating: string;
  modesTipsTitle: string;
  modesBuildsTitle: (modeName: string) => string;
  modesBuildsSubtitle: string;
  modesAugmentNote: string;
  modesCoreItems: string;
  modesBootLabel: string;
  modesEnchantLabel: string;
  modesKeystoneLabel: string;
  modesOpenFullGuide: string;
  modesStrategyLabel: string;
  modesPatchNoteLabel: string;
  modesSearchPlaceholder: string;
  modesTopShowing: (shown: number, total: number) => string;
  modesSearchShowing: (shown: number, total: number) => string;
  modesEmptySearch: (q: string) => string;
  modesShowAllBtn: (total: number) => string;
  modesShowFeaturedBtn: string;
  modesFeaturedTag: string;
  modesAdaptedTag: string;
  modesAdaptedDisclaimer: string;

  // Community Builds View
  commEyebrow: string;
  commTitle: string;
  commSubtitle: string;
  commSignInBtn: string;
  commSignOutBtn: string;
  commNewBuildBtn: string;
  commSignedInAs: string;
  commEmailPrivateHint: string;
  commAuthError: string;
  commSearchPlaceholder: string;
  commModeAll: string;
  commModeNormal: string;
  commSortRecent: string;
  commSortLikes: string;
  commMyBuildsOnly: string;
  commShowingCount: (n: number) => string;
  commLoading: string;
  commLoadError: string;
  commQuotaError: string;
  commRetryBtn: string;
  commEmptyTitle: string;
  commEmptyDesc: string;
  commEmptyFilteredTitle: string;
  commEmptyFilteredDesc: string;
  commSignInToPostHint: string;
  commViewChampion: string;
  commLikeAria: string;
  commUnlikeAria: string;
  commSignInToLike: string;
  commEditBtn: string;
  commDeleteBtn: string;
  commDeleteConfirm: string;
  commDeleteYes: string;
  commCancel: string;
  commByAuthor: (name: string) => string;
  commErrorTitle: string;
  commErrorBody: string;
  commFormCreateTitle: string;
  commFormEditTitle: string;
  commFormNicknameLabel: string;
  commFormNicknameHint: string;
  commFormNicknamePlaceholder: string;
  commFormModeLabel: string;
  commFormRankLabel: string;
  commFormPatchLabel: string;
  commFormChampLabel: string;
  commFormChampSearchPlaceholder: string;
  commFormTitleLabel: string;
  commFormTitlePlaceholder: string;
  commFormCoreItemsLabel: string;
  commFormCoreItemsHint: string;
  commFormItemSlot: (n: number) => string;
  commFormSelectItemHint: string;
  commFormBootsLabel: string;
  commFormEnchantLabel: string;
  commFormKeystoneLabel: string;
  commFormMinorRunesLabel: string;
  commFormMinorRunesHint: string;
  commFormNotesLabel: string;
  commFormNotesPlaceholder: string;
  commFormSubmitCreate: string;
  commFormSubmitEdit: string;
  commFormSaving: string;
  commFormSaveError: string;
  commFormUseCurrentBtn: string;
  commValAuthorLength: string;
  commValAuthorEmail: string;
  commValChampion: string;
  commValMode: string;
  commValRank: string;
  commValPatch: string;
  commValTitleLength: string;
  commValCoreItems: string;
  commValCoreDuplicate: string;
  commValSituational: string;
  commValMatchups: string;
  commValBoots: string;
  commValEnchant: string;
  commValKeystone: string;
  commValRunes: string;
  commValRunesDuplicate: string;
  commValNotesLength: string;
  commShowMoreBtn: (remaining: number) => string;
  commClearSelection: string;
  commFormSituationalLabel: string;
  commFormSituationalHint: string;
  commFormPrimaryRunesLabel: string;
  commFormSecondaryRuneLabel: string;
  commFormGoodMatchupsLabel: string;
  commFormBadMatchupsLabel: string;
  commFormMatchupsHint: string;
  commCardSituational: string;
  commCardGoodVs: string;
  commCardBadVs: string;
}

const PT: TranslationDict = {
  navChampions: 'Campeões',
  navTierList: 'Tier List',
  navCounters: 'Counters',
  navItems: 'Itens',
  navModes: 'Modos',
  navPatches: 'Patches',
  navCommunity: 'Builds da Com.',
  navCommunityShort: 'Build Com.',
  navChampionsShort: 'Champs',
  navTierListShort: 'Tier',
  navCountersShort: 'Counter',
  navFavorites: 'Favoritos',
  navAriaMain: 'Navegação principal',
  navAriaMobile: 'Navegação móvel',
  toggleThemeToLight: 'Ativar tema claro',
  toggleThemeToDark: 'Ativar tema escuro',
  toggleLangLabel: 'Mudar idioma para inglês',

  heroMeta: (count) => `Wild Rift (Mobile) · Patch 7.3 · ${count} campeões`,
  heroTitle: 'Builds e counters de Wild Rift, sem complicação.',
  heroSubtitle:
    'Veja rápido o que está forte no meta de celular, qual build comprar em ordem, quais runas usar e contra quem cada campeão vence ou sofre.',
  heroSearchPlaceholder: 'Buscar campeão ou build da comunidade (ex: Garen, AP)...',
  heroClearSearch: 'Limpar busca',
  heroExampleBtn: 'Ver exemplo: Garen',
  heroImgAlt: 'Panorama ilustrado da arena de Wild Rift',

  allLanes: 'Todas as rotas',
  allTiers: 'Todos',
  tierPrefix: 'Tier',
  showingFavorites: (count) => `Seus campeões favoritos (${count})`,
  showingCount: (shown, total) => `Mostrando ${shown} de ${total} campeões`,
  showingTopMain: (shown, total) =>
    `Mostrando os ${shown} principais de ${total} campeões · pesquise para achar outros`,
  showAllCountBtn: (total) => `Mostrar todos (${total})`,
  showMainOnlyBtn: 'Mostrar só os principais',
  sortMeta: 'Meta',
  sortAZ: 'A–Z',
  clearFilters: 'Limpar filtros',
  emptyFavoritesTitle: 'Você ainda não salvou nenhum campeão nos favoritos.',
  emptyFavoritesDesc: 'Toque no coração em qualquer campeão para acessá-lo mais rápido aqui.',
  emptySearchTitle: 'Nenhum campeão encontrado com esses filtros.',
  emptySearchDesc: 'Tente buscar outro nome ou mostrar todas as rotas.',
  seeAllChampions: 'Ver todos os campeões',
  winLabel: 'Vitória',
  openBuild: 'Abrir build',
  strongAgainst: 'Forte contra',
  weakAgainst: 'Fraco contra',
  addFavoriteAria: (name) => `Salvar ${name} nos favoritos`,
  removeFavoriteAria: (name) => `Remover ${name} dos favoritos`,

  footerLine: 'RiftGuia · Criado sob a política “Legal Jibber Jabber” da Riot Games.',
  footerPrivacy: 'Política de Privacidade e Cookies',
  footerLegal:
    'Usa ativos de propriedade da Riot Games. A Riot Games não endossa nem patrocina este projeto. Taxas de vitória/escolha são estimativas de referência editorial. Links de acessórios são publicidade/afiliados sem custo extra para você.',
  cookieAria: 'Aviso de privacidade e cookies',
  cookieText:
    'Usamos armazenamento local essencial para salvar favoritos e modo offline. Você decide se permite cookies de anúncios quando forem ativados.',
  cookieLink: 'Ver política',
  cookieEssential: 'Apenas essenciais',
  cookieAccept: 'Aceitar anúncios',
  offlineBanner: 'Modo offline · exibindo dados salvos',

  backToChampions: 'Voltar para campeões',
  miniGuide: 'Mini Guia',
  savedFavorite: 'Salvo nos favoritos',
  saveChampion: 'Salvar campeão',
  damageLabel: (type) => `Dano ${type}`,
  difficultyLabel: (diff) => `Dificuldade: ${diff}`,
  winRateLabel: 'Taxa de vitória',
  pickRateLabel: 'Popularidade',
  banRateLabel: 'Banimento',
  metaEstimateLabel: 'Meta Wild Rift · Estimativa',
  editorialEstimateNote:
    'Percentuais de vitória, escolha e banimento são estimativas de referência editorial (não dados em tempo real da Riot).',
  tabBuild: 'Build e Runas',
  tabMatchups: 'Forte e Fraco Contra',
  tabSkills: 'Habilidades',
  tabPlan: 'Como Jogar',
  coreBuildTitle: 'Build principal recomendada (6 itens em ordem)',
  coreBuildSubtitle: 'As botas já entram como um dos 6 itens (sem encantamentos desde o Patch 7.2). Toque em qualquer item para ver o que ele faz.',
  itemOrder: (n) => `${n}º item`,
  goldSuffix: 'ouro',
  goldOf: 'de ouro',
  recommendedBoots: 'Botas recomendadas',
  bootEnchantment: 'Item ativo',
  whenToBuy: 'Quando comprar:',
  situationalTitle: 'Itens situacionais (quando trocar?)',
  situationalSubtitle: 'Adapte sua build de acordo com o time adversário.',
  summonerSpellsTitle: 'Feitiços de invocador',
  runesTitle: 'Runas do meta',
  runesSubtitle: '1 runa chave principal, 3 runas da árvore primária e 1 secundária.',
  keystoneLabel: 'Runa Chave',
  secondaryRuneLabel: 'Secundária',
  champStrongTitle: (name) => `${name} é forte contra`,
  champStrongSubtitle: 'Boas escolhas para vencer a rota ou ter vantagem nas lutas.',
  champWeakTitle: (name) => `${name} é fraco contra`,
  champWeakSubtitle: 'Cuidado ao enfrentar estes campeões — veja como se proteger.',
  advantageLabel: 'Vantagem',
  disadvantageLabel: 'Desvantagem',
  seeGuide: 'Ver guia',
  seeCounter: 'Ver counter',
  tipLabel: 'Dica:',
  howToDealLabel: 'Como lidar:',
  synergyTitle: 'Combina muito bem com',
  synergySubtitle: (name) => `Aliados que deixam ${name} ainda mais forte na partida.`,
  skillsOrderTitle: 'Ordem para evoluir as habilidades',
  skillsOrderSubtitle:
    'Sempre suba a Ultimate (R) nos níveis 5, 9 e 13. Para as outras 3 habilidades, siga esta ordem:',
  ultimateNote: 'Ultimate (níveis 5, 9, 13)',
  priorityOrdinal: (n) => `${n}ª prioridade`,
  gamePlanTitle: (name) => `Como jogar com ${name} em 3 passos`,
  gamePlanSubtitle:
    'Resumo rápido para você saber exatamente o que fazer em cada momento da partida.',
  strengthsTitle: 'Pontos fortes',
  weaknessesTitle: 'Pontos fracos',

  tierMetaEyebrow: 'Meta Wild Rift · Patch 7.3',
  tierListTitle: 'Tier List do Meta',
  tierListSubtitle:
    'Classificação simples dos campeões mais fortes em cada rota. Toque em qualquer campeão para abrir a build completa.',

  countersEyebrow: (count) => `Guia rápido de escolhas · ${count} campeões`,
  countersTitle: 'Quem é forte contra quem?',
  countersSubtitle:
    'Busque ou selecione o campeão inimigo abaixo para ver quem tem vantagem contra ele e quem você deve evitar.',
  countersSelectEnemy: 'Selecione o campeão que o adversário escolheu:',
  countersSearchPlaceholder: 'Buscar campeão (ex: Garen, Jinx)...',
  countersShowLess: 'Mostrar menos campeões',
  countersShowAll: (count) => `Mostrar todos os ${count} campeões`,
  countersViewBuild: (name) => `Ver build de ${name}`,
  countersBestTitle: (name) => `Melhores escolhas contra ${name}`,
  countersBestSubtitle: (name) => `Estes campeões têm vantagem direta contra ${name}.`,
  countersCounterOf: (name) => `Counter de ${name}`,
  countersAvoidTitle: (name) => `Evite escolher contra ${name}`,
  countersAvoidSubtitle: (name) => `${name} costuma vencer facilmente estes campeões.`,
  countersDisadvantageVs: (name) => `Desvantagem contra ${name}`,

  itemsEyebrow: 'Loja do Wild Rift (Mobile) · Patch 7.3',
  itemsTitle: 'Itens e Botas',
  itemsSubtitle:
    'Explicação direta em português do que cada item atual faz e em qual situação vale a pena comprar. Encantamentos de bota foram removidos no Patch 7.2 — ativos como Zhonya e Cinturão Hextec agora são itens próprios.',
  itemsSearchPlaceholder: 'Buscar item (ex: Cutelo, Zhonya, Botas)...',
  itemsEmpty: (q) => `Nenhum item encontrado para "${q}".`,
  itemsShowAll: 'Mostrar todos os itens',
  itemsWhenToUse: 'Quando usar:',

  patchesEyebrow: 'Histórico do ciclo 7.x · Buffs, nerfs e itens',
  patchesTitle: 'Notas de Atualização (Patch 7.0 ao 7.3)',
  patchesSubtitle:
    'Veja quais campeões e itens receberam buff, nerf ou rework em cada atualização, além dos novos lançamentos e mudanças de mapa.',
  patchesCurrentBadge: 'atual',
  patchesSeeAll: 'Ver todos',
  patchesFilterAll: 'Tudo',
  patchesFilterBuffs: 'Buffs',
  patchesFilterNerfs: 'Nerfs',
  patchesFilterItems: 'Itens',
  patchesBuffsCount: (n) => `${n} buffs`,
  patchesNerfsCount: (n) => `${n} nerfs`,
  patchesItemsCount: (n) => `${n} mudanças em itens`,
  patchesOfficialBtn: 'Notas oficiais Riot',
  patchesNewChampsTitle: 'Novos campeões lançados',
  patchesChampBuffsTitle: 'Campeões que receberam Buff',
  patchesChampNerfsTitle: 'Campeões que receberam Nerf (Debuff)',
  patchesChampAllTitle: 'Buffs, Nerfs e Ajustes de Campeões',
  patchesItemBuffsTitle: 'Itens que receberam Buff',
  patchesItemNerfsTitle: 'Itens que receberam Nerf (Debuff)',
  patchesItemAllTitle: 'Mudanças em Itens (Buffs, Nerfs e Novos)',
  patchesSystemsTitle: 'Sistemas, mapa e temporada',
  patchesSummaryLabel: 'Resumo:',
  patchesFooterNote:
    'Para consultar cada número decimal completo de cada mini-patch, use o botão Notas oficiais Riot.',
  patchesNoteLanguageHint: '',

  installReadyTitle: 'App pronto para usar durante a partida',
  installPromptTitle: 'Instale o RiftGuia no celular',
  installReadyDesc:
    'Ative o Modo Mini Guia e deixe em janela flutuante no Android ao lado do Wild Rift.',
  installPromptDesc:
    'Abre em tela cheia com ícone próprio, salva imagens offline e tem o Modo Mini Guia.',
  installAppBtn: 'Instalar App',
  installModalTitle: 'Instalar o RiftGuia',
  installModalSub: 'Grátis · Android e iPhone',
  installTipTitle: 'Dica para usar junto com o Wild Rift',
  installTipBody:
    'No Android (Samsung, Xiaomi, Motorola), você pode abrir o RiftGuia em janela flutuante / pop-up pela tela de apps recentes e ativar o Modo Mini Guia para ver a build no canto sem sair do jogo.',
  installGotIt: 'Entendi',
  closeLabel: 'Fechar',
  miniSwapChamp: 'Trocar campeão',
  miniExit: 'Sair',
  miniSearchPlaceholder: 'Buscar campeão rápido...',
  miniBuildOrder: 'Build em ordem (6 itens)',
  miniBoot: 'Bota',
  miniEnchant: 'Ativo',
  miniKeystone: 'Runa chave',
  miniMaxOrder: 'Upar',
  miniFloatingTitle: 'Como deixar em janelinha por cima do jogo',
  miniFloatingBody:
    'Android (Samsung, Xiaomi, Motorola): abra o Wild Rift, puxe a lista de apps recentes, toque no ícone do RiftGuia e escolha Abrir em exibição pop-up / Janela flutuante.',
  miniFloatingNote: 'Assim este Mini Guia fica bem pequeno no canto da tela enquanto você joga!',

  affTitle: 'Acessórios recomendados para o Rift',
  affDisclosure: '· Publicidade / Afiliados',
  affDesc:
    'Itens práticos para jogar Wild Rift no celular. Se você comprar por um link aqui, podemos receber comissão sem custo extra para você.',
  affSeeAt: (store) => `Ver na ${store}`,
  affComingSoon: 'Link de afiliado em breve',

  privTitle: 'Política de Privacidade e Aviso Legal',
  privUpdated: (date) => `Atualizado em ${date}`,
  privCurrentChoice: 'Sua escolha atual:',
  privChoiceAccepted: 'Anúncios e cookies permitidos',
  privChoiceEssential: 'Apenas essenciais (anúncios bloqueados)',
  privChoiceUnset: 'Ainda não definida',
  privClose: 'Fechar',

  modesEyebrow: 'Wild Rift (Mobile) · Patch 7.3',
  modesTitle: 'Modos de Jogo & Builds',
  modesSubtitle:
    'Builds diretas e dicas rápidas para ARAM Normal, AAA ARAM, Arena (2v2v2v2), Rift Rumble (3v3v3) e URF.',
  modesPermanent: 'Permanente',
  modesRotating: 'Rotativo',
  modesTipsTitle: 'Dicas rápidas do modo',
  modesBuildsTitle: (modeName) => `Builds em destaque para ${modeName}`,
  modesBuildsSubtitle:
    'Toque em um campeão para abrir o guia completo de habilidades e matchups.',
  modesAugmentNote: 'Foco / Aprimoramentos:',
  modesCoreItems: 'Ordem recomendada (6 itens, com botas)',
  modesBootLabel: 'Bota',
  modesEnchantLabel: 'Ativo',
  modesKeystoneLabel: 'Runa chave',
  modesOpenFullGuide: 'Guia completo',
  modesStrategyLabel: 'Por que funciona:',
  modesPatchNoteLabel: 'No Patch 7.3:',
  modesSearchPlaceholder: 'Pesquisar qualquer campeão neste modo (ex: Vladimir, Yone, Norra)...',
  modesTopShowing: (shown, total) =>
    `Mostrando os ${shown} principais de ${total} campeões · pesquise para ver qualquer um`,
  modesSearchShowing: (shown, total) =>
    `Mostrando ${shown} de ${total} campeões neste modo`,
  modesEmptySearch: (q) => `Nenhum campeão encontrado para "${q}".`,
  modesShowAllBtn: (total) => `Mostrar todos (${total})`,
  modesShowFeaturedBtn: 'Mostrar só os principais',
  modesFeaturedTag: 'Destaque',
  modesAdaptedTag: 'Adaptada',
  modesAdaptedDisclaimer:
    'Builds fora dos destaques são adaptadas automaticamente a partir do guia Patch 7.3 do campeão para as regras deste modo.',

  commEyebrow: 'Comunidade RiftGuia · Patch 7.3',
  commTitle: 'Builds da Comunidade',
  commSubtitle:
    'Compartilhe suas builds de Wild Rift com itens, botas, encantamentos e runas para qualquer campeão e modo de jogo.',
  commSignInBtn: 'Entrar com Google',
  commSignOutBtn: 'Sair',
  commNewBuildBtn: 'Postar build',
  commSignedInAs: 'Conectado como',
  commEmailPrivateHint: 'Seu e-mail nunca é exibido publicamente.',
  commAuthError: 'Não foi possível entrar agora. Tente novamente em instantes.',
  commSearchPlaceholder: 'Buscar por campeão, título ou apelido...',
  commModeAll: 'Todos os modos',
  commModeNormal: 'Normal / Ranqueada',
  commSortRecent: 'Recentes',
  commSortLikes: 'Mais curtidas',
  commMyBuildsOnly: 'Minhas builds',
  commShowingCount: (n) => `${n} build${n === 1 ? '' : 's'}`,
  commLoading: 'Carregando builds da comunidade...',
  commLoadError: 'Não foi possível carregar as builds agora.',
  commQuotaError:
    'Limite diário gratuito do banco de dados atingido. Ele é renovado automaticamente no próximo dia.',
  commRetryBtn: 'Tentar novamente',
  commEmptyTitle: 'Ainda não há builds postadas.',
  commEmptyDesc: 'Seja o primeiro a compartilhar sua build favorita de Wild Rift!',
  commEmptyFilteredTitle: 'Nenhuma build encontrada com esses filtros.',
  commEmptyFilteredDesc: 'Tente mudar o modo de jogo ou limpar a busca.',
  commSignInToPostHint: 'Entre com Google para postar, editar ou curtir builds.',
  commViewChampion: 'Ver campeão',
  commLikeAria: 'Curtir build',
  commUnlikeAria: 'Descurtir build',
  commSignInToLike: 'Entre com Google para curtir',
  commEditBtn: 'Editar',
  commDeleteBtn: 'Excluir',
  commDeleteConfirm: 'Tem certeza que deseja excluir esta build?',
  commDeleteYes: 'Sim, excluir',
  commCancel: 'Cancelar',
  commByAuthor: (name) => `por ${name}`,
  commErrorTitle: 'Ops, algo deu errado na aba Comunidade',
  commErrorBody: 'Tente recarregar a seção. O restante do guia continua funcionando normalmente.',
  commFormCreateTitle: 'Postar nova build',
  commFormEditTitle: 'Editar build',
  commFormNicknameLabel: 'Seu apelido público',
  commFormNicknameHint: 'Exibido no card da build (sem usar seu e-mail).',
  commFormNicknamePlaceholder: 'Ex: MainGarenBR',
  commFormModeLabel: 'Modo de jogo',
  commFormRankLabel: 'Seu elo atual',
  commFormPatchLabel: 'Patch da build',
  commFormChampLabel: 'Campeão',
  commFormChampSearchPlaceholder: 'Buscar entre os 144 campeões...',
  commFormTitleLabel: 'Título da build',
  commFormTitlePlaceholder: 'Ex: Garen Tanque Imortal no ARAM',
  commFormCoreItemsLabel: '6 itens da build (incluindo botas)',
  commFormCoreItemsHint: 'Toque em um item para adicionar ou no ícone (i) para ver o que ele faz. Sem encantamentos de bota (removidos no Patch 7.2).',
  commFormItemSlot: (n) => `${n}º`,
  commFormSelectItemHint: 'Selecione os 6 itens em ordem:',
  commFormBootsLabel: 'Botas',
  commFormEnchantLabel: 'Item ativo',
  commFormKeystoneLabel: 'Runa chave',
  commFormMinorRunesLabel: '4 runas menores',
  commFormMinorRunesHint: 'Escolha 4 runas (3 primárias + 1 secundária).',
  commFormNotesLabel: 'Dica rápida (opcional)',
  commFormNotesPlaceholder: 'Ex: Foque em entrar depois do tanque e compre Zhonya contra assassinos...',
  commFormSubmitCreate: 'Publicar build',
  commFormSubmitEdit: 'Salvar alterações',
  commFormSaving: 'Salvando...',
  commFormSaveError: 'Não foi possível salvar a build. Verifique sua conexão e tente de novo.',
  commFormUseCurrentBtn: 'Preencher com build do guia',
  commValAuthorLength: 'Escolha um apelido entre 1 e 40 caracteres.',
  commValAuthorEmail: 'Use um apelido público, não coloque seu e-mail.',
  commValChampion: 'Selecione um campeão válido.',
  commValMode: 'Selecione um modo de jogo válido.',
  commValRank: 'Selecione seu elo atual.',
  commValPatch: 'Selecione o patch da build.',
  commValTitleLength: 'O título deve ter entre 3 e 60 caracteres.',
  commValCoreItems: 'Escolha exatamente 6 itens válidos (incluindo botas, se quiser).',
  commValCoreDuplicate: 'Não repita o mesmo item duas vezes.',
  commValSituational: 'Escolha até 4 itens situacionais válidos.',
  commValMatchups: 'Escolha até 4 campeões válidos em cada lista de matchups.',
  commValBoots: 'Selecione uma bota válida.',
  commValEnchant: 'Selecione um encantamento válido.',
  commValKeystone: 'Selecione uma runa chave.',
  commValRunes: 'Escolha exatamente 4 runas menores (3 primárias + 1 secundária).',
  commValRunesDuplicate: 'Não repita a mesma runa menor duas vezes.',
  commValNotesLength: 'A dica pode ter no máximo 300 caracteres.',
  commShowMoreBtn: (remaining) => `Mostrar mais (${remaining})`,
  commClearSelection: 'Limpar',
  commFormSituationalLabel: 'Itens situacionais (opcional, até 4)',
  commFormSituationalHint: 'Opções para trocar durante a partida (ex.: Corta-Cura, Zhonya, Presa da Serpente).',
  commFormPrimaryRunesLabel: '3 runas primárias',
  commFormSecondaryRuneLabel: '1 runa secundária',
  commFormGoodMatchupsLabel: 'Bom contra (matchups boas)',
  commFormBadMatchupsLabel: 'Ruim contra (matchups ruins)',
  commFormMatchupsHint: 'Opcional · até 4 campeões em cada lista.',
  commCardSituational: 'Situacionais:',
  commCardGoodVs: 'Bom contra',
  commCardBadVs: 'Ruim contra',
};

const EN: TranslationDict = {
  navChampions: 'Champions',
  navTierList: 'Tier List',
  navCounters: 'Counters',
  navItems: 'Items',
  navModes: 'Modes',
  navPatches: 'Patches',
  navCommunity: 'Comm. Builds',
  navCommunityShort: 'Com.Build',
  navChampionsShort: 'Champs',
  navTierListShort: 'Tier',
  navCountersShort: 'Counter',
  navFavorites: 'Favorites',
  navAriaMain: 'Main navigation',
  navAriaMobile: 'Mobile navigation',
  toggleThemeToLight: 'Switch to light theme',
  toggleThemeToDark: 'Switch to dark theme',
  toggleLangLabel: 'Switch language to Portuguese',

  heroMeta: (count) => `Wild Rift (Mobile) · Patch 7.3 · ${count} champions`,
  heroTitle: 'Wild Rift builds and counters, made simple.',
  heroSubtitle:
    'Quickly see what is strong in the mobile meta, what build order to buy, which runes to run, and who each champion beats or struggles against.',
  heroSearchPlaceholder: 'Search champion or community build (e.g. Garen, AP)...',
  heroClearSearch: 'Clear search',
  heroExampleBtn: 'See example: Garen',
  heroImgAlt: 'Illustrated panorama of the Wild Rift arena',

  allLanes: 'All lanes',
  allTiers: 'All',
  tierPrefix: 'Tier',
  showingFavorites: (count) => `Your favorite champions (${count})`,
  showingCount: (shown, total) => `Showing ${shown} of ${total} champions`,
  showingTopMain: (shown, total) =>
    `Showing top ${shown} of ${total} champions · search to find anyone else`,
  showAllCountBtn: (total) => `Show all (${total})`,
  showMainOnlyBtn: 'Show top picks only',
  sortMeta: 'Meta',
  sortAZ: 'A–Z',
  clearFilters: 'Clear filters',
  emptyFavoritesTitle: 'You have not saved any favorite champions yet.',
  emptyFavoritesDesc: 'Tap the heart on any champion to find them faster here.',
  emptySearchTitle: 'No champions found with these filters.',
  emptySearchDesc: 'Try searching another name or showing all lanes.',
  seeAllChampions: 'See all champions',
  winLabel: 'Win rate',
  openBuild: 'Open build',
  strongAgainst: 'Strong vs',
  weakAgainst: 'Weak vs',
  addFavoriteAria: (name) => `Save ${name} to favorites`,
  removeFavoriteAria: (name) => `Remove ${name} from favorites`,

  footerLine: 'RiftGuia · Created under Riot Games’ “Legal Jibber Jabber” policy.',
  footerPrivacy: 'Privacy & Cookie Policy',
  footerLegal:
    'Uses assets owned by Riot Games. Riot Games does not endorse or sponsor this project. Win/pick rates are editorial reference estimates. Accessory links are advertising/affiliate links at no extra cost to you.',
  cookieAria: 'Privacy and cookie notice',
  cookieText:
    'We use essential local storage for favorites and offline mode. You decide whether to allow ad cookies once enabled.',
  cookieLink: 'View policy',
  cookieEssential: 'Essential only',
  cookieAccept: 'Accept ads',
  offlineBanner: 'Offline mode · showing saved data',

  backToChampions: 'Back to champions',
  miniGuide: 'Mini Guide',
  savedFavorite: 'Saved to favorites',
  saveChampion: 'Save champion',
  damageLabel: (type) => `${type} damage`,
  difficultyLabel: (diff) => `Difficulty: ${diff}`,
  winRateLabel: 'Win rate',
  pickRateLabel: 'Pick rate',
  banRateLabel: 'Ban rate',
  metaEstimateLabel: 'Wild Rift Meta · Estimate',
  editorialEstimateNote:
    'Win, pick, and ban percentages are editorial reference estimates (not live Riot API data).',
  tabBuild: 'Build & Runes',
  tabMatchups: 'Strong & Weak Vs',
  tabSkills: 'Abilities',
  tabPlan: 'How to Play',
  coreBuildTitle: 'Recommended core build (6 items in order)',
  coreBuildSubtitle: 'Boots are included in the 6 item slots (boot enchants were removed in Patch 7.2). Tap any item to read what it does.',
  itemOrder: (n) => `#${n} item`,
  goldSuffix: 'gold',
  goldOf: 'gold',
  recommendedBoots: 'Recommended boots',
  bootEnchantment: 'Active item',
  whenToBuy: 'When to buy:',
  situationalTitle: 'Situational items (when to swap?)',
  situationalSubtitle: 'Adapt your build to the enemy team composition.',
  summonerSpellsTitle: 'Summoner spells',
  runesTitle: 'Meta runes',
  runesSubtitle: '1 keystone rune, 3 primary tree runes, and 1 secondary rune.',
  keystoneLabel: 'Keystone Rune',
  secondaryRuneLabel: 'Secondary',
  champStrongTitle: (name) => `${name} is strong against`,
  champStrongSubtitle: 'Favorable picks to win lane or take control of fights.',
  champWeakTitle: (name) => `${name} is weak against`,
  champWeakSubtitle: 'Watch out when facing these champions — see how to survive.',
  advantageLabel: 'Advantage',
  disadvantageLabel: 'Disadvantage',
  seeGuide: 'See guide',
  seeCounter: 'See counter',
  tipLabel: 'Tip:',
  howToDealLabel: 'How to play it:',
  synergyTitle: 'Synergizes well with',
  synergySubtitle: (name) => `Allies that make ${name} even stronger in matches.`,
  skillsOrderTitle: 'Skill maxing order',
  skillsOrderSubtitle:
    'Always level up your Ultimate (R) at levels 5, 9, and 13. For the other 3 skills, follow this order:',
  ultimateNote: 'Ultimate (levels 5, 9, 13)',
  priorityOrdinal: (n) => `Priority #${n}`,
  gamePlanTitle: (name) => `How to play ${name} in 3 steps`,
  gamePlanSubtitle: 'A quick summary so you know what to focus on in every phase.',
  strengthsTitle: 'Strengths',
  weaknessesTitle: 'Weaknesses',

  tierMetaEyebrow: 'Wild Rift Meta · Patch 7.3',
  tierListTitle: 'Meta Tier List',
  tierListSubtitle:
    'Simple ranking of the strongest champions in each lane. Tap any champion to open the full build.',

  countersEyebrow: (count) => `Quick matchup guide · ${count} champions`,
  countersTitle: 'Who counters who?',
  countersSubtitle:
    'Search or pick the enemy champion below to see who beats them and who you should avoid.',
  countersSelectEnemy: 'Select the enemy champion:',
  countersSearchPlaceholder: 'Search champion (e.g. Garen, Jinx)...',
  countersShowLess: 'Show fewer champions',
  countersShowAll: (count) => `Show all ${count} champions`,
  countersViewBuild: (name) => `View ${name} build`,
  countersBestTitle: (name) => `Best picks against ${name}`,
  countersBestSubtitle: (name) => `These champions hold a direct advantage over ${name}.`,
  countersCounterOf: (name) => `Counter to ${name}`,
  countersAvoidTitle: (name) => `Avoid picking against ${name}`,
  countersAvoidSubtitle: (name) => `${name} tends to beat these champions comfortably.`,
  countersDisadvantageVs: (name) => `Disadvantage vs ${name}`,

  itemsEyebrow: 'Wild Rift Shop (Mobile) · Patch 7.3',
  itemsTitle: 'Items & Boots',
  itemsSubtitle:
    'Quick guide to what every current item does and when to buy it. Boot enchantments were removed in Patch 7.2 — actives like Zhonya and Rocketbelt are now standalone items.',
  itemsSearchPlaceholder: 'Search item (e.g. Cleaver, Zhonya, Boots)...',
  itemsEmpty: (q) => `No items found for "${q}".`,
  itemsShowAll: 'Show all items',
  itemsWhenToUse: 'When to buy:',

  patchesEyebrow: '7.x cycle history · Buffs, nerfs & items',
  patchesTitle: 'Patch Notes (7.0 to 7.3)',
  patchesSubtitle:
    'See which champions and items received buffs, nerfs, or reworks in each update, plus new releases and map changes.',
  patchesCurrentBadge: 'current',
  patchesSeeAll: 'See all',
  patchesFilterAll: 'All',
  patchesFilterBuffs: 'Buffs',
  patchesFilterNerfs: 'Nerfs',
  patchesFilterItems: 'Items',
  patchesBuffsCount: (n) => `${n} buffs`,
  patchesNerfsCount: (n) => `${n} nerfs`,
  patchesItemsCount: (n) => `${n} item changes`,
  patchesOfficialBtn: 'Official Riot Notes',
  patchesNewChampsTitle: 'New champions released',
  patchesChampBuffsTitle: 'Buffed champions',
  patchesChampNerfsTitle: 'Nerfed champions',
  patchesChampAllTitle: 'Champion Buffs, Nerfs & Adjustments',
  patchesItemBuffsTitle: 'Buffed items',
  patchesItemNerfsTitle: 'Nerfed items',
  patchesItemAllTitle: 'Item Changes (Buffs, Nerfs & New)',
  patchesSystemsTitle: 'Systems, map & season',
  patchesSummaryLabel: 'Summary:',
  patchesFooterNote:
    'For every exact decimal number in each sub-patch, use the Official Riot Notes button.',
  patchesNoteLanguageHint:
    'Note: detailed champion descriptions, skill texts, and patch summaries are currently kept in Portuguese (pt-BR).',

  installReadyTitle: 'App ready to use during matches',
  installPromptTitle: 'Install RiftGuia on your phone',
  installReadyDesc:
    'Turn on Mini Guide mode and keep it in a floating window on Android next to Wild Rift.',
  installPromptDesc:
    'Opens fullscreen with its own icon, caches assets offline, and includes Mini Guide mode.',
  installAppBtn: 'Install App',
  installModalTitle: 'Install RiftGuia',
  installModalSub: 'Free · Android & iPhone',
  installTipTitle: 'Tip for using alongside Wild Rift',
  installTipBody:
    'On Android (Samsung, Xiaomi, Motorola), open RiftGuia in a floating / pop-up window from recent apps and turn on Mini Guide mode to keep your build in the corner.',
  installGotIt: 'Got it',
  closeLabel: 'Close',
  miniSwapChamp: 'Switch champ',
  miniExit: 'Exit',
  miniSearchPlaceholder: 'Quick champion search...',
  miniBuildOrder: 'Build order (6 items)',
  miniBoot: 'Boots',
  miniEnchant: 'Active',
  miniKeystone: 'Keystone rune',
  miniMaxOrder: 'Max',
  miniFloatingTitle: 'How to pin as a floating window over the game',
  miniFloatingBody:
    'Android (Samsung, Xiaomi, Motorola): open Wild Rift, open recent apps, tap the RiftGuia icon, and choose Open in pop-up view / Floating window.',
  miniFloatingNote: 'That keeps this Mini Guide tiny in the corner while you play!',

  affTitle: 'Recommended accessories for the Rift',
  affDisclosure: '· Ads / Affiliate',
  affDesc:
    'Handy gear for playing Wild Rift on mobile. If you buy through a link here, we may earn a commission at no extra cost to you.',
  affSeeAt: (store) => `View on ${store}`,
  affComingSoon: 'Affiliate link coming soon',

  privTitle: 'Privacy Policy & Legal Notice',
  privUpdated: (date) => `Updated ${date}`,
  privCurrentChoice: 'Your current choice:',
  privChoiceAccepted: 'Ads and cookies allowed',
  privChoiceEssential: 'Essential only (ads blocked)',
  privChoiceUnset: 'Not set yet',
  privClose: 'Close',

  modesEyebrow: 'Wild Rift (Mobile) · Patch 7.3',
  modesTitle: 'Game Modes & Builds',
  modesSubtitle:
    'Direct builds and quick tips for Normal ARAM, AAA ARAM, Arena (2v2v2v2), Rift Rumble (3v3v3), and URF.',
  modesPermanent: 'Permanent',
  modesRotating: 'Rotating',
  modesTipsTitle: 'Quick mode tips',
  modesBuildsTitle: (modeName) => `Featured builds for ${modeName}`,
  modesBuildsSubtitle:
    'Tap any champion to open their full ability and matchup guide.',
  modesAugmentNote: 'Focus / Augments:',
  modesCoreItems: 'Recommended order (6 items, with boots)',
  modesBootLabel: 'Boots',
  modesEnchantLabel: 'Active',
  modesKeystoneLabel: 'Keystone',
  modesOpenFullGuide: 'Full guide',
  modesStrategyLabel: 'Why it works:',
  modesPatchNoteLabel: 'In Patch 7.3:',
  modesSearchPlaceholder: 'Search any champion in this mode (e.g. Vladimir, Yone, Norra)...',
  modesTopShowing: (shown, total) =>
    `Showing top ${shown} of ${total} champions · search to view any champion`,
  modesSearchShowing: (shown, total) =>
    `Showing ${shown} of ${total} champions in this mode`,
  modesEmptySearch: (q) => `No champion found for "${q}".`,
  modesShowAllBtn: (total) => `Show all (${total})`,
  modesShowFeaturedBtn: 'Show top picks only',
  modesFeaturedTag: 'Featured',
  modesAdaptedTag: 'Adapted',
  modesAdaptedDisclaimer:
    'Non-featured builds are automatically adapted from each champion’s Patch 7.3 guide for this mode’s rules.',

  commEyebrow: 'RiftGuia Community · Patch 7.3',
  commTitle: 'Community Builds',
  commSubtitle:
    'Share your Wild Rift builds with items, boots, enchantments, and runes for any champion and game mode.',
  commSignInBtn: 'Sign in with Google',
  commSignOutBtn: 'Sign out',
  commNewBuildBtn: 'Post build',
  commSignedInAs: 'Signed in as',
  commEmailPrivateHint: 'Your email is never shown publicly.',
  commAuthError: 'Could not sign in right now. Please try again in a moment.',
  commSearchPlaceholder: 'Search by champion, title, or nickname...',
  commModeAll: 'All modes',
  commModeNormal: 'Normal / Ranked',
  commSortRecent: 'Newest',
  commSortLikes: 'Most liked',
  commMyBuildsOnly: 'My builds',
  commShowingCount: (n) => `${n} build${n === 1 ? '' : 's'}`,
  commLoading: 'Loading community builds...',
  commLoadError: 'Could not load builds right now.',
  commQuotaError:
    'Daily free database quota reached. It resets automatically tomorrow.',
  commRetryBtn: 'Try again',
  commEmptyTitle: 'No builds posted yet.',
  commEmptyDesc: 'Be the first to share your favorite Wild Rift build!',
  commEmptyFilteredTitle: 'No builds match these filters.',
  commEmptyFilteredDesc: 'Try switching the game mode or clearing your search.',
  commSignInToPostHint: 'Sign in with Google to post, edit, or like builds.',
  commViewChampion: 'View champion',
  commLikeAria: 'Like build',
  commUnlikeAria: 'Unlike build',
  commSignInToLike: 'Sign in with Google to like',
  commEditBtn: 'Edit',
  commDeleteBtn: 'Delete',
  commDeleteConfirm: 'Are you sure you want to delete this build?',
  commDeleteYes: 'Yes, delete',
  commCancel: 'Cancel',
  commByAuthor: (name) => `by ${name}`,
  commErrorTitle: 'Oops, something went wrong in Community',
  commErrorBody: 'Try retrying this section. The rest of the guide still works normally.',
  commFormCreateTitle: 'Post new build',
  commFormEditTitle: 'Edit build',
  commFormNicknameLabel: 'Public nickname',
  commFormNicknameHint: 'Shown on the build card (never your email).',
  commFormNicknamePlaceholder: 'e.g. GarenMainNA',
  commFormModeLabel: 'Game mode',
  commFormRankLabel: 'Your current rank',
  commFormPatchLabel: 'Build patch',
  commFormChampLabel: 'Champion',
  commFormChampSearchPlaceholder: 'Search all 144 champions...',
  commFormTitleLabel: 'Build title',
  commFormTitlePlaceholder: 'e.g. Immortal Tank Garen for ARAM',
  commFormCoreItemsLabel: '6 build items (including boots)',
  commFormCoreItemsHint: 'Tap an item to add it, or tap (i) to read what it does. Boot enchants were removed in Patch 7.2.',
  commFormItemSlot: (n) => `#${n}`,
  commFormSelectItemHint: 'Pick 6 items in order:',
  commFormBootsLabel: 'Boots',
  commFormEnchantLabel: 'Active item',
  commFormKeystoneLabel: 'Keystone rune',
  commFormMinorRunesLabel: '4 minor runes',
  commFormMinorRunesHint: 'Pick 4 runes (3 primary + 1 secondary).',
  commFormNotesLabel: 'Quick tip (optional)',
  commFormNotesPlaceholder: 'e.g. Go in after your tank and grab Zhonya against assassins...',
  commFormSubmitCreate: 'Publish build',
  commFormSubmitEdit: 'Save changes',
  commFormSaving: 'Saving...',
  commFormSaveError: 'Could not save the build. Check your connection and try again.',
  commFormUseCurrentBtn: 'Fill from guide build',
  commValAuthorLength: 'Choose a nickname between 1 and 40 characters.',
  commValAuthorEmail: 'Use a public nickname, not your email address.',
  commValChampion: 'Select a valid champion.',
  commValMode: 'Select a valid game mode.',
  commValRank: 'Select your current rank.',
  commValPatch: 'Select the build patch.',
  commValTitleLength: 'Title must be between 3 and 60 characters.',
  commValCoreItems: 'Pick exactly 6 valid items (including boots if desired).',
  commValCoreDuplicate: 'Do not select the same item twice.',
  commValSituational: 'Pick up to 4 valid situational items.',
  commValMatchups: 'Pick up to 4 valid champions in each matchup list.',
  commValBoots: 'Select valid boots.',
  commValEnchant: 'Select a valid enchantment.',
  commValKeystone: 'Select a keystone rune.',
  commValRunes: 'Pick exactly 4 minor runes (3 primary + 1 secondary).',
  commValRunesDuplicate: 'Do not select the same minor rune twice.',
  commValNotesLength: 'Tip can be at most 300 characters.',
  commShowMoreBtn: (remaining) => `Show more (${remaining})`,
  commClearSelection: 'Clear',
  commFormSituationalLabel: 'Situational items (optional, up to 4)',
  commFormSituationalHint: 'Swap options for specific enemies (e.g. Anti-heal, Zhonya, Serpent’s Fang).',
  commFormPrimaryRunesLabel: '3 primary runes',
  commFormSecondaryRuneLabel: '1 secondary rune',
  commFormGoodMatchupsLabel: 'Strong against (good matchups)',
  commFormBadMatchupsLabel: 'Weak against (bad matchups)',
  commFormMatchupsHint: 'Optional · up to 4 champions per list.',
  commCardSituational: 'Situational:',
  commCardGoodVs: 'Good vs',
  commCardBadVs: 'Weak vs',
};

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  pt: PT,
  en: EN,
};

export function getLaneLabel(
  lane: Lane,
  lang: Language
): { label: string; short: string } {
  if (lang === 'en') {
    const map: Record<Lane, { label: string; short: string }> = {
      barao: { label: 'Baron Lane (Top)', short: 'Baron' },
      selva: { label: 'Jungle', short: 'Jungle' },
      meio: { label: 'Mid Lane', short: 'Mid' },
      dragao: { label: 'Dragon Lane (ADC)', short: 'Dragon' },
      suporte: { label: 'Support', short: 'Support' },
    };
    return map[lane];
  }
  const map: Record<Lane, { label: string; short: string }> = {
    barao: { label: 'Rota do Barão (Top)', short: 'Barão' },
    selva: { label: 'Selva (Jungle)', short: 'Selva' },
    meio: { label: 'Rota do Meio (Mid)', short: 'Meio' },
    dragao: { label: 'Rota do Dragão (ADC)', short: 'Dragão' },
    suporte: { label: 'Suporte (Sup)', short: 'Suporte' },
  };
  return map[lane];
}

export function getDifficultyLabel(diff: Difficulty, lang: Language): string {
  if (lang === 'pt') return diff;
  const map: Record<Difficulty, string> = {
    Fácil: 'Easy',
    Média: 'Medium',
    Difícil: 'Hard',
  };
  return map[diff];
}

export function getDamageTypeLabel(dmg: DamageType, lang: Language): string {
  if (lang === 'pt') return dmg;
  const map: Record<DamageType, string> = {
    Físico: 'Physical',
    Mágico: 'Magic',
    Misto: 'Hybrid',
  };
  return map[dmg];
}

export function getItemCategoryLabel(
  cat: 'todos' | ItemCategory,
  lang: Language
): string {
  if (lang === 'en') {
    const map: Record<'todos' | ItemCategory, string> = {
      todos: 'All',
      ataque: 'Attack',
      magico: 'Magic',
      defesa: 'Defense',
      suporte: 'Support',
      botas: 'Boots',
      encantamento: 'Enchantments',
    };
    return map[cat];
  }
  const map: Record<'todos' | ItemCategory, string> = {
    todos: 'Todos',
    ataque: 'Ataque',
    magico: 'Mágico',
    defesa: 'Defesa',
    suporte: 'Suporte',
    botas: 'Botas',
    encantamento: 'Encantamentos',
  };
  return map[cat];
}

export function getTierDescription(tier: Tier, lang: Language): string {
  if (lang === 'en') {
    const map: Record<Tier, string> = {
      'S+': 'Strongest picks in the current meta — great for climbing.',
      S: 'Excellent and very consistent in almost every match.',
      A: 'Solid comfort picks or strong situational choices.',
      B: 'Work well in the hands of dedicated players.',
    };
    return map[tier];
  }
  const map: Record<Tier, string> = {
    'S+': 'Os mais fortes do meta atual — ótimos para subir de elo.',
    S: 'Excelentes e muito consistentes em quase qualquer partida.',
    A: 'Boas escolhas de conforto ou para situações específicas.',
    B: 'Funcionam bem na mão de quem domina o campeão.',
  };
  return map[tier];
}

export function getPhaseLabel(
  phase: 'Início' | 'Meio' | 'Fim de jogo',
  lang: Language
): string {
  if (lang === 'pt') return phase;
  const map = {
    Início: 'Early game',
    Meio: 'Mid game',
    'Fim de jogo': 'Late game',
  };
  return map[phase];
}

export function getRuneTreeLabel(
  tree: 'Chave' | 'Precisão' | 'Dominação' | 'Determinação' | 'Inspiração',
  lang: Language
): string {
  if (lang === 'pt') return tree;
  const map = {
    Chave: 'Keystone',
    Precisão: 'Precision',
    Dominação: 'Domination',
    Determinação: 'Resolve',
    Inspiração: 'Inspiration',
  };
  return map[tree];
}

export function getPatchCategoryLabel(
  category: 'Itens e Runas' | 'Gameplay e Mapa' | 'Ranqueada e Modos' | 'Visual',
  lang: Language
): string {
  if (lang === 'pt') return category;
  const map = {
    'Itens e Runas': 'Items & Runes',
    'Gameplay e Mapa': 'Gameplay & Map',
    'Ranqueada e Modos': 'Ranked & Modes',
    Visual: 'Visuals',
  };
  return map[category];
}

export function getChangeBadgeLabel(
  type: 'buff' | 'nerf' | 'ajuste' | 'novo' | 'removido',
  lang: Language
): string {
  if (lang === 'en') {
    const map = {
      buff: 'Buff',
      nerf: 'Nerf',
      ajuste: 'Adjusted',
      novo: 'New',
      removido: 'Removed',
    };
    return map[type];
  }
  const map = {
    buff: 'Buff',
    nerf: 'Nerf',
    ajuste: 'Ajuste',
    novo: 'Novo',
    removido: 'Removido',
  };
  return map[type];
}
