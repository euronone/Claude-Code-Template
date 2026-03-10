import { env } from "@/lib/config/env";

/**
 * Normalized API error returned by the client.
 */
export interface ApiError {
  status: number;
  message: string;
  code: string;
  details?: Record<string, unknown>;
}

/**
 * Typed API response wrapper.
 */
export interface ApiResponse<T> {
  data: T;
  meta?: {
    page?: number;
    pageSize?: number;
    total?: number;
  };
}

/** Options for individual API requests. */
interface RequestOptions {
  headers?: Record<string, string>;
  signal?: AbortSignal;
  /** Skip automatic token refresh on 401. */
  skipAuthRefresh?: boolean;
}

/**
 * Generates a unique correlation ID for request tracing.
 */
function generateCorrelationId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

/**
 * Retrieves the stored access token from cookies or localStorage.
 */
function getAccessToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  // Try cookie first
  // Try auth-token cookie first (set by auth provider)
  const cookieMatch = document.cookie.match(
    /(?:^|;\s*)auth-token=([^;]*)/
  );
  if (cookieMatch?.[1]) {
    return decodeURIComponent(cookieMatch[1]);
  }

  // Fall back to localStorage
  return localStorage.getItem("access_token");
}

/**
 * Attempts to refresh the access token using the refresh token.
 * Returns the new access token or null if refresh fails.
 */
async function refreshAccessToken(): Promise<string | null> {
  try {
    const refreshToken = localStorage.getItem("refresh_token");
    if (!refreshToken) {
      return null;
    }

    const response = await fetch(`${env.apiUrl}/auth/refresh`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
    });

    if (!response.ok) {
      return null;
    }

    const body = (await response.json()) as { success: boolean; data: { accessToken: string } };

    if (body.success && body.data.accessToken) {
      const newToken = body.data.accessToken;
      localStorage.setItem("access_token", newToken);
      // Update cookie for middleware
      document.cookie = `auth-token=${encodeURIComponent(newToken)}; path=/; max-age=86400; SameSite=Lax`;
      return newToken;
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Normalizes fetch errors and API error responses into a consistent ApiError.
 */
async function normalizeError(response: Response): Promise<ApiError> {
  let message = "An unexpected error occurred";
  let code = "UNKNOWN_ERROR";
  let details: Record<string, unknown> | undefined;

  try {
    const body = (await response.json()) as Record<string, unknown>;
    // Backend returns { success: false, error: { code, message, details } }
    const errorObj = body.error as Record<string, unknown> | undefined;
    if (errorObj) {
      message = typeof errorObj.message === "string" ? errorObj.message : response.statusText;
      code = typeof errorObj.code === "string" ? errorObj.code : `HTTP_${response.status}`;
      details = typeof errorObj.details === "object" && errorObj.details !== null
        ? (errorObj.details as Record<string, unknown>)
        : undefined;
    } else {
      message = typeof body.message === "string" ? body.message : response.statusText;
      code = typeof body.code === "string" ? body.code : `HTTP_${response.status}`;
    }
  } catch {
    message = response.statusText || message;
    code = `HTTP_${response.status}`;
  }

  return { status: response.status, message, code, details };
}

/**
 * Base API client for making typed HTTP requests.
 *
 * Features:
 * - Typed generics for request/response bodies
 * - JWT auth header injection
 * - Automatic token refresh on 401
 * - Correlation ID (X-Correlation-ID) header on every request
 * - Error normalization to ApiError type
 */
class ApiClient {
  private baseUrl: string;
  private refreshPromise: Promise<string | null> | null = null;

  constructor(baseUrl: string = env.apiUrl) {
    this.baseUrl = baseUrl;
  }

  /**
   * Core fetch wrapper with auth, correlation ID, and error handling.
   */
  private async request<T>(
    method: string,
    path: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<T> {
    const url = `${this.baseUrl}${path}`;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      "X-Correlation-ID": generateCorrelationId(),
      ...options?.headers,
    };

    const token = getAccessToken();
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const fetchOptions: RequestInit = {
      method,
      headers,
      credentials: "include",
      signal: options?.signal,
    };

    if (body !== undefined && method !== "GET" && method !== "DELETE") {
      fetchOptions.body = JSON.stringify(body);
    }

    let response: Response;

    try {
      response = await fetch(url, fetchOptions);
    } catch (error) {
      throw {
        status: 0,
        message:
          error instanceof Error ? error.message : "Network request failed",
        code: "NETWORK_ERROR",
      } satisfies ApiError;
    }

    // Handle 401 with automatic token refresh
    if (response.status === 401 && !options?.skipAuthRefresh) {
      const newToken = await this.handleTokenRefresh();

      if (newToken) {
        headers["Authorization"] = `Bearer ${newToken}`;
        const retryResponse = await fetch(url, {
          ...fetchOptions,
          headers,
        });

        if (!retryResponse.ok) {
          throw await normalizeError(retryResponse);
        }

        return (await retryResponse.json()) as T;
      }

      throw await normalizeError(response);
    }

    if (!response.ok) {
      throw await normalizeError(response);
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  }

  /**
   * Ensures only one token refresh is in-flight at a time.
   */
  private async handleTokenRefresh(): Promise<string | null> {
    if (!this.refreshPromise) {
      this.refreshPromise = refreshAccessToken().finally(() => {
        this.refreshPromise = null;
      });
    }

    return this.refreshPromise;
  }

  async get<T>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>("GET", path, undefined, options);
  }

  async post<T>(
    path: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<T> {
    return this.request<T>("POST", path, body, options);
  }

  async put<T>(
    path: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<T> {
    return this.request<T>("PUT", path, body, options);
  }

  async patch<T>(
    path: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<T> {
    return this.request<T>("PATCH", path, body, options);
  }

  async delete<T>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>("DELETE", path, undefined, options);
  }
}

/** Singleton API client instance. */
export const apiClient = new ApiClient();
