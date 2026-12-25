import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Heart,
  LogIn,
  LogOut,
  Pencil,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserCircle2,
  X,
} from 'lucide-react';
import { CHAMPION_BY_ID } from '../data/champions';
import { ITEMS, RUNES } from '../data/itemsAndRunes';
import { ChampionGuide, ItemInfo, RuneInfo } from '../data/types';
import { useAppSettings } from '../contexts/AppSettingsContext';
import { useAuth } from '../contexts/AuthContext';
import {
  COMMUNITY_MODES,
  COMMUNITY_MODE_LABELS,
  CommunityBuild,
  CommunityBuildDraft,
  CommunityMode,
  createCommunityBuild,
  deleteCommunityBuild,
  deriveSafeDefaultNickname,
  fetchCommunityBuilds,
  fetchUserLikedBuildIds,
  formatDaysAgo,
  isQuotaError,
  matchesCommunityBuildQuery,
  toggleBuildLike,
  updateCommunityBuild,
} from '../lib/communityBuilds';
import { ChampionArtwork, ItemIcon, RuneIcon, TierMark } from './IllustratedArt';
import { CommunityBuildFormModal } from './CommunityBuildFormModal';
import { RankEmblem, getRankLabel } from './RankBadge';
import { ItemRuneDetailModal } from './ItemRuneDetailModal';

const PAGE_STEP = 12;

interface CommunityBuildsViewProps {
  onSelectChampion: (champion: ChampionGuide) => void;
  initialSearchQuery?: string;
  cachedBuilds?: CommunityBuild[] | null;
  onBuildsChange?: (builds: CommunityBuild[]) => void;
}

