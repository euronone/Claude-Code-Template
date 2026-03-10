/** Security, RBAC, audit, and API key types. */

import type { UUID, Timestamp } from "./common.types";

/** Granular permission actions. */
export enum PermissionAction {
  CREATE = "create",
  READ = "read",
  UPDATE = "update",
  DELETE = "delete",
  MANAGE = "manage",
}

/** Platform resource subjects for permission checks. */
export enum PermissionResource {
  CONVERSATIONS = "conversations",
  TICKETS = "tickets",
  KNOWLEDGE_BASE = "knowledge_base",
  ANALYTICS = "analytics",
  AGENTS = "agents",
  CUSTOMERS = "customers",
  AUTOMATIONS = "automations",
  INTEGRATIONS = "integrations",
  SETTINGS = "settings",
}

/** Single permission entry. */
export type Permission = {
  id: UUID;
  resource: PermissionResource;
  action: PermissionAction;
};

/** Named role with a set of permissions. */
export type Role = {
  id: UUID;
  name: string;
  description: string | null;
  permissions: Permission[];
  isSystem: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Audit log entry. */
export type AuditEntry = {
  id: UUID;
  userId: UUID;
  userEmail: string;
  action: string;
  resource: string;
  resourceId: UUID | null;
  changes: Record<string, { from: string | null; to: string | null }> | null;
  ipAddress: string;
  userAgent: string;
  createdAt: Timestamp;
};

/** API key for programmatic access. */
export type ApiKey = {
  id: UUID;
  name: string;
  keyPrefix: string;
  permissions: Permission[];
  lastUsedAt: Timestamp | null;
  expiresAt: Timestamp | null;
  isActive: boolean;
  createdById: UUID;
  createdAt: Timestamp;
};
