/** Workflow automation, triggers, and escalation types. */

import type { UUID, Timestamp } from "./common.types";
import type { Priority } from "./ticket.types";

/** Workflow status. */
export enum WorkflowStatus {
  DRAFT = "draft",
  ACTIVE = "active",
  PAUSED = "paused",
  ARCHIVED = "archived",
}

/** Trigger event types that can start a workflow. */
export enum TriggerType {
  CONVERSATION_CREATED = "conversation_created",
  TICKET_CREATED = "ticket_created",
  TICKET_STATUS_CHANGED = "ticket_status_changed",
  SLA_BREACH_WARNING = "sla_breach_warning",
  CUSTOMER_MESSAGE = "customer_message",
  SCHEDULED = "scheduled",
}

/** Action types a workflow node can perform. */
export enum ActionType {
  ASSIGN_AGENT = "assign_agent",
  ASSIGN_TEAM = "assign_team",
  SEND_MESSAGE = "send_message",
  SEND_EMAIL = "send_email",
  ADD_TAG = "add_tag",
  SET_PRIORITY = "set_priority",
  ESCALATE = "escalate",
  WEBHOOK = "webhook",
  DELAY = "delay",
  CONDITION = "condition",
}

/** Workflow trigger definition. */
export type Trigger = {
  id: UUID;
  type: TriggerType;
  conditions: Record<string, string>;
};

/** Action executed by a workflow node. */
export type Action = {
  id: UUID;
  type: ActionType;
  config: Record<string, string | number | boolean>;
};

/** Single node in a workflow graph. */
export type WorkflowNode = {
  id: UUID;
  workflowId: UUID;
  label: string;
  action: Action;
  positionX: number;
  positionY: number;
};

/** Edge connecting two workflow nodes. */
export type WorkflowEdge = {
  id: UUID;
  workflowId: UUID;
  sourceNodeId: UUID;
  targetNodeId: UUID;
  conditionLabel: string | null;
};

/** Automation workflow. */
export type Workflow = {
  id: UUID;
  name: string;
  description: string | null;
  status: WorkflowStatus;
  trigger: Trigger;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  executionCount: number;
  lastExecutedAt: Timestamp | null;
  createdById: UUID;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Auto-reply template for automated responses. */
export type AutoReplyTemplate = {
  id: UUID;
  name: string;
  subject: string | null;
  body: string;
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Escalation rule for priority routing. */
export type EscalationRule = {
  id: UUID;
  name: string;
  description: string | null;
  priority: Priority;
  escalateAfterMinutes: number;
  targetTeamId: UUID | null;
  targetAgentId: UUID | null;
  notifyIds: UUID[];
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
