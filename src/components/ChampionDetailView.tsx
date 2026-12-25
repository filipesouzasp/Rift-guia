import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Heart,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Swords,
  ArrowRight,
  Info,
  Smartphone,
  Users,
  Heart as HeartIcon,
} from 'lucide-react';
import { ChampionGuide, ItemInfo, RuneInfo } from '../data/types';
import { ITEMS, RUNES, SPELLS } from '../data/itemsAndRunes';
import { CHAMPION_BY_ID, CHAMPION_BY_NAME } from '../data/champions';
import {
  COMMUNITY_MODE_LABELS,
  CommunityBuild,
  formatDaysAgo,
} from '../lib/communityBuilds';
import { RankEmblem, getRankLabel } from './RankBadge';
import { ItemRuneDetailModal } from './ItemRuneDetailModal';
import { useAppSettings } from '../contexts/AppSettingsContext';
import {
  getDamageTypeLabel,
  getDifficultyLabel,
  getLaneLabel,
  getPhaseLabel,
  getRuneTreeLabel,
} from '../i18n/translations';
import {
  ChampionArtwork,
  ItemIcon,
  LaneIcon,
  RuneIcon,
  SpellIcon,
  TierMark,
} from './IllustratedArt';

type DetailTab = 'build' | 'matchups' | 'skills' | 'plan';

interface ChampionDetailViewProps {
  champion: ChampionGuide;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onBack: () => void;
  onSelectChampion: (champion: ChampionGuide) => void;
  onOpenMiniGuide: (champion: ChampionGuide) => void;
  communityBuilds?: CommunityBuild[];
  onOpenCommunityBuilds?: (query: string) => void;
}

