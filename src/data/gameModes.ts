import { ChampionGuide } from './types';
import { ITEMS } from './itemsAndRunes';

export type GameModeId = 'aram' | 'aaa_aram' | 'arena' | 'rift_rumble' | 'urf';

export interface BilingualText {
  pt: string;
  en: string;
}

export interface ModeBuildEntry {
  championId: string;
  roleTag: BilingualText;
  coreItems: [string, string, string, string, string];
  boots: string;
  enchantment: string;
  keystone: string;
  focusTip: BilingualText;
  strategyNote: BilingualText;
}

export interface ResolvedModeBuild extends ModeBuildEntry {
  isFeatured: boolean;
}

export interface GameModeInfo {
  id: GameModeId;
  name: BilingualText;
  shortName: BilingualText;
  format: string;
  avgDuration: BilingualText;
  availability: 'permanent' | 'rotating';
  summary: BilingualText;
  patchNote73: BilingualText;
  tips: BilingualText[];
  builds: ModeBuildEntry[];
}

export const GAME_MODES: GameModeInfo[] = [
  {
    id: 'aram',
    name: { pt: 'ARAM (Normal)', en: 'ARAM (Normal)' },
    shortName: { pt: 'ARAM', en: 'ARAM' },
    format: '5v5',
    avgDuration: { pt: '12–16 min', en: '12–16 min' },
    availability: 'permanent',
    summary: {
      pt: 'A clássica batalha 5v5 em rota única no Howling Abyss. Campeões aleatórios, luta constante, cura reduzida em aliados e acesso rápido ao ouro.',
      en: 'Classic 5v5 single-lane battle on Howling Abyss. Random champions, nonstop teamfights, reduced ally healing, and fast gold income.',
    },
    patchNote73: {
      pt: 'Mantém o balanceamento próprio de dano causado/recebido por campeão. Anti-cura (Morellonomicon / Lembrete Mortal) continua valendo ouro contra composições de poke e cura.',
      en: 'Keeps champion-specific damage dealt/taken balance adjustments. Anti-heal (Morellonomicon / Mortal Reminder) stays essential against sustain comps.',
    },
    tips: [
      {
        pt: 'Não compre itens de início fracos: feche o 1º item completo e a bota assim que possível.',
        en: 'Avoid stalling on weak components: finish your first full item and boots early.',
      },
      {
        pt: 'Se o time inimigo tiver 2+ campeões de cura ou escudo, priorize corta-cura logo no 2º ou 3º item.',
        en: 'If enemies have 2+ healers or enchanters, build anti-heal by your 2nd or 3rd item.',
      },
      {
        pt: 'Use a Bola de Neve (Marca) em lutadores e tanques para iniciar sem gastar o Flash.',
        en: 'Take Mark (Snowball) on fighters and tanks to engage cleanly without burning Flash.',
      },
    ],
    builds: [
      {
        championId: 'lux',
        roleTag: { pt: 'Poke & Controle', en: 'Poke & Control' },
        coreItems: ['eco_luden', 'orbe_infinito', 'rabadon', 'morellonomicon', 'veu_banshee'],
        boots: 'botas_mana',
        enchantment: 'enc_estase',
        keystone: 'aery',
        focusTip: {
          pt: 'Mana + Penetração mágica',
          en: 'Mana + Magic pen',
        },
        strategyNote: {
          pt: 'Em rota única o alcance da Lux domina: spam de poke com Eco de Luden e corta-cura em área.',
          en: 'In a single lane Lux controls space effortlessly: constant poke with Luden’s and AoE anti-heal.',
        },
      },
      {
        championId: 'ezreal',
        roleTag: { pt: 'Poke AD Seguro', en: 'Safe AD Poke' },
        coreItems: ['forca_trindade', 'muramana', 'serracao_serylda', 'lembrete_mortal', 'mandibula_malmortius'],
        boots: 'botas_lucidez',
        enchantment: 'enc_estase',
        keystone: 'primeiro_ataque',
        focusTip: {
          pt: 'Recarga baixa + Muramana cedo',
          en: 'Low cooldowns + fast Muramana',
        },
        strategyNote: {
          pt: 'Aplica Serylda à distância e pune times sem tanque com facilidade, mantendo mobilidade com o E.',
          en: 'Applies Serylda slow from long range and pokes squishy teams safely with constant E mobility.',
        },
      },
      {
        championId: 'jinx',
        roleTag: { pt: 'Hipercarry em Luta', en: 'Teamfight Hypercarry' },
        coreItems: ['yun_tal', 'gume_infinito', 'canhao_fumegante', 'lembrete_mortal', 'anjo_guardiao'],
        boots: 'grevas_vorazes',
        enchantment: 'enc_mercurial',
        keystone: 'ritmo_fatal',
        focusTip: {
          pt: 'Crítico + Alcance seguro',
          en: 'Crit + Safe range',
        },
        strategyNote: {
          pt: 'Basta 1 assistência para ativar a passiva e limpar a luta inteira com os foguetes em área.',
          en: 'A single assist triggers her passive so rockets sweep the whole lane fight.',
        },
      },
      {
        championId: 'malphite',
        roleTag: { pt: 'Iniciador Tanque', en: 'Tank Engage' },
        coreItems: ['coracao_aco', 'egide_fogo', 'armadura_espinhos', 'forca_natureza', 'couraca_defunto'],
        boots: 'botas_aco',
        enchantment: 'enc_gargolitica',
        keystone: 'soberano_gelo',
        focusTip: {
          pt: 'Linha de frente (muito melhor que AP em time sem tanque)',
          en: 'Frontline (safer than full AP when lacking a tank)',
        },
        strategyNote: {
          pt: 'Empilha Coração de Aço rápido nas lutas constantes e garante iniciações limpas com Gargolítica.',
          en: 'Stacks Heartsteel rapidly in nonstop skirmishes and guarantees sturdy engages with Gargoyle.',
        },
      },
      {
        championId: 'seraphine',
        roleTag: { pt: 'Cura, Escudo & Controle', en: 'Sustain & AoE CC' },
        coreItems: ['eco_harmonico', 'cajado_agua_fluida', 'cetro_rylai', 'morellonomicon', 'rabadon'],
        boots: 'botas_lucidez',
        enchantment: 'enc_medalhao',
        keystone: 'aery',
        focusTip: {
          pt: 'Aceleração + Utilidade em grupo',
          en: 'Haste + Group utility',
        },
        strategyNote: {
          pt: 'A ultimate em rota estreita quase sempre acerta 3+ inimigos; Rylai transforma o E em enraizamento fácil.',
          en: 'Her ult fills the narrow bridge and hits 3+ targets easily; Rylai turns her E into reliable roots.',
        },
      },
      {
        championId: 'vladimir',
        roleTag: { pt: 'Dano em Área & Sustain', en: 'AoE Burst & Sustain' },
        coreItems: ['criafendas', 'rabadon', 'orbe_infinito', 'morellonomicon', 'veu_banshee'],
        boots: 'botas_lucidez',
        enchantment: 'enc_protobelt',
        keystone: 'impeto_gradual',
        focusTip: {
          pt: 'Protobelt para entrar + Poça de sangue',
          en: 'Protobelt engage + Pool safety',
        },
        strategyNote: {
          pt: 'Depois de 2 itens, ignora poke inimigo se curando nos minions e explode a retaguarda inteira.',
          en: 'After 2 items he heals off waves to shrug off poke and dives the entire backline at once.',
        },
      },
    ],
  },
  {
    id: 'aaa_aram',
    name: { pt: 'AAA ARAM', en: 'AAA ARAM' },
    shortName: { pt: 'AAA ARAM', en: 'AAA ARAM' },
    format: '5v5 + Aprimoramentos',
    avgDuration: { pt: '12–18 min', en: '12–18 min' },
    availability: 'permanent',
    summary: {
      pt: 'Evolução permanente do ARAM com mais de 200 Aprimoramentos (Augments) que mudam totalmente o campeão — de dano em área explosivo a curas e escudos gigantes.',
      en: 'Permanent evolved ARAM mode featuring 200+ Augments that radically transform your champion — from massive AoE burst to unstoppable sustain and shields.',
    },
    patchNote73: {
      pt: 'No ciclo 7.3 recebeu novas séries de aprimoramentos (incluindo K/DA, Guardiãs Estelares e Minions no 7.3e), recompensando builds que amplificam passivas e efeitos ao acertar.',
      en: 'Patch 7.3 introduced new augment series (including K/DA, Star Guardian, and Minion augments in 7.3e), rewarding builds that amplify on-hit and spell-proc synergies.',
    },
    tips: [
      {
        pt: 'Escolha aprimoramentos que combinam com o estilo do seu campeão (ex: efeitos ao acertar em atiradores, burn/recarga em magos).',
        en: 'Pick augments matching your champion’s core loop (on-hit procs for marksmen, burn/haste for mages).',
      },
      {
        pt: 'Não force sempre a mesma build fixa: se vier aprimoramento de vida/escudo, vale adaptar com Coração de Aço ou Juramento do Cavaleiro.',
        en: 'Adapt to your rolled augments: HP/shield augments turn Heartsteel or Knight’s Vow into absurd value.',
      },
      {
        pt: 'Procure sinergia com seu time nas séries temáticas (K/DA, Guardiãs Estelares e Minions) para ativar bônus extras.',
        en: 'Look for thematic augment synergies (K/DA, Star Guardian, Minions) to stack extra bonus effects.',
      },
    ],
    builds: [
      {
        championId: 'brand',
        roleTag: { pt: 'Queimadura & Sinergia AP', en: 'Burn & Spell Proc' },
        coreItems: ['liandry', 'cetro_rylai', 'morellonomicon', 'orbe_infinito', 'rabadon'],
        boots: 'botas_mana',
        enchantment: 'enc_estase',
        keystone: 'primeiro_ataque',
        focusTip: {
          pt: 'Aprimoramentos: Queimadura, Efeito em Área, Aceleração',
          en: 'Augments: Burn, AoE Spell Procs, Ability Haste',
        },
        strategyNote: {
          pt: 'Liandry + Rylai multiplica praticamente qualquer aprimoramento de dano contínuo e mata tanques gigantes do AAA.',
          en: 'Liandry + Rylai multiplies almost every DoT augment and melts high-HP tanks unique to AAA ARAM.',
        },
      },
      {
        championId: 'samira',
        roleTag: { pt: 'Reset & Roubo de Vida', en: 'Reset & Lifesteal' },
        coreItems: ['yun_tal', 'gume_infinito', 'lembrete_mortal', 'danca_morte', 'anjo_guardiao'],
        boots: 'grevas_vorazes',
        enchantment: 'enc_mercurial',
        keystone: 'conquistador',
        focusTip: {
          pt: 'Aprimoramentos: Vampiro, Reset de Ult, Dano Crítico',
          en: 'Augments: Omnivamp, Ult Resets, Crit Damage',
        },
        strategyNote: {
          pt: 'Com aprimoramentos de cura ou invulnerabilidade curta, a Samira gira a ultimate repetidamente no meio dos 5.',
          en: 'With sustain or short survivability augments, Samira resets her ultimate straight through all 5 enemies.',
        },
      },
      {
        championId: 'sett',
        roleTag: { pt: 'Colosso de Vida Máxima', en: 'Max-HP Juggernaut' },
        coreItems: ['coracao_aco', 'cutelo_negro', 'sinal_sterak', 'danca_morte', 'semelhança_espiritual'],
        boots: 'passos_mercurio',
        enchantment: 'enc_gargolitica',
        keystone: 'aperto_mortos',
        focusTip: {
          pt: 'Aprimoramentos: Vida Extra, Escudo Gigante, Dano Verdadeiro',
          en: 'Augments: Bonus HP, Shield Power, True Damage',
        },
        strategyNote: {
          pt: 'Cada pilha de vida e escudo transforma o W (Quebra-Crânio) em um golpe devastador na luta inteira.',
          en: 'Every bonus HP and shield augment turns Haymaker (W) into a lane-wide nuke.',
        },
      },
      {
        championId: 'veigar',
        roleTag: { pt: 'Escala Infinita', en: 'Infinite Scaling' },
        coreItems: ['eco_luden', 'rabadon', 'orbe_infinito', 'veu_banshee', 'cetro_rylai'],
        boots: 'botas_lucidez',
        enchantment: 'enc_estase',
        keystone: 'primeiro_ataque',
        focusTip: {
          pt: 'Aprimoramentos: Recarga da Gaiola, AP por Abate, Alcance',
          en: 'Augments: Cage Haste, AP Stacking, Cast Range',
        },
        strategyNote: {
          pt: 'Partidas mais longas com aprimoramentos permitem acumular AP absurdo e travar a ponte toda com o E.',
          en: 'Augment-boosted fights let Veigar stack obscene AP while shutting down the bridge with his E.',
        },
      },
      {
        championId: 'lulu',
        roleTag: { pt: 'Encantadora de Hipercarry', en: 'Hypercarry Enchanter' },
        coreItems: ['eco_harmonico', 'turibulo_ardente', 'cajado_agua_fluida', 'promessa_protetor', 'rabadon'],
        boots: 'botas_lucidez',
        enchantment: 'enc_medalhao',
        keystone: 'aery',
        focusTip: {
          pt: 'Aprimoramentos: Escudo Forte, Guardiãs Estelares, Cura em Área',
          en: 'Augments: Shield Power, Star Guardian, AoE Heal',
        },
        strategyNote: {
          pt: 'Se algum aliado tirar aprimoramento forte de ataque básico, Lulu + Turíbulo carrega o jogo sozinho.',
          en: 'When an ally rolls an on-hit augment, Lulu + Ardent Censer turns them unstoppable.',
        },
      },
      {
        championId: 'mordekaiser',
        roleTag: { pt: 'Duelista Imortal', en: 'Unkillable Bruiser' },
        coreItems: ['criafendas', 'cetro_rylai', 'coracao_aco', 'semelhança_espiritual', 'forca_natureza'],
        boots: 'passos_mercurio',
        enchantment: 'enc_gargolitica',
        keystone: 'conquistador',
        focusTip: {
          pt: 'Aprimoramentos: Vampirismo, Velocidade de Movimento, Resistência',
          en: 'Augments: Omnivamp, Move Speed, Tenacity',
        },
        strategyNote: {
          pt: 'Retira o inimigo mais forte da luta com a ultimate e sobrevive fácil graças ao combo Criafendas + Semblante.',
          en: 'Removes the biggest enemy carry from the fight and out-sustains with Riftmaker + Spirit Visage.',
        },
      },
    ],
  },
  {
    id: 'arena',
    name: { pt: 'Arena (2v2v2v2)', en: 'Arena (2v2v2v2)' },
    shortName: { pt: 'Arena', en: 'Arena' },
    format: '2v2v2v2',
    avgDuration: { pt: '10–15 min', en: '10–15 min' },
    availability: 'rotating',
    summary: {
      pt: 'Quatro duplas se enfrentam em rodadas rápidas com mapas reduzidos, plantas de cura, anéis de fogo e escolha de aprimoramentos entre rounds.',
      en: 'Four duos battle in fast knockout rounds on compact arenas with healing plants, shrinking fire rings, and augment picks between rounds.',
    },
    patchNote73: {
      pt: 'Modo rotativo: priorize lutadores autossustentáveis, assassinos com mobilidade ou duplas de tanque + carregador para segurar a zona final.',
      en: 'Rotating mode: favor self-sustaining bruisers, mobile assassins, or tank + carry duos to control the final circle.',
    },
    tips: [
      {
        pt: 'As plantas de fruta restauram vida/escudo e cortam recargas — dispute elas antes do inimigo.',
        en: 'Power flowers heal and refresh cooldowns — contest them before enemies can reset.',
      },
      {
        pt: 'Invista cedo em corta-cura ou penetração quando enfrentar duplas de colossos/suportes.',
        en: 'Grab anti-heal or armor/magic pen early when facing bruiser + enchanter duos.',
      },
      {
        pt: 'Jogue focado em 1 alvo: eliminar um inimigo rápido transforma a rodada em 2v1 fácil.',
        en: 'Focus fire one target: dropping an enemy early converts the round into an easy 2v1.',
      },
    ],
    builds: [
      {
        championId: 'aatrox',
        roleTag: { pt: 'Sustentação em Duelo', en: 'Sustained Duelist' },
        coreItems: ['eclipse', 'cutelo_negro', 'sinal_sterak', 'danca_morte', 'semelhança_espiritual'],
        boots: 'passos_mercurio',
        enchantment: 'enc_gargolitica',
        keystone: 'conquistador',
        focusTip: {
          pt: 'Cura alta + Pressão no anel de fogo',
          en: 'Huge healing + Fire-ring pressure',
        },
        strategyNote: {
          pt: 'Em mapas pequenos quase ninguém consegue fugir dos Qs críticos, garantindo curas enormes por rodada.',
          en: 'Compact arenas make it hard to dodge sweet-spot Qs, creating massive sustain every round.',
        },
      },
      {
        championId: 'darius',
        roleTag: { pt: 'Colosso de Rodada Curta', en: 'Short-Round Juggernaut' },
        coreItems: ['forca_trindade', 'sinal_sterak', 'couraca_defunto', 'danca_morte', 'forca_natureza'],
        boots: 'passos_mercurio',
        enchantment: 'enc_protobelt',
        keystone: 'conquistador',
        focusTip: {
          pt: 'Mobilidade para colar + 5 acúmulos rápidos',
          en: 'Gap-close mobility + Fast 5 stacks',
        },
        strategyNote: {
          pt: 'O anel de fogo força lutas corpo a corpo — exatamente onde Darius brilha com o sangramento completo.',
          en: 'The shrinking ring forces melee trades where Darius dominates with full Noxian Might.',
        },
      },
      {
        championId: 'mordekaiser',
        roleTag: { pt: 'Isolamento 1v1', en: '1v1 Isolator' },
        coreItems: ['criafendas', 'cetro_rylai', 'dente_nashor', 'semelhança_espiritual', 'coracao_aco'],
        boots: 'passos_mercurio',
        enchantment: 'enc_estase',
        keystone: 'conquistador',
        focusTip: {
          pt: 'Quebra sinergias de suporte com o R',
          en: 'Splits enchanter duos with R',
        },
        strategyNote: {
          pt: 'Se o inimigo depender de um suporte colado, a ultimate separa a dupla e garante dois duelos favoráveis.',
          en: 'If foes rely on an enchanter pocket, his ultimate breaks the duo apart for easy isolated fights.',
        },
      },
      {
        championId: 'zed',
        roleTag: { pt: 'Explosão & Fuga', en: 'Burst & Slippery' },
        coreItems: ['eclipse', 'lamina_youmuu', 'serracao_serylda', 'lembrete_mortal', 'anjo_guardiao'],
        boots: 'botas_lucidez',
        enchantment: 'enc_estase',
        keystone: 'eletrocutar',
        focusTip: {
          pt: 'Explode o carregador + foge pelas paredes',
          en: 'Burst the carry + kite via walls',
        },
        strategyNote: {
          pt: 'Excelente para pegar plantas de fruta, resetar recargas com Serylda/Eclipse e finalizar o segundo alvo.',
          en: 'Great at grabbing power flowers, resetting cooldowns, and finishing the surviving enemy.',
        },
      },
      {
        championId: 'diana',
        roleTag: { pt: 'Duelo AP Explosivo', en: 'AP Duelist Burst' },
        coreItems: ['dente_nashor', 'criafendas', 'rabadon', 'orbe_infinito', 'veu_banshee'],
        boots: 'botas_mana',
        enchantment: 'enc_estase',
        keystone: 'conquistador',
        focusTip: {
          pt: 'DPS contínuo + escudo em trocas curtas',
          en: 'DPS + shields in skirmishes',
        },
        strategyNote: {
          pt: 'Mistura burst no combo R com dano contínuo forte via Dente de Nashor, derrubando tanto magos quanto tanques.',
          en: 'Combines R burst with sustained Nashor DPS to win against both squishy and tanky duos.',
        },
      },
      {
        championId: 'amumu',
        roleTag: { pt: 'Controle Total de Dupla', en: 'Duo Lockdown Tank' },
        coreItems: ['egide_fogo', 'liandry', 'coracao_aco', 'armadura_espinhos', 'forca_natureza'],
        boots: 'botas_aco',
        enchantment: 'enc_gargolitica',
        keystone: 'soberano_gelo',
        focusTip: {
          pt: 'Controle em cadeia + dano percentual',
          en: 'Chain CC + %HP burn',
        },
        strategyNote: {
          pt: 'Combina bem com qualquer carregador ou lutador: prende os dois inimigos no mesmo lugar enquanto derrete tanques.',
          en: 'Pairs with any carry or bruiser: locks both foes in place while burning tanks with Liandry.',
        },
      },
    ],
  },
  {
    id: 'rift_rumble',
    name: { pt: 'Rift Rumble (3v3v3)', en: 'Rift Rumble (3v3v3)' },
    shortName: { pt: 'Rumble', en: 'Rumble' },
    format: '3v3v3',
    avgDuration: { pt: '10–14 min', en: '10–14 min' },
    availability: 'rotating',
    summary: {
      pt: 'Modo de ação frenética com três equipes de 3 jogadores brigando por zonas, abates e objetivos em lutas curtas o tempo todo.',
      en: 'Fast-paced three-team mode where trios fight nonstop for zones, takedowns, and short objectives.',
    },
    patchNote73: {
      pt: 'Como há sempre uma terceira equipe podendo entrar na briga, priorize mobilidade, escudos rápidos e resets de abate.',
      en: 'With a third squad always ready to third-party, prioritize mobility, fast shields, and takedown resets.',
    },
    tips: [
      {
        pt: 'Evite ser o primeiro a gastar todas as habilidades no meio: deixe duas equipes se desgastarem e entre para limpar.',
        en: 'Avoid dumping all cooldowns first: let two teams weaken each other, then sweep the fight.',
      },
      {
        pt: 'Campeões de escaramuça 3v3 com mobilidade conseguem fugir facilmente quando uma terceira equipe chega.',
        en: 'High-mobility skirmishers escape cleanly whenever a third team shows up.',
      },
      {
        pt: 'Botas defensivas (Aço ou Mercúrio) evitam morrer instantaneamente no meio do caos.',
        en: 'Defensive boots (Plated or Mercury) prevent instant blow-ups in chaotic 3-way fights.',
      },
    ],
    builds: [
      {
        championId: 'lee_sin',
        roleTag: { pt: 'Escaramuça & Mobilidade', en: 'Skirmisher & Mobility' },
        coreItems: ['eclipse', 'cutelo_negro', 'danca_morte', 'sinal_sterak', 'anjo_guardiao'],
        boots: 'passos_mercurio',
        enchantment: 'enc_gargolitica',
        keystone: 'conquistador',
        focusTip: {
          pt: 'Entra, elimina e sai com W',
          en: 'Dive, pick, escape with W',
        },
        strategyNote: {
          pt: 'Rei de lutas pequenas 3v3: controla objetivos rápido e escapa fácil de emboscadas do terceiro time.',
          en: 'King of small 3v3 skirmishes: secures zones quickly and slips away from third-party flanks.',
        },
      },
      {
        championId: 'ambessa',
        roleTag: { pt: 'Pressão & Avanço', en: 'Mobile Bruiser' },
        coreItems: ['eclipse', 'cutelo_negro', 'sinal_sterak', 'danca_morte', 'mandibula_malmortius'],
        boots: 'passos_mercurio',
        enchantment: 'enc_gargolitica',
        keystone: 'conquistador',
        focusTip: {
          pt: 'Avanços constantes em luta aberta',
          en: 'Constant dashes in open fights',
        },
        strategyNote: {
          pt: 'As investidas contínuas permitem reposicionar entre dois times inimigos enquanto gera escudos constantes.',
          en: 'Nonstop dashes let her weave between rival squads while refreshing shields throughout the brawl.',
        },
      },
      {
        championId: 'ahri',
        roleTag: { pt: 'Pick-off & Resets', en: 'Pick-off & Resets' },
        coreItems: ['eco_luden', 'orbe_infinito', 'rabadon', 'morellonomicon', 'veu_banshee'],
        boots: 'botas_mana',
        enchantment: 'enc_estase',
        keystone: 'eletrocutar',
        focusTip: {
          pt: 'R com resets em abates',
          en: 'Ult dash resets on takedowns',
        },
        strategyNote: {
          pt: 'Quando 3 equipes brigam, Ahri ganha recargas extras da ultimate quase o tempo todo para escapar ou finalizar.',
          en: 'Three-way chaos gives Ahri constant ultimate resets to dodge threats or chase low-HP targets.',
        },
      },
      {
        championId: 'leona',
        roleTag: { pt: 'Trava de Alvo Única', en: 'Lockdown Frontline' },
        coreItems: ['convergencia_zeke', 'promessa_protetor', 'armadura_espinhos', 'forca_natureza', 'couraca_defunto'],
        boots: 'botas_aco',
        enchantment: 'enc_medalhao',
        keystone: 'soberano_gelo',
        focusTip: {
          pt: 'Juramento do Cavaleiro + Medalhão',
          en: 'Knight’s Vow + Locket peel',
        },
        strategyNote: {
          pt: 'Protege seu trio com Medalhão e Juramento enquanto trava quem tentar avançar no seu carregador.',
          en: 'Protects your trio with Locket and Knight’s Vow while locking down anyone diving your carry.',
        },
      },
      {
        championId: 'orianna',
        roleTag: { pt: 'Controle de Zona 3v3', en: 'Zone Control Mage' },
        coreItems: ['eco_luden', 'orbe_infinito', 'rabadon', 'cetro_rylai', 'veu_banshee'],
        boots: 'botas_mana',
        enchantment: 'enc_estase',
        keystone: 'aery',
        focusTip: {
          pt: 'Ultimate em área + Escudo no aliado',
          en: 'AoE shockwave + Ally shield',
        },
        strategyNote: {
          pt: 'Funciona demais com Lee Sin ou Ambessa carregando a esfera para dentro das brigas entre times.',
          en: 'Thrives with dive partners like Lee Sin or Ambessa carrying the ball straight into grouped foes.',
        },
      },
      {
        championId: 'smolder',
        roleTag: { pt: 'Escala Rápida em Luta', en: 'Fast Teamfight Scaling' },
        coreItems: ['colhedor_essencia', 'forca_trindade', 'serracao_serylda', 'lembrete_mortal', 'anjo_guardiao'],
        boots: 'botas_lucidez',
        enchantment: 'enc_mercurial',
        keystone: 'primeiro_ataque',
        focusTip: {
          pt: 'Empilha passiva rápido + mobilidade do E',
          en: 'Fast passive stacks + E escape',
        },
        strategyNote: {
          pt: 'A luta constante acelera as pilhas do Smolder e o E ajuda a recuar quando o terceiro time aparece.',
          en: 'Constant skirmishes supercharge his stacks while E lets him flap out of sudden ambushes.',
        },
      },
    ],
  },
  {
    id: 'urf',
    name: { pt: 'URF (Ultra Rapid Fire)', en: 'URF (Ultra Rapid Fire)' },
    shortName: { pt: 'URF', en: 'URF' },
    format: '5v5 Rápido',
    avgDuration: { pt: '10–14 min', en: '10–14 min' },
    availability: 'rotating',
    summary: {
      pt: 'Modo rotativo clássico com recargas baixíssimas, zero custo de mana e velocidade de ataque/movimento turbinadas.',
      en: 'Classic rotating mode featuring ultra-low cooldowns, zero mana costs, and supercharged attack/move speed.',
    },
    patchNote73: {
      pt: 'Sem custo de mana, ignore itens feitos só para mana (como Muramana ou Lágrima) e foque 100% em dano explosivo, crítico ou mobilidade.',
      en: 'With zero mana costs, skip mana-focused items and go straight for raw burst, crit, or survivability.',
    },
    tips: [
      {
        pt: 'Não compre itens de mana: invista direto em poder de habilidade, letalidade, crítico ou vida.',
        en: 'Skip mana items: rush straight into AP, lethality, crit, or survivability instead.',
      },
      {
        pt: 'Encantamento Estase ou Protobelt ganha praticamente toda luta de 1 segundo no meio do mapa.',
        en: 'Stasis or Protobelt wins nearly every split-second burst duel across the map.',
      },
      {
        pt: 'Fique sempre em movimento: ficar parado é garantia de tomar spam de habilidades em cadeia.',
        en: 'Never stand still: standing in place invites endless skillshot spam.',
      },
    ],
    builds: [
      {
        championId: 'ziggs',
        roleTag: { pt: 'Spam & Demolição', en: 'Spam & Siege' },
        coreItems: ['orbe_infinito', 'rabadon', 'liandry', 'morellonomicon', 'veu_banshee'],
        boots: 'botas_mana',
        enchantment: 'enc_estase',
        keystone: 'primeiro_ataque',
        focusTip: {
          pt: 'Sem mana = bombas infinitas e torres rápidas',
          en: 'Zero mana = endless bombs & fast towers',
        },
        strategyNote: {
          pt: 'Derruba torres em segundos e impede o time inimigo de avançar com uma chuva constante de bombas.',
          en: 'Melts turrets in seconds and prevents enemies from ever walking up with nonstop bomb spam.',
        },
      },
      {
        championId: 'fizz',
        roleTag: { pt: 'Intangível Quase Sempre', en: 'Perma-Dodge Assassin' },
        coreItems: ['orbe_infinito', 'rabadon', 'dente_nashor', 'morellonomicon', 'veu_banshee'],
        boots: 'botas_mana',
        enchantment: 'enc_estase',
        keystone: 'eletrocutar',
        focusTip: {
          pt: 'E com recarga mínima + Estase',
          en: 'Ultra-low E cooldown + Stasis',
        },
        strategyNote: {
          pt: 'Passa metade da partida em cima do tridente desviando de tudo e explodindo qualquer alvo frágil.',
          en: 'Spends half the game untargetable on his trident while one-shotting every squishy champion.',
        },
      },
      {
        championId: 'hecarim',
        roleTag: { pt: 'Cavalaria Sem Freio', en: 'Nonstop Speed Bruiser' },
        coreItems: ['forca_trindade', 'lamina_youmuu', 'danca_morte', 'sinal_sterak', 'couraca_defunto'],
        boots: 'passos_mercurio',
        enchantment: 'enc_protobelt',
        keystone: 'conquistador',
        focusTip: {
          pt: 'Q em spam + Velocidade extrema',
          en: 'Q spam + Extreme move speed',
        },
        strategyNote: {
          pt: 'Corre pelo mapa inteiro em segundos pressionando todas as rotas e curando sem parar no meio dos inimigos.',
          en: 'Races across the entire map in seconds, pressuring every lane and healing nonstop with W/Q spam.',
        },
      },
      {
        championId: 'morgana',
        roleTag: { pt: 'Escudo & Enraizamento', en: 'Spell Shield & Root' },
        coreItems: ['liandry', 'cetro_rylai', 'orbe_infinito', 'rabadon', 'veu_banshee'],
        boots: 'botas_mana',
        enchantment: 'enc_estase',
        keystone: 'aery',
        focusTip: {
          pt: 'Escudo Negro quase permanente',
          en: 'Near-permanent Black Shield',
        },
        strategyNote: {
          pt: 'Neutraliza campeões de controle e enraíza inimigos em sequência com o Q de recarga baixíssima.',
          en: 'Shuts down CC spam and chains roots nonstop with ultra-low cooldown bindings.',
        },
      },
      {
        championId: 'karma',
        roleTag: { pt: 'Escudo & Poke Turbinados', en: 'Turbo Shield & Poke' },
        coreItems: ['eco_luden', 'rabadon', 'orbe_infinito', 'morellonomicon', 'cetro_rylai'],
        boots: 'botas_mana',
        enchantment: 'enc_medalhao',
        keystone: 'aery',
        focusTip: {
          pt: 'Mantra (R) disponível toda hora',
          en: 'Mantra (R) always up',
        },
        strategyNote: {
          pt: 'Dá escudos e velocidade sem parar para o time inteiro enquanto solta Qs fortalecidos a cada poucos segundos.',
          en: 'Hands out constant shields and speed boosts while launching empowered Qs every few seconds.',
        },
      },
      {
        championId: 'master_yi',
        roleTag: { pt: 'Q Sem Parar & Hiperdano', en: 'Q-Spam Hypercarry' },
        coreItems: ['dente_nashor', 'gume_infinito', 'lembrete_mortal', 'danca_morte', 'anjo_guardiao'],
        boots: 'grevas_vorazes',
        enchantment: 'enc_mercurial',
        keystone: 'ritmo_fatal',
        focusTip: {
          pt: 'Ataque Feroz (Q) desviando de habilidades',
          en: 'Alpha Strike (Q) dodging everything',
        },
        strategyNote: {
          pt: 'No URF a redução de recarga deixa o Q quase sempre pronto para desviar de burst e cortar lutas inteiras.',
          en: 'URF haste keeps Alpha Strike nearly always ready to dodge skillshots and slice through teams.',
        },
      },
    ],
  },
];

