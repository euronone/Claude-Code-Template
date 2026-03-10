/** Notification types. */

import type { UUID, Timestamp } from "./common.types";

/** Notification category. */
export enum NotificationType {
  CONVERSATION_ASSIGNED = "conversation_assigned",
  NEW_MESSAGE = "new_message",
  TICKET_UPDATED = "ticket_updated",
  SLA_WARNING = "sla_warning",
  SLA_BREACH = "sla_breach",
  ESCALATION = "escalation",
  MENTION = "mention",
  SYSTEM = "system",
}

/** Notification priority for display ordering. */
export enum NotificationPriority {
  LOW = "low",
  NORMAL = "normal",
  HIGH = "high",
}

/** User notification. */
export type Notification = {
  id: UUID;
  userId: UUID;
  type: NotificationType;
  priority: NotificationPriority;
  title: string;
  body: string;
  linkUrl: string | null;
  isRead: boolean;
  readAt: Timestamp | null;
  createdAt: Timestamp;
};
