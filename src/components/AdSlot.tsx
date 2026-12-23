import { useEffect, useRef } from 'react';
import { ADSENSE_CONFIG } from '../data/monetization';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface AdSlotProps {
  slotKey: keyof typeof ADSENSE_CONFIG.slots;
  consentGranted: boolean;
  className?: string;
}

/**
 * Espaço reservado para anúncios do Google AdSense.
 * Permanece invisível enquanto ADSENSE_CONFIG.enabled for false
 * ou enquanto o visitante não aceitar cookies de publicidade (LGPD/ANPD).
 */
export function AdSlot({ slotKey, consentGranted, className = '' }: AdSlotProps) {
  const pushedRef = useRef(false);
  const slotId = ADSENSE_CONFIG.slots[slotKey];
  const isActive =
    consentGranted &&
    ADSENSE_CONFIG.enabled &&
    Boolean(ADSENSE_CONFIG.clientId.trim()) &&
    Boolean(slotId.trim());

  useEffect(() => {
    if (!isActive || pushedRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // ignora erro se o script do AdSense ainda não carregou ou foi bloqueado
    }
  }, [isActive]);

  if (!isActive) return null;

  return (
    <div
      className={`max-w-6xl mx-auto px-4 sm:px-6 py-4 ${className}`}
      aria-label="Publicidade"
    >
      <div className="text-[10px] text-slate-500 text-center mb-1">
        Publicidade
      </div>
      <div className="rounded-xl bg-[#121B2B]/60 border border-white/[0.06] overflow-hidden min-h-[90px] flex items-center justify-center">
        <ins
          className="adsbygoogle"
          style={{ display: 'block', width: '100%' }}
          data-ad-client={ADSENSE_CONFIG.clientId}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}
