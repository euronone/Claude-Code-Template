/**
 * WebSocket event type constants.
 * Centralized here to ensure consistency between client subscriptions
 * and server-side event emission.
 */

/** Ticket-related events. */
export const WS_TICKET_EVENTS = {
  /** A new ticket was created. */
  TICKET_CREATED: "ticket:created",
  /** A ticket was updated (status, priority, assignment, etc.). */
  TICKET_UPDATED: "ticket:updated",
  /** A ticket was assigned to an agent. */
  TICKET_ASSIGNED: "ticket:assigned",
  /** A ticket was resolved or closed. */
  TICKET_CLOSED: "ticket:closed",
  /** SLA breach warning for a ticket. */
  TICKET_SLA_WARNING: "ticket:sla_warning",
  /** SLA has been breached. */
  TICKET_SLA_BREACH: "ticket:sla_breach",
} as const;

/** Message-related events. */
export const WS_MESSAGE_EVENTS = {
  /** A new message was sent on a ticket. */
  MESSAGE_RECEIVED: "message:received",
  /** Agent is currently typing. */
  TYPING_START: "message:typing_start",
  /** Agent stopped typing. */
  TYPING_STOP: "message:typing_stop",
  /** Message delivery confirmation. */
  MESSAGE_DELIVERED: "message:delivered",
  /** Message read receipt. */
  MESSAGE_READ: "message:read",
} as const;

/** Agent status events. */
export const WS_AGENT_EVENTS = {
  /** Agent came online. */
  AGENT_ONLINE: "agent:online",
  /** Agent went offline. */
  AGENT_OFFLINE: "agent:offline",
  /** Agent status changed (busy, away, etc.). */
  AGENT_STATUS_CHANGED: "agent:status_changed",
} as const;

/** AI/copilot events. */
export const WS_AI_EVENTS = {
  /** AI suggestion generated for a ticket. */
  AI_SUGGESTION_READY: "ai:suggestion_ready",
  /** AI is processing a request. */
  AI_PROCESSING: "ai:processing",
  /** AI processing completed. */
  AI_COMPLETED: "ai:completed",
  /** AI encountered an error. */
  AI_ERROR: "ai:error",
} as const;

/** System-level events. */
export const WS_SYSTEM_EVENTS = {
  /** Connection acknowledged by server. */
  CONNECTED: "system:connected",
  /** Server-side error. */
  ERROR: "system:error",
  /** Server requests client reconnect. */
  RECONNECT: "system:reconnect",
} as const;

/** Union of all WebSocket event types. */
export type WsEventType =
  | (typeof WS_TICKET_EVENTS)[keyof typeof WS_TICKET_EVENTS]
  | (typeof WS_MESSAGE_EVENTS)[keyof typeof WS_MESSAGE_EVENTS]
  | (typeof WS_AGENT_EVENTS)[keyof typeof WS_AGENT_EVENTS]
  | (typeof WS_AI_EVENTS)[keyof typeof WS_AI_EVENTS]
  | (typeof WS_SYSTEM_EVENTS)[keyof typeof WS_SYSTEM_EVENTS];
