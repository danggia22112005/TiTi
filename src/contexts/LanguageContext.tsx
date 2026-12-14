"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import en from "@/locales/en.json";
import vi from "@/locales/vi.json";
import es from "@/locales/es.json";
import ja from "@/locales/ja.json";
import ko from "@/locales/ko.json";

export type Locale = "en" | "vi" | "es" | "ja" | "ko";
export type Dictionary = typeof en;

export interface LocaleOption {
  locale: Locale;
  code: string;
  label: string;
  flag: string;
}

export const SUPPORTED_LOCALES: LocaleOption[] = [
  { locale: "en", code: "EN", label: "English", flag: "🇺🇸" },
  { locale: "vi", code: "VI", label: "Tiếng Việt", flag: "🇻🇳" },
  { locale: "es", code: "ES", label: "Español", flag: "🇪🇸" },
  { locale: "ja", code: "JA", label: "日本語", flag: "🇯🇵" },
  { locale: "ko", code: "KO", label: "한국어", flag: "🇰🇷" },
];

const DICTIONARIES: Record<Locale, Dictionary> = {
  en,
  vi,
  es,
  ja,
  ko,
};

const STORAGE_KEY = "titi_studio_locale";
const DEFAULT_LOCALE: Locale = "en";

function isValidLocale(value: string | null): value is Locale {
  return (
    value === "en" ||
    value === "vi" ||
    value === "es" ||
    value === "ja" ||
    value === "ko"
  );
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: Dictionary;
  currentOption: LocaleOption;
  options: LocaleOption[];
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  t: DICTIONARIES[DEFAULT_LOCALE],
  currentOption: SUPPORTED_LOCALES[0],
  options: SUPPORTED_LOCALES,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isValidLocale(saved)) {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      } else {
        document.documentElement.lang = DEFAULT_LOCALE;
      }
    } catch {
      // Ignore storage restrictions (e.g. private browsing)
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
  }, []);

  const value = useMemo<LanguageContextValue>(() => {
    const currentOption =
      SUPPORTED_LOCALES.find((item) => item.locale === locale) ??
      SUPPORTED_LOCALES[0];
    return {
      locale,
      setLocale,
      t: DICTIONARIES[locale],
      currentOption,
      options: SUPPORTED_LOCALES,
    };
  }, [locale, setLocale]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
