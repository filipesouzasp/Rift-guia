import { useMemo, useState } from 'react';
import {
  Maximize2,
  Search,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  ChevronDown,
  ChevronUp,
  X,
} from 'lucide-react';
import { ChampionGuide } from '../data/types';
import { ITEMS, LANE_LABELS, RUNES, SPELLS } from '../data/itemsAndRunes';
import { CHAMPION_BY_ID, CHAMPION_BY_NAME } from '../data/champions';
import {
  ChampionArtwork,
  ItemIcon,
  RuneIcon,
  SpellIcon,
  TierMark,
} from './IllustratedArt';

interface MiniGuideViewProps {
  champion: ChampionGuide;
  champions: ChampionGuide[];
  favorites: string[];
  onChangeChampion: (champ: ChampionGuide) => void;
  onExit: () => void;
}

export function MiniGuideView({
  champion,
  champions,
  favorites,
  onChangeChampion,
  onExit,
}: MiniGuideViewProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [showFloatingTip, setShowFloatingTip] = useState(false);

  const boots = ITEMS[champion.boots];
  const enchant = ITEMS[champion.enchantment];
  const keystone = RUNES[champion.runes.keystone];
  const skillOrder = champion.skills
    .filter((s) => s.priority > 0)
    .sort((a, b) => a.priority - b.priority)
    .map((s) => s.key);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? champions.filter((c) => c.name.toLowerCase().includes(q))
      : favorites
          .map((id) => CHAMPION_BY_ID[id])
          .filter(Boolean);
    return list.slice(0, 12);
  }, [query, champions, favorites]);

  const resolveMatchup = (name: string, id?: string) =>
    (id && CHAMPION_BY_ID[id]) || CHAMPION_BY_NAME[name.toLowerCase()];

  return (
    <div className="min-h-screen bg-[#0B111C] text-[#EEF2F7] px-3 py-3 sm:py-6 flex flex-col items-center">
      <div className="w-full max-w-[390px] space-y-3">
        {/* Topo ultra compacto */}
        <header className="flex items-center justify-between gap-2 pb-2 border-b border-white/[0.08]">
          <button
            onClick={() => setSearchOpen((prev) => !prev)}
            className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer group"
          >
            <div className="w-10 h-10 shrink-0">
              <ChampionArtwork
                champion={champion}
                className="w-full h-full border border-white/15"
                rounded="rounded-lg"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold text-white text-base truncate">
                  {champion.name}
                </span>
                <TierMark tier={champion.tier} size="sm" />
              </div>
              <div className="text-[11px] text-[#E6B34B] flex items-center gap-1">
                <Search className="w-3 h-3" />
                Trocar campeão · {LANE_LABELS[champion.lane].short}
              </div>
            </div>
          </button>

          <button
            onClick={onExit}
            title="Voltar ao site completo"
            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-[#121B2B] border border-white/10 text-xs font-medium text-slate-200 hover:text-white shrink-0 min-h-[38px] cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Sair</span>
          </button>
        </header>

        {/* Seletor rápido de campeão */}
        {searchOpen && (
          <div className="rounded-xl bg-[#121B2B] border border-[#E6B34B]/40 p-2.5 space-y-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar campeão rápido..."
                className="w-full h-9 pl-8 pr-8 rounded-lg bg-[#0B111C] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:border-[#E6B34B] outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <div className="grid grid-cols-4 gap-1.5 max-h-48 overflow-y-auto">
              {searchResults.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    onChangeChampion(c);
                    setSearchOpen(false);
                    setQuery('');
                  }}
                  className={`flex flex-col items-center gap-1 p-1.5 rounded-lg border cursor-pointer ${
                    c.id === champion.id
                      ? 'bg-[#E6B34B]/15 border-[#E6B34B]'
                      : 'bg-[#0B111C] border-white/[0.06] hover:border-white/25'
                  }`}
                >
                  <div className="w-9 h-9">
                    <ChampionArtwork champion={c} className="w-full h-full" rounded="rounded-md" />
                  </div>
                  <span className="text-[10px] text-slate-200 truncate w-full text-center">
                    {c.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 5 ITENS EM ORDEM */}
        <section className="rounded-xl bg-[#121B2B] border border-white/[0.08] p-2.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-slate-300">
              Build em ordem (1º ao 5º)
            </span>
            <span className="text-[10px] font-mono text-[#E6B34B]">Patch 7.3</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {champion.coreItems.map((itemId, idx) => {
              const item = ITEMS[itemId];
              if (!item) return null;
              return (
                <div
                  key={item.id}
                  className="flex flex-col items-center gap-1 text-center"
                  title={`${item.name} — ${item.whenToBuy}`}
                >
                  <div className="relative">
                    <ItemIcon item={item} size="sm" />
                    <span className="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-[#0B111C] border border-[#E6B34B]/70 text-[9px] font-mono font-bold text-[#E6B34B] flex items-center justify-center">
                      {idx + 1}
                    </span>
                  </div>
                  <span className="text-[9px] leading-tight text-slate-300 line-clamp-2 w-full">
                    {item.name}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* BOTA + ENCANTAMENTO */}
        <div className="grid grid-cols-2 gap-2">
          {boots && (
            <div className="rounded-xl bg-[#121B2B] border border-white/[0.08] p-2 flex items-center gap-2 min-w-0">
              <ItemIcon item={boots} size="sm" />
              <div className="min-w-0">
                <div className="text-[10px] text-slate-400">Bota</div>
                <div className="text-[11px] font-semibold text-white leading-tight line-clamp-2">
                  {boots.name}
                </div>
              </div>
            </div>
          )}
          {enchant && (
            <div className="rounded-xl bg-[#121B2B] border border-[#E6B34B]/25 p-2 flex items-center gap-2 min-w-0">
              <ItemIcon item={enchant} size="sm" />
              <div className="min-w-0">
                <div className="text-[10px] text-[#E6B34B]">Encantamento</div>
                <div className="text-[11px] font-semibold text-white leading-tight line-clamp-2">
                  {enchant.name}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RUNA CHAVE + FEITIÇOS + ORDEM DE SKILLS */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-[#121B2B] border border-white/[0.08] p-2.5 flex items-center gap-2 min-w-0">
            {keystone && (
              <RuneIcon name={keystone.name} accent={keystone.accent} image={keystone.image} />
            )}
            <div className="min-w-0">
              <div className="text-[10px] text-slate-400">Runa chave</div>
              <div className="text-[11px] font-semibold text-white leading-tight line-clamp-2">
                {keystone?.name}
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[#121B2B] border border-white/[0.08] p-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {champion.spells.map((sId) => {
                const spell = SPELLS[sId];
                if (!spell) return null;
                return (
                  <div key={spell.id} className="w-8 h-8">
                    <SpellIcon
                      spellId={spell.id}
                      name={spell.name}
                      accent={spell.accent}
                      image={spell.image}
                    />
                  </div>
                );
              })}
            </div>
            <div className="text-right">
              <div className="text-[10px] text-slate-400">Upar</div>
              <div className="font-mono text-xs font-bold text-[#E6B34B] whitespace-nowrap">
                {skillOrder.join('→')}
              </div>
            </div>
          </div>
        </div>

        {/* FORTE CONTRA / FRACO CONTRA COMPACTO */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-[#121B2B] border border-[#34D399]/25 p-2.5">
            <div className="flex items-center gap-1 text-[11px] font-semibold text-[#34D399] mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              Forte contra
            </div>
            <div className="space-y-1.5">
              {champion.matchups.strongAgainst.slice(0, 3).map((m) => {
                const linked = resolveMatchup(m.championName, m.championId);
                return (
                  <button
                    key={m.championName}
                    onClick={() => linked && onChangeChampion(linked)}
                    className="w-full flex items-center gap-2 text-left rounded-lg p-1 -mx-1 hover:bg-white/[0.05] cursor-pointer"
                  >
                    {linked && (
                      <div className="w-6 h-6 shrink-0">
                        <ChampionArtwork champion={linked} className="w-full h-full" rounded="rounded-md" />
                      </div>
                    )}
                    <span className="text-xs text-slate-200 truncate">{m.championName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-[#121B2B] border border-[#FB7185]/25 p-2.5">
            <div className="flex items-center gap-1 text-[11px] font-semibold text-[#FB7185] mb-2">
              <ShieldAlert className="w-3.5 h-3.5" />
              Fraco contra
            </div>
            <div className="space-y-1.5">
              {champion.matchups.weakAgainst.slice(0, 3).map((m) => {
                const linked = resolveMatchup(m.championName, m.championId);
                return (
                  <button
                    key={m.championName}
                    onClick={() => linked && onChangeChampion(linked)}
                    className="w-full flex items-center gap-2 text-left rounded-lg p-1 -mx-1 hover:bg-white/[0.05] cursor-pointer"
                  >
                    {linked && (
                      <div className="w-6 h-6 shrink-0">
                        <ChampionArtwork champion={linked} className="w-full h-full" rounded="rounded-md" />
                      </div>
                    )}
                    <span className="text-xs text-slate-200 truncate">{m.championName}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dica de janela flutuante Android */}
        <div className="rounded-xl bg-[#121B2B] border border-white/[0.08] overflow-hidden">
          <button
            onClick={() => setShowFloatingTip((v) => !v)}
            className="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-xs text-slate-300 hover:text-white cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Smartphone className="w-3.5 h-3.5 text-[#E6B34B]" />
              Como deixar em janelinha por cima do jogo
            </span>
            {showFloatingTip ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </button>
          {showFloatingTip && (
            <div className="px-3 pb-3 text-[11px] text-slate-300 leading-relaxed space-y-1.5 border-t border-white/[0.06] pt-2">
              <p>
                <strong>Android (Samsung, Xiaomi, Motorola):</strong> abra o Wild Rift, puxe a lista de apps recentes, toque no ícone do <strong>RiftGuia</strong> e escolha <strong>Abrir em exibição pop-up / Janela flutuante</strong>.
              </p>
              <p className="text-slate-400">
                Assim este Mini Guia fica bem pequeno no canto da tela enquanto você joga!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
