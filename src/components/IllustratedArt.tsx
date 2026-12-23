import { useState } from 'react';
import { ChampionGuide, ItemInfo, Lane } from '../data/types';

/**
 * Ilustração principal do campeão.
 * Usa as artes pintadas geradas para os campeões em destaque e brasões SVG
 * ilustrados exclusivos para os demais, garantindo visual coeso e zero imagens quebradas.
 */
export function ChampionArtwork({
  champion,
  className = 'w-full h-full',
  rounded = 'rounded-xl',
}: {
  champion: Pick<ChampionGuide, 'name' | 'image' | 'emblemType' | 'accentFrom' | 'accentTo'>;
  className?: string;
  rounded?: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (champion.image && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#121B2B] ${rounded} ${className}`}>
        <img
          src={champion.image}
          alt={`Ilustração de ${champion.name}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${rounded} ${className} flex items-center justify-center`}
      style={{
        background: `radial-gradient(circle at 30% 25%, ${champion.accentTo}55 0%, ${champion.accentFrom} 62%, #0B111C 100%)`,
      }}
      role="img"
      aria-label={`Brasão ilustrado de ${champion.name}`}
    >
      {/* Anéis ornamentais sutis ao fundo */}
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full p-2 transition-transform duration-300 group-hover:scale-105"
        fill="none"
      >
        <defs>
          <linearGradient id={`grad-${champion.emblemType}`} x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF6DC" />
            <stop offset="50%" stopColor={champion.accentTo} />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <radialGradient id={`glow-${champion.emblemType}`} cx="50%" cy="45%" r="45%">
            <stop offset="0%" stopColor={champion.accentTo} stopOpacity="0.45" />
            <stop offset="100%" stopColor={champion.accentTo} stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="60" cy="60" r="52" stroke="#F8FAFC" strokeOpacity="0.12" strokeWidth="1" />
        <circle cx="60" cy="60" r="42" stroke={champion.accentTo} strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="60" cy="56" r="38" fill={`url(#glow-${champion.emblemType})`} />

        <EmblemGlyph type={champion.emblemType} color={champion.accentTo} />
      </svg>
    </div>
  );
}

function EmblemGlyph({ type, color }: { type: ChampionGuide['emblemType']; color: string }) {
  const stroke = '#FFF8E6';

  switch (type) {
    case 'axe': // Ambessa
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 22v76" stroke="#CBD5E1" strokeWidth="4" />
          <path d="M60 32c18-10 34 4 30 22-4 14-18 20-30 10" fill={color} fillOpacity="0.85" stroke={stroke} strokeWidth="2.5" />
          <path d="M60 32c-18-10-34 4-30 22 4 14 18 20 30 10" fill={color} fillOpacity="0.65" stroke={stroke} strokeWidth="2.5" />
          <circle cx="60" cy="50" r="6" fill="#0B111C" stroke={stroke} strokeWidth="2" />
          <path d="M46 86l14 10 14-10" stroke={color} strokeWidth="3" />
        </g>
      );
    case 'mace': // Mordekaiser
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 26L42 40l6 20h24l6-20-18-14z" fill={color} fillOpacity="0.8" stroke={stroke} strokeWidth="2.5" />
          <path d="M60 60v36" stroke="#94A3B8" strokeWidth="5" />
          <path d="M36 46l-10-4M84 46l10-4M48 30l-8-10M72 30l8-10" stroke={stroke} strokeWidth="2.5" />
          <path d="M52 46l8 8 8-8" fill="#0B111C" fillOpacity="0.65" stroke={stroke} strokeWidth="2" />
          <circle cx="60" cy="40" r="3" fill="#5EEAD4" />
        </g>
      );
    case 'dragon': // Shyvana
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 26c12 10 28 8 34 22-8 2-14 6-18 14 6 6 8 14 4 22-10-4-16-10-20-16-4 6-10 12-20 16-4-8-2-16 4-22-4-8-10-12-18-14 6-14 22-12 34-22z" fill={color} fillOpacity="0.8" stroke={stroke} strokeWidth="2.2" />
          <path d="M60 38c6 10 10 18 0 36-10-18-6-26 0-36z" fill="#FEF08A" stroke="#7C2D12" strokeWidth="1.5" />
          <circle cx="52" cy="52" r="2.5" fill="#0B111C" />
          <circle cx="68" cy="52" r="2.5" fill="#0B111C" />
        </g>
      );
    case 'mummy': // Amumu
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <circle cx="60" cy="58" r="24" fill="#065F46" stroke={stroke} strokeWidth="2.5" />
          <path d="M38 50h44M37 66h46M44 40c10 4 22 4 32 0" stroke="#D1FAE5" strokeWidth="3.5" strokeOpacity="0.85" />
          <circle cx="51" cy="57" r="4.5" fill="#FEF08A" />
          <circle cx="69" cy="57" r="4.5" fill="#FEF08A" />
          <path d="M51 64v16M69 64v12" stroke="#6EE7B7" strokeWidth="2.8" />
          <path d="M34 86c16-8 36-8 52 0" stroke={color} strokeWidth="2.5" strokeOpacity="0.7" />
        </g>
      );
    case 'clock': // Orianna
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <circle cx="60" cy="60" r="21" fill={color} fillOpacity="0.35" stroke={stroke} strokeWidth="2.5" />
          <circle cx="60" cy="60" r="10" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="2" />
          <path d="M60 20v14M60 86v14M20 60h14M86 60h14" stroke={color} strokeWidth="3" />
          <path d="M34 34l9 9M77 77l9 9M86 34l-9 9M43 77l-9 9" stroke={stroke} strokeWidth="2.5" />
          <circle cx="60" cy="60" r="30" stroke="#BFDBFE" strokeWidth="1.2" strokeDasharray="3 5" />
        </g>
      );
    case 'ice': // Lissandra
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 18l14 32 20-8-14 32-20 26-20-26-14-32 20 8 14-32z" fill={color} fillOpacity="0.75" stroke={stroke} strokeWidth="2.2" />
          <path d="M60 32l8 22-8 28-8-28 8-22z" fill="#ECFEFF" fillOpacity="0.9" stroke="#0E7490" strokeWidth="1.5" />
          <path d="M40 58l20 6 20-6" stroke={stroke} strokeWidth="2" />
        </g>
      );
    case 'flame': // Smolder
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 20c14 14 26 24 26 42a26 26 0 11-52 0c0-10 4-18 10-24 2 8 6 12 8 12 0-12 4-22 8-30z" fill={color} fillOpacity="0.88" stroke={stroke} strokeWidth="2.2" />
          <path d="M60 44c8 10 12 16 12 24a12 12 0 11-24 0c0-8 4-14 12-24z" fill="#FEF08A" />
          <path d="M48 64l5 3 7-3 7 3 5-3" stroke="#7C2D12" strokeWidth="2.2" />
        </g>
      );
    case 'rocket': // Jinx
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 82l46-46" stroke="#F472B6" strokeWidth="10" />
          <path d="M68 24l22 6-6 22-16-28z" fill="#FDE047" stroke={stroke} strokeWidth="2" />
          <path d="M26 70l24 24" stroke="#E2E8F0" strokeWidth="4" />
          <path d="M28 86l-10 10M40 88l-4 10M30 74l-10 4" stroke="#F472B6" strokeWidth="3" />
          <circle cx="62" cy="52" r="5" fill="#0B111C" stroke={stroke} strokeWidth="2" />
          <path d="M84 62l8 4-8 4 4-4-4-4z" fill="#38BDF8" />
        </g>
      );
    case 'ram': // Braum
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 30h56v32c0 22-28 36-28 36S32 84 32 62V30z" fill={color} fillOpacity="0.72" stroke={stroke} strokeWidth="3" />
          <path d="M40 38h40v24c0 16-20 26-20 26s-20-10-20-26V38z" fill="#1E3A8A" stroke="#BFDBFE" strokeWidth="2" />
          <path d="M60 44c-8 0-12 6-12 10 4-2 8-2 12 4 4-6 8-6 12-4 0-4-4-10-12-10z" fill="#F8FAFC" />
          <path d="M52 68c4 4 12 4 16 0" stroke="#93C5FD" strokeWidth="2.5" />
        </g>
      );
    case 'wand': // Lulu
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M30 92l44-44" stroke="#E9D5FF" strokeWidth="4.5" />
          <path d="M74 30l4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10z" fill="#FEF08A" stroke={stroke} strokeWidth="2" />
          <circle cx="42" cy="40" r="6" fill={color} fillOpacity="0.85" stroke={stroke} strokeWidth="1.5" />
          <circle cx="84" cy="76" r="4" fill="#67E8F9" />
          <path d="M48 32c6-6 16-6 22 0" stroke="#C084FC" strokeWidth="2" strokeDasharray="3 3" />
        </g>
      );
    default: // knight/monk/fox/gauntlet/sun fallback
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 22l28 14v24c0 22-28 36-28 36S32 82 32 60V36l28-14z" fill={color} fillOpacity="0.7" stroke={stroke} strokeWidth="2.5" />
          <path d="M60 36v44M44 54h32" stroke="#FFF8E6" strokeWidth="3.5" />
        </g>
      );
  }
}