type ModeArchetype =
  | 'marksman'
  | 'enchanter'
  | 'tank'
  | 'assassin'
  | 'mage'
  | 'fighter';

function getModeArchetype(champ: ChampionGuide): ModeArchetype {
  const rc = champ.roleClass.toLowerCase();
  if (rc.includes('atirador')) return 'marksman';
  if (rc.includes('encantador') || rc.includes('mago · suporte')) return 'enchanter';
  if (rc.includes('tanque')) return 'tank';
  if (rc.includes('assassino') || rc.includes('assassina')) return 'assassin';
  if (rc.includes('mago') || rc.includes('maga')) return 'mage';
  return 'fighter';
}

function pickUniqueReplacement(
  used: Set<string>,
  candidates: string[],
  fallback: string
): string {
  for (const id of candidates) {
    if (ITEMS[id] && !used.has(id)) return id;
  }
  return fallback;
}

const ARCHETYPE_ROLE_TAG: Record<ModeArchetype, BilingualText> = {
  marksman: { pt: 'Atirador · DPS', en: 'Marksman · DPS' },
  enchanter: { pt: 'Suporte · Utilidade', en: 'Support · Utility' },
  tank: { pt: 'Tanque · Linha de frente', en: 'Tank · Frontline' },
  assassin: { pt: 'Assassino · Explosão', en: 'Assassin · Burst' },
  mage: { pt: 'Mago · Dano em área', en: 'Mage · AoE Control' },
  fighter: { pt: 'Lutador · Escaramuça', en: 'Fighter · Skirmish' },
};

