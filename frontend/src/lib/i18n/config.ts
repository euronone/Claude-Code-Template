/** Supported locale definition. */
export interface LocaleConfig {
  /** BCP 47 language tag (e.g., "en-US"). */
  code: string;
  /** Native language name for display. */
  label: string;
  /** Text direction. */
  direction: "ltr" | "rtl";
}

/** All locales supported by the application. */
export const SUPPORTED_LOCALES: readonly LocaleConfig[] = [
  { code: "en-US", label: "English", direction: "ltr" },
  { code: "es-ES", label: "Español", direction: "ltr" },
  { code: "fr-FR", label: "Français", direction: "ltr" },
  { code: "de-DE", label: "Deutsch", direction: "ltr" },
  { code: "pt-BR", label: "Português", direction: "ltr" },
  { code: "ja-JP", label: "日本語", direction: "ltr" },
  { code: "zh-CN", label: "中文", direction: "ltr" },
  { code: "ar-SA", label: "العربية", direction: "rtl" },
] as const;

/** Default locale used when no preference is set. */
export const DEFAULT_LOCALE = "en-US";

/** Extract locale codes as a union type. */
export type LocaleCode = (typeof SUPPORTED_LOCALES)[number]["code"];

/**
 * Returns the locale configuration for a given code.
 * Falls back to the default locale if not found.
 */
export function getLocaleConfig(code: string): LocaleConfig {
  const locale = SUPPORTED_LOCALES.find((l) => l.code === code);
  return locale ?? SUPPORTED_LOCALES[0];
}

/**
 * Checks whether a locale code is supported.
 */
export function isSupportedLocale(code: string): code is LocaleCode {
  return SUPPORTED_LOCALES.some((l) => l.code === code);
}
