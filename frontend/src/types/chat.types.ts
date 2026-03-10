/** Chat, messaging, and conversation types. */

import type { UUID, Timestamp } from "./common.types";

/** Communication channel. */
export enum Channel {
  LIVE_CHAT = "live_chat",
  EMAIL = "email",
  WHATSAPP = "whatsapp",
  SMS = "sms",
  SLACK = "slack",
  SOCIAL = "social",
  VOICE = "voice",
  VIDEO = "video",
}

/** Conversation lifecycle status. */
export enum ConversationStatus {
  OPEN = "open",
  ASSIGNED = "assigned",
  PENDING = "pending",
  RESOLVED = "resolved",
  CLOSED = "closed",
}

/** Message content type. */
export enum MessageType {
  TEXT = "text",
  IMAGE = "image",
  FILE = "file",
  SYSTEM = "system",
  NOTE = "note",
  CANNED_RESPONSE = "canned_response",
}

/** Sender role in a conversation. */
export enum SenderRole {
  AGENT = "agent",
  CUSTOMER = "customer",
  BOT = "bot",
  SYSTEM = "system",
}

/** File attachment on a message. */
export type Attachment = {
  id: UUID;
  fileName: string;
  fileUrl: string;
  mimeType: string;
  sizeBytes: number;
};

/** Single chat message. */
export type Message = {
  id: UUID;
  conversationId: UUID;
  senderId: UUID;
  senderRole: SenderRole;
  type: MessageType;
  content: string;
  attachments: Attachment[];
  isRead: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Conversation between a customer and agent(s). */
export type Conversation = {
  id: UUID;
  customerId: UUID;
  assignedAgentId: UUID | null;
  channel: Channel;
  status: ConversationStatus;
  subject: string | null;
  tags: string[];
  lastMessageAt: Timestamp | null;
  lastMessagePreview: string | null;
  messageCount: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Real-time typing indicator event. */
export type TypingEvent = {
  conversationId: UUID;
  userId: UUID;
  isTyping: boolean;
  timestamp: Timestamp;
};

/** Message read receipt. */
export type ReadReceipt = {
  conversationId: UUID;
  userId: UUID;
  lastReadMessageId: UUID;
  readAt: Timestamp;
};
