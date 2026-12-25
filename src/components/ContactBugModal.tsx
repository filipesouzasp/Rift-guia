import { useState } from 'react';
import { Bug, Check, Copy, Mail, Send, X } from 'lucide-react';
import { SITE_CONTACT } from '../data/monetization';
import { useAppSettings } from '../contexts/AppSettingsContext';

type ContactTopic = 'bug' | 'build' | 'suggestion' | 'contact';

interface ContactBugModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactBugModal({ open, onClose }: ContactBugModalProps) {
  const { lang } = useAppSettings();
  const [topic, setTopic] = useState<ContactTopic>('bug');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  if (!open) return null;

  const isEn = lang === 'en';

  const topics: { id: ContactTopic; label: string; subject: string }[] = [
    {
      id: 'bug',
      label: isEn ? 'Bug / Error' : 'Bug / Erro',
      subject: isEn ? '[RiftGuia] Bug report' : '[RiftGuia] Relato de bug',
    },
    {
      id: 'build',
      label: isEn ? 'Wrong build / item' : 'Build ou item incorreto',
      subject: isEn ? '[RiftGuia] Build or item correction' : '[RiftGuia] Correção de build/item',
    },
    {
      id: 'suggestion',
      label: isEn ? 'Suggestion' : 'Sugestão',
      subject: isEn ? '[RiftGuia] Suggestion' : '[RiftGuia] Sugestão',
    },
    {
      id: 'contact',
      label: isEn ? 'Contact / Other' : 'Contato / Outro',
      subject: isEn ? '[RiftGuia] Contact' : '[RiftGuia] Contato',
    },
  ];

  const selectedTopic = topics.find((item) => item.id === topic) || topics[0];
  const email = SITE_CONTACT.email || 'filipe.souza.sp1991@gmail.com';
  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
    selectedTopic.subject
  )}&body=${encodeURIComponent(
    message.trim() ||
      (isEn
        ? 'Hi! I would like to report/suggest:\n\n'
        : 'Olá! Gostaria de reportar ou sugerir:\n\n')
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // ignora erro de clipboard restrito
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm p-4 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-bug-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#121B2B] border border-white/10 overflow-hidden shadow-2xl">
        <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Bug className="w-5 h-5 text-[#E6B34B]" />
            <div>
              <h2
                id="contact-bug-modal-title"
                className="font-display text-lg font-bold text-white"
              >
                {isEn ? 'Report a Bug or Contact' : 'Reportar Bug ou Contato'}
              </h2>
              <p className="text-xs text-slate-400">
                {isEn
                  ? 'Send errors, missing items, or suggestions directly.'
                  : 'Envie erros, itens faltando, dúvidas ou sugestões direto por e-mail.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close' : 'Fechar'}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.05] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Email box */}
          <div className="rounded-xl bg-[#0E1624] border border-white/[0.08] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Mail className="w-4 h-4 text-[#E6B34B] shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] text-slate-400">
                  {isEn ? 'Direct email' : 'E-mail direto'}
                </div>
                <div className="text-sm font-mono text-white truncate">
                  {email}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => void handleCopyEmail()}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#182336] border border-white/10 text-xs font-medium text-slate-200 hover:border-[#E6B34B]/50 hover:text-white transition-colors shrink-0 cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#34D399]" />
                  <span>{isEn ? 'Copied!' : 'Copiado!'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Copy email' : 'Copiar e-mail'}</span>
                </>
              )}
            </button>
          </div>

          {/* Topic selection */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-200 block">
              {isEn ? 'What is this about?' : 'Qual é o assunto?'}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {topics.map((item) => {
                const active = topic === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTopic(item.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors text-left cursor-pointer min-h-[40px] ${
                      active
                        ? 'bg-[#E6B34B]/15 border-[#E6B34B] text-white font-semibold'
                        : 'bg-[#0E1624] border-white/[0.08] text-slate-300 hover:text-white hover:border-white/20'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional message */}
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-slate-200">
              {isEn ? 'Message (optional)' : 'Descreva rapidinho (opcional)'}
            </span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              placeholder={
                isEn
                  ? 'e.g. Missing item X, bug when opening champion Y on mobile...'
                  : 'Ex.: Faltando tal item, erro ao abrir campeão X no celular, sugestão de melhoria...'
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0E1624] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:border-[#E6B34B] outline-none resize-none"
            />
          </label>

          {/* Actions */}
          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 pt-2 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-[#182336] border border-white/10 text-sm font-medium text-slate-200 hover:text-white cursor-pointer"
            >
              {isEn ? 'Close' : 'Fechar'}
            </button>
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#E6B34B] text-[#0B111C] text-sm font-semibold hover:bg-[#F0C466] transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {isEn ? 'Open Email App' : 'Enviar e-mail'}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
