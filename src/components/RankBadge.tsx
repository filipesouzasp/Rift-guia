import { useId } from 'react';

export const COMMUNITY_RANKS = [
  'ferro',
  'bronze',
  'prata',
  'ouro',
  'platina',
  'esmeralda',
  'diamante',
  'mestre',
  'grao_mestre',
  'desafiante',
  'soberano',
] as const;

export type CommunityRank = (typeof COMMUNITY_RANKS)[number];

export interface RankMeta {
  id: CommunityRank;
  pt: string;
  en: string;
  primary: string;
  secondary: string;
  trim: string;
  gem: string;
  crown?: boolean;
  wings?: number;
  stars?: number;
}

export const RANK_META: Record<CommunityRank, RankMeta> = {
  ferro: {
    id: 'ferro',
    pt: 'Ferro',
    en: 'Iron',
    primary: '#5C5F66',
    secondary: '#373A40',
    trim: '#868E96',
    gem: '#A0A7AF',
  },
  bronze: {
    id: 'bronze',
    pt: 'Bronze',
    en: 'Bronze',
    primary: '#9E613A',
    secondary: '#5D351E',
    trim: '#D19062',
    gem: '#E8B084',
  },
  prata: {
    id: 'prata',
    pt: 'Prata',
    en: 'Silver',
    primary: '#8FA4B2',
    secondary: '#4C5E6B',
    trim: '#C8D6DF',
    gem: '#E6F0F6',
  },
  ouro: {
    id: 'ouro',
    pt: 'Ouro',
    en: 'Gold',
    primary: '#C99632',
    secondary: '#765213',
    trim: '#F0CA6C',
    gem: '#FFE7A3',
  },
  platina: {
    id: 'platina',
    pt: 'Platina',
    en: 'Platinum',
    primary: '#3C8E93',
    secondary: '#1E5156',
    trim: '#7FD1D5',
    gem: '#B8F2F5',
    wings: 1,
  },
  esmeralda: {
    id: 'esmeralda',
    pt: 'Esmeralda',
    en: 'Emerald',
    primary: '#1E9E6B',
    secondary: '#0F593D',
    trim: '#6EE7B7',
    gem: '#B2F5DC',
    wings: 1,
  },
  diamante: {
    id: 'diamante',
    pt: 'Diamante',
    en: 'Diamond',
    primary: '#4A7BD9',
    secondary: '#244182',
    trim: '#93C5FD',
    gem: '#DCEBFF',
    wings: 2,
  },
  mestre: {
    id: 'mestre',
    pt: 'Mestre',
    en: 'Master',
    primary: '#9333EA',
    secondary: '#4C1D95',
    trim: '#D8B4FE',
    gem: '#F3E8FF',
    wings: 2,
    crown: true,
  },
  grao_mestre: {
    id: 'grao_mestre',
    pt: 'Grão-Mestre',
    en: 'Grandmaster',
    primary: '#DC2626',
    secondary: '#7F1D1D',
    trim: '#F6C453',
    gem: '#FECACA',
    wings: 2,
    crown: true,
  },
  desafiante: {
    id: 'desafiante',
    pt: 'Desafiante',
    en: 'Challenger',
    primary: '#2563EB',
    secondary: '#1E3A8A',
    trim: '#FBBF24',
    gem: '#7DD3FC',
    wings: 3,
    crown: true,
  },
  soberano: {
    id: 'soberano',
    pt: 'Soberano',
    en: 'Sovereign',
    primary: '#B45309',
    secondary: '#4A1D96',
    trim: '#FDE68A',
    gem: '#67E8F9',
    wings: 3,
    crown: true,
    stars: 3,
  },
};

export function getRankLabel(rank: CommunityRank, lang: 'pt' | 'en'): string {
  return lang === 'en' ? RANK_META[rank].en : RANK_META[rank].pt;
}

interface RankEmblemProps {
  rank: CommunityRank;
  size?: 'xs' | 'sm' | 'md';
  className?: string;
}

