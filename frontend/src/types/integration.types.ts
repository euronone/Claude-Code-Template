/** Third-party integration and webhook types. */

import type { UUID, Timestamp } from "./common.types";

/** Integration connection status. */
export enum IntegrationStatus {
  CONNECTED = "connected",
  DISCONNECTED = "disconnected",
  ERROR = "error",
  PENDING = "pending",
}

/** Integration provider identifier. */
export enum IntegrationProvider {
  SLACK = "slack",
  ZENDESK = "zendesk",
  SALESFORCE = "salesforce",
  HUBSPOT = "hubspot",
  JIRA = "jira",
  SHOPIFY = "shopify",
  TWILIO = "twilio",
  SENDGRID = "sendgrid",
  CUSTOM = "custom",
}

/** Integration configuration. */
export type IntegrationConfig = {
  apiEndpoint: string | null;
  scopes: string[];
  settings: Record<string, string | number | boolean>;
};

/** Connected third-party integration. */
export type Integration = {
  id: UUID;
  provider: IntegrationProvider;
  name: string;
  status: IntegrationStatus;
  config: IntegrationConfig;
  lastSyncAt: Timestamp | null;
  errorMessage: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Webhook HTTP method. */
export enum WebhookMethod {
  POST = "POST",
  PUT = "PUT",
  PATCH = "PATCH",
}

/** Webhook configuration for outbound event delivery. */
export type WebhookConfig = {
  id: UUID;
  integrationId: UUID;
  url: string;
  method: WebhookMethod;
  headers: Record<string, string>;
  events: string[];
  secretKey: string | null;
  isActive: boolean;
  retryCount: number;
  lastTriggeredAt: Timestamp | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
