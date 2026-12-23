import { useState } from 'react';
import {
  Calendar,
  ExternalLink,
  Layers,
  ScrollText,
  Sparkles,
  Swords,
  Trophy,
  Eye,
} from 'lucide-react';
import { CHAMPION_BY_ID } from '../data/champions';
import { PATCH_NOTES, PatchHighlight, PatchNoteEntry } from '../data/patchNotes';
import { ChampionGuide } from '../data/types';
import { ChampionArtwork, TierMark } from './IllustratedArt';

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

export function PatchNotesView({ onSelectChampion }: PatchNotesViewProps) {
  const [selected, setSelected] = useState<'todos' | PatchNoteEntry['version']>('7.3');

  const visiblePatches =
    selected === 'todos'
      ? PATCH_NOTES
      : PATCH_NOTES.filter((p) => p.version === selected);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-12">
      <div className="mb-8">
        <div className="text-xs font-mono text-[#E6B34B] mb-2">
          Histórico do ciclo 7.x · Resumo em português
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance mb-2">
          Notas de Atualização (Patch 7.0 ao 7.3)
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
          Resumo direto do que mudou em cada grande atualização de Wild Rift — novos campeões, itens, runas, mapa e temporadas ranqueadas.
        </p>
      </div>

      {/* Filtro de versão */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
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
                <span className="text-[10px] font-mono text-[#E6B34B]">atual</span>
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
          Ver todos (7.0–7.3)
        </button>
      </div>

      {/* Lista de patches */}
      <div className="space-y-6">
        {visiblePatches.map((patch) => (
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
                    {patch.isCurrent ? ' · Atual' : ''}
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
              </div>

              <a
                href={patch.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0E1624] border border-white/10 text-xs sm:text-sm font-medium text-slate-200 hover:border-[#E6B34B]/50 hover:text-white transition-colors min-h-[42px] whitespace-nowrap shrink-0"
              >
                Notas oficiais Riot
                <ExternalLink className="w-3.5 h-3.5 text-[#E6B34B]" />
              </a>
            </header>

            {/* Novos campeões do patch (clicáveis para abrir build) */}
            {patch.newChampions.length > 0 && (
              <div>
                <h3 className="flex items-center gap-2 font-display text-base font-semibold text-white mb-3">
                  <Sparkles className="w-4 h-4 text-[#E6B34B]" />
                  Novos campeões lançados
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

            {/* Principais mudanças */}
            <div>
              <h3 className="font-display text-base font-semibold text-white mb-3">
                O que mais mudou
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
                        {item.category}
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

            {/* Resumo dos mini-patches */}
            <div className="pt-4 border-t border-white/[0.06] text-xs text-slate-400 leading-relaxed">
              <span className="text-slate-200 font-medium">Balanceamentos menores:</span>{' '}
              {patch.subPatches}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
