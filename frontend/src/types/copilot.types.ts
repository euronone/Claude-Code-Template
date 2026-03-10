/** AI Copilot suggestion and feedback types. */

import type { UUID, Timestamp } from "./common.types";

/** Type of copilot suggestion. */
export enum SuggestionType {
  REPLY = "reply",
  CANNED_RESPONSE = "canned_response",
  KNOWLEDGE_BASE = "knowledge_base",
  ACTION = "action",
  SUMMARY = "summary",
  ESCALATION = "escalation",
}

/** Copilot-generated suggestion. */
export type Suggestion = {
  id: UUID;
  conversationId: UUID;
  type: SuggestionType;
  content: string;
  confidence: number;
  sourceArticleIds: UUID[];
  createdAt: Timestamp;
};

/** Draft reply composed by the copilot. */
export type Draft = {
  id: UUID;
  conversationId: UUID;
  agentId: UUID;
  content: string;
  basedOnSuggestionId: UUID | null;
  isEdited: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Agent feedback on a copilot suggestion. */
export type CopilotFeedback = {
  id: UUID;
  suggestionId: UUID;
  agentId: UUID;
  rating: "helpful" | "not_helpful" | "incorrect";
  comment: string | null;
  createdAt: Timestamp;
};

/** Knowledge-base article suggestion surfaced by the copilot. */
export type KBSuggestion = {
  id: UUID;
  conversationId: UUID;
  articleId: UUID;
  articleTitle: string;
  relevanceScore: number;
  snippet: string;
  createdAt: Timestamp;
};
