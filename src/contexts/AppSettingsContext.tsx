import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  Language,
  Theme,
  TRANSLATIONS,
  TranslationDict,
} from '../i18n/translations';

const LANG_STORAGE_KEY = 'riftguia_lang_v1';

interface AppSettingsContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: TranslationDict;
}

const AppSettingsContext = createContext<AppSettingsContextValue | null>(null);

export function AppSettingsProvider({ children }: { children: ReactNode }) {
  // Preferência explícita: SEMPRE abrir no tema escuro ao entrar no site.
  // Não persistimos tema claro no localStorage para respeitar essa escolha.
  const [theme, setTheme] = useState<Theme>('dark');

  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'pt') return saved;
    } catch {
      // ignora erro de armazenamento local
    }
    return 'pt';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignora erro de armazenamento local
    }
  }, [lang]);

  const value = useMemo<AppSettingsContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme: () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
      lang,
      setLang: (next) => setLangState(next),
      toggleLang: () => setLangState((prev) => (prev === 'pt' ? 'en' : 'pt')),
      t: TRANSLATIONS[lang],
    }),
    [theme, lang]
  );

  return (
    <AppSettingsContext.Provider value={value}>
      {children}
    </AppSettingsContext.Provider>
  );
}

export function useAppSettings() {
  const ctx = useContext(AppSettingsContext);
  if (!ctx) {
    throw new Error('useAppSettings must be used inside AppSettingsProvider');
  }
  return ctx;
}
