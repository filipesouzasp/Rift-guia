import { useState } from 'react';
import { Download, Smartphone, X, Share, MoreVertical } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function InstallAppStrip({ onOpenMiniGuide }: { onOpenMiniGuide: () => void }) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  const handleInstallClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <div className="rounded-2xl bg-[#121B2B] border border-[#E6B34B]/25 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <img
            src="/pwa-192x192.png"
            alt="Ícone do app RiftGuia"
            className="w-12 h-12 rounded-xl shrink-0 border border-white/10"
          />
          <div className="min-w-0">
            <h2 className="font-display font-semibold text-white text-base">
              {isInstalled
                ? 'App pronto para usar durante a partida'
                : 'Instale o RiftGuia no celular'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-snug">
              {isInstalled
                ? 'Ative o Modo Mini Guia e deixe em janela flutuante no Android ao lado do Wild Rift.'
                : 'Abre em tela cheia com ícone próprio, salva imagens offline e tem o Modo Mini Guia.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
          <button
            onClick={onOpenMiniGuide}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0E1624] border border-white/10 text-sm font-medium text-white hover:border-[#E6B34B]/50 transition-colors min-h-[44px] whitespace-nowrap cursor-pointer"
          >
            <Smartphone className="w-4 h-4 text-[#E6B34B]" />
            Mini Guia
          </button>

          {!isInstalled && (
            <button
              onClick={handleInstallClick}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#E6B34B] text-[#0B111C] text-sm font-semibold hover:bg-[#F0C466] transition-colors min-h-[44px] whitespace-nowrap cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Instalar App
            </button>
          )}
        </div>
      </div>

      {/* Modal com passo a passo para Android / iPhone + janela flutuante */}
      {showGuide && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm p-4 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-[#121B2B] border border-white/10 p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/pwa-192x192.png"
                  alt="RiftGuia"
                  className="w-11 h-11 rounded-xl border border-white/10"
                />
                <div>
                  <h3 id="install-guide-title" className="font-display text-lg font-bold text-white">
                    Instalar o RiftGuia
                  </h3>
                  <p className="text-xs text-slate-400">Grátis · Android e iPhone</p>
                </div>
              </div>
              <button
                onClick={() => setShowGuide(false)}
                aria-label="Fechar"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.05] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="rounded-xl bg-[#0E1624] border border-white/[0.06] p-4 space-y-2 text-sm text-slate-300">
                <div className="font-semibold text-white flex items-center gap-2">
                  <Share className="w-4 h-4 text-[#E6B34B]" />
                  No iPhone (Safari)
                </div>
                <p>1. Toque no ícone de <strong>Compartilhar</strong> na barra inferior.</p>
                <p>2. Role para baixo e toque em <strong>Adicionar à Tela de Início</strong>.</p>
                <p>3. Toque em <strong>Adicionar</strong> no canto superior direito.</p>
              </div>
            ) : (
              <div className="rounded-xl bg-[#0E1624] border border-white/[0.06] p-4 space-y-2 text-sm text-slate-300">
                <div className="font-semibold text-white flex items-center gap-2">
                  <MoreVertical className="w-4 h-4 text-[#E6B34B]" />
                  No Android (Chrome)
                </div>
                <p>1. Toque nos <strong>3 pontinhos (⋮)</strong> no canto superior direito.</p>
                <p>2. Escolha <strong>Instalar aplicativo</strong> ou <strong>Adicionar à tela inicial</strong>.</p>
                <p>3. Confirme em <strong>Instalar</strong>.</p>
              </div>
            )}

            <div className="rounded-xl bg-[#0E1624] border border-[#E6B34B]/20 p-4 space-y-1.5 text-xs text-slate-300">
              <div className="font-semibold text-[#E6B34B]">
                Dica para usar junto com o Wild Rift
              </div>
              <p>
                No Android (Samsung, Xiaomi, Motorola), você pode abrir o <strong>RiftGuia</strong> em <strong>janela flutuante / pop-up</strong> pela tela de apps recentes e ativar o <strong>Modo Mini Guia</strong> para ver a build no canto sem sair do jogo.
              </p>
            </div>

            <button
              onClick={() => setShowGuide(false)}
              className="w-full h-11 rounded-xl bg-[#E6B34B] text-[#0B111C] text-sm font-semibold hover:bg-[#F0C466] transition-colors cursor-pointer"
            >
              Entendi
            </button>
          </div>
        </div>
      )}
    </>
  );
}
