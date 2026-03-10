/** Authentication and authorization types. */

import type { UUID, Timestamp } from "./common.types";

/** User roles within the platform. */
export enum Role {
  ADMIN = "admin",
  SUPERVISOR = "supervisor",
  AGENT = "agent",
  CUSTOMER = "customer",
}

/** Authenticated user. */
export type User = {
  id: UUID;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
  avatarUrl: string | null;
  isActive: boolean;
  lastLoginAt: Timestamp | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Active session. */
export type Session = {
  id: UUID;
  userId: UUID;
  accessToken: string;
  refreshToken: string;
  expiresAt: Timestamp;
  createdAt: Timestamp;
};

/** Login response from the backend (user + tokens). */
export type LoginResponseData = {
  user: User;
  accessToken: string;
  refreshToken: string;
};

/** Register response from the backend (user + tokens). */
export type RegisterResponseData = {
  user: User;
  accessToken: string;
  refreshToken: string;
};

/** Login request payload. */
export type LoginRequest = {
  email: string;
  password: string;
};

/** Registration request payload. */
export type RegisterRequest = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: Role;
};

/** Password reset request. */
export type PasswordResetRequest = {
  email: string;
};

/** Password reset confirmation. */
export type PasswordResetConfirm = {
  token: string;
  newPassword: string;
};
