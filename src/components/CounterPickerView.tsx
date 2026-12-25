import { useMemo, useState } from 'react';
import { ShieldAlert, ShieldCheck, ArrowRight, Search, X } from 'lucide-react';
import { ChampionGuide } from '../data/types';
import { CHAMPION_BY_ID, CHAMPION_BY_NAME } from '../data/champions';
import { useAppSettings } from '../contexts/AppSettingsContext';
import { getLaneLabel } from '../i18n/translations';
import { ChampionArtwork, LaneIcon, TierMark } from './IllustratedArt';

interface CounterPickerViewProps {
  champions: ChampionGuide[];
  onSelectChampion: (champion: ChampionGuide) => void;
}

export function CounterPickerView({
  champions,
  onSelectChampion,
}: CounterPickerViewProps) {
  const { lang, t } = useAppSettings();
  const [selectedId, setSelectedId] = useState<string>('garen');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const selected = CHAMPION_BY_ID[selectedId] || champions[0];

  const matchingChampions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const sorted = [...champions].sort((a, b) =>
      a.name.localeCompare(b.name, lang === 'en' ? 'en' : 'pt-BR')
    );
    if (q) {
      return sorted.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          getLaneLabel(c.lane, 'pt').short.toLowerCase().includes(q) ||
          getLaneLabel(c.lane, 'en').short.toLowerCase().includes(q)
      );
    }
    return showAll ? sorted : sorted.slice(0, 24);
  }, [champions, searchQuery, showAll, lang]);

  const resolveMatchupChamp = (name: string, id?: string) =>
    (id && CHAMPION_BY_ID[id]) || CHAMPION_BY_NAME[name.toLowerCase()];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-28 md:pb-16">
      <div className="mb-8">
        <div className="text-xs font-mono text-[#E6B34B] mb-2">
          {t.countersEyebrow(champions.length)}
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance mb-2">
          {t.countersTitle}
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
          {t.countersSubtitle}
        </p>
      </div>

      {/* Seletor visual com busca */}
      <div className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-4 sm:p-5 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="text-xs text-slate-400">
            {t.countersSelectEnemy}
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.countersSearchPlaceholder}
              className="w-full h-10 pl-9 pr-9 rounded-xl bg-[#0E1624] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:border-[#E6B34B] outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                aria-label={t.heroClearSearch}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2.5">
          {matchingChampions.map((champ) => {
            const active = champ.id === selected.id;
            return (
              <button
                key={champ.id}
                onClick={() => setSelectedId(champ.id)}
                className={`group flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#E6B34B]/15 border-[#E6B34B]'
                    : 'bg-[#0E1624] border-white/[0.06] hover:border-white/25'
                }`}
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14">
                  <ChampionArtwork
                    champion={champ}
                    className="w-full h-full"
                    rounded="rounded-xl"
                  />
                </div>
                <span
                  className={`text-xs font-medium truncate w-full text-center ${
                    active ? 'text-[#E6B34B]' : 'text-slate-300'
                  }`}
                >
                  {champ.name}
                </span>
              </button>
            );
          })}
        </div>

        {!searchQuery && champions.length > 24 && (
          <div className="mt-4 text-center">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="text-sm font-medium text-[#E6B34B] hover:text-[#F0C466] px-4 py-2 rounded-xl hover:bg-white/[0.04] transition-colors cursor-pointer"
            >
              {showAll ? t.countersShowLess : t.countersShowAll(champions.length)}
            </button>
          </div>
        )}
      </div>

      {/* Resumo do campeão selecionado */}
      <div className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-5 sm:p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 shrink-0">
            <ChampionArtwork champion={selected} className="w-full h-full" rounded="rounded-xl" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="font-display text-2xl font-bold text-white">{selected.name}</h2>
              <TierMark tier={selected.tier} size="sm" />
            </div>
            <div className="text-sm text-slate-400 flex items-center gap-2 mt-0.5">
              <LaneIcon lane={selected.lane} className="w-4 h-4 text-[#E6B34B]" />
              <span>{getLaneLabel(selected.lane, lang).label}</span>
              <span aria-hidden="true">·</span>
              <span>{selected.roleClass}</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => onSelectChampion(selected)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#E6B34B] text-[#0B111C] text-sm font-semibold hover:bg-[#F0C466] transition-colors min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {t.countersViewBuild(selected.name)}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Melhores counters vs Evitar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl bg-[#121B2B] border border-[#34D399]/25 p-5 sm:p-6">
          <div className="flex items-center gap-2.5 mb-1">
            <ShieldCheck className="w-5 h-5 text-[#34D399]" />
            <h3 className="font-display text-xl font-semibold text-white">
              {t.countersBestTitle(selected.name)}
            </h3>
          </div>
          <p className="text-sm text-slate-400 mb-5">
            {t.countersBestSubtitle(selected.name)}
          </p>

          <div className="space-y-3">
            {selected.matchups.weakAgainst.map((m) => {
              const linked = resolveMatchupChamp(m.championName, m.championId);
              return (
                <div
                  key={m.championName}
                  className="rounded-xl bg-[#0E1624] border border-white/[0.06] p-4"
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-3">
                      {linked ? (
                        <div className="w-11 h-11 shrink-0">
                          <ChampionArtwork champion={linked} className="w-full h-full" rounded="rounded-xl" />
                        </div>
                      ) : (
                        <div
                          className="w-11 h-11 rounded-xl shrink-0 flex items-center justify-center font-display font-bold text-white text-sm border border-white/10"
                          style={{ backgroundColor: `${m.archetypeColor}33` }}
                        >
                          {m.championName.slice(0, 2)}
                        </div>
                      )}
                      <div>
                        <div className="font-semibold text-white text-base">{m.championName}</div>
                        <div className="text-xs text-[#34D399]">
                          {t.countersCounterOf(selected.name)} · {getLaneLabel(m.lane, lang).short}
                        </div>
                      </div>
                    </div>
                    {linked && (
                      <button
                        onClick={() => onSelectChampion(linked)}
                        className="text-xs font-medium text-[#E6B34B] hover:text-[#F0C466] px-2 min-h-[36px] whitespace-nowrap cursor-pointer"
                      >
                        {t.openBuild}
                      </button>
                    )}
                  </div>
                  <p className="text-sm text-slate-300">{m.reason}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl bg-[#121B2B] border border-[#FB7185]/25 p-5 sm:p-6">
          <div className="flex items-center gap-2.5 mb-1">
            <ShieldAlert className="w-5 h-5 text-[#FB7185]" />
            <h3 className="font-display text-xl font-semibold text-white">
              {t.countersAvoidTitle(selected.name)}
            </h3>
          </div>
          <p className="text-sm text-slate-400 mb-5">
            {t.countersAvoidSubtitle(selected.name)}
          </p>

          <div className="space-y-3">
            {selected.matchups.strongAgainst.map((m) => {
              const linked = resolveMatchupChamp(m.championName, m.championId);
              return (
                <div
                  key={m.championName}
                  className="rounded-xl bg-[#0E1624] border border-white/[0.06] p-4"
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-3">
                      {linked ? (
                        <div className="w-11 h-11 shrink-0">
                          <ChampionArtwork champion={linked} className="w-full h-full" rounded="rounded-xl" />
                        </div>
                      ) : (
                        <div
                          className="w-11 h-11 rounded-xl shrink-0 flex items-center justify-center font-display font-bold text-white text-sm border border-white/10"
                          style={{ backgroundColor: `${m.archetypeColor}33` }}
                        >
                          {m.championName.slice(0, 2)}
                        </div>
                      )}
                      <div>
                        <div className="font-semibold text-white text-base">{m.championName}</div>
                        <div className="text-xs text-[#FB7185]">
                          {t.countersDisadvantageVs(selected.name)} · {getLaneLabel(m.lane, lang).short}
                        </div>
                      </div>
                    </div>
                    {linked && (
                      <button
                        onClick={() => onSelectChampion(linked)}
                        className="text-xs font-medium text-[#E6B34B] hover:text-[#F0C466] px-2 min-h-[36px] whitespace-nowrap cursor-pointer"
                      >
                        {t.seeGuide}
                      </button>
                    )}
                  </div>
                  <p className="text-sm text-slate-300">{m.reason}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