const MODE_FOCUS_TIPS: Record<GameModeId, Record<ModeArchetype, BilingualText>> = {
  aram: {
    marksman: { pt: 'Alcance seguro + corta-cura se preciso', en: 'Safe range + anti-heal if needed' },
    enchanter: { pt: 'Escudo, cura e proteção de equipe', en: 'Shields, heals, and team peel' },
    tank: { pt: 'Marca (Bola de Neve) + resistência', en: 'Mark (Snowball) + frontline bulk' },
    assassin: { pt: 'Espere os controles saírem antes de entrar', en: 'Wait out enemy CC before diving' },
    mage: { pt: 'Poke contínuo e controle de rota', en: 'Constant poke and lane control' },
    fighter: { pt: 'Bola de Neve para iniciar + sustentação', en: 'Snowball engage + sustained brawling' },
  },
  aaa_aram: {
    marksman: {
      pt: 'Aprimoramentos: Efeito ao acertar, Alcance, Crítico',
      en: 'Augments: On-hit procs, Range, Crit damage',
    },
    enchanter: {
      pt: 'Aprimoramentos: Guardiãs Estelares, Escudo Forte, Cura',
      en: 'Augments: Star Guardian, Shield Power, Healing',
    },
    tank: {
      pt: 'Aprimoramentos: Vida Máxima, Resistência, Espinhos',
      en: 'Augments: Max HP, Resistances, Thorns',
    },
    assassin: {
      pt: 'Aprimoramentos: Explosão, Reset de recarga, Vampiro',
      en: 'Augments: Burst damage, Cooldown resets, Omnivamp',
    },
    mage: {
      pt: 'Aprimoramentos: Queimadura, Aceleração, K/DA',
      en: 'Augments: Burn, Ability Haste, K/DA procs',
    },
    fighter: {
      pt: 'Aprimoramentos: Vampirismo, Vida Extra, Dano Verdadeiro',
      en: 'Augments: Omnivamp, Bonus HP, True Damage',
    },
  },
  arena: {
    marksman: { pt: 'Kite em torno da dupla e frutas', en: 'Kite around your duo and power flowers' },
    enchanter: { pt: 'Proteja seu carregador até o anel final', en: 'Pocket your carry until the final ring' },
    tank: { pt: 'Segure os inimigos dentro do fogo', en: 'Lock enemies down inside the shrinking ring' },
    assassin: { pt: 'Elimine 1 alvo rápido para virar 2v1', en: 'Burst one foe early to force a 2v1' },
    mage: { pt: 'Controle de zona + corta-cura cedo', en: 'Zone control + early anti-heal' },
    fighter: { pt: 'Trocas longas e sustentação no 2v2', en: 'Long trades and 2v2 sustain' },
  },
  rift_rumble: {
    marksman: { pt: 'Posicionamento seguro contra emboscadas', en: 'Safe positioning against third parties' },
    enchanter: { pt: 'Escudos rápidos em lutas 3v3v3', en: 'Fast shields in chaotic 3v3v3 brawls' },
    tank: { pt: 'Inicie quando duas equipes já brigarem', en: 'Engage after two squads collide first' },
    assassin: { pt: 'Finalize alvos baixos e recue rápido', en: 'Clean up low targets and reset out' },
    mage: { pt: 'Dano em área no meio do caos', en: 'AoE damage across grouped squads' },
    fighter: { pt: 'Mobilidade e sobrevivência em escaramuça', en: 'Mobility and skirmish durability' },
  },
  urf: {
    marksman: { pt: 'Velocidade de ataque máxima + desvio', en: 'Max attack speed + constant kiting' },
    enchanter: { pt: 'Spam de escudos e cura sem gastar mana', en: 'Zero-mana shield and heal spam' },
    tank: { pt: 'Controle em cadeia sem parar', en: 'Nonstop chain crowd control' },
    assassin: { pt: 'Burst máximo com Estase ou Protobelt', en: 'Full burst paired with Stasis/Protobelt' },
    mage: { pt: 'Ignore mana e foque 100% em dano AP', en: 'Skip mana and go straight full AP' },
    fighter: { pt: 'Sem mana: pressione e cure sem parar', en: 'Zero mana: brawl and heal nonstop' },
  },
};

