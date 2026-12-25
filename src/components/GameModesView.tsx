import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Flame,
  Gamepad2,
  Search,
  Shield,
  Sparkles,
  Swords,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { CHAMPIONS, CHAMPION_BY_ID } from '../data/champions';
import {
  GAME_MODES,
  GameModeId,
  getModeBuildForChampion,
} from '../data/gameModes';
import { ITEMS, RUNES } from '../data/itemsAndRunes';
import { ChampionGuide } from '../data/types';
import { useAppSettings } from '../contexts/AppSettingsContext';
import { getLaneLabel } from '../i18n/translations';
import { ChampionArtwork, ItemIcon, RuneIcon, TierMark } from './IllustratedArt';

interface GameModesViewProps {
  onSelectChampion: (champion: ChampionGuide) => void;
}

function ModeIcon({ id, className }: { id: GameModeId; className?: string }) {
  switch (id) {
    case 'aram':
      return <Shield className={className} />;
    case 'aaa_aram':
      return <Sparkles className={className} />;
    case 'arena':
      return <Swords className={className} />;
    case 'rift_rumble':
      return <Flame className={className} />;
    case 'urf':
      return <Zap className={className} />;
  }
}

export function GameModesView({ onSelectChampion }: GameModesViewProps) {
  const { lang, t } = useAppSettings();
  const [selectedModeId, setSelectedModeId] = useState<GameModeId>('aram');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const mode = GAME_MODES.find((m) => m.id === selectedModeId) || GAME_MODES[0];

  const featuredIds = useMemo(
    () => new Set(mode.builds.map((b) => b.championId)),
    [mode.builds]
  );

  const displayedEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    if (!q && !showAll) {
      return mode.builds
        .map((entry) => {
          const champ = CHAMPION_BY_ID[entry.championId];
          return champ ? { champ, build: { ...entry, isFeatured: true } } : null;
        })
        .filter((item): item is NonNullable<typeof item> => item !== null);
    }

    const matching = CHAMPIONS.filter((champ) => {
      if (!q) return true;
      return (
        champ.name.toLowerCase().includes(q) ||
        champ.roleClass.toLowerCase().includes(q) ||
        getLaneLabel(champ.lane, 'pt').label.toLowerCase().includes(q) ||
        getLaneLabel(champ.lane, 'en').label.toLowerCase().includes(q)
      );
    });

    matching.sort((a, b) => {
      const aFeat = featuredIds.has(a.id) ? 1 : 0;
      const bFeat = featuredIds.has(b.id) ? 1 : 0;
      if (aFeat !== bFeat) return bFeat - aFeat;
      return b.pickRate - a.pickRate;
    });

    return matching.map((champ) => ({
      champ,
      build: getModeBuildForChampion(champ, mode.id),
    }));
  }, [searchQuery, showAll, mode, featuredIds]);

  const isSearching = Boolean(searchQuery.trim());
  const hasAdaptedVisible = displayedEntries.some((e) => !e.build.isFeatured);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-28 md:pb-16">
      <div className="mb-8">
        <div className="text-xs font-mono text-[#E6B34B] mb-2 flex items-center gap-1.5">
          <Gamepad2 className="w-3.5 h-3.5" />
          <span>{t.modesEyebrow}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance mb-2">
          {t.modesTitle}
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
          {t.modesSubtitle}
        </p>
      </div>

      {/* Seletor de modos */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {GAME_MODES.map((m) => {
          const active = m.id === mode.id;
          return (
            <button
              key={m.id}
              onClick={() => {
                setSelectedModeId(m.id);
                setShowAll(false);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer ${
                active
                  ? 'bg-[#E6B34B] text-[#0B111C] font-semibold'
                  : 'bg-[#121B2B] text-slate-300 border border-white/[0.08] hover:text-white hover:border-white/20'
              }`}
            >
              <ModeIcon id={m.id} className="w-4 h-4" />
              <span>{m.shortName[lang]}</span>
            </button>
          );
        })}
      </div>

      {/* Painel resumo do modo selecionado */}
      <section className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-5 sm:p-7 mb-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-white/[0.07]">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-slate-400">
              <span className="text-[#E6B34B] font-semibold inline-flex items-center gap-1">
                <Users className="w-3.5 h-3.5" />
                {mode.format}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {mode.avgDuration[lang]}
              </span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  mode.availability === 'permanent'
                    ? 'text-[#34D399] font-semibold'
                    : 'text-[#60A5FA] font-semibold'
                }
              >
                {mode.availability === 'permanent' ? t.modesPermanent : t.modesRotating}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {mode.name[lang]}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {mode.summary[lang]}
            </p>
          </div>

          <div className="md:max-w-xs shrink-0 rounded-xl bg-[#0E1624] border border-[#E6B34B]/25 p-3.5 text-xs leading-relaxed">
            <div className="font-semibold text-[#E6B34B] mb-1">
              {t.modesPatchNoteLabel}
            </div>
            <p className="text-slate-300">{mode.patchNote73[lang]}</p>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-3">
            {t.modesTipsTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {mode.tips.map((tip, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#0E1624] border border-white/[0.06] p-3.5 flex items-start gap-2.5"
              >
                <span className="font-mono text-xs font-bold text-[#E6B34B] shrink-0 mt-0.5 tabular-nums">
                  0{idx + 1}
                </span>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {tip[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cabeçalho + busca de todos os 144 campeões */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-1">
            {t.modesBuildsTitle(mode.name[lang])}
          </h2>
          <p className="text-sm text-slate-400">
            {isSearching || showAll
              ? t.modesSearchShowing(displayedEntries.length, CHAMPIONS.length)
              : t.modesTopShowing(displayedEntries.length, CHAMPIONS.length)}
          </p>
        </div>

        <div className="relative w-full md:w-96 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.modesSearchPlaceholder}
            className="w-full h-11 pl-10 pr-10 rounded-xl bg-[#121B2B] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:border-[#E6B34B] outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              aria-label={t.heroClearSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {hasAdaptedVisible && (
        <p className="text-xs text-slate-400 mb-4">{t.modesAdaptedDisclaimer}</p>
      )}

      {/* Lista de builds */}
      {displayedEntries.length === 0 ? (
        <div className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-10 text-center">
          <p className="text-slate-300 mb-3">{t.modesEmptySearch(searchQuery)}</p>
          <button
            onClick={() => setSearchQuery('')}
            className="px-4 py-2 rounded-xl bg-[#E6B34B] text-[#0B111C] text-sm font-semibold hover:bg-[#F0C466] transition-colors cursor-pointer"
          >
            {t.heroClearSearch}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {displayedEntries.map(({ champ, build: entry }) => {
            const boots = ITEMS[entry.boots];
            const enchant = ITEMS[entry.enchantment];
            const keystone = RUNES[entry.keystone];

            return (
              <article
                key={`${mode.id}-${champ.id}`}
                className="rounded-2xl bg-[#121B2B] border border-white/[0.08] hover:border-[#E6B34B]/40 transition-colors p-4 sm:p-5 flex flex-col gap-4"
              >
                {/* Cabeçalho do campeão */}
                <div className="flex items-start justify-between gap-3">
                  <button
                    onClick={() => onSelectChampion(champ)}
                    className="flex items-center gap-3.5 text-left min-w-0 flex-1 cursor-pointer group"
                  >
                    <div className="w-14 h-14 shrink-0">
                      <ChampionArtwork
                        champion={champ}
                        className="w-full h-full border border-white/10"
                        rounded="rounded-xl"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className="font-display text-lg font-bold text-white truncate">
                          {champ.name}
                        </h3>
                        <TierMark tier={champ.tier} size="sm" />
                      </div>
                      <div className="text-xs font-medium text-[#E6B34B] flex flex-wrap items-center gap-1.5">
                        <span>{entry.roleTag[lang]}</span>
                        <span aria-hidden="true" className="text-slate-500">·</span>
                        <span
                          className={
                            entry.isFeatured ? 'text-[#34D399]' : 'text-slate-400'
                          }
                        >
                          {entry.isFeatured ? t.modesFeaturedTag : t.modesAdaptedTag}
                        </span>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => onSelectChampion(champ)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#E6B34B] hover:text-[#F0C466] whitespace-nowrap shrink-0 min-h-[36px] px-2 cursor-pointer"
                  >
                    {t.modesOpenFullGuide}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 5 itens em ordem */}
                <div>
                  <div className="text-[11px] text-slate-400 mb-2">
                    {t.modesCoreItems}
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {entry.coreItems.map((itemId, idx) => {
                      const item = ITEMS[itemId];
                      if (!item) return null;
                      return (
                        <div
                          key={`${item.id}-${idx}`}
                          className="flex flex-col items-center text-center gap-1"
                          title={item.name}
                        >
                          <div className="relative">
                            <ItemIcon item={item} size="sm" />
                            <span className="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-[#0E1624] border border-[#E6B34B]/60 text-[9px] font-mono font-bold text-[#E6B34B] flex items-center justify-center">
                              {idx + 1}
                            </span>
                          </div>
                          <span className="text-[10px] leading-tight text-slate-300 line-clamp-2 w-full">
                            {item.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bota + Encantamento + Runa Chave */}
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/[0.06]">
                  {boots && (
                    <div className="rounded-xl bg-[#0E1624] border border-white/[0.06] p-2 flex items-center gap-2 min-w-0">
                      <div className="shrink-0">
                        <ItemIcon item={boots} size="sm" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] text-slate-400">{t.modesBootLabel}</div>
                        <div className="text-[11px] font-medium text-white truncate" title={boots.name}>
                          {boots.name}
                        </div>
                      </div>
                    </div>
                  )}

                  {enchant && (
                    <div className="rounded-xl bg-[#0E1624] border border-white/[0.06] p-2 flex items-center gap-2 min-w-0">
                      <div className="shrink-0">
                        <ItemIcon item={enchant} size="sm" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] text-[#E6B34B]">{t.modesEnchantLabel}</div>
                        <div className="text-[11px] font-medium text-white truncate" title={enchant.name}>
                          {enchant.name}
                        </div>
                      </div>
                    </div>
                  )}

                  {keystone && (
                    <div className="rounded-xl bg-[#0E1624] border border-white/[0.06] p-2 flex items-center gap-2 min-w-0">
                      <div className="shrink-0 scale-90 origin-left">
                        <RuneIcon
                          name={keystone.name}
                          accent={keystone.accent}
                          image={keystone.image}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] text-slate-400">{t.modesKeystoneLabel}</div>
                        <div className="text-[11px] font-medium text-white truncate" title={keystone.name}>
                          {keystone.name}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Foco / Por que funciona */}
                <div className="text-xs text-slate-300 leading-relaxed space-y-1 pt-2 border-t border-white/[0.06]">
                  <div>
                    <span className="text-[#E6B34B] font-semibold">
                      {t.modesAugmentNote}{' '}
                    </span>
                    {entry.focusTip[lang]}
                  </div>
                  <p className="text-slate-400">
                    <span className="text-slate-200 font-medium">
                      {t.modesStrategyLabel}{' '}
                    </span>
                    {entry.strategyNote[lang]}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Botão para ver todos os 144 campeões ou recolher */}
      {!isSearching && (
        <div className="mt-8 text-center">
          <button
            onClick={() => {
              setShowAll((prev) => !prev);
              if (showAll) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#121B2B] border border-white/10 text-sm font-medium text-slate-200 hover:border-[#E6B34B]/50 hover:text-white transition-colors min-h-[44px] cursor-pointer"
          >
            {showAll ? t.modesShowFeaturedBtn : t.modesShowAllBtn(CHAMPIONS.length)}
          </button>
        </div>
      )}
    </div>
  );
}

