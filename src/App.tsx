import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Bug,
  Check,
  Gamepad2,
  Globe,
  Heart,
  Moon,
  Search,
  Share2,
  ShieldAlert,
  Sun,
  Swords,
  Trophy,
  Users,
  X,
  ArrowRight,
  ScrollText,
} from 'lucide-react';
import { CHAMPIONS, CHAMPION_BY_ID } from './data/champions';
import { ITEMS, RUNES } from './data/itemsAndRunes';
import { ChampionGuide, ItemInfo, Lane, RuneInfo, Tier } from './data/types';
import { useAppSettings } from './contexts/AppSettingsContext';
import { getDifficultyLabel, getLaneLabel } from './i18n/translations';
import {
  ChampionArtwork,
  ItemIcon,
  LaneIcon,
  RuneIcon,
  TierMark,
} from './components/IllustratedArt';
import { ChampionDetailView } from './components/ChampionDetailView';
import { TierListView } from './components/TierListView';
import { CounterPickerView } from './components/CounterPickerView';
import { ItemsCatalogView } from './components/ItemsCatalogView';
import { PatchNotesView } from './components/PatchNotesView';
import { GameModesView } from './components/GameModesView';
import { CommunityBuildsView } from './components/CommunityBuildsView';
import { FirestoreErrorBoundary } from './components/FirestoreErrorBoundary';
import { MiniGuideView } from './components/MiniGuideView';
import { InstallAppStrip } from './components/InstallAppBanner';
import { AffiliateAccessoriesSection } from './components/AffiliateAccessoriesSection';
import { AdSlot } from './components/AdSlot';
import { PrivacyPolicyModal, CookieConsent } from './components/PrivacyPolicyModal';
import { ContactBugModal } from './components/ContactBugModal';
import { ItemRuneDetailModal } from './components/ItemRuneDetailModal';
import { RankEmblem, getRankLabel } from './components/RankBadge';
import {
  COMMUNITY_MODE_LABELS,
  CommunityBuild,
  fetchCommunityBuilds,
  formatDaysAgo,
  matchesCommunityBuildQuery,
} from './lib/communityBuilds';
import { usePWAInstall } from './hooks/usePWAInstall';

type AppPage =
  | 'campeoes'
  | 'tierlist'
  | 'counters'
  | 'itens'
  | 'modos'
  | 'patches'
  | 'comunidade';

const FAVORITES_KEY = 'riftguia_favoritos_v1';
const COOKIE_CONSENT_KEY = 'riftguia_cookies_v2';
const LANE_OPTIONS: ('todas' | Lane)[] = [
  'todas',
  'barao',
  'selva',
  'meio',
  'dragao',
  'suporte',
];
const TIER_OPTIONS: ('todos' | Tier)[] = ['todos', 'S+', 'S', 'A', 'B'];

