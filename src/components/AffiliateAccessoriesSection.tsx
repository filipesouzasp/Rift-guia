import { ExternalLink, Fan, Hand, Headphones, Cable } from 'lucide-react';
import { AFFILIATE_ACCESSORIES, AffiliateProduct } from '../data/monetization';

function AccessoryGlyph({ icon }: { icon: AffiliateProduct['icon'] }) {
  const cls = 'w-5 h-5 text-[#E6B34B]';
  switch (icon) {
    case 'fan':
      return <Fan className={cls} />;
    case 'hand':
      return <Hand className={cls} />;
    case 'headphones':
      return <Headphones className={cls} />;
    case 'cable':
      return <Cable className={cls} />;
  }
}

/**
 * Seção discreta de acessórios úteis para jogar Wild Rift no celular.
 * Quando affiliateUrl estiver vazio, o card aparece em modo pronto para configurar
 * (sem redirecionar para links falsos).
 */
export function AffiliateAccessoriesSection() {
  return (
    <section
      aria-labelledby="accessories-title"
      className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-10 md:pb-12"
    >
      <div className="pt-8 border-t border-white/[0.07]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
              <h2
                id="accessories-title"
                className="font-display text-lg sm:text-xl font-semibold text-white"
              >
                Acessórios recomendados para o Rift
              </h2>
              <span className="text-[11px] font-medium text-[#E6B34B]">
                · Publicidade / Afiliados
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              Itens práticos para jogar Wild Rift no celular. Se você comprar por um link aqui, podemos receber comissão sem custo extra para você.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {AFFILIATE_ACCESSORIES.map((item) => {
            const hasLink = Boolean(item.affiliateUrl.trim());
            return (
              <article
                key={item.id}
                className="rounded-xl bg-[#121B2B]/80 border border-white/[0.07] p-4 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0E1624] border border-white/[0.08] flex items-center justify-center shrink-0">
                    <AccessoryGlyph icon={item.icon} />
                  </div>
                  <span className="text-[11px] text-slate-500">
                    {item.category} · {item.storeLabel}
                  </span>
                </div>

                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-white leading-snug mb-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.benefit}
                  </p>
                </div>

                {hasLink ? (
                  <a
                    href={item.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-lg bg-[#182336] border border-[#E6B34B]/35 text-xs font-medium text-[#E6B34B] hover:bg-[#E6B34B]/10 transition-colors"
                  >
                    Ver na {item.storeLabel}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <div className="h-9 px-3 rounded-lg bg-[#0E1624] border border-white/[0.06] flex items-center justify-center text-[11px] text-slate-500">
                    Link de afiliado em breve
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