export function ChampionDetailView({
  champion,
  isFavorite,
  onToggleFavorite,
  onBack,
  onSelectChampion,
  onOpenMiniGuide,
  communityBuilds = [],
  onOpenCommunityBuilds,
}: ChampionDetailViewProps) {
  const { lang, t } = useAppSettings();
  const locale = lang === 'en' ? 'en-US' : 'pt-BR';
  const [activeTab, setActiveTab] = useState<DetailTab>('build');
  const [selectedItem, setSelectedItem] = useState<ItemInfo | null>(
    ITEMS[champion.coreItems[0]] || null
  );
  const [inspectedCommItem, setInspectedCommItem] = useState<ItemInfo | null>(null);
  const [inspectedCommRune, setInspectedCommRune] = useState<RuneInfo | null>(null);

  const champCommunityBuilds = communityBuilds.filter(
    (b) => b.championId === champion.id
  );

  useEffect(() => {
    setActiveTab('build');
    setSelectedItem(ITEMS[champion.coreItems[0]] || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [champion.id, champion.coreItems]);

  const sixItems = Array.from(
    new Set([...champion.coreItems.slice(0, 5), champion.boots])
  )
    .map((id) => ITEMS[id])
    .filter((item): item is ItemInfo => Boolean(item) && item.category !== 'encantamento');
  const keystone = RUNES[champion.runes.keystone];
  const secondaryRune = RUNES[champion.runes.secondary];

  const orderedPriorities = champion.skills
    .filter((s) => s.priority > 0)
    .sort((a, b) => a.priority - b.priority);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-28 md:pb-16 pt-6">
      {/* Navegação de volta */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors min-h-[44px] pr-3 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.backToChampions}
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onOpenMiniGuide(champion)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-[#121B2B] border border-white/10 text-slate-200 hover:border-[#E6B34B]/50 hover:text-white transition-colors min-h-[44px] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Smartphone className="w-4 h-4 text-[#E6B34B]" />
            {t.miniGuide}
          </button>

          <button
            onClick={() => onToggleFavorite(champion.id)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-colors min-h-[44px] cursor-pointer whitespace-nowrap shrink-0 ${
              isFavorite
                ? 'bg-[#E6B34B]/15 border-[#E6B34B]/50 text-[#F5C45E]'
                : 'bg-[#121B2B] border-white/10 text-slate-200 hover:border-white/25'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#F5C45E]' : ''}`} />
            <span className="hidden sm:inline">
              {isFavorite ? t.savedFavorite : t.saveChampion}
            </span>
          </button>
        </div>
      </div>

      {/* Cabeçalho do Campeão */}
      <section className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-5 sm:p-8 mb-6">
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-center">
          <div className="w-28 h-28 sm:w-36 sm:h-36 shrink-0 group">
            <ChampionArtwork
              champion={champion}
              className="w-full h-full border border-white/10"
              rounded="rounded-2xl"
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <TierMark tier={champion.tier} size="lg" />
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {champion.name}
              </h1>
              <span className="text-slate-400 text-sm sm:text-base">{champion.title}</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300 mb-4">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#E6B34B]">
                <LaneIcon lane={champion.lane} className="w-4 h-4" />
                {getLaneLabel(champion.lane, lang).label}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{champion.roleClass}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{t.damageLabel(getDamageTypeLabel(champion.damageType, lang))}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{t.difficultyLabel(getDifficultyLabel(champion.difficulty, lang))}</span>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mb-5">
              {champion.summary}
            </p>

            <div className="flex flex-wrap items-center gap-6 sm:gap-10 pt-4 border-t border-white/[0.07]">
              <div>
                <div className="text-xs text-slate-400 mb-0.5">{t.winRateLabel}</div>
                <div className="font-mono text-lg sm:text-xl font-semibold text-[#34D399] tabular-nums">
                  {champion.winRate.toFixed(1)}%
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-0.5">{t.pickRateLabel}</div>
                <div className="font-mono text-lg sm:text-xl font-semibold text-white tabular-nums">
                  {champion.pickRate.toFixed(1)}%
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-0.5">{t.banRateLabel}</div>
                <div className="font-mono text-lg sm:text-xl font-semibold text-slate-300 tabular-nums">
                  {champion.banRate.toFixed(1)}%
                </div>
              </div>
              <div className="hidden sm:block ml-auto text-right">
                <div className="text-xs text-slate-400 mb-0.5">{t.metaEstimateLabel}</div>
                <div className="text-sm text-[#E6B34B] font-medium">{champion.patchNote}</div>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 mt-2">
              {t.editorialEstimateNote}
            </p>
          </div>
        </div>
      </section>

      {/* Abas de navegação limpa e simples */}
      <div
        className="flex gap-1 p-1 rounded-xl bg-[#121B2B] border border-white/[0.08] overflow-x-auto mb-6"
        role="tablist"
        aria-label={t.navAriaMain}
      >
        {(
          [
            { id: 'build', label: t.tabBuild, icon: Swords },
            { id: 'matchups', label: t.tabMatchups, icon: ShieldAlert },
            { id: 'skills', label: t.tabSkills, icon: Sparkles },
            { id: 'plan', label: t.tabPlan, icon: Info },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-fit inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer ${
                active
                  ? 'bg-[#E6B34B] text-[#0B111C] font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* CONTEÚDO: BUILD E RUNAS */}
      {activeTab === 'build' && (
        <div className="space-y-6">
          {/* Ordem principal dos itens */}
          <section className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div>
                <h2 className="font-display text-xl font-semibold text-white">
                  {t.coreBuildTitle}
                </h2>
                <p className="text-sm text-slate-400">
                  {t.coreBuildSubtitle}
                </p>
              </div>
              <span className="text-xs font-mono text-slate-400 tabular-nums">Patch 7.3 · Wild Rift</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-5">
              {sixItems.map((item, index) => {
                const isSelected = selectedItem?.id === item.id;
                const isBoot = item.category === 'botas';
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className={`relative flex flex-col items-center text-center gap-2 p-3 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#182336] border-[#E6B34B]/60'
                        : 'bg-[#0E1624] border-white/[0.06] hover:border-white/20'
                    }`}
                  >
                    <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                      {isBoot ? t.modesBootLabel : t.itemOrder(index + 1)}
                    </span>
                    <ItemIcon item={item} size="lg" selected={isSelected} />
                    <span className="text-xs sm:text-sm font-medium text-white leading-tight line-clamp-2">
                      {item.name}
                    </span>
                    <span className="text-[11px] font-mono text-[#E6B34B] tabular-nums">
                      {item.cost.toLocaleString(locale)} {t.goldSuffix}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Painel explicativo do item selecionado */}
            {selectedItem && (
              <div className="rounded-xl bg-[#0B111C] border border-[#E6B34B]/25 p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start">
                <ItemIcon item={selectedItem} size="lg" selected />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {selectedItem.name}
                    </h3>
                    <span className="font-mono text-sm text-[#E6B34B] tabular-nums">
                      {selectedItem.cost.toLocaleString(locale)} {t.goldOf}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mb-2">{selectedItem.stats}</p>
                  <p className="text-sm text-slate-200 mb-1.5">{selectedItem.summary}</p>
                  <p className="text-sm text-[#34D399]">
                    {t.whenToBuy} <span className="text-slate-300">{selectedItem.whenToBuy}</span>
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* Itens Situacionais + Feitiços */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <section className="lg:col-span-2 rounded-2xl bg-[#121B2B] border border-white/[0.08] p-5 sm:p-6">
              <h2 className="font-display text-lg font-semibold text-white mb-1">
                {t.situationalTitle}
              </h2>
              <p className="text-sm text-slate-400 mb-4">
                {t.situationalSubtitle}
              </p>

              <div className="divide-y divide-white/[0.06]">
                {champion.situationalItems.map((entry) => {
                  const item = ITEMS[entry.itemId];
                  if (!item) return null;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedItem(item)}
                      className="w-full py-3.5 first:pt-1 last:pb-1 flex items-center gap-4 text-left hover:bg-white/[0.02] rounded-lg px-2 -mx-2 transition-colors cursor-pointer"
                    >
                      <ItemIcon item={item} size="sm" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-white">{item.name}</div>
                        <div className="text-xs sm:text-sm text-slate-400">{entry.reason}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-5 sm:p-6">
              <h2 className="font-display text-lg font-semibold text-white mb-4">
                {t.summonerSpellsTitle}
              </h2>
              <div className="space-y-4">
                {champion.spells.map((spellId) => {
                  const spell = SPELLS[spellId];
                  if (!spell) return null;
                  return (
                    <div key={spell.id} className="flex items-start gap-3.5">
                      <SpellIcon
                        spellId={spell.id}
                        name={spell.name}
                        accent={spell.accent}
                        image={spell.image}
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-white">{spell.name}</span>
                          <span className="text-xs font-mono text-slate-500 tabular-nums">
                            {spell.cooldown}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                          {spell.summary}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Runas completas */}
          <section className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-5 sm:p-6">
            <h2 className="font-display text-xl font-semibold text-white mb-1">{t.runesTitle}</h2>
            <p className="text-sm text-slate-400 mb-5">
              {t.runesSubtitle}
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
              {/* Keystone */}
              {keystone && (
                <div className="lg:col-span-2 rounded-xl bg-[#0E1624] border border-[#E6B34B]/30 p-4 flex items-start gap-4">
                  <RuneIcon
                    name={keystone.name}
                    accent={keystone.accent}
                    image={keystone.image}
                    isKeystone
                  />
                  <div>
                    <div className="text-xs text-[#E6B34B] mb-0.5">{t.keystoneLabel}</div>
                    <div className="font-display text-base font-semibold text-white">
                      {keystone.name}
                    </div>
                    <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                      {keystone.summary}
                    </p>
                  </div>
                </div>
              )}

              {/* Runas menores */}
              <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {champion.runes.primary.map((rId) => {
                  const rune = RUNES[rId];
                  if (!rune) return null;
                  return (
                    <div
                      key={rune.id}
                      className="rounded-xl bg-[#0E1624] border border-white/[0.06] p-3.5 flex items-start gap-3"
                    >
                      <RuneIcon name={rune.name} accent={rune.accent} image={rune.image} />
                      <div className="min-w-0">
                        <div className="text-[11px] text-slate-400">
                          {getRuneTreeLabel(rune.tree, lang)}
                        </div>
                        <div className="text-sm font-semibold text-white leading-tight">
                          {rune.name}
                        </div>
                        <p className="text-xs text-slate-400 mt-1 leading-snug">{rune.summary}</p>
                      </div>
                    </div>
                  );
                })}
                {secondaryRune && (
                  <div className="rounded-xl bg-[#0E1624] border border-white/[0.06] p-3.5 flex items-start gap-3">
                    <RuneIcon
                      name={secondaryRune.name}
                      accent={secondaryRune.accent}
                      image={secondaryRune.image}
                    />
                    <div className="min-w-0">
                      <div className="text-[11px] text-slate-400">
                        {t.secondaryRuneLabel} · {getRuneTreeLabel(secondaryRune.tree, lang)}
                      </div>
                      <div className="text-sm font-semibold text-white leading-tight">
                        {secondaryRune.name}
                      </div>
                      <p className="text-xs text-slate-400 mt-1 leading-snug">
                        {secondaryRune.summary}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Builds da Comunidade para este campeão */}
          {champCommunityBuilds.length > 0 && (
            <section className="rounded-2xl bg-[#121B2B] border border-[#E6B34B]/25 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#E6B34B] mb-1">
                    <Users className="w-3.5 h-3.5" />
                    <span>{lang === 'en' ? 'Community Builds' : 'Builds da Comunidade'}</span>
                  </div>
                  <h2 className="font-display text-lg sm:text-xl font-semibold text-white">
                    {lang === 'en'
                      ? `Player builds for ${champion.name} (${champCommunityBuilds.length})`
                      : `Builds de jogadores para ${champion.name} (${champCommunityBuilds.length})`}
                  </h2>
                </div>
                {onOpenCommunityBuilds && (
                  <button
                    onClick={() => onOpenCommunityBuilds(champion.name)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E6B34B] hover:text-[#F0C466] cursor-pointer whitespace-nowrap"
                  >
                    {lang === 'en' ? 'Open all in Comm. Builds' : 'Ver todas em Builds da Com.'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {champCommunityBuilds.slice(0, 4).map((b) => {
                  const ks = RUNES[b.keystone];
                  return (
                    <div
                      key={b.id}
                      className="rounded-xl bg-[#0E1624] border border-white/[0.06] p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-[11px] font-semibold text-[#E6B34B] mb-0.5">
                            {lang === 'en'
                              ? COMMUNITY_MODE_LABELS[b.mode].en
                              : COMMUNITY_MODE_LABELS[b.mode].pt}
                          </div>
                          <div className="font-display text-base font-bold text-white truncate">
                            {b.title}
                          </div>
                          <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-1 mt-1">
                            <span>{t.commByAuthor(b.authorName)}</span>
                            {b.rank && (
                              <span className="inline-flex items-center gap-1 text-slate-300">
                                <RankEmblem rank={b.rank} size="xs" />
                                {getRankLabel(b.rank, lang)}
                              </span>
                            )}
                            {b.patch && (
                              <span className="font-mono text-[#E6B34B]">Patch {b.patch}</span>
                            )}
                            <span>{formatDaysAgo(b.createdAtMs, lang)}</span>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-300 shrink-0">
                          <HeartIcon className="w-3.5 h-3.5 text-[#FB7185]" />
                          {b.likesCount}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {b.coreItems.map((itemId) => {
                          const item = ITEMS[itemId];
                          if (!item) return null;
                          return (
                            <button
                              key={itemId}
                              type="button"
                              onClick={() => setInspectedCommItem(item)}
                              title={item.name}
                              className="cursor-pointer rounded-lg hover:scale-105 transition-transform"
                            >
                              <ItemIcon item={item} size="sm" />
                            </button>
                          );
                        })}
                        {ks && (
                          <button
                            type="button"
                            onClick={() => setInspectedCommRune(ks)}
                            title={ks.name}
                            className="cursor-pointer ml-1 rounded-full hover:scale-105 transition-transform"
                          >
                            <RuneIcon
                              name={ks.name}
                              accent={ks.accent}
                              image={ks.image}
                              isKeystone
                            />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}

      {/* CONTEÚDO: FORTE E FRACO CONTRA */}
      {activeTab === 'matchups' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Forte contra */}
            <section className="rounded-2xl bg-[#121B2B] border border-[#34D399]/25 p-5 sm:p-6">
              <div className="flex items-center gap-2.5 mb-1">
                <ShieldCheck className="w-5 h-5 text-[#34D399]" />
                <h2 className="font-display text-xl font-semibold text-white">
                  {t.champStrongTitle(champion.name)}
                </h2>
              </div>
              <p className="text-sm text-slate-400 mb-5">
                {t.champStrongSubtitle}
              </p>

              <div className="space-y-3">
                {champion.matchups.strongAgainst.map((m) => {
                  const linked =
                    (m.championId ? CHAMPION_BY_ID[m.championId] : undefined) ||
                    CHAMPION_BY_NAME[m.championName.toLowerCase()];
                  return (
                    <div
                      key={m.championName}
                      className="rounded-xl bg-[#0E1624] border border-white/[0.06] p-4"
                    >
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <div className="flex items-center gap-3 min-w-0">
                          {linked ? (
                            <div className="w-10 h-10 shrink-0">
                              <ChampionArtwork
                                champion={linked}
                                className="w-full h-full"
                                rounded="rounded-lg"
                              />
                            </div>
                          ) : (
                            <div
                              className="w-10 h-10 rounded-lg shrink-0 flex items-center justify-center font-display font-bold text-white text-sm border border-white/10"
                              style={{ backgroundColor: `${m.archetypeColor}33` }}
                            >
                              {m.championName.slice(0, 2)}
                            </div>
                          )}
                          <div>
                            <div className="text-base font-semibold text-white">
                              {m.championName}
                            </div>
                            <div className="text-xs text-[#34D399]">
                              {t.advantageLabel} · {getLaneLabel(m.lane, lang).short}
                            </div>
                          </div>
                        </div>

                        {linked && (
                          <button
                            onClick={() => onSelectChampion(linked)}
                            className="text-xs font-medium text-[#E6B34B] hover:text-[#F0C466] whitespace-nowrap shrink-0 min-h-[36px] px-2 cursor-pointer"
                          >
                            {t.seeGuide}
                          </button>
                        )}
                      </div>
                      <p className="text-sm text-slate-300 mb-1.5">{m.reason}</p>
                      <p className="text-xs text-slate-400">
                        <span className="text-slate-200 font-medium">{t.tipLabel}</span> {m.tip}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Fraco contra */}
            <section className="rounded-2xl bg-[#121B2B] border border-[#FB7185]/25 p-5 sm:p-6">
              <div className="flex items-center gap-2.5 mb-1">
                <ShieldAlert className="w-5 h-5 text-[#FB7185]" />
                <h2 className="font-display text-xl font-semibold text-white">
                  {t.champWeakTitle(champion.name)}
                </h2>
              </div>
              <p className="text-sm text-slate-400 mb-5">
                {t.champWeakSubtitle}
              </p>

              <div className="space-y-3">
                {champion.matchups.weakAgainst.map((m) => {
                  const linked =
                    (m.championId ? CHAMPION_BY_ID[m.championId] : undefined) ||
                    CHAMPION_BY_NAME[m.championName.toLowerCase()];
                  return (
                    <div
                      key={m.championName}
                      className="rounded-xl bg-[#0E1624] border border-white/[0.06] p-4"
                    >
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <div className="flex items-center gap-3 min-w-0">
                          {linked ? (
                            <div className="w-10 h-10 shrink-0">
                              <ChampionArtwork
                                champion={linked}
                                className="w-full h-full"
                                rounded="rounded-lg"
                              />
                            </div>
                          ) : (
                            <div
                              className="w-10 h-10 rounded-lg shrink-0 flex items-center justify-center font-display font-bold text-white text-sm border border-white/10"
                              style={{ backgroundColor: `${m.archetypeColor}33` }}
                            >
                              {m.championName.slice(0, 2)}
                            </div>
                          )}
                          <div>
                            <div className="text-base font-semibold text-white">
                              {m.championName}
                            </div>
                            <div className="text-xs text-[#FB7185]">
                              {t.disadvantageLabel} · {getLaneLabel(m.lane, lang).short}
                            </div>
                          </div>
                        </div>

                        {linked && (
                          <button
                            onClick={() => onSelectChampion(linked)}
                            className="text-xs font-medium text-[#E6B34B] hover:text-[#F0C466] whitespace-nowrap shrink-0 min-h-[36px] px-2 cursor-pointer"
                          >
                            {t.seeCounter}
                          </button>
                        )}
                      </div>
                      <p className="text-sm text-slate-300 mb-1.5">{m.reason}</p>
                      <p className="text-xs text-slate-400">
                        <span className="text-slate-200 font-medium">{t.howToDealLabel}</span> {m.tip}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Sinergias de time */}
          <section className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-5 sm:p-6">
            <h3 className="font-display text-lg font-semibold text-white mb-1">
              {t.synergyTitle}
            </h3>
            <p className="text-sm text-slate-400 mb-4">
              {t.synergySubtitle(champion.name)}
            </p>
            <div className="flex flex-wrap gap-3">
              {champion.synergies.map((name) => {
                const ally = Object.values(CHAMPION_BY_ID).find(
                  (c) => c.name.toLowerCase() === name.toLowerCase()
                );
                if (!ally) {
                  return (
                    <span
                      key={name}
                      className="text-sm font-medium text-slate-300 px-3 py-2 rounded-xl bg-[#0E1624] border border-white/[0.06]"
                    >
                      {name}
                    </span>
                  );
                }
                return (
                  <button
                    key={ally.id}
                    onClick={() => onSelectChampion(ally)}
                    className="inline-flex items-center gap-2.5 pr-4 p-1.5 rounded-xl bg-[#0E1624] border border-white/[0.06] hover:border-[#E6B34B]/40 transition-colors cursor-pointer"
                  >
                    <div className="w-8 h-8">
                      <ChampionArtwork champion={ally} className="w-full h-full" rounded="rounded-lg" />
                    </div>
                    <span className="text-sm font-medium text-white">{ally.name}</span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* CONTEÚDO: HABILIDADES */}
      {activeTab === 'skills' && (
        <section className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-5 sm:p-6">
          <h2 className="font-display text-xl font-semibold text-white mb-1">
            {t.skillsOrderTitle}
          </h2>
          <p className="text-sm text-slate-400 mb-5">
            {t.skillsOrderSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-7 p-4 rounded-xl bg-[#0E1624] border border-white/[0.06]">
            {orderedPriorities.map((skill, idx) => (
              <div key={skill.key} className="flex items-center gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-lg bg-[#E6B34B]/15 border border-[#E6B34B]/45 text-[#E6B34B] font-mono font-semibold flex items-center justify-center">
                    {skill.key}
                  </span>
                  <span className="text-sm font-medium text-white">{skill.name}</span>
                </div>
                {idx < orderedPriorities.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {champion.skills.map((skill) => (
              <div
                key={skill.key}
                className="rounded-xl bg-[#0E1624] border border-white/[0.06] p-4 flex items-start gap-4"
              >
                <div
                  className={`w-11 h-11 rounded-xl shrink-0 flex items-center justify-center font-mono font-bold text-base border ${
                    skill.key === 'R'
                      ? 'bg-[#E6B34B]/15 border-[#E6B34B]/50 text-[#E6B34B]'
                      : 'bg-[#182336] border-white/10 text-white'
                  }`}
                >
                  {skill.key}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-base font-semibold text-white">{skill.name}</h3>
                    <span className="text-xs text-slate-400">
                      {skill.key === 'R'
                        ? t.ultimateNote
                        : t.priorityOrdinal(skill.priority)}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{skill.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CONTEÚDO: COMO JOGAR */}
      {activeTab === 'plan' && (
        <div className="space-y-6">
          <section className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-5 sm:p-6">
            <h2 className="font-display text-xl font-semibold text-white mb-1">
              {t.gamePlanTitle(champion.name)}
            </h2>
            <p className="text-sm text-slate-400 mb-6">
              {t.gamePlanSubtitle}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {champion.gamePlan.map((step, idx) => (
                <div
                  key={step.phase}
                  className="rounded-xl bg-[#0E1624] border border-white/[0.06] p-5 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono tabular-nums">
                    <span className="text-[#E6B34B] font-semibold">
                      0{idx + 1}. {getPhaseLabel(step.phase, lang)}
                    </span>
                    <span>{step.timeRange}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{step.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{step.tip}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-5 sm:p-6">
              <h3 className="font-display text-lg font-semibold text-[#34D399] mb-4">
                {t.strengthsTitle}
              </h3>
              <ul className="space-y-3">
                {champion.strengths.map((item) => (
                  <li key={item} className="text-sm text-slate-200 leading-relaxed flex gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-5 sm:p-6">
              <h3 className="font-display text-lg font-semibold text-[#FB7185] mb-4">
                {t.weaknessesTitle}
              </h3>
              <ul className="space-y-3">
                {champion.weaknesses.map((item) => (
                  <li key={item} className="text-sm text-slate-200 leading-relaxed flex gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-[#FB7185] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      )}

      <ItemRuneDetailModal
        item={inspectedCommItem}
        rune={inspectedCommRune}
        onClose={() => {
          setInspectedCommItem(null);
          setInspectedCommRune(null);
        }}
      />
    </div>
  );
}
