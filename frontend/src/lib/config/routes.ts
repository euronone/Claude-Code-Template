/** Authentication routes. */
export const AUTH_ROUTES = {
  login: "/auth/login",
  register: "/auth/register",
  forgotPassword: "/auth/forgot-password",
  resetPassword: "/auth/reset-password",
  verifyEmail: "/auth/verify-email",
} as const;

/** Customer-facing routes. */
export const CUSTOMER_ROUTES = {
  dashboard: "/customer/dashboard",
  tickets: "/customer/tickets",
  ticketDetail: (id: string) => `/customer/tickets/${id}` as const,
  newTicket: "/customer/tickets/new",
  knowledgeBase: "/customer/knowledge-base",
  articleDetail: (slug: string) =>
    `/customer/knowledge-base/${slug}` as const,
  profile: "/customer/profile",
} as const;

/** Agent workspace routes. */
export const AGENT_ROUTES = {
  dashboard: "/agent/dashboard",
  inbox: "/agent/inbox",
  ticketDetail: (id: string) => `/agent/tickets/${id}` as const,
  queue: "/agent/queue",
  customers: "/agent/customers",
  customerDetail: (id: string) => `/agent/customers/${id}` as const,
  knowledgeBase: "/agent/knowledge-base",
  canned: "/agent/canned-responses",
  reports: "/agent/reports",
} as const;

/** Admin management routes. */
export const ADMIN_ROUTES = {
  dashboard: "/admin/dashboard",
  agents: "/admin/agents",
  agentDetail: (id: string) => `/admin/agents/${id}` as const,
  teams: "/admin/teams",
  teamDetail: (id: string) => `/admin/teams/${id}` as const,
  routing: "/admin/routing",
  sla: "/admin/sla",
  channels: "/admin/channels",
  knowledgeBase: "/admin/knowledge-base",
  analytics: "/admin/analytics",
  settings: "/admin/settings",
  auditLog: "/admin/audit-log",
} as const;

/**
 * Returns the default landing page for a given role.
 */
export function getDefaultRoute(
  role: "customer" | "agent" | "admin"
): string {
  switch (role) {
    case "customer":
      return CUSTOMER_ROUTES.dashboard;
    case "agent":
      return AGENT_ROUTES.dashboard;
    case "admin":
      return ADMIN_ROUTES.dashboard;
  }
}
