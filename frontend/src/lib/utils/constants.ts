/** Supported communication channels. */
export const CHANNELS = [
  "email",
  "chat",
  "phone",
  "sms",
  "social",
  "web_form",
] as const;

export type Channel = (typeof CHANNELS)[number];

/** Ticket lifecycle statuses. */
export const TICKET_STATUSES = [
  "new",
  "open",
  "pending",
  "waiting_on_customer",
  "waiting_on_third_party",
  "resolved",
  "closed",
] as const;

export type TicketStatus = (typeof TICKET_STATUSES)[number];

/** Ticket priority levels. */
export const PRIORITIES = ["low", "medium", "high", "urgent"] as const;

export type Priority = (typeof PRIORITIES)[number];

/** Agent availability statuses. */
export const AGENT_STATUSES = [
  "online",
  "away",
  "busy",
  "offline",
] as const;

export type AgentStatus = (typeof AGENT_STATUSES)[number];

/** Default page size for paginated lists. */
export const DEFAULT_PAGE_SIZE = 25;

/** Maximum file upload size in bytes (10 MB). */
export const MAX_FILE_SIZE = 10_485_760;

/** Maximum number of file attachments per message. */
export const MAX_ATTACHMENTS = 5;

/** Supported file upload MIME types. */
export const ALLOWED_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "application/pdf",
  "text/plain",
  "text/csv",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;
