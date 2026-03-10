/** WebSocket message and connection types. */

import type { UUID, Timestamp } from "./common.types";

/** WebSocket connection state. */
export enum ConnectionState {
  CONNECTING = "connecting",
  CONNECTED = "connected",
  RECONNECTING = "reconnecting",
  DISCONNECTED = "disconnected",
}

/** WebSocket event type. */
export enum WSEventType {
  // Connection
  CONNECT = "connect",
  DISCONNECT = "disconnect",
  HEARTBEAT = "heartbeat",

  // Chat
  MESSAGE_CREATED = "message.created",
  MESSAGE_UPDATED = "message.updated",
  TYPING_START = "typing.start",
  TYPING_STOP = "typing.stop",
  CONVERSATION_UPDATED = "conversation.updated",

  // Presence
  AGENT_STATUS_CHANGED = "agent.status_changed",
  AGENT_ASSIGNED = "agent.assigned",

  // Notifications
  NOTIFICATION = "notification",

  // Tickets
  TICKET_UPDATED = "ticket.updated",
  SLA_WARNING = "sla.warning",
}

/** WebSocket message envelope. */
export type WSMessage<T = unknown> = {
  id: UUID;
  event: WSEventType;
  payload: T;
  timestamp: Timestamp;
};

/** Subscription request to a specific channel/room. */
export type WSSubscription = {
  channel: string;
  resourceId: UUID;
};
