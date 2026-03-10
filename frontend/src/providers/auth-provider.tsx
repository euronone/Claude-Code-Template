"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { User, LoginRequest, RegisterRequest } from "@/types/auth.types";
import { login as apiLogin, register as apiRegister } from "@/lib/api/auth.api";

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => void;
  register: (data: RegisterRequest) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const USER_STORAGE_KEY = "auth_session";
const TOKEN_STORAGE_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";
const COOKIE_MAX_AGE = 86400; // 24 hours

/**
 * Stores the access token in both localStorage and a cookie
 * so the middleware can read it for route guards.
 */
function persistToken(accessToken: string): void {
  localStorage.setItem(TOKEN_STORAGE_KEY, accessToken);
  document.cookie = `auth-token=${encodeURIComponent(accessToken)}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
}

/**
 * Clears all auth artifacts from storage and cookies.
 */
function clearAuthStorage(): void {
  localStorage.removeItem(USER_STORAGE_KEY);
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  document.cookie = "auth-token=; Max-Age=0; path=/";
  document.cookie = "access_token=; Max-Age=0; path=/";
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /** Restore session from localStorage on mount. */
  useEffect(() => {
    try {
      const stored = localStorage.getItem(USER_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as User;
        setUser(parsed);
      }
    } catch {
      clearAuthStorage();
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(async (credentials: LoginRequest) => {
    setIsLoading(true);
    try {
      const response = await apiLogin(credentials);
      const { user: loggedInUser, accessToken, refreshToken } = response.data;

      // Persist user data
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(loggedInUser));
      localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);

      // Store access token in both localStorage and cookie
      persistToken(accessToken);

      setUser(loggedInUser);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (data: RegisterRequest) => {
    setIsLoading(true);
    try {
      const response = await apiRegister(data);
      const { user: registeredUser, accessToken, refreshToken } = response.data;

      // Persist user data
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(registeredUser));
      localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);

      // Store access token in both localStorage and cookie
      persistToken(accessToken);

      setUser(registeredUser);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    clearAuthStorage();
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      isLoading,
      login,
      logout,
      register,
    }),
    [user, isLoading, login, logout, register],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
