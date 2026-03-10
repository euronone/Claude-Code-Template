/** Ticket and SLA types. */

import type { UUID, Timestamp } from "./common.types";
import type { Channel } from "./chat.types";

/** Ticket lifecycle status. */
export enum TicketStatus {
  CREATED = "created",
  ASSIGNED = "assigned",
  IN_PROGRESS = "in_progress",
  RESOLVED = "resolved",
  CLOSED = "closed",
}

/** Ticket priority levels. */
export enum Priority {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
  URGENT = "urgent",
}

/** Ticket category for routing and reporting. */
export type TicketCategory = {
  id: UUID;
  name: string;
  description: string | null;
  parentId: UUID | null;
  createdAt: Timestamp;
};

/** Support ticket. */
export type Ticket = {
  id: UUID;
  conversationId: UUID | null;
  customerId: UUID;
  assignedAgentId: UUID | null;
  teamId: UUID | null;
  subject: string;
  description: string;
  status: TicketStatus;
  priority: Priority;
  categoryId: UUID | null;
  channel: Channel;
  tags: string[];
  slaPolicyId: UUID | null;
  slaBreachAt: Timestamp | null;
  firstResponseAt: Timestamp | null;
  resolvedAt: Timestamp | null;
  closedAt: Timestamp | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Comment / internal note on a ticket. */
export type TicketComment = {
  id: UUID;
  ticketId: UUID;
  authorId: UUID;
  content: string;
  isInternal: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** SLA policy defining response and resolution time targets. */
export type SLAPolicy = {
  id: UUID;
  name: string;
  description: string | null;
  firstResponseMinutes: number;
  resolutionMinutes: number;
  priority: Priority;
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
