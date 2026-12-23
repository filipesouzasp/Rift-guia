import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { ItemCategory } from '../data/types';
import { ITEMS } from '../data/itemsAndRunes';
import { ItemIcon } from './IllustratedArt';

const CATEGORIES: { id: 'todos' | ItemCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'ataque', label: 'Ataque' },
  { id: 'magico', label: 'Mágico' },
  { id: 'defesa', label: 'Defesa' },
  { id: 'suporte', label: 'Suporte' },
  { id: 'botas', label: 'Botas' },
  { id: 'encantamento', label: 'Encantamentos' },
];

export function ItemsCatalogView() {
  const [category, setCategory] = useState<'todos' | ItemCategory>('todos');
  const [query, setQuery] = useState('');

  const itemsList = useMemo(() => {
    return Object.values(ITEMS).filter((item) => {
      const matchCat = category === 'todos' || item.category === category;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.whenToBuy.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-28 md:pb-16">
      <div className="mb-8">
        <div className="text-xs font-mono text-[#E6B34B] mb-2">
          Loja do Wild Rift (Mobile)
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance mb-2">
          Itens, Botas e Encantamentos
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
          Explicação direta em português do que cada item do meta faz e em qual situação vale a pena comprar.
        </p>
      </div>

      {/* Busca + Categorias */}
      <div className="flex flex-col md:flex-row gap-4 justify-between mb-8">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar item (ex: Cutelo, Estase)..."
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#121B2B] border border-white/[0.08] text-sm text-white placeholder:text-slate-500 focus:border-[#E6B34B]/60 outline-none"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer ${
                  active
                    ? 'bg-[#E6B34B] text-[#0B111C] font-semibold'
                    : 'bg-[#121B2B] text-slate-300 border border-white/[0.08] hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Lista de itens */}
      {itemsList.length === 0 ? (
        <div className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-12 text-center">
          <p className="text-slate-300 mb-3">Nenhum item encontrado para "{query}".</p>
          <button
            onClick={() => {
              setQuery('');
              setCategory('todos');
            }}
            className="text-sm font-medium text-[#E6B34B] hover:underline cursor-pointer"
          >
            Mostrar todos os itens
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {itemsList.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl bg-[#121B2B] border border-white/[0.08] p-4 sm:p-5 flex flex-col gap-3"
            >
              <div className="flex items-start gap-3.5">
                <ItemIcon item={item} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-display font-semibold text-white text-base leading-tight">
                      {item.name}
                    </h2>
                    <span className="font-mono text-xs text-[#E6B34B] tabular-nums shrink-0 mt-0.5">
                      {item.cost.toLocaleString('pt-BR')}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">{item.stats}</div>
                </div>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">{item.summary}</p>
              <p className="text-xs text-[#34D399] mt-auto pt-2 border-t border-white/[0.06]">
                Quando usar: <span className="text-slate-300">{item.whenToBuy}</span>
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
