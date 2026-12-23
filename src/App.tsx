import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Heart,
  Search,
  ShieldAlert,
  Swords,
  Trophy,
  X,
  ArrowRight,
  ScrollText,
} from 'lucide-react';
import { CHAMPIONS, CHAMPION_BY_ID } from './data/champions';
import { ITEMS, LANE_LABELS } from './data/itemsAndRunes';
import { ChampionGuide, Lane, Tier } from './data/types';
import {
  ChampionArtwork,
  ItemIcon,
  LaneIcon,
  TierMark,
} from './components/IllustratedArt';
import { ChampionDetailView } from './components/ChampionDetailView';
import { TierListView } from './components/TierListView';
import { CounterPickerView } from './components/CounterPickerView';
import { ItemsCatalogView } from './components/ItemsCatalogView';
import { PatchNotesView } from './components/PatchNotesView';
import { MiniGuideView } from './components/MiniGuideView';
import { InstallAppStrip } from './components/InstallAppBanner';
import { AffiliateAccessoriesSection } from './components/AffiliateAccessoriesSection';
import { AdSlot } from './components/AdSlot';
import { PrivacyPolicyModal, CookieConsent } from './components/PrivacyPolicyModal';
import { usePWAInstall } from './hooks/usePWAInstall';

type AppPage = 'campeoes' | 'tierlist' | 'counters' | 'itens' | 'patches';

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
  const [privacyOpen, setPrivacyOpen] = useState(false);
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

  const openChampion = (champ: ChampionGuide) => {
    setSelectedChampion(champ);
  };

  const navigate = (target: AppPage) => {
    setSelectedChampion(null);
    setPage(target);
    if (target !== 'campeoes') {
      setOnlyFavorites(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
        !LANE_LABELS[champ.lane].label.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    }).sort((a, b) =>
      sortBy === 'nome'
        ? a.name.localeCompare(b.name, 'pt-BR')
        : b.winRate - a.winRate
    );
  }, [query, laneFilter, tierFilter, sortBy, onlyFavorites, favorites]);

  const resetFilters = () => {
    setQuery('');
    setLaneFilter('todas');
    setTierFilter('todos');
    setOnlyFavorites(false);
  };

  const navItems: { id: AppPage; label: string; icon: typeof Swords }[] = [
    { id: 'campeoes', label: 'Campeões', icon: Swords },
    { id: 'tierlist', label: 'Tier List', icon: Trophy },
    { id: 'counters', label: 'Counters', icon: ShieldAlert },
    { id: 'itens', label: 'Itens', icon: BookOpen },
    { id: 'patches', label: 'Patches', icon: ScrollText },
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
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zona 1: Wordmark única */}
          <button
            onClick={() => {
              resetFilters();
              navigate('campeoes');
            }}
            className="font-display text-xl font-bold tracking-tight text-white hover:text-[#E6B34B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            RiftGuia
          </button>

          {/* Zona 2: 4 links simples */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navegação principal">
            {navItems.map((item) => {
              const active = !selectedChampion && page === item.id && !(item.id === 'campeoes' && onlyFavorites);
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setOnlyFavorites(false);
                    navigate(item.id);
                  }}
                  className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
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

          {/* Zona 3: 1 ação principal */}
          <button
            onClick={openFavoritesView}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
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
            <span>Favoritos</span>
            {favorites.length > 0 && (
              <span className="font-mono text-xs tabular-nums opacity-85">
                ({favorites.length})
              </span>
            )}
          </button>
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
        ) : page === 'patches' ? (
          <PatchNotesView onSelectChampion={openChampion} />
        ) : (
          <>
            {/* HERO ILUSTRADO */}
            <section className="relative overflow-hidden border-b border-white/[0.06]">
              {!heroImgError ? (
                <img
                  src="/src/assets/images/hero_rift_banner.jpg"
                  alt="Panorama ilustrado da arena de Wild Rift"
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
                    Wild Rift (Mobile) · Patch 7.3 · {CHAMPIONS.length} campeões
                  </div>
                  <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.1] text-balance mb-4">
                    Builds e counters de Wild Rift, sem complicação.
                  </h1>
                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-7 max-w-xl">
                    Veja rápido o que está forte no meta de celular, qual build comprar em ordem, quais runas usar e contra quem cada campeão vence ou sofre.
                  </p>

                  {/* Busca rápida no hero */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Buscar campeão (ex: Garen, Ahri, Lee Sin)..."
                        className="w-full h-12 pl-11 pr-10 rounded-xl bg-[#121B2B]/95 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:border-[#E6B34B] outline-none backdrop-blur-sm"
                      />
                      {query && (
                        <button
                          onClick={() => setQuery('')}
                          aria-label="Limpar busca"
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
                        Ver exemplo: Garen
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
                        {lane === 'todas' ? 'Todas as rotas' : LANE_LABELS[lane].short}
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
                        {tier === 'todos' ? 'Todos' : `Tier ${tier}`}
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
                      Seus campeões favoritos ({filteredChampions.length})
                    </span>
                  ) : (
                    <span>
                      Mostrando{' '}
                      <span className="font-mono font-semibold text-white tabular-nums">
                        {filteredChampions.length}
                      </span>{' '}
                      de {CHAMPIONS.length} campeões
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
                      Meta
                    </button>
                    <button
                      onClick={() => setSortBy('nome')}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                        sortBy === 'nome' ? 'bg-[#182336] text-[#E6B34B]' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      A–Z
                    </button>
                  </div>

                  {(onlyFavorites || laneFilter !== 'todas' || tierFilter !== 'todos' || query) && (
                    <button
                      onClick={resetFilters}
                      className="text-xs font-medium text-[#E6B34B] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Limpar filtros
                    </button>
                  )}
                </div>
              </div>

              {/* Grade de cards ilustrados */}
              {filteredChampions.length === 0 ? (
                <div className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-12 text-center">
                  <p className="text-slate-200 font-medium mb-2">
                    {onlyFavorites
                      ? 'Você ainda não salvou nenhum campeão nos favoritos.'
                      : 'Nenhum campeão encontrado com esses filtros.'}
                  </p>
                  <p className="text-sm text-slate-400 mb-5">
                    {onlyFavorites
                      ? 'Toque no coração em qualquer campeão para acessá-lo mais rápido aqui.'
                      : 'Tente buscar outro nome ou mostrar todas as rotas.'}
                  </p>
                  <button
                    onClick={resetFilters}
                    className="px-4 py-2.5 rounded-xl bg-[#E6B34B] text-[#0B111C] text-sm font-semibold hover:bg-[#F0C466] transition-colors cursor-pointer"
                  >
                    Ver todos os campeões
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredChampions.map((champ) => {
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
                              ? `Remover ${champ.name} dos favoritos`
                              : `Salvar ${champ.name} nos favoritos`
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
                              <span>{LANE_LABELS[champ.lane].short}</span>
                              <span aria-hidden="true">·</span>
                              <span>{champ.difficulty}</span>
                            </div>
                            <div className="text-xs text-slate-400">
                              Vitória:{' '}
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
                            Abrir build
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Resumo rápido de matchups */}
                        <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-white/[0.06]">
                          <div className="min-w-0">
                            <div className="text-[#34D399] font-medium mb-0.5">Forte contra</div>
                            <div className="text-slate-300 truncate">
                              {champ.matchups.strongAgainst
                                .slice(0, 2)
                                .map((m) => m.championName)
                                .join(', ')}
                            </div>
                          </div>
                          <div className="min-w-0">
                            <div className="text-[#FB7185] font-medium mb-0.5">Fraco contra</div>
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

      {/* RODAPÉ COM AVISO RIOT GAMES (LEGAL JIBBER JABBER) E POLÍTICA DE PRIVACIDADE */}
      <footer className="border-t border-white/[0.06] pt-6 pb-20 md:pb-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-3 text-xs text-slate-400">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>
              RiftGuia · Criado sob a política &ldquo;Legal Jibber Jabber&rdquo; da Riot Games.
            </span>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => setPrivacyOpen(true)}
                className="text-slate-300 hover:text-[#E6B34B] transition-colors underline underline-offset-2 cursor-pointer"
              >
                Política de Privacidade e Cookies
              </button>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="font-mono tabular-nums">Patch 7.3</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Usa ativos de propriedade da Riot Games. A Riot Games não endossa nem patrocina este projeto. Taxas de vitória/escolha são estimativas de referência editorial. Links de acessórios são publicidade/afiliados sem custo extra para você.
          </p>
        </div>
      </footer>

      {/* BARRA INFERIOR MOBILE (altura compacta para respeitar limite de 15%) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-[#0B111C]/95 backdrop-blur-md border-t border-white/[0.08] grid grid-cols-5"
        aria-label="Navegação móvel"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = !selectedChampion && page === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setOnlyFavorites(false);
                navigate(item.id);
              }}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                active ? 'text-[#E6B34B]' : 'text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      {/* Aviso de privacidade e escolha de cookies (padrão LGPD / ANPD) */}
      {cookieConsent === 'unset' && (
        <div
          role="region"
          aria-label="Aviso de privacidade e cookies"
          className="fixed bottom-16 md:bottom-4 right-4 left-4 md:left-auto md:max-w-md z-40 rounded-2xl bg-[#121B2B]/95 backdrop-blur-md border border-white/12 p-4 shadow-xl"
        >
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            Usamos armazenamento local essencial para salvar favoritos e modo offline. Você decide se permite cookies de anúncios quando forem ativados.{' '}
            <button
              onClick={() => setPrivacyOpen(true)}
              className="text-[#E6B34B] underline underline-offset-2 cursor-pointer"
            >
              Ver política
            </button>
            .
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => updateCookieConsent('essential')}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-white bg-[#182336] border border-white/15 hover:border-white/30 transition-colors min-h-[40px] cursor-pointer"
            >
              Apenas essenciais
            </button>
            <button
              onClick={() => updateCookieConsent('accepted')}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-[#0B111C] bg-[#E6B34B] hover:bg-[#F0C466] transition-colors min-h-[40px] cursor-pointer"
            >
              Aceitar anúncios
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

      {/* Aviso sutil de modo offline */}
      {!isOnline && (
        <div
          className={`fixed left-4 z-50 px-3.5 py-2 rounded-xl bg-[#182336] border border-[#E6B34B]/45 text-xs font-medium text-[#F5C45E] shadow-lg ${
            cookieConsent === 'unset' ? 'bottom-48 md:bottom-4' : 'bottom-16 md:bottom-4'
          }`}
        >
          Modo offline · exibindo dados salvos
        </div>
      )}
    </div>
  );
}
