/** NLP, intent, sentiment, and classification types. */

import type { UUID, Timestamp } from "./common.types";

/** Urgency level derived from NLP analysis. */
export enum UrgencyLevel {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
  CRITICAL = "critical",
}

/** Detected customer intent. */
export type Intent = {
  id: UUID;
  name: string;
  confidence: number;
  parameters: Record<string, string>;
};

/** Sentiment analysis result. */
export type SentimentScore = {
  label: "positive" | "neutral" | "negative";
  score: number;
  magnitude: number;
};

/** Message or conversation classification result. */
export type Classification = {
  id: UUID;
  conversationId: UUID;
  intents: Intent[];
  sentiment: SentimentScore;
  urgency: UrgencyLevel;
  topics: string[];
  createdAt: Timestamp;
};

/** Language detection result. */
export type LanguageDetection = {
  languageCode: string;
  languageName: string;
  confidence: number;
};
