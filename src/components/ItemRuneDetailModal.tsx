import { X } from 'lucide-react';
import { ItemInfo, RuneInfo } from '../data/types';
import { useAppSettings } from '../contexts/AppSettingsContext';
import { getItemCategoryLabel, getRuneTreeLabel } from '../i18n/translations';
import { ItemIcon, RuneIcon } from './IllustratedArt';

interface ItemRuneDetailModalProps {
  item: ItemInfo | null;
  rune: RuneInfo | null;
  onClose: () => void;
}

/**
 * Modal rápido que mostra o que cada item ou runa faz (atributos, descrição e quando usar).
 * Usado nos cards da Comunidade, Modos de Jogo e Mini Guia.
 */
export function ItemRuneDetailModal({
  item,
  rune,
  onClose,
}: ItemRuneDetailModalProps) {
  const { lang, t } = useAppSettings();

  if (!item && !rune) return null;

  const locale = lang === 'en' ? 'en-US' : 'pt-BR';

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm p-4 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#121B2B] border border-[#E6B34B]/35 p-5 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5 min-w-0">
            {item ? (
              <ItemIcon item={item} size="lg" selected />
            ) : rune ? (
              <RuneIcon
                name={rune.name}
                accent={rune.accent}
                image={rune.image}
                isKeystone={rune.tree === 'Chave'}
              />
            ) : null}
            <div className="min-w-0">
              <div className="text-[11px] font-mono text-[#E6B34B] mb-0.5">
                {item
                  ? `${getItemCategoryLabel(item.category, lang)} · ${item.cost.toLocaleString(locale)} ${t.goldSuffix}`
                  : rune
                  ? getRuneTreeLabel(rune.tree, lang)
                  : ''}
              </div>
              <h3 className="font-display text-lg font-bold text-white leading-tight">
                {item ? item.name : rune?.name}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeLabel}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {item && (
          <div className="space-y-3">
            <div className="rounded-xl bg-[#0E1624] border border-white/[0.06] px-3.5 py-2.5 text-xs font-medium text-[#E6B34B]">
              {item.stats}
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              {item.summary}
            </p>
            <p className="text-xs text-[#34D399] pt-2.5 border-t border-white/[0.08] leading-relaxed">
              {t.whenToBuy}{' '}
              <span className="text-slate-300">{item.whenToBuy}</span>
            </p>
          </div>
        )}

        {rune && (
          <div className="space-y-3">
            <p className="text-sm text-slate-200 leading-relaxed">
              {rune.summary}
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-[#182336] border border-white/10 text-sm font-medium text-white hover:border-[#E6B34B]/50 transition-colors cursor-pointer"
        >
          {t.closeLabel}
        </button>
      </div>
    </div>
  );
}
