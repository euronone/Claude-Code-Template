/** Supported user roles. */
export type Role = "customer" | "agent" | "admin";

/** Actions that can be performed on resources. */
export type Action =
  | "create"
  | "read"
  | "update"
  | "delete"
  | "assign"
  | "resolve"
  | "manage";

/** Resources that permissions apply to. */
export type Resource =
  | "ticket"
  | "message"
  | "customer"
  | "agent"
  | "team"
  | "knowledge_base"
  | "canned_response"
  | "analytics"
  | "settings"
  | "sla"
  | "routing";

/**
 * Permission matrix defining which roles can perform which actions on which resources.
 * Structured as role -> resource -> set of allowed actions.
 */
export const PERMISSION_MATRIX: Record<
  Role,
  Partial<Record<Resource, ReadonlySet<Action>>>
> = {
  customer: {
    ticket: new Set(["create", "read"]),
    message: new Set(["create", "read"]),
    knowledge_base: new Set(["read"]),
  },
  agent: {
    ticket: new Set(["create", "read", "update", "resolve"]),
    message: new Set(["create", "read"]),
    customer: new Set(["read"]),
    knowledge_base: new Set(["read", "create", "update"]),
    canned_response: new Set(["read", "create", "update", "delete"]),
    analytics: new Set(["read"]),
  },
  admin: {
    ticket: new Set(["create", "read", "update", "delete", "assign", "resolve", "manage"]),
    message: new Set(["create", "read", "delete"]),
    customer: new Set(["read", "update", "delete", "manage"]),
    agent: new Set(["create", "read", "update", "delete", "manage"]),
    team: new Set(["create", "read", "update", "delete", "manage"]),
    knowledge_base: new Set(["create", "read", "update", "delete", "manage"]),
    canned_response: new Set(["create", "read", "update", "delete", "manage"]),
    analytics: new Set(["read", "manage"]),
    settings: new Set(["read", "update", "manage"]),
    sla: new Set(["create", "read", "update", "delete", "manage"]),
    routing: new Set(["create", "read", "update", "delete", "manage"]),
  },
} as const;

/**
 * Checks whether a role has permission to perform an action on a resource.
 *
 * @example
 * can("agent", "resolve", "ticket") // true
 * can("customer", "delete", "ticket") // false
 */
export function can(role: Role, action: Action, resource: Resource): boolean {
  const resourcePermissions = PERMISSION_MATRIX[role]?.[resource];
  if (!resourcePermissions) {
    return false;
  }

  return resourcePermissions.has(action);
}

/**
 * Returns all allowed actions for a role on a given resource.
 */
export function getAllowedActions(role: Role, resource: Resource): Action[] {
  const resourcePermissions = PERMISSION_MATRIX[role]?.[resource];
  if (!resourcePermissions) {
    return [];
  }

  return Array.from(resourcePermissions);
}

/**
 * Checks if a role has any permission on a given resource.
 */
export function hasAccessTo(role: Role, resource: Resource): boolean {
  return PERMISSION_MATRIX[role]?.[resource] !== undefined;
}