/**
 * Ícone ilustrado das 5 rotas do Wild Rift (Barão, Selva, Meio, Dragão, Suporte).
 */
export function LaneIcon({
  lane,
  className = 'w-4 h-4',
}: {
  lane: Lane;
  className?: string;
}) {
  switch (lane) {
    case 'barao':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 4h11l-3 3H7v5l-3 3V4z" fill="currentColor" />
          <path d="M20 20H9l3-3h5v-5l3-3v11z" fill="currentColor" fillOpacity="0.28" />
          <path d="M7 17L17 7" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'selva':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 3c2 5 5 8 7 12-2 1-4 2-7 6-3-4-5-5-7-6 2-4 5-7 7-12z" fill="currentColor" fillOpacity="0.88" />
          <path d="M12 7v11" stroke="#0B111C" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 18l3-2M19 18l-3-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'meio':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 4h8l-2.5 2.5H6.5v2.5L4 11.5V4z" fill="currentColor" fillOpacity="0.28" />
          <path d="M20 20h-8l2.5-2.5h3v-2.5L20 12.5V20z" fill="currentColor" fillOpacity="0.28" />
          <path d="M5 19L19 5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );
    case 'dragao':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 4h11l-3 3H7v5l-3 3V4z" fill="currentColor" fillOpacity="0.28" />
          <path d="M20 20H9l3-3h5v-5l3-3v11z" fill="currentColor" />
          <path d="M7 17L17 7" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'suporte':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 3l7 3v5c0 5-3.2 8.2-7 10-3.8-1.8-7-5-7-10V6l7-3z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 8v7M8.5 11.5h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

const ITEM_CATEGORY_STYLE: Record<
  ItemInfo['category'],
  { bg: string; border: string; fg: string }
> = {
  ataque: { bg: 'from-[#3B2611] to-[#1D150D]', border: 'border-[#E6B34B]/40', fg: '#F5C45E' },
  magico: { bg: 'from-[#17284B] to-[#0E172A]', border: 'border-[#60A5FA]/40', fg: '#7DD3FC' },
  defesa: { bg: 'from-[#12352C] to-[#0D1E1A]', border: 'border-[#34D399]/35', fg: '#6EE7B7' },
  suporte: { bg: 'from-[#2A1F47] to-[#161229]', border: 'border-[#C084FC]/40', fg: '#D8B4FE' },
  botas: { bg: 'from-[#2B2620] to-[#151821]', border: 'border-[#94A3B8]/35', fg: '#E2E8F0' },
  encantamento: { bg: 'from-[#42310E] to-[#1D170B]', border: 'border-[#FBBF24]/60', fg: '#FDE047' },
};

/**
 * Ícone ilustrado de item/bota/encantamento do Wild Rift.
 */
export function ItemIcon({
  item,
  size = 'md',
  selected = false,
}: {
  item: ItemInfo;
  size?: 'sm' | 'md' | 'lg';
  selected?: boolean;
}) {
  const [imgError, setImgError] = useState(false);
  const style = ITEM_CATEGORY_STYLE[item.category];
  const dims =
    size === 'sm' ? 'w-10 h-10 rounded-lg' : size === 'lg' ? 'w-14 h-14 rounded-xl' : 'w-12 h-12 rounded-xl';

  if (item.image && !imgError) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden bg-[#0E1624] border ${
          selected ? 'border-[#E6B34B] ring-2 ring-[#E6B34B]/40' : style.border
        } ${dims} transition-transform duration-150`}
      >
        <img
          src={item.image}
          alt={item.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative shrink-0 bg-gradient-to-br ${style.bg} border ${
        selected ? 'border-[#E6B34B] ring-2 ring-[#E6B34B]/40' : style.border
      } ${dims} p-2 flex items-center justify-center transition-transform duration-150`}
    >
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke={style.fg} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        {item.glyph === 'sword' && (
          <>
            <path d="M19 5L9 15" />
            <path d="M15 5h4v4" fill={style.fg} fillOpacity="0.3" />
            <path d="M7 13l4 4" />
            <path d="M5 19l4-4" />
          </>
        )}
        {item.glyph === 'cleaver' && (
          <>
            <path d="M6 19L15 10" />
            <path d="M12 5c4-1 7 2 7 7l-6-1-1-6z" fill={style.fg} fillOpacity="0.45" />
          </>
        )}
        {item.glyph === 'hammer' && (
          <>
            <path d="M6 19l8-8" />
            <path d="M11 6l7 7-3 3-7-7 3-3z" fill={style.fg} fillOpacity="0.4" />
          </>
        )}
        {item.glyph === 'bow' && (
          <>
            <path d="M5 19L19 5" />
            <path d="M19 5c-2 8-6 12-14 14" />
            <path d="M14 5h5v5" />
          </>
        )}
        {item.glyph === 'dagger' && (
          <>
            <path d="M19 4c-5 1-9 5-11 11l-4 5 5-4c6-2 10-6 10-12z" fill={style.fg} fillOpacity="0.35" />
            <path d="M9 12l3 3" />
          </>
        )}
        {item.glyph === 'scythe' && (
          <>
            <path d="M6 20L15 6" />
            <path d="M7 7c4-4 11-3 13 3-4-2-7-1-10 2" fill={style.fg} fillOpacity="0.38" />
          </>
        )}
        {item.glyph === 'gauntlet' && (
          <>
            <path d="M7 11V7a2 2 0 114 0v3m0-4a2 2 0 114 0v4m0-2a2 2 0 114 0v6a5 5 0 01-5 5H9a4 4 0 01-4-4v-3a2 2 0 012-2" fill={style.fg} fillOpacity="0.25" />
          </>
        )}
        {item.glyph === 'staff' && (
          <>
            <path d="M6 19L15 10" />
            <circle cx="17" cy="7" r="3.2" fill={style.fg} fillOpacity="0.45" />
          </>
        )}
        {item.glyph === 'orb' && (
          <>
            <circle cx="12" cy="12" r="7" fill={style.fg} fillOpacity="0.3" />
            <path d="M9 10a4 4 0 014-2" />
            <circle cx="12" cy="12" r="2.2" fill={style.fg} />
          </>
        )}
        {item.glyph === 'book' && (
          <>
            <path d="M5 5h11a3 3 0 013 3v11H8a3 3 0 01-3-3V5z" fill={style.fg} fillOpacity="0.28" />
            <path d="M9 9h6M9 13h4" />
          </>
        )}
        {item.glyph === 'crown' && (
          <path d="M4 17l2-9 6 4 6-4 2 9H4z" fill={style.fg} fillOpacity="0.4" />
        )}
        {item.glyph === 'shield' && (
          <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" fill={style.fg} fillOpacity="0.3" />
        )}
        {item.glyph === 'plate' && (
          <path d="M8 4h8l3 4-3 3v9H8v-9L5 8l3-4z" fill={style.fg} fillOpacity="0.3" />
        )}
        {item.glyph === 'cloak' && (
          <path d="M12 4c4 0 7 4 7 9l-2 7H7l-2-7c0-5 3-9 7-9z" fill={style.fg} fillOpacity="0.28" />
        )}
        {item.glyph === 'heart' && (
          <path d="M12 19s-7-4.3-7-9.5A4 4 0 0112 7a4 4 0 017 2.5C19 14.7 12 19 12 19z" fill={style.fg} fillOpacity="0.38" />
        )}
        {item.glyph === 'boots' && (
          <path d="M7 5h6v7l5 2v4H6V5h1z" fill={style.fg} fillOpacity="0.35" />
        )}
        {item.glyph === 'wings' && (
          <>
            <path d="M4 14c2-6 7-8 15-8-2 6-6 9-11 10" fill={style.fg} fillOpacity="0.35" />
            <path d="M6 17c4-1 8-3 11-6" />
          </>
        )}
        {item.glyph === 'hourglass' && (
          <>
            <path d="M7 4h10M7 20h10" />
            <path d="M8 4c0 5 8 5 8 8s-8 3-8 8M16 4c0 5-8 5-8 8s8 3 8 8" fill={style.fg} fillOpacity="0.25" />
          </>
        )}
        {item.glyph === 'gargoyle' && (
          <>
            <path d="M12 3l8 5v6l-8 7-8-7V8l8-5z" fill={style.fg} fillOpacity="0.38" />
            <path d="M12 8v8M9 11h6" />
          </>
        )}
        {item.glyph === 'belt' && (
          <>
            <rect x="3" y="8" width="18" height="8" rx="3" fill={style.fg} fillOpacity="0.28" />
            <circle cx="12" cy="12" r="2.2" fill={style.fg} />
          </>
        )}
        {item.glyph === 'locket' && (
          <>
            <circle cx="12" cy="13" r="6" fill={style.fg} fillOpacity="0.35" />
            <path d="M9 4h6l-1 3h-4L9 4z" />
            <path d="M12 10v6M9.5 13h5" />
          </>
        )}
      </svg>
    </div>
  );
}

