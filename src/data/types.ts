export type Lane = 'barao' | 'selva' | 'meio' | 'dragao' | 'suporte';

export type Tier = 'S+' | 'S' | 'A' | 'B';

export type DamageType = 'Físico' | 'Mágico' | 'Misto';

export type Difficulty = 'Fácil' | 'Média' | 'Difícil';

export type ItemCategory =
  | 'ataque'
  | 'magico'
  | 'defesa'
  | 'botas'
  | 'encantamento'
  | 'suporte';

export type ItemGlyph =
  | 'sword'
  | 'cleaver'
  | 'hammer'
  | 'bow'
  | 'dagger'
  | 'gauntlet'
  | 'staff'
  | 'orb'
  | 'book'
  | 'crown'
  | 'shield'
  | 'plate'
  | 'cloak'
  | 'heart'
  | 'boots'
  | 'wings'
  | 'hourglass'
  | 'gargoyle'
  | 'belt'
  | 'locket'
  | 'scythe';

export interface ItemInfo {
  id: string;
  name: string;
  cost: number;
  category: ItemCategory;
  glyph: ItemGlyph;
  image?: string;
  stats: string;
  summary: string;
  whenToBuy: string;
}

export interface RuneInfo {
  id: string;
  name: string;
  tree: 'Chave' | 'Precisão' | 'Dominação' | 'Determinação' | 'Inspiração';
  image?: string;
  summary: string;
  accent: string;
}

export interface SpellInfo {
  id: string;
  name: string;
  cooldown: string;
  image?: string;
  summary: string;
  accent: string;
}

export interface MatchupEntry {
  championName: string;
  championId?: string;
  lane: Lane;
  advantage: 'forte' | 'fraco';
  reason: string;
  tip: string;
  archetypeColor: string;
}

export interface SkillSlot {
  key: '1' | '2' | '3' | 'R';
  name: string;
  priority: number;
  description: string;
}

export interface GamePhaseTip {
  phase: 'Início' | 'Meio' | 'Fim de jogo';
  timeRange: string;
  title: string;
  tip: string;
}

export interface ChampionGuide {
  id: string;
  name: string;
  title: string;
  lane: Lane;
  secondaryLane?: Lane;
  tier: Tier;
  roleClass: string;
  damageType: DamageType;
  difficulty: Difficulty;
  winRate: number;
  pickRate: number;
  banRate: number;
  image?: string;
  emblemType:
    | 'knight'
    | 'axe'
    | 'mace'
    | 'monk'
    | 'dragon'
    | 'mummy'
    | 'fox'
    | 'clock'
    | 'ice'
    | 'gauntlet'
    | 'flame'
    | 'rocket'
    | 'sun'
    | 'ram'
    | 'wand';
  accentFrom: string;
  accentTo: string;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  spells: [string, string];
  boots: string;
  enchantment: string;
  coreItems: [string, string, string, string, string];
  situationalItems: {
    itemId: string;
    reason: string;
  }[];
  runes: {
    keystone: string;
    primary: [string, string, string];
    secondary: string;
  };
  skills: [SkillSlot, SkillSlot, SkillSlot, SkillSlot];
  matchups: {
    strongAgainst: MatchupEntry[];
    weakAgainst: MatchupEntry[];
  };
  synergies: string[];
  gamePlan: [GamePhaseTip, GamePhaseTip, GamePhaseTip];
  patchNote: string;
}
