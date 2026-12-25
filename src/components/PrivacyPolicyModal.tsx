import { Shield, X } from 'lucide-react';
import { SITE_CONTACT } from '../data/monetization';
import { useAppSettings } from '../contexts/AppSettingsContext';

export type CookieConsent = 'unset' | 'essential' | 'accepted';

interface PrivacyPolicyModalProps {
  open: boolean;
  onClose: () => void;
  cookieConsent: CookieConsent;
  onChangeConsent: (next: CookieConsent) => void;
}

export function PrivacyPolicyModal({
  open,
  onClose,
  cookieConsent,
  onChangeConsent,
}: PrivacyPolicyModalProps) {
  const { t } = useAppSettings();
  if (!open) return null;

  const consentLabel =
    cookieConsent === 'accepted'
      ? t.privChoiceAccepted
      : cookieConsent === 'essential'
      ? t.privChoiceEssential
      : t.privChoiceUnset;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm p-4 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
    >
      <div className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl bg-[#121B2B] border border-white/10 overflow-hidden">
        <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-[#E6B34B]" />
            <div>
              <h2
                id="privacy-modal-title"
                className="font-display text-lg font-bold text-white"
              >
                {t.privTitle}
              </h2>
              <p className="text-xs text-slate-400">
                {t.privUpdated(SITE_CONTACT.lastUpdated)}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label={t.closeLabel}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.05] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-sm text-slate-300 leading-relaxed">
          <section className="space-y-1.5">
            <h3 className="font-display font-semibold text-white">
              1. Dados salvos e aba Comunidade
            </h3>
            <p>
              Para consultar guias, builds, counters, patch notes e modos de jogo, o <strong>RiftGuia</strong> não exige cadastro — seus <strong>Favoritos</strong> e preferências ficam apenas no navegador do seu aparelho (<code>localStorage</code>). Se você optar por entrar com Google na aba <strong>Comunidade</strong> para postar ou curtir builds, armazenamos apenas seu identificador de conta, o apelido público escolhido e o conteúdo das builds enviadas no Firebase Firestore. <strong>Seu e-mail nunca é exibido publicamente</strong> nem salvo nas builds.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="font-display font-semibold text-white">
              2. Modo aplicativo (PWA) e cache offline
            </h3>
            <p>
              Ao instalar ou navegar no RiftGuia, arquivos do site e imagens oficiais de campeões, itens e runas podem ser mantidos em cache local para carregamento rápido e uso com internet instável.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="font-display font-semibold text-white">
              3. Cookies e publicidade (Google AdSense)
            </h3>
            <p>
              Quando a publicidade for ativada, parceiros como o Google AdSense só carregarão anúncios e cookies não essenciais após o seu consentimento explícito. Você pode desativar anúncios personalizados também nas{' '}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E6B34B] hover:underline"
              >
                Configurações de Anúncios do Google
              </a>
              .
            </p>
            <div className="rounded-xl bg-[#0E1624] border border-white/[0.08] p-3.5 mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs">
                <div className="text-slate-400">{t.privCurrentChoice}</div>
                <div className="text-white font-medium">{consentLabel}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onChangeConsent('essential')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    cookieConsent === 'essential'
                      ? 'bg-[#182336] border-[#E6B34B]/50 text-[#E6B34B]'
                      : 'border-white/10 text-slate-300 hover:text-white'
                  }`}
                >
                  {t.cookieEssential}
                </button>
                <button
                  onClick={() => onChangeConsent('accepted')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    cookieConsent === 'accepted'
                      ? 'bg-[#E6B34B] border-[#E6B34B] text-[#0B111C] font-semibold'
                      : 'border-white/10 text-slate-300 hover:text-white'
                  }`}
                >
                  {t.cookieAccept}
                </button>
              </div>
            </div>
          </section>

          <section className="space-y-1.5">
            <h3 className="font-display font-semibold text-white">
              4. Seus direitos pela LGPD (Lei nº 13.709/2018)
            </h3>
            <p>
              Você tem direito de confirmar, acessar, corrigir ou excluir seus dados e builds publicadas a qualquer momento (inclusive diretamente pelos botões <strong>Editar</strong> e <strong>Excluir</strong> na aba Comunidade), bem como revogar o consentimento de cookies acima. Para apagar favoritos e preferências locais, basta limpar os dados do site no navegador.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="font-display font-semibold text-white">
              5. Publicidade e links de afiliados (CONAR / CDC)
            </h3>
            <p>
              A seção de acessórios recomendados é identificada como <strong>Publicidade / Afiliados</strong> e pode conter links da Amazon, Shopee ou Mercado Livre. Se você comprar por meio deles, o RiftGuia pode receber uma pequena comissão — <strong>sem nenhum custo adicional para você</strong>.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="font-display font-semibold text-white">
              6. Sobre os números do meta
            </h3>
            <p>
              As taxas de vitória, popularidade e banimento exibidas neste guia são <strong>estimativas de referência editorial</strong> para o Patch 7.3 e não representam estatísticas oficiais em tempo real da Riot Games.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="font-display font-semibold text-white">
              7. Aviso oficial (Riot Games — Legal Jibber Jabber)
            </h3>
            <p>
              O <strong>RiftGuia</strong> foi criado sob a política{' '}
              <em>&ldquo;Legal Jibber Jabber&rdquo;</em> da Riot Games usando ativos de propriedade da Riot Games. A <strong>Riot Games não endossa nem patrocina este projeto</strong>. League of Legends e Wild Rift são marcas registradas da Riot Games, Inc.
            </p>
          </section>

          {SITE_CONTACT.email && (
            <section className="space-y-1.5">
              <h3 className="font-display font-semibold text-white">8. Contato</h3>
              <p>
                Dúvidas sobre privacidade ou parcerias:{' '}
                <a
                  href={`mailto:${SITE_CONTACT.email}`}
                  className="text-[#E6B34B] hover:underline"
                >
                  {SITE_CONTACT.email}
                </a>
              </p>
            </section>
          )}
        </div>

        <div className="px-5 py-3.5 border-t border-white/[0.08] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#E6B34B] text-[#0B111C] text-sm font-semibold hover:bg-[#F0C466] transition-colors cursor-pointer"
          >
            {t.privClose}
          </button>
        </div>
      </div>
    </div>
  );
}
