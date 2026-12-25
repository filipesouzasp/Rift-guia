import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Calendar,
  ExternalLink,
  Layers,
  Minus,
  ScrollText,
  Sparkles,
  Swords,
  Trophy,
  Eye,
  Plus,
} from 'lucide-react';
import { CHAMPION_BY_ID } from '../data/champions';
import { ITEMS } from '../data/itemsAndRunes';
import {
  BalanceChangeType,
  PATCH_NOTES,
  PatchHighlight,
  PatchNoteEntry,
} from '../data/patchNotes';
import { ChampionGuide } from '../data/types';
import { useAppSettings } from '../contexts/AppSettingsContext';
import { getChangeBadgeLabel, getPatchCategoryLabel } from '../i18n/translations';
import { ChampionArtwork, ItemIcon, TierMark } from './IllustratedArt';

type ContentFilter = 'tudo' | 'buff' | 'nerf' | 'itens';

interface PatchNotesViewProps {
  onSelectChampion: (champion: ChampionGuide) => void;
}

function HighlightIcon({ category }: { category: PatchHighlight['category'] }) {
  const cls = 'w-4 h-4 text-[#E6B34B] shrink-0 mt-0.5';
  switch (category) {
    case 'Itens e Runas':
      return <Swords className={cls} />;
    case 'Gameplay e Mapa':
      return <Layers className={cls} />;
    case 'Ranqueada e Modos':
      return <Trophy className={cls} />;
    case 'Visual':
      return <Eye className={cls} />;
  }
}

