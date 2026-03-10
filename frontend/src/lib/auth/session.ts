/** Decoded JWT payload structure. */
export interface JwtPayload {
  sub: string;
  email: string;
  role: "customer" | "agent" | "admin";
  exp: number;
  iat: number;
  jti?: string;
}

/** Session information derived from the access token. */
export interface Session {
  userId: string;
  email: string;
  role: "customer" | "agent" | "admin";
  expiresAt: Date;
}

/**
 * Decodes a JWT token without verifying the signature.
 * Signature verification is handled server-side; this is used
 * only for reading claims on the client.
 *
 * @throws Error if the token cannot be decoded.
 */
export function decodeJwt(token: string): JwtPayload {
  const parts = token.split(".");
  if (parts.length !== 3) {
    throw new Error("Invalid JWT: expected 3 parts");
  }

  const payload = parts[1];
  const decoded = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
  const parsed = JSON.parse(decoded) as JwtPayload;

  return parsed;
}

/**
 * Checks whether a JWT token has expired.
 * Includes a 60-second buffer to account for clock skew.
 */
export function isTokenExpired(
  token: string,
  bufferSeconds: number = 60
): boolean {
  try {
    const payload = decodeJwt(token);
    const nowSeconds = Math.floor(Date.now() / 1000);
    return payload.exp <= nowSeconds + bufferSeconds;
  } catch {
    return true;
  }
}

/**
 * Retrieves the access token from cookies or localStorage.
 */
export function getAccessToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  // Try cookie first
  const cookieMatch = document.cookie.match(
    /(?:^|;\s*)access_token=([^;]*)/
  );
  if (cookieMatch?.[1]) {
    return decodeURIComponent(cookieMatch[1]);
  }

  // Fall back to localStorage
  return localStorage.getItem("access_token");
}

/**
 * Returns the current user session if a valid, non-expired token exists.
 * Returns null if no token is found or the token is expired.
 */
export function getSession(): Session | null {
  const token = getAccessToken();
  if (!token) {
    return null;
  }

  if (isTokenExpired(token)) {
    return null;
  }

  try {
    const payload = decodeJwt(token);
    return {
      userId: payload.sub,
      email: payload.email,
      role: payload.role,
      expiresAt: new Date(payload.exp * 1000),
    };
  } catch {
    return null;
  }
}

/**
 * Clears stored authentication tokens.
 */
export function clearSession(): void {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");

  // Clear cookie by setting it to expire in the past
  document.cookie =
    "access_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}
