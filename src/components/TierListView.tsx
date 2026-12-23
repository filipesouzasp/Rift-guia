import { useState } from 'react';
import { ChampionGuide, Lane, Tier } from '../data/types';
import { LANE_LABELS } from '../data/itemsAndRunes';
import { ChampionArtwork, LaneIcon, TierMark } from './IllustratedArt';

const TIERS: Tier[] = ['S+', 'S', 'A', 'B'];
const LANES: ('todas' | Lane)[] = ['todas', 'barao', 'selva', 'meio', 'dragao', 'suporte'];

const TIER_DESC: Record<Tier, string> = {
  'S+': 'Os mais fortes do meta atual — ótimos para subir de elo.',
  S: 'Excelentes e muito consistentes em quase qualquer partida.',
  A: 'Boas escolhas de conforto ou para situações específicas.',
  B: 'Funcionam bem na mão de quem domina o campeão.',
};

interface TierListViewProps {
  champions: ChampionGuide[];
  onSelectChampion: (champion: ChampionGuide) => void;
}

export function TierListView({ champions, onSelectChampion }: TierListViewProps) {
  const [selectedLane, setSelectedLane] = useState<'todas' | Lane>('todas');

  const filtered =
    selectedLane === 'todas'
      ? champions
      : champions.filter(
          (c) => c.lane === selectedLane || c.secondaryLane === selectedLane
        );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-28 md:pb-16">
      <div className="mb-8">
        <div className="text-xs font-mono text-[#E6B34B] mb-2 tabular-nums">
          Meta Wild Rift · Patch 7.3
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance mb-2">
          Tier List do Meta
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
          Classificação simples dos campeões mais fortes em cada rota. Toque em qualquer campeão para abrir a build completa.
        </p>
      </div>

      {/* Filtro por rota */}
      <div className="flex flex-wrap gap-2 mb-8">
        {LANES.map((lane) => {
          const active = selectedLane === lane;
          return (
            <button
              key={lane}
              onClick={() => setSelectedLane(lane)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer ${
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

      {/* Linhas por Tier */}
      <div className="space-y-4">
        {TIERS.map((tier) => {
          const tierChamps = filtered
            .filter((c) => c.tier === tier)
            .sort((a, b) => b.winRate - a.winRate);

          if (tierChamps.length === 0) return null;

          return (
            <section
              key={tier}
              className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-4 sm:p-6 flex flex-col md:flex-row gap-5"
            >
              <div className="md:w-52 shrink-0 flex md:flex-col items-center md:items-start gap-3">
                <TierMark tier={tier} size="lg" />
                <p className="text-xs sm:text-sm text-slate-400 leading-snug">
                  {TIER_DESC[tier]}
                </p>
              </div>

              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {tierChamps.map((champ) => (
                  <button
                    key={champ.id}
                    onClick={() => onSelectChampion(champ)}
                    className="group flex items-center gap-3.5 p-3 rounded-xl bg-[#0E1624] border border-white/[0.06] hover:border-[#E6B34B]/45 transition-colors text-left cursor-pointer"
                  >
                    <div className="w-12 h-12 shrink-0">
                      <ChampionArtwork
                        champion={champ}
                        className="w-full h-full"
                        rounded="rounded-xl"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-display font-semibold text-white truncate">
                        {champ.name}
                      </div>
                      <div className="text-xs text-slate-400 flex items-center gap-1.5">
                        <LaneIcon lane={champ.lane} className="w-3.5 h-3.5 text-[#E6B34B]" />
                        <span>{LANE_LABELS[champ.lane].short}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[#34D399] tabular-nums">
                          {champ.winRate.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