/**
 * Ícone ilustrado simples para feitiços (Flash, Incendiar, Golpear, etc.)
 */
export function SpellIcon({
  spellId,
  name,
  accent,
  image,
}: {
  spellId: string;
  name: string;
  accent: string;
  image?: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (image && !imgError) {
    return (
      <div
        className="w-11 h-11 rounded-xl overflow-hidden shrink-0 border bg-[#0E1624]"
        style={{ borderColor: `${accent}66` }}
        title={name}
      >
        <img
          src={image}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border"
      style={{
        backgroundColor: `${accent}1A`,
        borderColor: `${accent}55`,
      }}
      title={name}
    >
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {spellId === 'flash' && <path d="M13 3L5 14h6l-1 7 9-11h-6l0-7z" fill={accent} fillOpacity="0.35" />}
        {spellId === 'incendiar' && <path d="M12 3c3 4 6 6 6 11a6 6 0 11-12 0c0-3 1.5-5 3-6 .5 2 1.5 3 2 3 0-3 1-6 1-8z" fill={accent} fillOpacity="0.4" />}
        {spellId === 'golpear' && (
          <>
            <path d="M12 3l3 7h-3l2 11-5-10h3L12 3z" fill={accent} fillOpacity="0.4" />
          </>
        )}
        {spellId === 'exaustao' && (
          <>
            <circle cx="12" cy="12" r="7" fill={accent} fillOpacity="0.2" />
            <path d="M9 12h6M12 8v4l2 2" />
          </>
        )}
        {spellId === 'barreira' && <path d="M12 3l7 3v5c0 5-3.2 8.2-7 10-3.8-1.8-7-5-7-10V6l7-3z" fill={accent} fillOpacity="0.3" />}
        {spellId === 'fantasma' && <path d="M6 17c0-6 2-12 6-12s6 6 6 12c-2-1-3 0-4 1-1-1-2-1-4 0-1-1-2-2-4-1z" fill={accent} fillOpacity="0.32" />}
        {spellId === 'curar' && (
          <>
            <path d="M12 6v12M6 12h12" strokeWidth="3" />
          </>
        )}
      </svg>
    </div>
  );
}

/**
 * Ícone oficial de runa com cor da árvore e fallback seguro.
 */
export function RuneIcon({
  name,
  accent,
  image,
  isKeystone = false,
}: {
  name: string;
  accent: string;
  image?: string;
  isKeystone?: boolean;
}) {
  const [imgError, setImgError] = useState(false);
  const size = isKeystone ? 'w-14 h-14 rounded-2xl' : 'w-11 h-11 rounded-xl';

  if (image && !imgError) {
    return (
      <div
        className={`${size} shrink-0 flex items-center justify-center border p-1 bg-[#0B111C]`}
        style={{
          borderColor: `${accent}${isKeystone ? '80' : '45'}`,
        }}
        title={name}
      >
        <img
          src={image}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={`${size} shrink-0 flex items-center justify-center border`}
      style={{
        backgroundColor: `${accent}18`,
        borderColor: `${accent}${isKeystone ? '70' : '40'}`,
      }}
      title={name}
    >
      <svg viewBox="0 0 24 24" className={isKeystone ? 'w-6 h-6' : 'w-5 h-5'} fill="none" stroke={accent} strokeWidth="2" strokeLinejoin="round">
        <path d="M12 3l7 7-7 11L5 10l7-7z" fill={accent} fillOpacity={isKeystone ? 0.35 : 0.2} />
        <path d="M12 7v8M9 11l3-3 3 3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/**
 * Badge visual limpo de Tier (texto direto, sem excesso de pílulas).
 */
export function TierMark({ tier, size = 'md' }: { tier: ChampionGuide['tier']; size?: 'sm' | 'md' | 'lg' }) {
  const colorMap: Record<ChampionGuide['tier'], string> = {
    'S+': 'text-[#E6B34B] border-[#E6B34B]/45 bg-[#E6B34B]/12',
    S: 'text-[#60A5FA] border-[#60A5FA]/40 bg-[#60A5FA]/10',
    A: 'text-[#34D399] border-[#34D399]/35 bg-[#34D399]/10',
    B: 'text-[#94A3B8] border-[#94A3B8]/30 bg-[#94A3B8]/10',
  };
  const dims =
    size === 'lg'
      ? 'w-11 h-11 text-lg rounded-xl'
      : size === 'sm'
      ? 'w-7 h-7 text-xs rounded-lg'
      : 'w-8 h-8 text-sm rounded-lg';

  return (
    <span
      className={`inline-flex items-center justify-center font-display font-bold border tabular-nums shrink-0 ${colorMap[tier]} ${dims}`}
      title={`Tier ${tier} no meta`}
    >
      {tier}
    </span>
  );
}
