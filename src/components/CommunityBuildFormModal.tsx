import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Check, Info, Search, Sparkles, X } from 'lucide-react';
import { CHAMPIONS, CHAMPION_BY_ID } from '../data/champions';
import { ITEMS, RUNES } from '../data/itemsAndRunes';
import { ItemCategory, ItemInfo, RuneInfo } from '../data/types';
import { useAppSettings } from '../contexts/AppSettingsContext';
import {
  getItemCategoryLabel,
  getLaneLabel,
  getRuneTreeLabel,
} from '../i18n/translations';
import {
  BUILD_CONSTRAINTS,
  BuildValidationErrorCode,
  COMMUNITY_MODES,
  COMMUNITY_PATCHES,
  COMMUNITY_RANKS,
  CommunityBuild,
  CommunityBuildDraft,
  CommunityMode,
  CommunityPatch,
  CommunityRank,
  DEFAULT_COMMUNITY_PATCH,
  DEFAULT_COMMUNITY_RANK,
  deriveSafeDefaultNickname,
  isQuotaError,
  validateCommunityBuildDraft,
} from '../lib/communityBuilds';
import { ChampionArtwork, ItemIcon, RuneIcon } from './IllustratedArt';
import { RankEmblem, getRankLabel } from './RankBadge';

const MODE_LABELS: Record<CommunityMode, { pt: string; en: string }> = {
  normal: { pt: 'Normal / Ranqueada', en: 'Normal / Ranked' },
  aram: { pt: 'ARAM Normal', en: 'Normal ARAM' },
  aaa_aram: { pt: 'AAA ARAM', en: 'AAA ARAM' },
  arena: { pt: 'Arena', en: 'Arena' },
  rift_rumble: { pt: 'Rift Rumble', en: 'Rift Rumble' },
  urf: { pt: 'URF', en: 'URF' },
};

const BUILD_CATEGORIES: ('todos' | Exclude<ItemCategory, 'encantamento'>)[] = [
  'todos',
  'ataque',
  'magico',
  'defesa',
  'suporte',
  'botas',
];

const ALL_BUILD_ITEMS: ItemInfo[] = Object.values(ITEMS).filter(
  (item) => item.category !== 'encantamento'
);
const KEYSTONE_LIST: RuneInfo[] = Object.values(RUNES).filter(
  (rune) => rune.tree === 'Chave'
);
const MINOR_RUNES_LIST: RuneInfo[] = Object.values(RUNES).filter(
  (rune) => rune.tree !== 'Chave'
);

interface CommunityBuildFormModalProps {
  open: boolean;
  editingBuild: CommunityBuild | null;
  defaultDisplayName: string | null | undefined;
  onClose: () => void;
  onSubmit: (draft: CommunityBuildDraft) => Promise<void>;
}