function buildModeStrategyNote(
  champ: ChampionGuide,
  modeId: GameModeId,
  archetype: ModeArchetype,
  swappedHull: boolean,
  swappedMana: boolean
): BilingualText {
  if (modeId === 'aram') {
    const extraPt = swappedHull
      ? ' Quebracascos foi trocado por item de luta em equipe.'
      : '';
    const extraEn = swappedHull
      ? ' Hullbreaker was swapped for a teamfight item.'
      : '';
    return {
      pt: `Base adaptada do meta 7.3 de ${champ.name} para luta 5v5 em rota única.${extraPt}`,
      en: `Adapted from ${champ.name}’s 7.3 guide for 5v5 single-lane teamfights.${extraEn}`,
    };
  }
  if (modeId === 'aaa_aram') {
    return {
      pt: `Build flexível para potencializar aprimoramentos de ${archetype === 'tank' ? 'tanque' : archetype === 'mage' ? 'mago' : archetype === 'marksman' ? 'atirador' : archetype === 'enchanter' ? 'suporte' : archetype === 'assassin' ? 'assassino' : 'lutador'} no AAA ARAM.`,
      en: `Flexible core built to multiply ${archetype} augments in AAA ARAM.`,
    };
  }
  if (modeId === 'arena') {
    return {
      pt: `Ajustada para rodadas 2v2v2v2 mais curtas, priorizando sobrevivência e trocas diretas com ${champ.name}.`,
      en: `Tuned for compact 2v2v2v2 rounds, favoring survivability and fast skirmishes on ${champ.name}.`,
    };
  }
  if (modeId === 'rift_rumble') {
    return {
      pt: `Mantém o poder de escaramuça de ${champ.name} com foco em aguentar entradas do terceiro time.`,
      en: `Keeps ${champ.name}’s skirmish power with extra readiness against third-party ambushes.`,
    };
  }
  const manaPt = swappedMana
    ? ' Muramana foi trocada por dano direto (URF não usa mana).'
    : ' Sem custo de mana, priorize dano e uso constante das habilidades.';
  const manaEn = swappedMana
    ? ' Muramana was swapped for raw damage (zero mana in URF).'
    : ' With zero mana cost, lean into damage and constant ability spam.';
  return {
    pt: `Adaptada para as recargas mínimas do URF.${manaPt}`,
    en: `Adapted for URF’s ultra-low cooldowns.${manaEn}`,
  };
}