export default function App() {
  const { theme, toggleTheme, lang, toggleLang, t } = useAppSettings();
  const [page, setPage] = useState<AppPage>('campeoes');
  const [selectedChampion, setSelectedChampion] = useState<ChampionGuide | null>(null);
  const [miniGuideChampion, setMiniGuideChampion] = useState<ChampionGuide | null>(null);
  const [heroImgError, setHeroImgError] = useState(false);
  const { isOnline } = usePWAInstall();

  const [query, setQuery] = useState('');
  const [laneFilter, setLaneFilter] = useState<'todas' | Lane>('todas');
  const [tierFilter, setTierFilter] = useState<'todos' | Tier>('todos');
  const [sortBy, setSortBy] = useState<'meta' | 'nome'>('meta');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [showAllChampions, setShowAllChampions] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [communityBuilds, setCommunityBuilds] = useState<CommunityBuild[] | null>(null);
  const [communityLoading, setCommunityLoading] = useState(false);
  const [communityAttempted, setCommunityAttempted] = useState(false);
  const [communitySearchSeed, setCommunitySearchSeed] = useState('');
  const [inspectedCommItem, setInspectedCommItem] = useState<ItemInfo | null>(null);
  const [inspectedCommRune, setInspectedCommRune] = useState<RuneInfo | null>(null);
  const [cookieConsent, setCookieConsent] = useState<CookieConsent>(() => {
    try {
      const saved = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (saved === 'accepted' || saved === 'essential') return saved;
    } catch {
      // ignora erro de armazenamento local
    }
    return 'unset';
  });

  const updateCookieConsent = (next: CookieConsent) => {
    setCookieConsent(next);
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, next);
    } catch {
      // ignora erro de armazenamento local
    }
  };

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignora erro de armazenamento local
    }
    return ['garen'];
  });

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // ignora erro de armazenamento local
    }
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleShareSite = async () => {
    const shareUrl = window.location.origin;
    const shareData = {
      title: 'RiftGuia — Wild Rift',
      text:
        lang === 'en'
          ? 'Check out RiftGuia: Wild Rift builds, runes, counters, game modes, and community builds!'
          : 'Confira o RiftGuia: builds, runas, counters, modos de jogo e comunidade de Wild Rift!',
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 2400);
    } catch {
      // ignora erro de clipboard restrito
    }
  };

  const openChampion = (champ: ChampionGuide) => {
    setSelectedChampion(champ);
  };

  const navigate = (target: AppPage) => {
    setSelectedChampion(null);
    setPage(target);
    if (target !== 'campeoes') {
      setOnlyFavorites(false);
    }
    if (target !== 'comunidade') {
      setCommunitySearchSeed('');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCommunityBuildsWithQuery = (searchText: string) => {
    setSelectedChampion(null);
    setOnlyFavorites(false);
    setCommunitySearchSeed(searchText);
    setPage('comunidade');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Lazy load public community builds once when searching or viewing a champion guide
  useEffect(() => {
    const shouldFetch = Boolean(query.trim()) || Boolean(selectedChampion);
    if (!shouldFetch || communityAttempted || communityLoading) return;
    let cancelled = false;
    setCommunityAttempted(true);
    setCommunityLoading(true);
    fetchCommunityBuilds()
      .then((list) => {
        if (!cancelled) setCommunityBuilds(list);
      })
      .catch(() => {
        // Silencioso na busca geral para não interromper o guia offline/local
      })
      .finally(() => {
        if (!cancelled) setCommunityLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [query, selectedChampion, communityAttempted, communityLoading]);

  const openFavoritesView = () => {
    setSelectedChampion(null);
    setPage('campeoes');
    setLaneFilter('todas');
    setTierFilter('todos');
    setQuery('');
    setOnlyFavorites((prev) => (page === 'campeoes' && !selectedChampion ? !prev : true));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredChampions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHAMPIONS.filter((champ) => {
      if (onlyFavorites && !favorites.includes(champ.id)) return false;
      if (
        laneFilter !== 'todas' &&
        champ.lane !== laneFilter &&
        champ.secondaryLane !== laneFilter
      ) {
        return false;
      }
      if (tierFilter !== 'todos' && champ.tier !== tierFilter) return false;
      if (
        q &&
        !champ.name.toLowerCase().includes(q) &&
        !champ.roleClass.toLowerCase().includes(q) &&
        !getLaneLabel(champ.lane, 'pt').label.toLowerCase().includes(q) &&
        !getLaneLabel(champ.lane, 'en').label.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    }).sort((a, b) =>
      sortBy === 'nome'
        ? a.name.localeCompare(b.name, lang === 'en' ? 'en' : 'pt-BR')
        : b.pickRate - a.pickRate
    );
  }, [query, laneFilter, tierFilter, sortBy, onlyFavorites, favorites, lang]);

  const MAIN_CHAMPIONS_LIMIT = 12;
  const isSearchingChampions = Boolean(query.trim());
  const isCappedHome =
    !isSearchingChampions &&
    !onlyFavorites &&
    !showAllChampions &&
    filteredChampions.length > MAIN_CHAMPIONS_LIMIT;

  const visibleChampions = useMemo(() => {
    if (!isCappedHome) return filteredChampions;
    const favs = filteredChampions.filter((c) => favorites.includes(c.id));
    const others = filteredChampions.filter((c) => !favorites.includes(c.id));
    return [...favs, ...others].slice(0, MAIN_CHAMPIONS_LIMIT);
  }, [filteredChampions, isCappedHome, favorites]);

  const matchingCommunityBuilds = useMemo(() => {
    const q = query.trim();
    if (!q || !communityBuilds) return [];
    return communityBuilds.filter((b) => {
      if (onlyFavorites && !favorites.includes(b.championId)) return false;
      if (laneFilter !== 'todas') {
        const champ = CHAMPION_BY_ID[b.championId];
        if (!champ || (champ.lane !== laneFilter && champ.secondaryLane !== laneFilter)) {
          return false;
        }
      }
      if (tierFilter !== 'todos') {
        const champ = CHAMPION_BY_ID[b.championId];
        if (!champ || champ.tier !== tierFilter) return false;
      }
      return matchesCommunityBuildQuery(b, q);
    });
  }, [query, communityBuilds, onlyFavorites, favorites, laneFilter, tierFilter]);

  const resetFilters = () => {
    setQuery('');
    setLaneFilter('todas');
    setTierFilter('todos');
    setOnlyFavorites(false);
    setShowAllChampions(false);
  };

  const navItems: {
    id: AppPage;
    label: string;
    mobileLabel: string;
    icon: typeof Swords;
  }[] = [
    { id: 'campeoes', label: t.navChampions, mobileLabel: t.navChampionsShort, icon: Swords },
    { id: 'tierlist', label: t.navTierList, mobileLabel: t.navTierListShort, icon: Trophy },
    { id: 'counters', label: t.navCounters, mobileLabel: t.navCountersShort, icon: ShieldAlert },
    { id: 'itens', label: t.navItems, mobileLabel: t.navItems, icon: BookOpen },
    { id: 'modos', label: t.navModes, mobileLabel: t.navModes, icon: Gamepad2 },
    { id: 'patches', label: t.navPatches, mobileLabel: t.navPatches, icon: ScrollText },
    { id: 'comunidade', label: t.navCommunity, mobileLabel: t.navCommunityShort, icon: Users },
  ];

  const garen = CHAMPION_BY_ID['garen'];

  // Modo Mini Guia em tela dedicada ultra compacta (para janela flutuante Android)
  if (miniGuideChampion) {
    return (
      <MiniGuideView
        champion={miniGuideChampion}
        champions={CHAMPIONS}
        favorites={favorites}
        onChangeChampion={(champ) => setMiniGuideChampion(champ)}
        onExit={() => setMiniGuideChampion(null)}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0B111C] text-[#EEF2F7]">
      {/* TOP BAR CONTRACT: 3 zonas limpas, single-line */}
      <header className="sticky top-0 z-30 h-14 md:h-16 bg-[#0B111C]/90 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-3 sm:gap-6">
          {/* Zona 1: Wordmark única */}
          <button
            onClick={() => {
              resetFilters();
              navigate('campeoes');
            }}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-white hover:text-[#E6B34B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            RiftGuia
          </button>

          {/* Zona 2: Links principais */}
          <nav className="hidden md:flex items-center gap-3.5 lg:gap-5" aria-label={t.navAriaMain}>
            {navItems.map((item) => {
              const active = !selectedChampion && page === item.id && !(item.id === 'campeoes' && onlyFavorites);
              const fullTitle =
                item.id === 'comunidade'
                  ? lang === 'en'
                    ? 'Community Builds'
                    : 'Builds da Comunidade'
                  : item.label;
              return (
                <button
                  key={item.id}
                  title={fullTitle}
                  aria-label={fullTitle}
                  onClick={() => {
                    setOnlyFavorites(false);
                    navigate(item.id);
                  }}
                  className={`text-[13px] lg:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
                    active
                      ? 'text-white border-[#E6B34B]'
                      : 'text-slate-400 border-transparent hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zona 3: Tema + Idioma + Favoritos */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => void handleShareSite()}
              aria-label={lang === 'en' ? 'Share site' : 'Compartilhar site'}
              title={lang === 'en' ? 'Share site' : 'Compartilhar site'}
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#121B2B] text-slate-300 border border-white/10 hover:text-white hover:border-[#E6B34B]/50 transition-colors cursor-pointer shrink-0"
            >
              {shareCopied ? (
                <Check className="w-4 h-4 text-[#34D399]" />
              ) : (
                <Share2 className="w-4 h-4" />
              )}
            </button>

            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.toggleThemeToLight : t.toggleThemeToDark}
              title={theme === 'dark' ? t.toggleThemeToLight : t.toggleThemeToDark}
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#121B2B] text-slate-300 border border-white/10 hover:text-white hover:border-[#E6B34B]/50 transition-colors cursor-pointer shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#E6B34B]" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <button
              onClick={toggleLang}
              aria-label={t.toggleLangLabel}
              title={t.toggleLangLabel}
              className="inline-flex items-center gap-1 px-2.5 h-9 sm:h-10 rounded-xl bg-[#121B2B] text-xs font-mono font-semibold text-slate-200 border border-white/10 hover:border-[#E6B34B]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#E6B34B]" />
              <span>{lang === 'pt' ? 'PT' : 'EN'}</span>
            </button>

            <button
              onClick={openFavoritesView}
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 h-9 sm:h-10 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                onlyFavorites && page === 'campeoes' && !selectedChampion
                  ? 'bg-[#E6B34B] text-[#0B111C] font-semibold'
                  : 'bg-[#121B2B] text-white border border-white/10 hover:border-[#E6B34B]/50'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${
                  onlyFavorites && page === 'campeoes' && !selectedChampion
                    ? 'fill-[#0B111C]'
                    : favorites.length > 0
                    ? 'text-[#E6B34B]'
                    : ''
                }`}
              />
              <span className="hidden sm:inline">{t.navFavorites}</span>
              {favorites.length > 0 && (
                <span className="font-mono text-xs tabular-nums opacity-85">
                  ({favorites.length})
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="flex-1">
        {selectedChampion ? (
          <>
            <ChampionDetailView
              champion={selectedChampion}
              isFavorite={favorites.includes(selectedChampion.id)}
              onToggleFavorite={toggleFavorite}
              onBack={() => setSelectedChampion(null)}
              onSelectChampion={openChampion}
              onOpenMiniGuide={(champ) => setMiniGuideChampion(champ)}
              communityBuilds={communityBuilds ?? []}
              onOpenCommunityBuilds={openCommunityBuildsWithQuery}
            />
            <AdSlot
              slotKey="championBottom"
              consentGranted={cookieConsent === 'accepted'}
              className="pb-10"
            />
          </>
        ) : page === 'tierlist' ? (
          <TierListView champions={CHAMPIONS} onSelectChampion={openChampion} />
        ) : page === 'counters' ? (
          <CounterPickerView champions={CHAMPIONS} onSelectChampion={openChampion} />
        ) : page === 'itens' ? (
          <ItemsCatalogView />
        ) : page === 'modos' ? (
          <GameModesView onSelectChampion={openChampion} />
        ) : page === 'patches' ? (
          <PatchNotesView onSelectChampion={openChampion} />
        ) : page === 'comunidade' ? (
          <FirestoreErrorBoundary
            fallbackTitle={t.commErrorTitle}
            fallbackBody={t.commErrorBody}
            retryLabel={t.commRetryBtn}
          >
            <CommunityBuildsView
              onSelectChampion={openChampion}
              initialSearchQuery={communitySearchSeed}
              cachedBuilds={communityBuilds}
              onBuildsChange={(next) => {
                setCommunityBuilds(next);
                setCommunityAttempted(true);
              }}
            />
          </FirestoreErrorBoundary>
        ) : (
          <>
            {/* HERO ILUSTRADO (sempre escuro por causa da imagem de fundo) */}
            <section className="keep-dark-hero relative overflow-hidden border-b border-white/[0.06]">
              {!heroImgError ? (
                <img
                  src="/src/assets/images/hero_rift_banner.jpg"
                  alt={t.heroImgAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#16263F] via-[#0F1A2E] to-[#0B111C]" />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#0B111C] via-[#0B111C]/82 to-[#0B111C]/35"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B111C] via-transparent to-transparent"
                aria-hidden="true"
              />

              <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
                <div className="max-w-2xl">
                  <div className="text-xs font-mono text-[#E6B34B] mb-3 tabular-nums">
                    {t.heroMeta(CHAMPIONS.length)}
                  </div>
                  <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.1] text-balance mb-4">
                    {t.heroTitle}
                  </h1>
                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-7 max-w-xl">
                    {t.heroSubtitle}
                  </p>

                  {/* Busca rápida no hero */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={t.heroSearchPlaceholder}
                        className="w-full h-12 pl-11 pr-10 rounded-xl bg-[#121B2B]/95 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:border-[#E6B34B] outline-none backdrop-blur-sm"
                      />
                      {query && (
                        <button
                          onClick={() => setQuery('')}
                          aria-label={t.heroClearSearch}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-white cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {garen && (
                      <button
                        onClick={() => openChampion(garen)}
                        className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-[#E6B34B] text-[#0B111C] text-sm font-semibold hover:bg-[#F0C466] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {t.heroExampleBtn}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* FILTROS E GRADE DE CAMPEÕES */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-4">
              {/* Faixa discreta: Instalar App + Modo Mini Guia */}
              <div className="mb-7">
                <InstallAppStrip
                  onOpenMiniGuide={() =>
                    setMiniGuideChampion(
                      CHAMPION_BY_ID[favorites[0]] || garen || CHAMPIONS[0]
                    )
                  }
                />
              </div>

              {/* Barra de filtros simples */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {LANE_OPTIONS.map((lane) => {
                    const active = laneFilter === lane;
                    return (
                      <button
                        key={lane}
                        onClick={() => setLaneFilter(lane)}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer ${
                          active
                            ? 'bg-[#E6B34B] text-[#0B111C] font-semibold'
                            : 'bg-[#121B2B] text-slate-300 border border-white/[0.08] hover:text-white hover:border-white/20'
                        }`}
                      >
                        {lane !== 'todas' && <LaneIcon lane={lane} className="w-4 h-4" />}
                        {lane === 'todas' ? t.allLanes : getLaneLabel(lane, lang).short}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1 p-1 rounded-xl bg-[#121B2B] border border-white/[0.08] w-fit">
                  {TIER_OPTIONS.map((tier) => {
                    const active = tierFilter === tier;
                    return (
                      <button
                        key={tier}
                        onClick={() => setTierFilter(tier)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer ${
                          active
                            ? 'bg-[#182336] text-[#E6B34B]'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {tier === 'todos' ? t.allTiers : `${t.tierPrefix} ${tier}`}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Cabeçalho da listagem */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div className="text-sm text-slate-300">
                  {onlyFavorites ? (
                    <span className="font-medium text-white">
                      {t.showingFavorites(filteredChampions.length)}
                    </span>
                  ) : isCappedHome ? (
                    <span>
                      {t.showingTopMain(visibleChampions.length, filteredChampions.length)}
                    </span>
                  ) : (
                    <span>
                      {t.showingCount(filteredChampions.length, CHAMPIONS.length)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#121B2B] border border-white/[0.08]">
                    <button
                      onClick={() => setSortBy('meta')}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                        sortBy === 'meta' ? 'bg-[#182336] text-[#E6B34B]' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {t.sortMeta}
                    </button>
                    <button
                      onClick={() => setSortBy('nome')}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                        sortBy === 'nome' ? 'bg-[#182336] text-[#E6B34B]' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {t.sortAZ}
                    </button>
                  </div>

                  {(onlyFavorites || laneFilter !== 'todas' || tierFilter !== 'todos' || query) && (
                    <button
                      onClick={resetFilters}
                      className="text-xs font-medium text-[#E6B34B] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      {t.clearFilters}
                    </button>
                  )}
                </div>
              </div>

              {/* Grade de cards ilustrados */}
              {filteredChampions.length === 0 && matchingCommunityBuilds.length === 0 && !communityLoading ? (
                <div className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-12 text-center">
                  <p className="text-slate-200 font-medium mb-2">
                    {onlyFavorites ? t.emptyFavoritesTitle : t.emptySearchTitle}
                  </p>
                  <p className="text-sm text-slate-400 mb-5">
                    {onlyFavorites ? t.emptyFavoritesDesc : t.emptySearchDesc}
                  </p>
                  <button
                    onClick={resetFilters}
                    className="px-4 py-2.5 rounded-xl bg-[#E6B34B] text-[#0B111C] text-sm font-semibold hover:bg-[#F0C466] transition-colors cursor-pointer"
                  >
                    {t.seeAllChampions}
                  </button>
                </div>
              ) : filteredChampions.length === 0 ? null : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {visibleChampions.map((champ) => {
                    const isFav = favorites.includes(champ.id);
                    const corePreview = champ.coreItems
                      .slice(0, 3)
                      .map((id) => ITEMS[id])
                      .filter(Boolean);

                    return (
                      <article
                        key={champ.id}
                        className="group relative rounded-2xl bg-[#121B2B] border border-white/[0.08] hover:border-[#E6B34B]/45 transition-all p-4 flex flex-col gap-4"
                      >
                        <button
                          onClick={() => toggleFavorite(champ.id)}
                          aria-label={
                            isFav
                              ? t.removeFavoriteAria(champ.name)
                              : t.addFavoriteAria(champ.name)
                          }
                          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-xl bg-[#0B111C]/75 hover:bg-[#0B111C] border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              isFav
                                ? 'fill-[#E6B34B] text-[#E6B34B]'
                                : 'text-slate-300'
                            }`}
                          />
                        </button>

                        {/* Cabeçalho clicável do card */}
                        <button
                          onClick={() => openChampion(champ)}
                          className="text-left flex items-center gap-4 pr-10 cursor-pointer"
                        >
                          <div className="w-20 h-20 shrink-0">
                            <ChampionArtwork
                              champion={champ}
                              className="w-full h-full border border-white/10"
                              rounded="rounded-xl"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h2 className="font-display text-xl font-bold text-white truncate">
                                {champ.name}
                              </h2>
                              <TierMark tier={champ.tier} size="sm" />
                            </div>
                            <div className="text-xs text-slate-400 flex items-center gap-1.5 mb-1.5">
                              <LaneIcon lane={champ.lane} className="w-3.5 h-3.5 text-[#E6B34B]" />
                              <span>{getLaneLabel(champ.lane, lang).short}</span>
                              <span aria-hidden="true">·</span>
                              <span>{getDifficultyLabel(champ.difficulty, lang)}</span>
                            </div>
                            <div className="text-xs text-slate-400">
                              {t.winLabel}:{' '}
                              <span className="font-mono font-semibold text-[#34D399] tabular-nums">
                                {champ.winRate.toFixed(1)}%
                              </span>
                            </div>
                          </div>
                        </button>

                        {/* Preview dos 3 principais itens */}
                        <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/[0.06]">
                          <div className="flex items-center gap-2">
                            {corePreview.map((item) => (
                              <div key={item.id} title={item.name}>
                                <ItemIcon item={item} size="sm" />
                              </div>
                            ))}
                          </div>
                          <button
                            onClick={() => openChampion(champ)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#E6B34B] hover:text-[#F0C466] whitespace-nowrap min-h-[40px] pl-2 cursor-pointer"
                          >
                            {t.openBuild}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Resumo rápido de matchups */}
                        <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-white/[0.06]">
                          <div className="min-w-0">
                            <div className="text-[#34D399] font-medium mb-0.5">{t.strongAgainst}</div>
                            <div className="text-slate-300 truncate">
                              {champ.matchups.strongAgainst
                                .slice(0, 2)
                                .map((m) => m.championName)
                                .join(', ')}
                            </div>
                          </div>
                          <div className="min-w-0">
                            <div className="text-[#FB7185] font-medium mb-0.5">{t.weakAgainst}</div>
                            <div className="text-slate-300 truncate">
                              {champ.matchups.weakAgainst
                                .slice(0, 2)
                                .map((m) => m.championName)
                                .join(', ')}
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {!isSearchingChampions &&
                !onlyFavorites &&
                filteredChampions.length > MAIN_CHAMPIONS_LIMIT && (
                  <div className="mt-8 text-center">
                    <button
                      onClick={() => {
                        setShowAllChampions((prev) => !prev);
                        if (showAllChampions) {
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      }}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#121B2B] border border-white/10 text-sm font-medium text-slate-200 hover:border-[#E6B34B]/50 hover:text-white transition-colors min-h-[44px] cursor-pointer"
                    >
                      {showAllChampions
                        ? t.showMainOnlyBtn
                        : t.showAllCountBtn(filteredChampions.length)}
                    </button>
                  </div>
                )}

              {/* Resultados da busca geral em Builds da Comunidade */}
              {isSearchingChampions && (communityLoading || matchingCommunityBuilds.length > 0) && (
                <div className="mt-8 pt-6 border-t border-white/[0.08]">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono text-[#E6B34B] mb-1">
                        <Users className="w-3.5 h-3.5" />
                        <span>
                          {lang === 'en' ? 'Community Builds' : 'Builds da Comunidade'}
                        </span>
                      </div>
                      <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                        {communityLoading
                          ? t.commLoading
                          : lang === 'en'
                          ? `${matchingCommunityBuilds.length} community build${matchingCommunityBuilds.length === 1 ? '' : 's'} for "${query.trim()}"`
                          : `${matchingCommunityBuilds.length} build${matchingCommunityBuilds.length === 1 ? '' : 's'} da comunidade para "${query.trim()}"`}
                      </h2>
                    </div>

                    {!communityLoading && matchingCommunityBuilds.length > 0 && (
                      <button
                        onClick={() => openCommunityBuildsWithQuery(query.trim())}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E6B34B] hover:text-[#F0C466] cursor-pointer whitespace-nowrap"
                      >
                        {lang === 'en'
                          ? 'Open in Comm. Builds'
                          : 'Abrir em Builds da Com.'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {!communityLoading && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {matchingCommunityBuilds.slice(0, 6).map((b) => {
                        const champ = CHAMPION_BY_ID[b.championId];
                        const ks = RUNES[b.keystone];
                        return (
                          <article
                            key={b.id}
                            className="rounded-2xl bg-[#121B2B] border border-[#E6B34B]/25 hover:border-[#E6B34B]/50 transition-colors p-4 flex flex-col gap-3"
                          >
                            <div className="flex items-start gap-3">
                              {champ && (
                                <button
                                  onClick={() => openChampion(champ)}
                                  className="w-12 h-12 shrink-0 cursor-pointer"
                                  title={champ.name}
                                >
                                  <ChampionArtwork
                                    champion={champ}
                                    className="w-full h-full border border-white/10"
                                    rounded="rounded-xl"
                                  />
                                </button>
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5 text-[11px] mb-0.5">
                                  <span className="font-semibold text-[#E6B34B]">
                                    {lang === 'en'
                                      ? COMMUNITY_MODE_LABELS[b.mode].en
                                      : COMMUNITY_MODE_LABELS[b.mode].pt}
                                  </span>
                                  {champ && (
                                    <>
                                      <span className="text-slate-600">·</span>
                                      <span className="text-slate-300 font-medium">
                                        {champ.name}
                                      </span>
                                    </>
                                  )}
                                </div>
                                <h3 className="font-display text-base font-bold text-white leading-snug truncate">
                                  {b.title}
                                </h3>
                                <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-1 mt-1">
                                  <span>{t.commByAuthor(b.authorName)}</span>
                                  {b.rank && (
                                    <span className="inline-flex items-center gap-1 text-slate-300">
                                      <RankEmblem rank={b.rank} size="xs" />
                                      {getRankLabel(b.rank, lang)}
                                    </span>
                                  )}
                                  {b.patch && (
                                    <span className="font-mono text-[#E6B34B]">
                                      Patch {b.patch}
                                    </span>
                                  )}
                                  <span>{formatDaysAgo(b.createdAtMs, lang)}</span>
                                </div>
                              </div>
                              <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-300 shrink-0">
                                <Heart className="w-3.5 h-3.5 text-[#FB7185]" />
                                {b.likesCount}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-white/[0.06]">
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

                              <button
                                onClick={() =>
                                  openCommunityBuildsWithQuery(b.title)
                                }
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#E6B34B] hover:text-[#F0C466] whitespace-nowrap cursor-pointer"
                              >
                                {lang === 'en' ? 'View build' : 'Ver build'}
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* Espaço pronto para anúncio horizontal (oculto até ativação + consentimento) */}
            <AdSlot
              slotKey="homeHorizontal"
              consentGranted={cookieConsent === 'accepted'}
            />

            {/* Seção discreta de acessórios para links de afiliados */}
            <AffiliateAccessoriesSection />
          </>
        )}
      </main>

      {/* RODAPÉ COM COMPARTILHAR, REPORTAR BUG/CONTATO, RIOT GAMES E POLÍTICA */}
      <footer className="border-t border-white/[0.06] pt-6 pb-20 md:pb-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-4 text-xs text-slate-400">
          {/* Ações rápidas: Compartilhar site & Reportar bug / Contato */}
          <div className="flex flex-wrap items-center gap-2.5 pb-4 border-b border-white/[0.06]">
            <button
              onClick={() => void handleShareSite()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#121B2B] border border-white/10 text-xs font-semibold text-white hover:border-[#E6B34B]/50 transition-colors min-h-[40px] cursor-pointer"
            >
              {shareCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#34D399]" />
                  <span>{lang === 'en' ? 'Link copied!' : 'Link copiado!'}</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#E6B34B]" />
                  <span>{lang === 'en' ? 'Share RiftGuia' : 'Compartilhar site'}</span>
                </>
              )}
            </button>

            <button
              onClick={() => setContactOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#121B2B] border border-white/10 text-xs font-semibold text-white hover:border-[#E6B34B]/50 transition-colors min-h-[40px] cursor-pointer"
            >
              <Bug className="w-3.5 h-3.5 text-[#E6B34B]" />
              <span>
                {lang === 'en' ? 'Report bug / Contact' : 'Reportar bug / Contato'}
              </span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>{t.footerLine}</span>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => setPrivacyOpen(true)}
                className="text-slate-300 hover:text-[#E6B34B] transition-colors underline underline-offset-2 cursor-pointer"
              >
                {t.footerPrivacy}
              </button>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="font-mono tabular-nums">Patch 7.3</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            {t.footerLegal}
          </p>
        </div>
      </footer>

      {/* BARRA INFERIOR MOBILE (7 abas compactas) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-[#0B111C]/95 backdrop-blur-md border-t border-white/[0.08] grid grid-cols-7"
        aria-label={t.navAriaMobile}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = !selectedChampion && page === item.id;
          const fullTitle =
            item.id === 'comunidade'
              ? lang === 'en'
                ? 'Community Builds'
                : 'Builds da Comunidade'
              : item.label;
          return (
            <button
              key={item.id}
              title={fullTitle}
              aria-label={fullTitle}
              onClick={() => {
                setOnlyFavorites(false);
                navigate(item.id);
              }}
              className={`flex flex-col items-center justify-center gap-0.5 text-[9px] font-medium transition-colors cursor-pointer px-0.5 ${
                active ? 'text-[#E6B34B]' : 'text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-full tracking-tight">{item.mobileLabel}</span>
            </button>
          );
        })}
      </nav>
      {/* Aviso de privacidade e escolha de cookies (padrão LGPD / ANPD) */}
      {cookieConsent === 'unset' && (
        <div
          role="region"
          aria-label={t.cookieAria}
          className="fixed bottom-16 md:bottom-4 right-4 left-4 md:left-auto md:max-w-md z-40 rounded-2xl bg-[#121B2B]/95 backdrop-blur-md border border-white/12 p-4 shadow-xl"
        >
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            {t.cookieText}{' '}
            <button
              onClick={() => setPrivacyOpen(true)}
              className="text-[#E6B34B] underline underline-offset-2 cursor-pointer"
            >
              {t.cookieLink}
            </button>
            .
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => updateCookieConsent('essential')}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-white bg-[#182336] border border-white/15 hover:border-white/30 transition-colors min-h-[40px] cursor-pointer"
            >
              {t.cookieEssential}
            </button>
            <button
              onClick={() => updateCookieConsent('accepted')}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-[#0B111C] bg-[#E6B34B] hover:bg-[#F0C466] transition-colors min-h-[40px] cursor-pointer"
            >
              {t.cookieAccept}
            </button>
          </div>
        </div>
      )}

      {/* Modal de Política de Privacidade e Aviso Legal */}
      <PrivacyPolicyModal
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
        cookieConsent={cookieConsent}
        onChangeConsent={updateCookieConsent}
      />

      {/* Modal de Reportar Bug / Contato */}
      <ContactBugModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />

      {/* Detalhes de item ou runa clicados na busca de builds da comunidade */}
      <ItemRuneDetailModal
        item={inspectedCommItem}
        rune={inspectedCommRune}
        onClose={() => {
          setInspectedCommItem(null);
          setInspectedCommRune(null);
        }}
      />

      {/* Feedback discreto ao copiar link para compartilhar */}
      {shareCopied && (
        <div
          role="status"
          className="fixed top-16 right-4 z-50 px-3.5 py-2 rounded-xl bg-[#182336] border border-[#34D399]/50 text-xs font-medium text-[#34D399] shadow-lg"
        >
          {lang === 'en' ? 'Link copied to clipboard!' : 'Link copiado para compartilhar!'}
        </div>
      )}

      {/* Aviso sutil de modo offline */}
      {!isOnline && (
        <div
          className={`fixed left-4 z-50 px-3.5 py-2 rounded-xl bg-[#182336] border border-[#E6B34B]/45 text-xs font-medium text-[#F5C45E] shadow-lg ${
            cookieConsent === 'unset' ? 'bottom-48 md:bottom-4' : 'bottom-16 md:bottom-4'
          }`}
        >
          {t.offlineBanner}
        </div>
      )}
    </div>
  );
}
