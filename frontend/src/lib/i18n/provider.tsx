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
import { DEFAULT_LOCALE, type LocaleCode } from "./config";
import {
  loadTranslations,
  resolveTranslation,
  type TranslationDictionary,
} from "./translations";

interface I18nContextValue {
  /** Current active locale. */
  locale: LocaleCode;
  /** Change the active locale. Triggers translation loading. */
  setLocale: (locale: LocaleCode) => void;
  /**
   * Translate a key with optional interpolation parameters.
   * Returns the key itself if no translation is found.
   */
  t: (key: string, params?: Record<string, string | number>) => string;
  /** Whether translations are currently loading. */
  isLoading: boolean;
}

const I18nContext = createContext<I18nContextValue | null>(null);

interface I18nProviderProps {
  children: ReactNode;
  /** Initial locale. Defaults to DEFAULT_LOCALE. */
  initialLocale?: LocaleCode;
  /** Pre-loaded translations to avoid an initial fetch. */
  initialTranslations?: TranslationDictionary;
}

/**
 * i18n context provider that manages locale state and translation loading.
 * Wrap your app (or a subtree) with this provider to enable the `useI18n` hook.
 *
 * @example
 * <I18nProvider initialLocale="en-US">
 *   <App />
 * </I18nProvider>
 */
export function I18nProvider({
  children,
  initialLocale,
  initialTranslations,
}: I18nProviderProps) {
  const [locale, setLocaleState] = useState<LocaleCode>(
    initialLocale ?? DEFAULT_LOCALE
  );
  const [dictionary, setDictionary] = useState<TranslationDictionary>(
    initialTranslations ?? {}
  );
  const [isLoading, setIsLoading] = useState(!initialTranslations);

  useEffect(() => {
    let cancelled = false;

    setIsLoading(true);

    loadTranslations(locale)
      .then((dict) => {
        if (!cancelled) {
          setDictionary(dict);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [locale]);

  const setLocale = useCallback((newLocale: LocaleCode) => {
    setLocaleState(newLocale);

    // Persist preference
    if (typeof window !== "undefined") {
      localStorage.setItem("preferred_locale", newLocale);
    }
  }, []);

  const t = useCallback(
    (key: string, params?: Record<string, string | number>): string => {
      return resolveTranslation(dictionary, key, params);
    },
    [dictionary]
  );

  const value = useMemo<I18nContextValue>(
    () => ({ locale, setLocale, t, isLoading }),
    [locale, setLocale, t, isLoading]
  );

  return (
    <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
  );
}

/**
 * Hook to access i18n context.
 * Must be used within an I18nProvider.
 *
 * @example
 * const { t, locale, setLocale } = useI18n();
 * return <h1>{t("dashboard.title")}</h1>;
 */
export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);

  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider");
  }

  return context;
}