const SIZE_CLASSES: Record<'xs' | 'sm' | 'md', string> = {
  xs: 'w-4 h-4',
  sm: 'w-6 h-6',
  md: 'w-9 h-9',
};

/**
 * Emblema vetorial nítido para cada elo do Wild Rift (Ferro a Soberano).
 * 100% local/offline, sem risco de imagem quebrada.
 */
export function RankEmblem({ rank, size = 'sm', className = '' }: RankEmblemProps) {
  const uid = useId().replace(/:/g, '');
  const meta = RANK_META[rank] || RANK_META.esmeralda;
  const shieldGrad = `rg-shield-${uid}`;
  const trimGrad = `rg-trim-${uid}`;
  const gemGrad = `rg-gem-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      className={`shrink-0 ${SIZE_CLASSES[size]} ${className}`}
      role="img"
      aria-label={meta.pt}
    >
      <defs>
        <linearGradient id={shieldGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={meta.primary} />
          <stop offset="100%" stopColor={meta.secondary} />
        </linearGradient>
        <linearGradient id={trimGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={meta.trim} />
          <stop offset="55%" stopColor={meta.primary} />
          <stop offset="100%" stopColor={meta.trim} />
        </linearGradient>
        <radialGradient id={gemGrad} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="45%" stopColor={meta.gem} />
          <stop offset="100%" stopColor={meta.primary} />
        </radialGradient>
      </defs>

      {/* Asas laterais conforme o elo */}
      {meta.wings && meta.wings >= 1 && (
        <g fill={`url(#${trimGrad})`} stroke={meta.secondary} strokeWidth="1.2">
          <path d="M14 25 L5 19 L8 31 L14 34 Z" />
          <path d="M50 25 L59 19 L56 31 L50 34 Z" />
        </g>
      )}
      {meta.wings && meta.wings >= 2 && (
        <g fill={meta.trim} opacity="0.92" stroke={meta.secondary} strokeWidth="1">
          <path d="M13 18 L3 10 L7 22 L13 24 Z" />
          <path d="M51 18 L61 10 L57 22 L51 24 Z" />
        </g>
      )}
      {meta.wings && meta.wings >= 3 && (
        <g fill={meta.gem} opacity="0.95" stroke={meta.trim} strokeWidth="0.9">
          <path d="M16 36 L6 40 L12 45 L18 43 Z" />
          <path d="M48 36 L58 40 L52 45 L46 43 Z" />
        </g>
      )}

      {/* Coroa superior (Mestre+) */}
      {meta.crown && (
        <path
          d="M21 15 L24 7 L32 12 L40 7 L43 15 Z"
          fill={`url(#${trimGrad})`}
          stroke={meta.secondary}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      )}

      {/* Escudo principal */}
      <path
        d="M32 11 L50 18 L47 40 L32 54 L17 40 L14 18 Z"
        fill={`url(#${shieldGrad})`}
        stroke={`url(#${trimGrad})`}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Moldura interna */}
      <path
        d="M32 16.5 L44.5 21.5 L42.3 37.5 L32 47.5 L21.7 37.5 L19.5 21.5 Z"
        fill="none"
        stroke={meta.trim}
        strokeOpacity="0.65"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />

      {/* Faceta central */}
      <path
        d="M32 16.5 L32 47.5 L21.7 37.5 L19.5 21.5 Z"
        fill="#FFFFFF"
        fillOpacity="0.08"
      />

      {/* Gema central */}
      <polygon
        points="32,20 40,30 32,42 24,30"
        fill={`url(#${gemGrad})`}
        stroke={meta.trim}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <polygon
        points="32,23 36,30 32,37 28,30"
        fill="#FFFFFF"
        fillOpacity="0.28"
      />

      {/* Estrelas do Soberano */}
      {meta.stars && (
        <g fill="#FEF08A" stroke="#78350F" strokeWidth="0.6">
          <circle cx="32" cy="5.5" r="2.2" />
          <circle cx="20.5" cy="9" r="1.5" />
          <circle cx="43.5" cy="9" r="1.5" />
        </g>
      )}
    </svg>
  );
}