function ChangeBadge({ type }: { type: BalanceChangeType }) {
  const { lang } = useAppSettings();
  const label = getChangeBadgeLabel(type, lang);
  if (type === 'buff') {
    return (
      <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#34D399]">
        <ArrowUp className="w-3 h-3" />
        {label}
      </span>
    );
  }
  if (type === 'nerf') {
    return (
      <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#FB7185]">
        <ArrowDown className="w-3 h-3" />
        {label}
      </span>
    );
  }
  if (type === 'novo') {
    return (
      <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#60A5FA]">
        <Plus className="w-3 h-3" />
        {label}
      </span>
    );
  }
  if (type === 'removido') {
    return (
      <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#FB7185]">
        <Minus className="w-3 h-3" />
        {label}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#E6B34B]">
      {label}
    </span>
  );
}

export function PatchNotesView({ onSelectChampion }: PatchNotesViewProps) {
  const { lang, t } = useAppSettings();
  const [selected, setSelected] = useState<'todos' | PatchNoteEntry['version']>('7.3');
  const [filter, setFilter] = useState<ContentFilter>('tudo');

  const visiblePatches =
    selected === 'todos'
      ? PATCH_NOTES
      : PATCH_NOTES.filter((p) => p.version === selected);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-12">
      <div className="mb-8">
        <div className="text-xs font-mono text-[#E6B34B] mb-2">
          {t.patchesEyebrow}
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance mb-2">
          {t.patchesTitle}
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
          {t.patchesSubtitle}
        </p>
        {t.patchesNoteLanguageHint && (
          <p className="text-xs text-slate-500 mt-2">{t.patchesNoteLanguageHint}</p>
        )}
      </div>

      {/* Filtro de versão + Filtro de tipo */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-2">
          {PATCH_NOTES.map((patch) => {
            const active = selected === patch.version;
            return (
              <button
                key={patch.version}
                onClick={() => setSelected(patch.version)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#E6B34B] text-[#0B111C] font-semibold'
                    : 'bg-[#121B2B] text-slate-300 border border-white/[0.08] hover:text-white hover:border-white/20'
                }`}
              >
                <ScrollText className="w-4 h-4" />
                <span>Patch {patch.version}</span>
                {patch.isCurrent && !active && (
                  <span className="text-[10px] font-mono text-[#E6B34B]">{t.patchesCurrentBadge}</span>
                )}
              </button>
            );
          })}

          <button
            onClick={() => setSelected('todos')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer ${
              selected === 'todos'
                ? 'bg-[#182336] text-[#E6B34B] border border-[#E6B34B]/45 font-semibold'
                : 'bg-[#121B2B] text-slate-300 border border-white/[0.08] hover:text-white hover:border-white/20'
            }`}
          >
            {t.patchesSeeAll}
          </button>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#121B2B] border border-white/[0.08] w-fit">
          {(
            [
              { id: 'tudo', label: t.patchesFilterAll },
              { id: 'buff', label: t.patchesFilterBuffs },
              { id: 'nerf', label: t.patchesFilterNerfs },
              { id: 'itens', label: t.patchesFilterItems },
            ] as const
          ).map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer ${
                  active
                    ? 'bg-[#182336] text-[#E6B34B]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Lista de patches */}
      <div className="space-y-6">
        {visiblePatches.map((patch) => {
          const filteredChamps =
            filter === 'itens'
              ? []
              : filter === 'tudo'
              ? patch.championChanges
              : patch.championChanges.filter((c) => c.type === filter);

          const filteredItems =
            filter === 'tudo' || filter === 'itens'
              ? patch.itemChanges
              : patch.itemChanges.filter((i) => i.type === filter);

          const buffsCount = patch.championChanges.filter((c) => c.type === 'buff').length;
          const nerfsCount = patch.championChanges.filter((c) => c.type === 'nerf').length;

          return (
            <article
              key={patch.version}
              className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-5 sm:p-7 space-y-6"
            >
              {/* Cabeçalho do patch */}
              <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-white/[0.07]">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-slate-400">
                    <span className="text-[#E6B34B] font-semibold">
                      Patch {patch.version}
                      {patch.isCurrent ? ` · ${t.patchesCurrentBadge}` : ''}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {patch.releaseDate}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{patch.season}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {patch.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
                    {patch.summary}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-mono tabular-nums">
                    <span className="text-[#34D399]">{t.patchesBuffsCount(buffsCount)}</span>
                    <span className="text-[#FB7185]">{t.patchesNerfsCount(nerfsCount)}</span>
                    <span className="text-[#E6B34B]">{t.patchesItemsCount(patch.itemChanges.length)}</span>
                  </div>
                </div>

                <a
                  href={patch.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0E1624] border border-white/10 text-xs sm:text-sm font-medium text-slate-200 hover:border-[#E6B34B]/50 hover:text-white transition-colors min-h-[42px] whitespace-nowrap shrink-0"
                >
                  {t.patchesOfficialBtn}
                  <ExternalLink className="w-3.5 h-3.5 text-[#E6B34B]" />
                </a>
              </header>

              {/* Novos campeões do patch */}
              {filter === 'tudo' && patch.newChampions.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 font-display text-base font-semibold text-white mb-3">
                    <Sparkles className="w-4 h-4 text-[#E6B34B]" />
                    {t.patchesNewChampsTitle}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {patch.newChampions.map((entry) => {
                      const champ = CHAMPION_BY_ID[entry.id];
                      if (!champ) return null;
                      return (
                        <button
                          key={entry.id}
                          onClick={() => onSelectChampion(champ)}
                          className="text-left rounded-xl bg-[#0E1624] border border-white/[0.07] hover:border-[#E6B34B]/45 transition-colors p-3.5 flex items-start gap-3 cursor-pointer"
                        >
                          <div className="w-12 h-12 shrink-0">
                            <ChampionArtwork
                              champion={champ}
                              className="w-full h-full border border-white/10"
                              rounded="rounded-lg"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="font-display font-semibold text-white text-sm truncate">
                                {champ.name}
                              </span>
                              <TierMark tier={champ.tier} size="sm" />
                            </div>
                            <div className="text-[11px] font-mono text-[#E6B34B] mb-1">
                              {entry.date} · Ver build
                            </div>
                            <p className="text-xs text-slate-400 leading-snug">
                              {entry.note}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Buffs, Nerfs e Ajustes de Campeões */}
              {filteredChamps.length > 0 && (
                <div>
                  <h3 className="font-display text-base font-semibold text-white mb-3">
                    {filter === 'buff'
                      ? t.patchesChampBuffsTitle
                      : filter === 'nerf'
                      ? t.patchesChampNerfsTitle
                      : t.patchesChampAllTitle}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {filteredChamps.map((change) => {
                      const champ = CHAMPION_BY_ID[change.championId];
                      if (!champ) return null;
                      return (
                        <button
                          key={`${change.championId}-${change.subPatch}-${change.type}`}
                          onClick={() => onSelectChampion(champ)}
                          className={`text-left rounded-xl bg-[#0E1624] border transition-colors p-3.5 flex items-start gap-3 cursor-pointer ${
                            change.type === 'buff'
                              ? 'border-[#34D399]/20 hover:border-[#34D399]/50'
                              : change.type === 'nerf'
                              ? 'border-[#FB7185]/20 hover:border-[#FB7185]/50'
                              : 'border-[#E6B34B]/20 hover:border-[#E6B34B]/50'
                          }`}
                        >
                          <div className="w-11 h-11 shrink-0">
                            <ChampionArtwork
                              champion={champ}
                              className="w-full h-full border border-white/10"
                              rounded="rounded-lg"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2 mb-0.5">
                              <span className="font-display font-semibold text-white text-sm truncate">
                                {champ.name}
                              </span>
                              <ChangeBadge type={change.type} />
                            </div>
                            <div className="text-[11px] font-mono text-slate-400 mb-1">
                              Patch {change.subPatch}
                            </div>
                            <p className="text-xs text-slate-300 leading-snug">
                              {change.detail}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Buffs, Nerfs e Ajustes de Itens */}
              {filteredItems.length > 0 && (
                <div>
                  <h3 className="font-display text-base font-semibold text-white mb-3">
                    {filter === 'buff'
                      ? t.patchesItemBuffsTitle
                      : filter === 'nerf'
                      ? t.patchesItemNerfsTitle
                      : t.patchesItemAllTitle}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {filteredItems.map((entry) => {
                      const item = entry.itemId ? ITEMS[entry.itemId] : undefined;
                      return (
                        <div
                          key={`${entry.name}-${entry.subPatch}`}
                          className={`rounded-xl bg-[#0E1624] border p-3.5 flex items-start gap-3 ${
                            entry.type === 'buff'
                              ? 'border-[#34D399]/20'
                              : entry.type === 'nerf' || entry.type === 'removido'
                              ? 'border-[#FB7185]/20'
                              : entry.type === 'novo'
                              ? 'border-[#60A5FA]/20'
                              : 'border-[#E6B34B]/20'
                          }`}
                        >
                          {item ? (
                            <div className="shrink-0">
                              <ItemIcon item={item} size="sm" />
                            </div>
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-[#182336] border border-white/10 flex items-center justify-center shrink-0">
                              <Swords className="w-4 h-4 text-[#E6B34B]" />
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2 mb-0.5">
                              <span className="text-sm font-semibold text-white leading-tight">
                                {entry.name}
                              </span>
                              <ChangeBadge type={entry.type} />
                            </div>
                            <div className="text-[11px] font-mono text-slate-400 mb-1">
                              Patch {entry.subPatch}
                            </div>
                            <p className="text-xs text-slate-300 leading-snug">
                              {entry.detail}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Principais mudanças de sistema */}
              {filter === 'tudo' && (
                <div>
                  <h3 className="font-display text-base font-semibold text-white mb-3">
                    {t.patchesSystemsTitle}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {patch.highlights.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl bg-[#0E1624] border border-white/[0.06] p-4 flex items-start gap-3"
                      >
                        <HighlightIcon category={item.category} />
                        <div className="min-w-0">
                          <div className="text-[11px] text-slate-400 mb-0.5">
                            {getPatchCategoryLabel(item.category, lang)}
                          </div>
                          <h4 className="text-sm font-semibold text-white mb-1">
                            {item.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Rodapé do patch */}
              <div className="pt-4 border-t border-white/[0.06] text-xs text-slate-400 leading-relaxed">
                <span className="text-slate-200 font-medium">{t.patchesSummaryLabel}</span>{' '}
                {patch.subPatches} {t.patchesFooterNote}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
