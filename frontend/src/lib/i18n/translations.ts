import { DEFAULT_LOCALE, type LocaleCode } from "./config";

/**
 * Translation dictionary type.
 * Supports nested keys for organized namespacing.
 */
export type TranslationDictionary = Record<string, string | TranslationDictionary>;

/** Cache for loaded translation dictionaries. */
const translationCache = new Map<string, TranslationDictionary>();

/**
 * Loads a translation dictionary for a given locale.
 * Translation files are expected at `/locales/{locale}.json`.
 *
 * Results are cached in memory to avoid redundant network requests.
 *
 * @param locale - BCP 47 locale code
 * @returns The translation dictionary
 */
export async function loadTranslations(
  locale: LocaleCode
): Promise<TranslationDictionary> {
  if (translationCache.has(locale)) {
    return translationCache.get(locale)!;
  }

  try {
    const response = await fetch(`/locales/${locale}.json`);

    if (!response.ok) {
      console.warn(
        `[i18n] Failed to load translations for "${locale}", falling back to "${DEFAULT_LOCALE}"`
      );

      if (locale !== DEFAULT_LOCALE) {
        return loadTranslations(DEFAULT_LOCALE as LocaleCode);
      }

      return {};
    }

    const dictionary = (await response.json()) as TranslationDictionary;
    translationCache.set(locale, dictionary);
    return dictionary;
  } catch (error) {
    console.warn(`[i18n] Error loading translations for "${locale}":`, error);

    if (locale !== DEFAULT_LOCALE) {
      return loadTranslations(DEFAULT_LOCALE as LocaleCode);
    }

    return {};
  }
}

/**
 * Resolves a dot-notated key against a translation dictionary.
 *
 * @param dictionary - The loaded translations
 * @param key - Dot-notated path (e.g., "tickets.status.open")
 * @param params - Optional interpolation parameters
 * @returns The resolved string, or the key itself as fallback
 *
 * @example
 * resolveTranslation(dict, "greeting", { name: "Alice" })
 * // dict contains: { greeting: "Hello, {{name}}!" }
 * // Returns: "Hello, Alice!"
 */
export function resolveTranslation(
  dictionary: TranslationDictionary,
  key: string,
  params?: Record<string, string | number>
): string {
  const parts = key.split(".");
  let current: string | TranslationDictionary = dictionary;

  for (const part of parts) {
    if (typeof current !== "object" || current === null) {
      return key;
    }

    const value = current[part];
    if (value === undefined) {
      return key;
    }

    current = value;
  }

  if (typeof current !== "string") {
    return key;
  }

  // Interpolate {{param}} placeholders
  if (params) {
    return current.replace(/\{\{(\w+)\}\}/g, (match, paramKey: string) => {
      const paramValue = params[paramKey];
      return paramValue !== undefined ? String(paramValue) : match;
    });
  }

  return current;
}

/**
 * Clears the translation cache. Useful for testing or locale changes.
 */
export function clearTranslationCache(): void {
  translationCache.clear();
}
