/**
 * Feature flag definitions.
 * Flags can be toggled via environment variables or a remote config service.
 */

interface FeatureFlag {
  /** Unique key for the flag. */
  key: string;
  /** Human-readable description. */
  description: string;
  /** Default value when no override is present. */
  defaultValue: boolean;
}

const FLAG_DEFINITIONS: Record<string, FeatureFlag> = {
  AI_SUGGESTED_REPLIES: {
    key: "AI_SUGGESTED_REPLIES",
    description: "Show AI-generated reply suggestions to agents",
    defaultValue: true,
  },
  SENTIMENT_ANALYSIS: {
    key: "SENTIMENT_ANALYSIS",
    description: "Display customer sentiment indicators on tickets",
    defaultValue: true,
  },
  VOICE_CHANNEL: {
    key: "VOICE_CHANNEL",
    description: "Enable the voice/phone channel integration",
    defaultValue: false,
  },
  CUSTOMER_SELF_SERVICE: {
    key: "CUSTOMER_SELF_SERVICE",
    description: "Allow customers to resolve tickets via self-service KB",
    defaultValue: true,
  },
  ADVANCED_ANALYTICS: {
    key: "ADVANCED_ANALYTICS",
    description: "Show advanced analytics dashboards for admins",
    defaultValue: false,
  },
  CSAT_SURVEY: {
    key: "CSAT_SURVEY",
    description: "Send CSAT surveys after ticket resolution",
    defaultValue: true,
  },
  MULTI_LANGUAGE: {
    key: "MULTI_LANGUAGE",
    description: "Enable multi-language support in the UI",
    defaultValue: false,
  },
} as const;

/** All known feature flag keys. */
export type FeatureFlagKey = keyof typeof FLAG_DEFINITIONS;

/**
 * Runtime overrides loaded from environment variables.
 * Environment variable format: NEXT_PUBLIC_FF_{FLAG_KEY}=true|false
 */
function getEnvOverride(key: string): boolean | undefined {
  const envKey = `NEXT_PUBLIC_FF_${key}`;
  const value =
    typeof window === "undefined"
      ? process.env[envKey]
      : // In the browser, Next.js inlines NEXT_PUBLIC_ vars at build time
        (process.env[envKey] as string | undefined);

  if (value === "true") return true;
  if (value === "false") return false;
  return undefined;
}

/**
 * Checks whether a feature flag is enabled.
 *
 * Resolution order:
 * 1. Environment variable override (NEXT_PUBLIC_FF_{KEY})
 * 2. Default value from flag definition
 */
export function isFeatureEnabled(key: FeatureFlagKey): boolean {
  const definition = FLAG_DEFINITIONS[key];
  if (!definition) {
    return false;
  }

  const override = getEnvOverride(key);
  if (override !== undefined) {
    return override;
  }

  return definition.defaultValue;
}

/**
 * Returns all feature flags with their current resolved values.
 * Useful for debugging and admin panels.
 */
export function getAllFeatureFlags(): Record<string, boolean> {
  const result: Record<string, boolean> = {};

  for (const key of Object.keys(FLAG_DEFINITIONS)) {
    result[key] = isFeatureEnabled(key as FeatureFlagKey);
  }

  return result;
}