export function CommunityBuildFormModal({
  open,
  editingBuild,
  defaultDisplayName,
  onClose,
  onSubmit,
}: CommunityBuildFormModalProps) {
  const { lang, t } = useAppSettings();

  const [authorName, setAuthorName] = useState('');
  const [championId, setChampionId] = useState('garen');
  const [champSearch, setChampSearch] = useState('');
  const [mode, setMode] = useState<CommunityMode>('normal');
  const [rank, setRank] = useState<CommunityRank>(DEFAULT_COMMUNITY_RANK);
  const [patch, setPatch] = useState<CommunityPatch>(DEFAULT_COMMUNITY_PATCH);
  const [title, setTitle] = useState('');
  const [coreItems, setCoreItems] = useState<string[]>([]);
  const [itemSearch, setItemSearch] = useState('');
  const [itemCatFilter, setItemCatFilter] = useState<
    'todos' | Exclude<ItemCategory, 'encantamento'>
  >('todos');
  const [inspectedItem, setInspectedItem] = useState<ItemInfo | null>(null);
  const [keystone, setKeystone] = useState('');
  const [runes, setRunes] = useState<string[]>([]);
  const [runeSearch, setRuneSearch] = useState('');
  const [inspectedRune, setInspectedRune] = useState<RuneInfo | null>(null);
  const [notes, setNotes] = useState('');

  const [errorText, setErrorText] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setErrorText(null);
    setChampSearch('');
    setItemSearch('');
    setRuneSearch('');
    setItemCatFilter('todos');
    setInspectedItem(null);
    setInspectedRune(null);
    if (editingBuild) {
      setAuthorName(editingBuild.authorName);
      setChampionId(editingBuild.championId);
      setMode(editingBuild.mode);
      setRank(editingBuild.rank || DEFAULT_COMMUNITY_RANK);
      setPatch(editingBuild.patch || DEFAULT_COMMUNITY_PATCH);
      setTitle(editingBuild.title);
      setCoreItems([...editingBuild.coreItems]);
      setKeystone(editingBuild.keystone);
      setRunes([...editingBuild.runes]);
      setNotes(editingBuild.notes);
    } else {
      setAuthorName(deriveSafeDefaultNickname(defaultDisplayName));
      setChampionId('garen');
      setMode('normal');
      setRank(DEFAULT_COMMUNITY_RANK);
      setPatch(DEFAULT_COMMUNITY_PATCH);
      setTitle('');
      setCoreItems([]);
      setKeystone('');
      setRunes([]);
      setNotes('');
    }
  }, [open, editingBuild, defaultDisplayName]);

  const selectedChamp = CHAMPION_BY_ID[championId] || CHAMPIONS[0];

  const filteredChampions = useMemo(() => {
    const q = champSearch.trim().toLowerCase();
    const list = q
      ? CHAMPIONS.filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            c.roleClass.toLowerCase().includes(q)
        )
      : CHAMPIONS.slice().sort((a, b) => b.pickRate - a.pickRate);
    return list.slice(0, q ? 18 : 12);
  }, [champSearch]);

  const filteredBuildItems = useMemo(() => {
    const q = itemSearch.trim().toLowerCase();
    return ALL_BUILD_ITEMS.filter((item) => {
      if (itemCatFilter !== 'todos' && item.category !== itemCatFilter) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.stats.toLowerCase().includes(q) &&
        !item.summary.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [itemCatFilter, itemSearch]);

  const filteredMinorRunes = useMemo(() => {
    const q = runeSearch.trim().toLowerCase();
    if (!q) return MINOR_RUNES_LIST;
    return MINOR_RUNES_LIST.filter(
      (rune) =>
        rune.name.toLowerCase().includes(q) ||
        rune.tree.toLowerCase().includes(q) ||
        rune.summary.toLowerCase().includes(q)
    );
  }, [runeSearch]);

  if (!open) return null;

  const mapValidationError = (code: BuildValidationErrorCode): string => {
    const map: Record<BuildValidationErrorCode, string> = {
      authorName_length: t.commValAuthorLength,
      authorName_email: t.commValAuthorEmail,
      champion_invalid: t.commValChampion,
      mode_invalid: t.commValMode,
      rank_invalid: t.commValRank,
      patch_invalid: t.commValPatch,
      title_length: t.commValTitleLength,
      coreItems_invalid: t.commValCoreItems,
      coreItems_duplicate: t.commValCoreDuplicate,
      keystone_invalid: t.commValKeystone,
      runes_invalid: t.commValRunes,
      runes_duplicate: t.commValRunesDuplicate,
      notes_length: t.commValNotesLength,
    };
    return map[code];
  };

  const handleToggleItem = (itemId: string) => {
    setErrorText(null);
    const info = ITEMS[itemId];
    if (info) setInspectedItem(info);
    setCoreItems((prev) => {
      if (prev.includes(itemId)) return prev.filter((id) => id !== itemId);
      if (prev.length >= BUILD_CONSTRAINTS.CORE_ITEMS_COUNT) return prev;
      return [...prev, itemId];
    });
  };

  const handleToggleMinorRune = (runeId: string) => {
    setErrorText(null);
    const info = RUNES[runeId];
    if (info) setInspectedRune(info);
    setRunes((prev) => {
      if (prev.includes(runeId)) return prev.filter((id) => id !== runeId);
      if (prev.length >= BUILD_CONSTRAINTS.MINOR_RUNES_COUNT) return prev;
      return [...prev, runeId];
    });
  };

  const handleFillFromGuide = () => {
    if (!selectedChamp) return;
    const rawSix = [...selectedChamp.coreItems.slice(0, 5), selectedChamp.boots];
    const uniqueSix = Array.from(
      new Set(rawSix.filter((id) => ITEMS[id] && ITEMS[id].category !== 'encantamento'))
    ).slice(0, 6);
    const validRunes = [
      ...selectedChamp.runes.primary,
      selectedChamp.runes.secondary,
    ]
      .filter((id) => RUNES[id] && RUNES[id].tree !== 'Chave')
      .slice(0, 4);

    setCoreItems(uniqueSix);
    setKeystone(selectedChamp.runes.keystone);
    setRunes(validRunes);
    if (uniqueSix[0] && ITEMS[uniqueSix[0]]) {
      setInspectedItem(ITEMS[uniqueSix[0]]);
    }
    setErrorText(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const draft: CommunityBuildDraft = {
      authorName,
      championId,
      mode,
      title,
      coreItems,
      keystone,
      runes,
      notes,
      rank,
      patch,
    };

    const check = validateCommunityBuildDraft(draft);
    if (!check.valid) {
      setErrorText(mapValidationError(check.code));
      return;
    }

    setSaving(true);
    setErrorText(null);
    try {
      await onSubmit(draft);
      onClose();
    } catch (err) {
      if (isQuotaError(err)) {
        setErrorText(t.commQuotaError);
      } else {
        setErrorText(t.commFormSaveError);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm p-3 sm:p-4 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="community-build-form-title"
    >
      <div className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-[#121B2B] border border-white/10 overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3 shrink-0">
          <h2
            id="community-build-form-title"
            className="font-display text-lg sm:text-xl font-bold text-white"
          >
            {editingBuild ? t.commFormEditTitle : t.commFormCreateTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeLabel}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.05] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Nickname & Mode */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-200">
                {t.commFormNicknameLabel} *
              </span>
              <input
                type="text"
                value={authorName}
                maxLength={BUILD_CONSTRAINTS.AUTHOR_NAME_MAX}
                onChange={(e) => {
                  setAuthorName(e.target.value);
                  setErrorText(null);
                }}
                placeholder={t.commFormNicknamePlaceholder}
                className="w-full h-11 px-3.5 rounded-xl bg-[#0E1624] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:border-[#E6B34B] outline-none"
              />
              <span className="block text-[11px] text-slate-400">
                {t.commFormNicknameHint}
              </span>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-200">
                {t.commFormModeLabel} *
              </span>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as CommunityMode)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#0E1624] border border-white/10 text-sm text-white focus:border-[#E6B34B] outline-none cursor-pointer"
              >
                {COMMUNITY_MODES.map((m) => (
                  <option key={m} value={m}>
                    {lang === 'en' ? MODE_LABELS[m].en : MODE_LABELS[m].pt}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Rank (Elo) & Patch */}
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-200">
                  {t.commFormRankLabel} *
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E6B34B]">
                  <RankEmblem rank={rank} size="xs" />
                  {getRankLabel(rank, lang)}
                </span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                {COMMUNITY_RANKS.map((r) => {
                  const selected = rank === r;
                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => {
                        setRank(r);
                        setErrorText(null);
                      }}
                      className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#E6B34B]/15 border-[#E6B34B] text-white'
                          : 'bg-[#0E1624] border-white/[0.06] text-slate-300 hover:border-white/25'
                      }`}
                    >
                      <RankEmblem rank={r} size="sm" />
                      <span className="text-[11px] font-medium truncate max-w-full">
                        {getRankLabel(r, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-200 block">
                {t.commFormPatchLabel} *
              </span>
              <div className="flex flex-wrap gap-2">
                {COMMUNITY_PATCHES.map((p) => {
                  const selected = patch === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => {
                        setPatch(p);
                        setErrorText(null);
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#E6B34B] text-[#0B111C] border-[#E6B34B]'
                          : 'bg-[#0E1624] text-slate-300 border-white/[0.08] hover:border-white/25 hover:text-white'
                      }`}
                    >
                      Patch {p}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Champion picker */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-200">
                {t.commFormChampLabel} *
              </span>
              <button
                type="button"
                onClick={handleFillFromGuide}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E6B34B] hover:underline cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {t.commFormUseCurrentBtn}
              </button>
            </div>

            {selectedChamp && (
              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#0E1624] border border-[#E6B34B]/40">
                <ChampionArtwork
                  champion={selectedChamp}
                  className="w-11 h-11 shrink-0"
                  rounded="rounded-lg"
                />
                <div className="min-w-0 flex-1">
                  <div className="font-display font-bold text-white truncate">
                    {selectedChamp.name}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {getLaneLabel(selectedChamp.lane, lang).short} · {selectedChamp.roleClass}
                  </div>
                </div>
              </div>
            )}

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={champSearch}
                onChange={(e) => setChampSearch(e.target.value)}
                placeholder={t.commFormChampSearchPlaceholder}
                className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#0E1624] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:border-[#E6B34B] outline-none"
              />
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {filteredChampions.map((champ) => {
                const selected = champ.id === championId;
                return (
                  <button
                    key={champ.id}
                    type="button"
                    onClick={() => {
                      setChampionId(champ.id);
                      setErrorText(null);
                    }}
                    className={`flex flex-col items-center gap-1 p-1.5 rounded-xl border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#E6B34B]/15 border-[#E6B34B] text-white'
                        : 'bg-[#0E1624] border-white/[0.06] text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <ChampionArtwork
                      champion={champ}
                      className="w-9 h-9"
                      rounded="rounded-lg"
                    />
                    <span className="text-[11px] font-medium truncate max-w-full">
                      {champ.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title */}
          <label className="block space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-200">
                {t.commFormTitleLabel} *
              </span>
              <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                {title.length}/{BUILD_CONSTRAINTS.TITLE_MAX}
              </span>
            </div>
            <input
              type="text"
              value={title}
              maxLength={BUILD_CONSTRAINTS.TITLE_MAX}
              onChange={(e) => {
                setTitle(e.target.value);
                setErrorText(null);
              }}
              placeholder={t.commFormTitlePlaceholder}
              className="w-full h-11 px-3.5 rounded-xl bg-[#0E1624] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:border-[#E6B34B] outline-none"
            />
          </label>

          {/* 6 Items (including boots, no boot enchantments) */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-semibold text-slate-200 block">
                  {t.commFormCoreItemsLabel} * ({coreItems.length}/6)
                </span>
                <span className="text-[11px] text-slate-400">
                  {t.commFormCoreItemsHint}
                </span>
              </div>
              {coreItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCoreItems([])}
                  className="text-[11px] text-slate-400 hover:text-[#E6B34B] cursor-pointer"
                >
                  {t.commClearSelection}
                </button>
              )}
            </div>

            {/* Selected 6 slots */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {[0, 1, 2, 3, 4, 5].map((idx) => {
                const itemId = coreItems[idx];
                const item = itemId ? ITEMS[itemId] : null;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={!item}
                    onClick={() => item && handleToggleItem(item.id)}
                    title={item ? `${item.name} — ${item.summary}` : undefined}
                    className={`relative rounded-xl border p-2 flex flex-col items-center justify-center min-h-[76px] transition-colors ${
                      item
                        ? 'bg-[#0E1624] border-[#E6B34B]/45 hover:border-[#FB7185] cursor-pointer'
                        : 'bg-[#0E1624]/60 border-dashed border-white/15 cursor-default'
                    }`}
                  >
                    <span className="text-[10px] font-mono text-slate-400 mb-1">
                      {t.commFormItemSlot(idx + 1)}
                    </span>
                    {item ? (
                      <>
                        <ItemIcon item={item} size="sm" />
                        <span className="text-[9px] text-slate-300 truncate max-w-full mt-1">
                          {item.name}
                        </span>
                      </>
                    ) : (
                      <span className="w-9 h-9 rounded-lg bg-white/[0.04]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Prévia da descrição do item selecionado/inspecionado */}
            {inspectedItem && (
              <div className="rounded-xl bg-[#0B111C] border border-[#E6B34B]/30 p-3 flex items-start gap-3">
                <ItemIcon item={inspectedItem} size="md" selected />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">
                      {inspectedItem.name}
                    </span>
                    <span className="text-[11px] font-mono text-[#E6B34B]">
                      {inspectedItem.cost.toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR')} {t.goldSuffix}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#E6B34B]/90">
                    {inspectedItem.stats}
                  </div>
                  <p className="text-[11px] text-slate-200 leading-snug">
                    {inspectedItem.summary}
                  </p>
                  <p className="text-[10px] text-[#34D399] leading-snug">
                    {t.whenToBuy} <span className="text-slate-300">{inspectedItem.whenToBuy}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectedItem(null)}
                  aria-label={t.closeLabel}
                  className="p-1 text-slate-400 hover:text-white cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Busca rápida de itens */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={itemSearch}
                onChange={(e) => setItemSearch(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? `Search ${ALL_BUILD_ITEMS.length} items & boots (e.g. Zhonya, Boots, Collector)...`
                    : `Buscar entre ${ALL_BUILD_ITEMS.length} itens e botas (ex.: Zhonya, Botas, Coletora)...`
                }
                className="w-full h-10 pl-9 pr-8 rounded-xl bg-[#0E1624] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:border-[#E6B34B] outline-none"
              />
              {itemSearch && (
                <button
                  type="button"
                  onClick={() => setItemSearch('')}
                  aria-label={t.heroClearSearch}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Category filter */}
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {BUILD_CATEGORIES.map((cat) => {
                const active = itemCatFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setItemCatFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#E6B34B] text-[#0B111C] font-semibold'
                        : 'bg-[#0E1624] text-slate-300 border border-white/[0.08] hover:text-white'
                    }`}
                  >
                    {getItemCategoryLabel(cat, lang)}
                  </button>
                );
              })}
            </div>

            {/* Item grid with description preview & info button */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 max-h-60 overflow-y-auto pr-1">
              {filteredBuildItems.map((item) => {
                const pickedIndex = coreItems.indexOf(item.id);
                const picked = pickedIndex >= 0;
                const full = coreItems.length >= 6 && !picked;
                return (
                  <div
                    key={item.id}
                    className={`flex items-start gap-2 p-2 rounded-xl border transition-colors ${
                      picked
                        ? 'bg-[#E6B34B]/15 border-[#E6B34B] text-white'
                        : full
                        ? 'bg-[#0E1624]/40 border-white/[0.04] text-slate-500 opacity-60'
                        : 'bg-[#0E1624] border-white/[0.06] text-slate-200 hover:border-white/25'
                    }`}
                  >
                    <button
                      type="button"
                      disabled={full}
                      onClick={() => handleToggleItem(item.id)}
                      className={`flex items-start gap-2 min-w-0 flex-1 text-left ${
                        full ? 'cursor-not-allowed' : 'cursor-pointer'
                      }`}
                    >
                      <ItemIcon item={item} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-semibold truncate leading-tight">
                          {item.name}
                        </div>
                        <div className="text-[10px] text-slate-400 line-clamp-1 leading-tight mt-0.5">
                          {item.summary}
                        </div>
                        <div className="text-[9px] font-mono text-[#E6B34B] mt-0.5">
                          {picked
                            ? t.commFormItemSlot(pickedIndex + 1)
                            : `${item.cost.toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR')} ${t.goldSuffix}`}
                        </div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectedItem(item)}
                      aria-label={item.name}
                      title={lang === 'en' ? 'See item description' : 'Ver descrição do item'}
                      className="p-1 rounded-lg text-slate-400 hover:text-[#E6B34B] hover:bg-white/[0.06] cursor-pointer shrink-0"
                    >
                      <Info className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Keystone */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-200 block">
              {t.commFormKeystoneLabel} *
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {KEYSTONE_LIST.map((rune) => {
                const selected = keystone === rune.id;
                return (
                  <button
                    key={rune.id}
                    type="button"
                    onClick={() => {
                      setKeystone(rune.id);
                      setInspectedRune(rune);
                      setErrorText(null);
                    }}
                    title={rune.summary}
                    className={`flex items-center gap-2 p-2 rounded-xl border text-left cursor-pointer ${
                      selected
                        ? 'bg-[#E6B34B]/15 border-[#E6B34B] text-white'
                        : 'bg-[#0E1624] border-white/[0.06] text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <RuneIcon
                      name={rune.name}
                      accent={rune.accent}
                      image={rune.image}
                      isKeystone
                    />
                    <span className="text-[11px] font-medium leading-tight">
                      {rune.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prévia da descrição da runa inspecionada */}
          {inspectedRune && (
            <div className="rounded-xl bg-[#0B111C] border border-white/15 p-3 flex items-start gap-3">
              <RuneIcon
                name={inspectedRune.name}
                accent={inspectedRune.accent}
                image={inspectedRune.image}
                isKeystone={inspectedRune.tree === 'Chave'}
              />
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="text-xs font-bold text-white">
                  {inspectedRune.name}{' '}
                  <span className="text-[10px] font-normal text-slate-400">
                    · {getRuneTreeLabel(inspectedRune.tree, lang)}
                  </span>
                </div>
                <p className="text-[11px] text-slate-200 leading-snug">
                  {inspectedRune.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInspectedRune(null)}
                aria-label={t.closeLabel}
                className="p-1 text-slate-400 hover:text-white cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* 4 Minor Runes */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-semibold text-slate-200 block">
                  {t.commFormMinorRunesLabel} * ({runes.length}/4)
                </span>
                <span className="text-[11px] text-slate-400">
                  {t.commFormMinorRunesHint}
                </span>
              </div>
              {runes.length > 0 && (
                <button
                  type="button"
                  onClick={() => setRunes([])}
                  className="text-[11px] text-slate-400 hover:text-[#E6B34B] cursor-pointer"
                >
                  {t.commClearSelection}
                </button>
              )}
            </div>

            {/* Busca rápida de runas menores */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={runeSearch}
                onChange={(e) => setRuneSearch(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? `Search ${MINOR_RUNES_LIST.length} runes (e.g. Triumph, Bone Plating, Nimbus)...`
                    : `Buscar entre ${MINOR_RUNES_LIST.length} runas (ex.: Triunfo, Osso Revestido, Nimbus)...`
                }
                className="w-full h-10 pl-9 pr-8 rounded-xl bg-[#0E1624] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:border-[#E6B34B] outline-none"
              />
              {runeSearch && (
                <button
                  type="button"
                  onClick={() => setRuneSearch('')}
                  aria-label={t.heroClearSearch}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 max-h-56 overflow-y-auto pr-1">
              {filteredMinorRunes.map((rune) => {
                const picked = runes.includes(rune.id);
                const full = runes.length >= 4 && !picked;
                return (
                  <div
                    key={rune.id}
                    className={`flex items-center gap-2 p-2 rounded-xl border transition-colors ${
                      picked
                        ? 'bg-[#E6B34B]/15 border-[#E6B34B] text-white'
                        : full
                        ? 'bg-[#0E1624]/40 border-white/[0.04] text-slate-500 opacity-60'
                        : 'bg-[#0E1624] border-white/[0.06] text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <button
                      type="button"
                      disabled={full}
                      onClick={() => handleToggleMinorRune(rune.id)}
                      className={`flex items-center gap-2 min-w-0 flex-1 text-left ${
                        full ? 'cursor-not-allowed' : 'cursor-pointer'
                      }`}
                    >
                      <RuneIcon
                        name={rune.name}
                        accent={rune.accent}
                        image={rune.image}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-medium truncate">
                          {rune.name}
                        </div>
                        <div className="text-[10px] text-slate-400 flex items-center gap-1">
                          {picked && <Check className="w-3 h-3 text-[#E6B34B]" />}
                          <span>{getRuneTreeLabel(rune.tree, lang)}</span>
                        </div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectedRune(rune)}
                      aria-label={rune.name}
                      className="p-1 rounded-lg text-slate-400 hover:text-[#E6B34B] hover:bg-white/[0.06] cursor-pointer shrink-0"
                    >
                      <Info className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Notes */}
          <label className="block space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-200">
                {t.commFormNotesLabel}
              </span>
              <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                {notes.length}/{BUILD_CONSTRAINTS.NOTES_MAX}
              </span>
            </div>
            <textarea
              value={notes}
              maxLength={BUILD_CONSTRAINTS.NOTES_MAX}
              onChange={(e) => {
                setNotes(e.target.value);
                setErrorText(null);
              }}
              rows={3}
              placeholder={t.commFormNotesPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0E1624] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:border-[#E6B34B] outline-none resize-none"
            />
          </label>

          {errorText && (
            <div
              role="alert"
              className="rounded-xl bg-[#FB7185]/12 border border-[#FB7185]/40 px-4 py-2.5 text-xs font-medium text-[#FB7185]"
            >
              {errorText}
            </div>
          )}

          {/* Footer actions */}
          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 pt-2 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="px-4 py-2.5 rounded-xl bg-[#182336] border border-white/10 text-sm font-medium text-slate-200 hover:text-white cursor-pointer"
            >
              {t.commCancel}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-[#E6B34B] text-[#0B111C] text-sm font-semibold hover:bg-[#F0C466] transition-colors disabled:opacity-60 cursor-pointer"
            >
              {saving
                ? t.commFormSaving
                : editingBuild
                ? t.commFormSubmitEdit
                : t.commFormSubmitCreate}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
