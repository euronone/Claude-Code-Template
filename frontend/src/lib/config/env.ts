/**
 * Typed environment variable access.
 * All public env vars are validated and defaulted here.
 * Never access process.env directly elsewhere in the frontend.
 */
export const env = {
  /** Base URL for the REST API */
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1",

  /** WebSocket endpoint URL */
  wsUrl: process.env.NEXT_PUBLIC_WS_URL ?? "ws://localhost:8000/ws",

  /** Application display name */
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? "AI Support Copilot",

  /** Maximum upload file size in bytes (default: 10 MB) */
  uploadMaxSize: Number(process.env.NEXT_PUBLIC_UPLOAD_MAX_SIZE ?? 10485760),

  /** Whether the app is running in production */
  isProduction: process.env.NODE_ENV === "production",

  /** Whether the app is running in development */
  isDevelopment: process.env.NODE_ENV === "development",

  /** Sentry DSN for error tracking (optional) */
  sentryDsn: process.env.NEXT_PUBLIC_SENTRY_DSN ?? "",

  /** Analytics tracking ID (optional) */
  analyticsId: process.env.NEXT_PUBLIC_ANALYTICS_ID ?? "",
} as const;