export function CommunityBuildsView({
  onSelectChampion,
  initialSearchQuery = '',
  cachedBuilds = null,
  onBuildsChange,
}: CommunityBuildsViewProps) {
  const { lang, t } = useAppSettings();
  const {
    user,
    authReady,
    authLoading,
    authError,
    signInWithGoogle,
    signOutUser,
  } = useAuth();

  const [builds, setBuilds] = useState<CommunityBuild[]>(cachedBuilds ?? []);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(cachedBuilds === null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [modeFilter, setModeFilter] = useState<'todos' | CommunityMode>('todos');
  const [sortBy, setSortBy] = useState<'recent' | 'likes'>('recent');
  const [onlyMine, setOnlyMine] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_STEP);

  useEffect(() => {
    setSearchQuery(initialSearchQuery);
    setVisibleCount(PAGE_STEP);
  }, [initialSearchQuery]);

  const updateBuildsState = useCallback(
    (updater: CommunityBuild[] | ((prev: CommunityBuild[]) => CommunityBuild[])) => {
      setBuilds((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        onBuildsChange?.(next);
        return next;
      });
    },
    [onBuildsChange]
  );

  const [formOpen, setFormOpen] = useState(false);
  const [editingBuild, setEditingBuild] = useState<CommunityBuild | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [likingId, setLikingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [inspectedItem, setInspectedItem] = useState<ItemInfo | null>(null);
  const [inspectedRune, setInspectedRune] = useState<RuneInfo | null>(null);

  const loadBuilds = useCallback(
    async (reuseCache = false) => {
      setLoadError(null);
      if (reuseCache && cachedBuilds !== null) {
        setBuilds(cachedBuilds);
        setLoading(false);
        if (user && cachedBuilds.length > 0) {
          try {
            const liked = await fetchUserLikedBuildIds(
              cachedBuilds.map((b) => b.id),
              user.uid
            );
            setLikedIds(liked);
          } catch {
            // não bloqueia a exibição da lista caso checagem de curtidas falhe
          }
        } else {
          setLikedIds(new Set());
        }
        return;
      }

      setLoading(true);
      try {
        const list = await fetchCommunityBuilds();
        updateBuildsState(list);
        if (user && list.length > 0) {
          try {
            const liked = await fetchUserLikedBuildIds(
              list.map((b) => b.id),
              user.uid
            );
            setLikedIds(liked);
          } catch {
            // não bloqueia a exibição da lista caso checagem de curtidas falhe
          }
        } else {
          setLikedIds(new Set());
        }
      } catch (err) {
        setLoadError(isQuotaError(err) ? t.commQuotaError : t.commLoadError);
      } finally {
        setLoading(false);
      }
    },
    [user, cachedBuilds, updateBuildsState, t.commQuotaError, t.commLoadError]
  );

  useEffect(() => {
    if (!authReady) return;
    void loadBuilds(cachedBuilds !== null);
  }, [authReady, user?.uid]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!user && onlyMine) setOnlyMine(false);
  }, [user, onlyMine]);

  const filteredBuilds = useMemo(() => {
    return builds
      .filter((b) => {
        if (onlyMine && (!user || b.authorId !== user.uid)) return false;
        if (modeFilter !== 'todos' && b.mode !== modeFilter) return false;
        return matchesCommunityBuildQuery(b, searchQuery);
      })
      .sort((a, b) =>
        sortBy === 'likes'
          ? b.likesCount - a.likesCount || b.createdAtMs - a.createdAtMs
          : b.createdAtMs - a.createdAtMs
      );
  }, [builds, onlyMine, user, modeFilter, searchQuery, sortBy]);

  const visibleBuilds = filteredBuilds.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredBuilds.length - visibleBuilds.length);

  const handleOpenCreate = () => {
    setActionError(null);
    setEditingBuild(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (build: CommunityBuild) => {
    setActionError(null);
    setEditingBuild(build);
    setFormOpen(true);
  };

  const handleSaveBuild = async (draft: CommunityBuildDraft) => {
    if (!user) return;
    setActionError(null);
    if (editingBuild) {
      await updateCommunityBuild(editingBuild.id, draft);
      updateBuildsState((prev) =>
        prev.map((b) =>
          b.id === editingBuild.id
            ? {
                ...b,
                authorName: draft.authorName.trim(),
                championId: draft.championId,
                mode: draft.mode,
                title: draft.title.trim(),
                coreItems: [
                  draft.coreItems[0],
                  draft.coreItems[1],
                  draft.coreItems[2],
                  draft.coreItems[3],
                  draft.coreItems[4],
                  draft.coreItems[5],
                ],
                keystone: draft.keystone,
                runes: [
                  draft.runes[0],
                  draft.runes[1],
                  draft.runes[2],
                  draft.runes[3],
                ],
                notes: draft.notes.trim(),
                rank: draft.rank,
                patch: draft.patch,
                situationalItems: [...draft.situationalItems],
                goodMatchups: [...draft.goodMatchups],
                badMatchups: [...draft.badMatchups],
                updatedAtMs: Date.now(),
              }
            : b
        )
      );
    } else {
      const created = await createCommunityBuild(user.uid, draft);
      updateBuildsState((prev) => [created, ...prev]);
    }
  };

  const handleDeleteBuild = async (buildId: string) => {
    setDeletingId(buildId);
    setActionError(null);
    try {
      await deleteCommunityBuild(buildId);
      updateBuildsState((prev) => prev.filter((b) => b.id !== buildId));
      setConfirmDeleteId(null);
    } catch (err) {
      setActionError(isQuotaError(err) ? t.commQuotaError : t.commFormSaveError);
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleLike = async (buildId: string) => {
    if (!user) {
      void signInWithGoogle();
      return;
    }
    if (likingId) return;
    setLikingId(buildId);
    setActionError(null);
    try {
      const result = await toggleBuildLike(buildId, user.uid);
      setLikedIds((prev) => {
        const next = new Set(prev);
        if (result.liked) next.add(buildId);
        else next.delete(buildId);
        return next;
      });
      updateBuildsState((prev) =>
        prev.map((b) =>
          b.id === buildId
            ? { ...b, likesCount: Math.max(0, b.likesCount + result.delta) }
            : b
        )
      );
    } catch (err) {
      setActionError(isQuotaError(err) ? t.commQuotaError : t.commLoadError);
    } finally {
      setLikingId(null);
    }
  };

  const formatDate = (ms: number) => {
    try {
      return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'pt-BR', {
        day: '2-digit',
        month: 'short',
      }).format(new Date(ms));
    } catch {
      return '';
    }
  };

  const safeDisplayName = user
    ? deriveSafeDefaultNickname(user.displayName) || 'Invocador'
    : '';

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <div className="text-xs font-mono text-[#E6B34B] mb-2">
            {t.commEyebrow}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-2">
            {t.commTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {t.commSubtitle}
          </p>
        </div>

        {/* Auth / Post bar */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {!user ? (
            <button
              onClick={() => void signInWithGoogle()}
              disabled={authLoading || !authReady}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#E6B34B] text-[#0B111C] text-sm font-semibold hover:bg-[#F0C466] transition-colors min-h-[44px] disabled:opacity-60 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              {t.commSignInBtn}
            </button>
          ) : (
            <>
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#121B2B] border border-white/10 min-h-[44px]">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                ) : (
                  <UserCircle2 className="w-5 h-5 text-[#E6B34B]" />
                )}
                <div className="text-xs leading-tight">
                  <div className="text-slate-400 text-[10px]">
                    {t.commSignedInAs}
                  </div>
                  <div className="text-white font-semibold max-w-[120px] truncate">
                    {safeDisplayName}
                  </div>
                </div>
              </div>

              <button
                onClick={handleOpenCreate}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E6B34B] text-[#0B111C] text-sm font-semibold hover:bg-[#F0C466] transition-colors min-h-[44px] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                {t.commNewBuildBtn}
              </button>

              <button
                onClick={() => void signOutUser()}
                disabled={authLoading}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#121B2B] border border-white/10 text-xs font-medium text-slate-300 hover:text-white hover:border-white/25 transition-colors min-h-[44px] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                {t.commSignOutBtn}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Subtle hint for login or privacy */}
      <p className="text-xs text-slate-400">
        {user ? t.commEmailPrivateHint : t.commSignInToPostHint}
      </p>

      {(authError || actionError) && (
        <div
          role="alert"
          className="rounded-xl bg-[#FB7185]/12 border border-[#FB7185]/40 px-4 py-3 text-xs font-medium text-[#FB7185] space-y-1"
        >
          {authError ? (() => {
            const host = typeof window !== 'undefined' ? window.location.hostname : '';
            if (authError === 'auth/unauthorized-domain') {
              return (
                <>
                  <div>
                    {lang === 'en'
                      ? `This domain (${host}) is not authorized for Google Sign-In yet.`
                      : `O domínio (${host}) ainda não está autorizado para login com Google no Firebase.`}
                  </div>
                  <div className="opacity-90 font-normal">
                    {lang === 'en'
                      ? 'Add it in Firebase Console → Authentication → Settings → Authorized domains.'
                      : 'Adicione-o em Firebase Console → Authentication → Settings → Authorized domains.'}
                  </div>
                </>
              );
            }
            if (authError === 'auth/popup-blocked') {
              return (
                <div>
                  {lang === 'en'
                    ? 'The sign-in popup was blocked by your browser. Allow popups for this site and try again.'
                    : 'A janela de login foi bloqueada pelo navegador. Permita pop-ups para este site e tente novamente.'}
                </div>
              );
            }
            if (authError === 'auth/operation-not-allowed') {
              return (
                <div>
                  {lang === 'en'
                    ? 'Google Sign-In is disabled in the Firebase project.'
                    : 'O login com Google não está ativado no projeto Firebase.'}
                </div>
              );
            }
            if (authError === 'auth/network-request-failed') {
              return (
                <div>
                  {lang === 'en'
                    ? 'Connection error while signing in. Check your internet and try again.'
                    : 'Erro de conexão ao tentar entrar. Verifique sua internet e tente novamente.'}
                </div>
              );
            }
            return (
              <div>
                {t.commAuthError} ({authError})
              </div>
            );
          })() : actionError}
        </div>
      )}

      {/* Search & Filters */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_STEP);
              }}
              placeholder={t.commSearchPlaceholder}
              className="w-full h-11 pl-10 pr-10 rounded-xl bg-[#121B2B] border border-white/10 text-sm text-white placeholder:text-slate-400 focus:border-[#E6B34B] outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                aria-label={t.heroClearSearch}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#121B2B] border border-white/[0.08]">
              <button
                onClick={() => setSortBy('recent')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer min-h-[34px] ${
                  sortBy === 'recent'
                    ? 'bg-[#182336] text-[#E6B34B]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {t.commSortRecent}
              </button>
              <button
                onClick={() => setSortBy('likes')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer min-h-[34px] ${
                  sortBy === 'likes'
                    ? 'bg-[#182336] text-[#E6B34B]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {t.commSortLikes}
              </button>
            </div>

            {user && (
              <button
                onClick={() => setOnlyMine((prev) => !prev)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold border whitespace-nowrap min-h-[42px] cursor-pointer ${
                  onlyMine
                    ? 'bg-[#E6B34B] text-[#0B111C] border-[#E6B34B]'
                    : 'bg-[#121B2B] text-slate-300 border-white/10 hover:text-white'
                }`}
              >
                {t.commMyBuildsOnly}
              </button>
            )}
          </div>
        </div>

        {/* Mode chips */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => {
              setModeFilter('todos');
              setVisibleCount(PAGE_STEP);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
              modeFilter === 'todos'
                ? 'bg-[#E6B34B] text-[#0B111C] font-semibold'
                : 'bg-[#121B2B] text-slate-300 border border-white/[0.08] hover:text-white'
            }`}
          >
            {t.commModeAll}
          </button>
          {COMMUNITY_MODES.map((m) => {
            const active = modeFilter === m;
            return (
              <button
                key={m}
                onClick={() => {
                  setModeFilter(m);
                  setVisibleCount(PAGE_STEP);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                  active
                    ? 'bg-[#E6B34B] text-[#0B111C] font-semibold'
                    : 'bg-[#121B2B] text-slate-300 border border-white/[0.08] hover:text-white'
                }`}
              >
                {m === 'normal'
                  ? t.commModeNormal
                  : lang === 'en'
                  ? COMMUNITY_MODE_LABELS[m].en
                  : COMMUNITY_MODE_LABELS[m].pt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      {!loading && !loadError && (
        <div className="text-xs text-slate-400">
          {t.commShowingCount(filteredBuilds.length)}
        </div>
      )}

      {/* List / Loading / Error / Empty */}
      {loading ? (
        <div className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-10 text-center text-sm text-slate-300">
          {t.commLoading}
        </div>
      ) : loadError ? (
        <div className="rounded-2xl bg-[#121B2B] border border-[#FB7185]/35 p-10 text-center space-y-3">
          <p className="text-sm text-[#FB7185] font-medium">{loadError}</p>
          <button
            onClick={() => void loadBuilds()}
            className="px-4 py-2 rounded-xl bg-[#E6B34B] text-[#0B111C] text-xs font-semibold hover:bg-[#F0C466] cursor-pointer"
          >
            {t.commRetryBtn}
          </button>
        </div>
      ) : filteredBuilds.length === 0 ? (
        <div className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-10 sm:p-12 text-center space-y-3">
          <p className="text-base font-semibold text-white">
            {builds.length === 0 ? t.commEmptyTitle : t.commEmptyFilteredTitle}
          </p>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            {builds.length === 0 ? t.commEmptyDesc : t.commEmptyFilteredDesc}
          </p>
          {builds.length === 0 && (
            <div className="pt-2">
              {user ? (
                <button
                  onClick={handleOpenCreate}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#E6B34B] text-[#0B111C] text-sm font-semibold hover:bg-[#F0C466] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  {t.commNewBuildBtn}
                </button>
              ) : (
                <button
                  onClick={() => void signInWithGoogle()}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#E6B34B] text-[#0B111C] text-sm font-semibold hover:bg-[#F0C466] cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  {t.commSignInBtn}
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {visibleBuilds.map((build) => {
              const champ = CHAMPION_BY_ID[build.championId];
              const coreItems = build.coreItems
                .map((id) => ITEMS[id])
                .filter(Boolean);
              const keystoneRune = RUNES[build.keystone];
              const minorRunes = build.runes
                .map((id) => RUNES[id])
                .filter(Boolean);
              const isOwner = Boolean(user && user.uid === build.authorId);
              const isLiked = likedIds.has(build.id);

              return (
                <article
                  key={build.id}
                  className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-4 sm:p-5 flex flex-col gap-4"
                >
                  {/* Top row: Champ + Title + Like */}
                  <div className="flex items-start gap-3.5">
                    {champ && (
                      <button
                        onClick={() => onSelectChampion(champ)}
                        className="w-16 h-16 shrink-0 cursor-pointer"
                        title={t.commViewChampion}
                      >
                        <ChampionArtwork
                          champion={champ}
                          className="w-full h-full border border-white/10"
                          rounded="rounded-xl"
                        />
                      </button>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[11px] font-semibold text-[#E6B34B]">
                          {lang === 'en'
                            ? COMMUNITY_MODE_LABELS[build.mode].en
                            : COMMUNITY_MODE_LABELS[build.mode].pt}
                        </span>
                        {champ && (
                          <>
                            <span className="text-slate-600">·</span>
                            <span className="text-xs text-slate-300 font-medium">
                              {champ.name}
                            </span>
                            <TierMark tier={champ.tier} size="sm" />
                          </>
                        )}
                      </div>

                      <h2 className="font-display text-lg font-bold text-white leading-snug break-words">
                        {build.title}
                      </h2>

                      <div className="text-[11px] text-slate-400 mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span>{t.commByAuthor(build.authorName)}</span>
                        {build.rank && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[#0E1624] border border-white/[0.08] text-slate-200 font-medium">
                            <RankEmblem rank={build.rank} size="xs" />
                            <span>{getRankLabel(build.rank, lang)}</span>
                          </span>
                        )}
                        {build.patch && (
                          <span className="px-1.5 py-0.5 rounded-md bg-[#0E1624] border border-white/[0.08] font-mono text-[10px] text-[#E6B34B]">
                            Patch {build.patch}
                          </span>
                        )}
                        <span
                          className="inline-flex items-center gap-1 text-slate-400"
                          title={formatDate(build.createdAtMs)}
                        >
                          <Clock className="w-3 h-3" />
                          <span>{formatDaysAgo(build.createdAtMs, lang)}</span>
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => void handleToggleLike(build.id)}
                      disabled={likingId === build.id}
                      aria-label={
                        !user
                          ? t.commSignInToLike
                          : isLiked
                          ? t.commUnlikeAria
                          : t.commLikeAria
                      }
                      title={
                        !user
                          ? t.commSignInToLike
                          : isLiked
                          ? t.commUnlikeAria
                          : t.commLikeAria
                      }
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-mono font-semibold shrink-0 min-h-[40px] transition-colors cursor-pointer ${
                        isLiked
                          ? 'bg-[#FB7185]/15 border-[#FB7185]/50 text-[#FB7185]'
                          : 'bg-[#0E1624] border-white/10 text-slate-300 hover:border-[#FB7185]/40 hover:text-white'
                      }`}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${isLiked ? 'fill-[#FB7185]' : ''}`}
                      />
                      <span className="tabular-nums">{build.likesCount}</span>
                    </button>
                  </div>

                  {/* 6 Items in order (including boots) — clickable for description */}
                  <div className="space-y-3 pt-3 border-t border-white/[0.06]">
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {coreItems.map((item, idx) => (
                        <button
                          key={`${item.id}-${idx}`}
                          type="button"
                          onClick={() => {
                            setInspectedRune(null);
                            setInspectedItem(item);
                          }}
                          title={`${idx + 1}. ${item.name} — ${item.summary}`}
                          className="flex flex-col items-center text-center gap-1 p-1.5 rounded-xl bg-[#0E1624] border border-white/[0.06] hover:border-[#E6B34B]/50 transition-colors cursor-pointer"
                        >
                          <div className="relative">
                            <ItemIcon item={item} size="sm" />
                            <span className="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-[#0B111C] border border-[#E6B34B]/65 text-[9px] font-mono font-bold text-[#E6B34B] flex items-center justify-center">
                              {idx + 1}
                            </span>
                          </div>
                          <span className="text-[10px] leading-tight text-slate-300 line-clamp-2 w-full">
                            {item.name}
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* Runes row — clickable for description */}
                    <div className="flex flex-wrap items-center gap-2">
                      {keystoneRune && (
                        <button
                          type="button"
                          onClick={() => {
                            setInspectedItem(null);
                            setInspectedRune(keystoneRune);
                          }}
                          className="inline-flex items-center gap-1.5 pr-2.5 py-0.5 rounded-lg bg-[#0E1624] border border-white/[0.08] hover:border-[#E6B34B]/50 transition-colors cursor-pointer"
                          title={`${keystoneRune.name} — ${keystoneRune.summary}`}
                        >
                          <RuneIcon
                            name={keystoneRune.name}
                            accent={keystoneRune.accent}
                            image={keystoneRune.image}
                            isKeystone
                          />
                          <span className="text-[11px] font-medium text-slate-200">
                            {keystoneRune.name}
                          </span>
                        </button>
                      )}
                      {minorRunes.map((rune, idx) => (
                        <button
                          key={`${rune.id}-${idx}`}
                          type="button"
                          onClick={() => {
                            setInspectedItem(null);
                            setInspectedRune(rune);
                          }}
                          title={`${rune.name} — ${rune.summary}`}
                          className="rounded-full hover:ring-2 hover:ring-[#E6B34B]/50 transition-all cursor-pointer"
                        >
                          <RuneIcon
                            name={rune.name}
                            accent={rune.accent}
                            image={rune.image}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Itens situacionais (clicáveis) */}
                  {build.situationalItems.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/[0.06]">
                      <span className="text-[11px] font-medium text-[#34D399] shrink-0">
                        {t.commCardSituational}
                      </span>
                      {build.situationalItems.map((itemId, idx) => {
                        const item = ITEMS[itemId];
                        if (!item) return null;
                        return (
                          <button
                            key={`${item.id}-${idx}`}
                            type="button"
                            onClick={() => {
                              setInspectedRune(null);
                              setInspectedItem(item);
                            }}
                            title={`${item.name} — ${item.summary}`}
                            className="inline-flex items-center gap-1.5 pr-2 py-0.5 pl-0.5 rounded-lg bg-[#0E1624] border border-[#34D399]/25 hover:border-[#34D399]/70 transition-colors cursor-pointer"
                          >
                            <ItemIcon item={item} size="sm" />
                            <span className="text-[10px] text-slate-200 max-w-[96px] truncate">
                              {item.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Matchups boas e ruins */}
                  {(build.goodMatchups.length > 0 || build.badMatchups.length > 0) && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-white/[0.06]">
                      {build.goodMatchups.length > 0 && (
                        <div className="space-y-1.5">
                          <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#34D399]">
                            <ShieldCheck className="w-3 h-3" />
                            {t.commCardGoodVs}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {build.goodMatchups.map((id) => {
                              const mc = CHAMPION_BY_ID[id];
                              if (!mc) return null;
                              return (
                                <button
                                  key={id}
                                  type="button"
                                  onClick={() => onSelectChampion(mc)}
                                  title={mc.name}
                                  className="inline-flex items-center gap-1 pr-2 py-0.5 pl-0.5 rounded-lg bg-[#0E1624] border border-[#34D399]/30 hover:border-[#34D399] text-[10px] text-slate-200 cursor-pointer"
                                >
                                  <ChampionArtwork champion={mc} className="w-5 h-5" rounded="rounded-md" />
                                  <span className="truncate max-w-[68px]">{mc.name}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                      {build.badMatchups.length > 0 && (
                        <div className="space-y-1.5">
                          <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#FB7185]">
                            <ShieldAlert className="w-3 h-3" />
                            {t.commCardBadVs}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {build.badMatchups.map((id) => {
                              const mc = CHAMPION_BY_ID[id];
                              if (!mc) return null;
                              return (
                                <button
                                  key={id}
                                  type="button"
                                  onClick={() => onSelectChampion(mc)}
                                  title={mc.name}
                                  className="inline-flex items-center gap-1 pr-2 py-0.5 pl-0.5 rounded-lg bg-[#0E1624] border border-[#FB7185]/30 hover:border-[#FB7185] text-[10px] text-slate-200 cursor-pointer"
                                >
                                  <ChampionArtwork champion={mc} className="w-5 h-5" rounded="rounded-md" />
                                  <span className="truncate max-w-[68px]">{mc.name}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Optional notes */}
                  {build.notes && (
                    <p className="text-xs text-slate-300 leading-relaxed bg-[#0E1624] border border-white/[0.06] rounded-xl px-3 py-2.5 break-words">
                      {build.notes}
                    </p>
                  )}

                  {/* Footer actions */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/[0.06] mt-auto">
                    {champ ? (
                      <button
                        onClick={() => onSelectChampion(champ)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#E6B34B] hover:underline cursor-pointer"
                      >
                        {t.commViewChampion}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <span />
                    )}

                    {isOwner && (
                      <div className="flex items-center gap-2">
                        {confirmDeleteId === build.id ? (
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] text-[#FB7185]">
                              {t.commDeleteConfirm}
                            </span>
                            <button
                              onClick={() => void handleDeleteBuild(build.id)}
                              disabled={deletingId === build.id}
                              className="px-2.5 py-1 rounded-lg bg-[#FB7185] text-[#0B111C] text-[11px] font-semibold cursor-pointer disabled:opacity-60"
                            >
                              {t.commDeleteYes}
                            </button>
                            <button
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1 rounded-lg bg-[#182336] text-slate-300 text-[11px] cursor-pointer"
                            >
                              {t.commCancel}
                            </button>
                          </div>
                        ) : (
                          <>
                            <button
                              onClick={() => handleOpenEdit(build)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0E1624] border border-white/10 text-xs text-slate-200 hover:border-[#E6B34B]/50 cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              {t.commEditBtn}
                            </button>
                            <button
                              onClick={() => setConfirmDeleteId(build.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0E1624] border border-white/10 text-xs text-[#FB7185] hover:border-[#FB7185]/50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              {t.commDeleteBtn}
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {remainingCount > 0 && (
            <div className="text-center pt-2">
              <button
                onClick={() => setVisibleCount((prev) => prev + PAGE_STEP)}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#121B2B] border border-white/10 text-sm font-medium text-slate-200 hover:border-[#E6B34B]/50 hover:text-white transition-colors min-h-[44px] cursor-pointer"
              >
                {t.commShowMoreBtn(remainingCount)}
              </button>
            </div>
          )}
        </>
      )}

      {/* Modal */}
      <CommunityBuildFormModal
        open={formOpen}
        editingBuild={editingBuild}
        defaultDisplayName={user?.displayName}
        onClose={() => {
          setFormOpen(false);
          setEditingBuild(null);
        }}
        onSubmit={handleSaveBuild}
      />

      {/* Modal de descrição de item/runa */}
      <ItemRuneDetailModal
        item={inspectedItem}
        rune={inspectedRune}
        onClose={() => {
          setInspectedItem(null);
          setInspectedRune(null);
        }}
      />
    </section>
  );
}
