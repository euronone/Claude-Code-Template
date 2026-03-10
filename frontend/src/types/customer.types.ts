/** Customer profile and interaction types. */

import type { UUID, Timestamp } from "./common.types";
import type { Channel } from "./chat.types";

/** Customer segment for grouping and targeting. */
export enum CustomerSegment {
  NEW = "new",
  RETURNING = "returning",
  VIP = "vip",
  AT_RISK = "at_risk",
  CHURNED = "churned",
}

/** Customer record. */
export type Customer = {
  id: UUID;
  externalId: string | null;
  email: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  avatarUrl: string | null;
  segment: CustomerSegment;
  tags: string[];
  isVerified: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Extended customer profile with computed data. */
export type CustomerProfile = {
  customer: Customer;
  totalConversations: number;
  totalTickets: number;
  openTickets: number;
  averageSatisfactionScore: number | null;
  lastContactAt: Timestamp | null;
  preferredChannel: Channel | null;
  metadata: Record<string, string>;
};

/** Single customer interaction entry. */
export type Interaction = {
  id: UUID;
  customerId: UUID;
  channel: Channel;
  type: "conversation" | "ticket" | "call" | "email";
  referenceId: UUID;
  summary: string | null;
  agentId: UUID | null;
  occurredAt: Timestamp;
};
