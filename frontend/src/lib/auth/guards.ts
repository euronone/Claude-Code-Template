import { redirect } from "next/navigation";
import { AUTH_ROUTES, getDefaultRoute } from "@/lib/config/routes";
import { getSession, type Session } from "./session";
import { type Role } from "./rbac";

/**
 * Server-side route guard that ensures the user is authenticated.
 * Redirects to the login page if no valid session exists.
 *
 * @returns The current user session.
 *
 * @example
 * // In a server component or layout:
 * const session = requireAuth();
 */
export function requireAuth(): Session {
  const session = getSession();

  if (!session) {
    redirect(AUTH_ROUTES.login);
  }

  return session;
}

/**
 * Server-side route guard that ensures the user has one of the specified roles.
 * Redirects to login if unauthenticated, or to the user's default dashboard
 * if they lack the required role.
 *
 * @param allowedRoles - One or more roles that are permitted.
 * @returns The current user session.
 *
 * @example
 * // In an admin layout:
 * const session = requireRole("admin");
 *
 * // Allow both agents and admins:
 * const session = requireRole("agent", "admin");
 */
export function requireRole(...allowedRoles: Role[]): Session {
  const session = getSession();

  if (!session) {
    redirect(AUTH_ROUTES.login);
  }

  if (!allowedRoles.includes(session.role)) {
    redirect(getDefaultRoute(session.role));
  }

  return session;
}

/**
 * Redirects authenticated users away from auth pages (login, register).
 * Use in auth layouts to redirect already-logged-in users to their dashboard.
 */
export function redirectIfAuthenticated(): void {
  const session = getSession();

  if (session) {
    redirect(getDefaultRoute(session.role));
  }
}
