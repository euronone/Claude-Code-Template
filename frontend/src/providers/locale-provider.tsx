"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type TranslationMap = Record<string, string>;

interface LocaleContextValue {
  locale: string;
  setLocale: (locale: string) => void;
  t: (key: string, fallback?: string) => string;
  isLoading: boolean;
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

const DEFAULT_LOCALE = "en";
const STORAGE_KEY = "locale";

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<string>(DEFAULT_LOCALE);
  const [translations, setTranslations] = useState<TranslationMap>({});
  const [isLoading, setIsLoading] = useState(true);

  const loadTranslations = useCallback(async (lang: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(`/locales/${lang}.json`);
      if (!response.ok) {
        throw new Error(`Failed to load locale: ${lang}`);
      }
      const data = (await response.json()) as TranslationMap;
      setTranslations(data);
    } catch {
      // Fall back to empty translations if load fails
      setTranslations({});
    } finally {
      setIsLoading(false);
    }
  }, []);

  /** Restore locale from localStorage on mount. */
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const initialLocale = stored ?? DEFAULT_LOCALE;
    setLocaleState(initialLocale);
    void loadTranslations(initialLocale);
  }, [loadTranslations]);

  const setLocale = useCallback(
    (newLocale: string) => {
      setLocaleState(newLocale);
      localStorage.setItem(STORAGE_KEY, newLocale);
      void loadTranslations(newLocale);
    },
    [loadTranslations],
  );

  const t = useCallback(
    (key: string, fallback?: string): string => {
      return translations[key] ?? fallback ?? key;
    },
    [translations],
  );

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, setLocale, t, isLoading }),
    [locale, setLocale, t, isLoading],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return ctx;
}
