/** Voice call and telephony types. */

import type { UUID, Timestamp } from "./common.types";

/** Call lifecycle status. */
export enum CallStatus {
  RINGING = "ringing",
  CONNECTED = "connected",
  ON_HOLD = "on_hold",
  TRANSFERRING = "transferring",
  ENDED = "ended",
  MISSED = "missed",
  FAILED = "failed",
}

/** Call direction. */
export enum CallDirection {
  INBOUND = "inbound",
  OUTBOUND = "outbound",
}

/** Voice call record. */
export type Call = {
  id: UUID;
  conversationId: UUID | null;
  customerId: UUID;
  agentId: UUID | null;
  direction: CallDirection;
  status: CallStatus;
  phoneNumber: string;
  startedAt: Timestamp;
  connectedAt: Timestamp | null;
  endedAt: Timestamp | null;
  durationSeconds: number | null;
  holdDurationSeconds: number;
  createdAt: Timestamp;
};

/** Single segment of a call transcript. */
export type TranscriptSegment = {
  id: UUID;
  speaker: "agent" | "customer" | "system";
  text: string;
  startMs: number;
  endMs: number;
  confidence: number;
};

/** Full call transcript. */
export type Transcript = {
  id: UUID;
  callId: UUID;
  segments: TranscriptSegment[];
  language: string;
  createdAt: Timestamp;
};

/** Call recording metadata. */
export type Recording = {
  id: UUID;
  callId: UUID;
  fileUrl: string;
  durationSeconds: number;
  fileSizeBytes: number;
  createdAt: Timestamp;
};

/** Real-time call quality metrics. */
export type CallQuality = {
  callId: UUID;
  jitterMs: number;
  latencyMs: number;
  packetLossPercent: number;
  mos: number;
  timestamp: Timestamp;
};