/**
 * Retorna a build de qualquer campeão (todos os 144) para o modo selecionado.
 * Os 6 campeões em destaque de cada modo usam build manual dedicada;
 * os demais recebem adaptação inteligente baseada no guia Patch 7.3.
 */
export function getModeBuildForChampion(
  champ: ChampionGuide,
  modeId: GameModeId
): ResolvedModeBuild {
  const mode = GAME_MODES.find((m) => m.id === modeId);
  const featured = mode?.builds.find((b) => b.championId === champ.id);
  if (featured) {
    return { ...featured, isFeatured: true };
  }

  const archetype = getModeArchetype(champ);
  const items = [...champ.coreItems];
  const used = new Set(items);
  let swappedHull = false;
  let swappedMana = false;

  // Quebracascos não rende em ARAM, AAA ARAM, Arena, Rift Rumble ou URF
  const hullIdx = items.indexOf('quebracascos');
  if (hullIdx !== -1) {
    used.delete('quebracascos');
    const replacement = pickUniqueReplacement(
      used,
      ['sinal_sterak', 'danca_morte', 'coracao_aco', 'couraca_defunto'],
      'anjo_guardiao'
    );
    items[hullIdx] = replacement;
    used.add(replacement);
    swappedHull = true;
  }

  // No URF não há custo de mana: substitui Muramana por item de dano imediato
  if (modeId === 'urf') {
    const muraIdx = items.indexOf('muramana');
    if (muraIdx !== -1) {
      used.delete('muramana');
      const replacement = pickUniqueReplacement(
        used,
        ['serracao_serylda', 'lamina_youmuu', 'eclipse', 'lembrete_mortal'],
        'gume_infinito'
      );
      items[muraIdx] = replacement;
      used.add(replacement);
      swappedMana = true;
    }
  }

  // Encantamento mais seguro/útil para cada modo
  let enchantment = champ.enchantment;
  if (modeId === 'urf' && (archetype === 'mage' || archetype === 'assassin')) {
    enchantment = 'enc_estase';
  } else if (
    (modeId === 'aram' || modeId === 'aaa_aram') &&
    archetype === 'tank' &&
    enchantment !== 'enc_gargolitica' &&
    enchantment !== 'enc_medalhao'
  ) {
    enchantment = 'enc_gargolitica';
  } else if (modeId === 'arena' && archetype === 'enchanter') {
    enchantment = 'enc_medalhao';
  }

  return {
    championId: champ.id,
    roleTag: ARCHETYPE_ROLE_TAG[archetype],
    coreItems: [items[0], items[1], items[2], items[3], items[4]],
    boots: champ.boots,
    enchantment,
    keystone: champ.runes.keystone,
    focusTip: MODE_FOCUS_TIPS[modeId][archetype],
    strategyNote: buildModeStrategyNote(
      champ,
      modeId,
      archetype,
      swappedHull,
      swappedMana
    ),
    isFeatured: false,
  };
}

