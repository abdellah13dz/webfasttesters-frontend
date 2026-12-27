'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import en from './dictionaries/en';
import { isLanguage, localeFromPath, type Language } from './languages';
import { loadDictionary } from './load-dictionary';
import { apiFetch } from '@/lib/api';

export type { Language } from './languages';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRtl: boolean;
  dir: 'rtl' | 'ltr';
}

type Dictionaries = Partial<Record<Language, Record<string, string>>>;

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key,
  isRtl: false,
  dir: 'ltr',
});

export function useLanguage() {
  return useContext(LanguageContext);
}

function getTranslation(
  lang: Language,
  key: string,
  overrides: Record<string, Record<string, string>>,
  dictionaries: Dictionaries
): string {
  // An empty translation is a choice (nothing to show), so it must not fall through to the key.
  if (overrides[lang]?.[key]) {
    return overrides[lang][key];
  }
  return dictionaries[lang]?.[key] ?? en[key] ?? key;
}

const TRANSLATIONS_CACHE_KEY = 'ft_tr_overrides_v1';
const TRANSLATIONS_CACHE_TTL_MS = 24 * 60 * 60 * 1000;

async function loadLocaleOverrides(locale: Language): Promise<Record<string, string>> {
  try {
    const res = await apiFetch(`/api/translations?locale=${locale}`);
    if (!res.ok) return {};
    const data = await res.json();
    return data.overrides || {};
  } catch {
    return {};
  }
}

function readTranslationsCache(): Record<string, Record<string, string>> | null {
  try {
    const raw = sessionStorage.getItem(TRANSLATIONS_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at: number; data: Record<string, Record<string, string>> };
    if (Date.now() - parsed.at > TRANSLATIONS_CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeTranslationsCache(data: Record<string, Record<string, string>>): void {
  try {
    sessionStorage.setItem(
      TRANSLATIONS_CACHE_KEY,
      JSON.stringify({ at: Date.now(), data })
    );
  } catch {
    // ignore quota errors
  }
}

interface LanguageProviderProps {
  children: React.ReactNode;
  /** Set on the language pages, so the server renders them translated. */
  initialLanguage?: Language;
  initialMessages?: Record<string, string>;
}

export function LanguageProvider({ children, initialLanguage = 'en', initialMessages }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>(initialLanguage);
  const [overrides, setOverrides] = useState<Record<string, Record<string, string>>>({});
  const [dictionaries, setDictionaries] = useState<Dictionaries>(
    initialMessages ? { [initialLanguage]: initialMessages } : {}
  );

  /** Switches after the text has arrived, so nobody sees half a page in each language. */
  const activate = useCallback(async (lang: Language) => {
    if (lang !== 'en') {
      try {
        const dictionary = await loadDictionary(lang);
        setDictionaries((prev) => ({ ...prev, [lang]: dictionary }));
      } catch {
        return;
      }
    }
    setLanguageState(lang);
  }, []);

  useEffect(() => {
    try {
      const pageLanguage = localeFromPath(window.location.pathname);
      if (pageLanguage) {
        localStorage.setItem('ft-lang', pageLanguage);
        return;
      }
      const saved = localStorage.getItem('ft-lang');
      if (isLanguage(saved) && saved !== 'en') void activate(saved);
    } catch {
      /* storage can throw in private mode */
    }
  }, [activate]);

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const cached = readTranslationsCache();
    if (cached) {
      setOverrides(cached);
    }

    (async () => {
      try {
        if (cached?.[language]) {
          return;
        }
        const localeOverrides = await loadLocaleOverrides(language);
        setOverrides((prev) => {
          const next = { ...prev, [language]: localeOverrides };
          writeTranslationsCache(next);
          return next;
        });
      } catch {
        // Locale files remain the source of truth when API is unavailable
      }
    })();
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    void activate(lang);
    try {
      localStorage.setItem('ft-lang', lang);
    } catch {
      /* storage can throw in private mode */
    }
    if (overrides[lang]) return;
    void loadLocaleOverrides(lang)
      .then((localeOverrides) => {
        setOverrides((prev) => {
          const next = { ...prev, [lang]: localeOverrides };
          writeTranslationsCache(next);
          return next;
        });
      })
      .catch(() => {
        // Locale files remain the source of truth when API is unavailable
      });
  }, [overrides, activate]);

  const t = useCallback((key: string): string => {
    return getTranslation(language, key, overrides, dictionaries);
  }, [language, overrides, dictionaries]);

  const isRtl = language === 'ar';
  const dir = isRtl ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRtl, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}
