/** Admin configuration and branding types. */

import type { UUID, Timestamp } from "./common.types";

/** Admin platform configuration. */
export type AdminConfig = {
  id: UUID;
  maxConcurrentConversationsPerAgent: number;
  autoAssignEnabled: boolean;
  businessHoursEnabled: boolean;
  businessHours: BusinessHoursEntry[];
  defaultLanguage: string;
  supportedLanguages: string[];
  updatedAt: Timestamp;
};

/** Business hours for a single day. */
export type BusinessHoursEntry = {
  dayOfWeek: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  isOpen: boolean;
  openTime: string;
  closeTime: string;
};

/** Brand customization configuration. */
export type BrandConfig = {
  id: UUID;
  companyName: string;
  logoUrl: string | null;
  faviconUrl: string | null;
  primaryColor: string;
  accentColor: string;
  widgetPosition: "bottom-left" | "bottom-right";
  widgetGreeting: string;
  emailFromName: string;
  emailFromAddress: string;
  updatedAt: Timestamp;
};

/** Locale and internationalization configuration. */
export type LocaleConfig = {
  id: UUID;
  locale: string;
  languageName: string;
  direction: "ltr" | "rtl";
  dateFormat: string;
  timeFormat: string;
  timezone: string;
  isDefault: boolean;
};
