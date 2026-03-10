/** Video session and screen-share types. */

import type { UUID, Timestamp } from "./common.types";

/** Video session status. */
export enum VideoSessionStatus {
  WAITING = "waiting",
  ACTIVE = "active",
  ENDED = "ended",
}

/** Participant connection state. */
export enum ParticipantStatus {
  CONNECTING = "connecting",
  CONNECTED = "connected",
  DISCONNECTED = "disconnected",
}

/** Video session. */
export type VideoSession = {
  id: UUID;
  conversationId: UUID | null;
  hostId: UUID;
  status: VideoSessionStatus;
  roomUrl: string;
  startedAt: Timestamp;
  endedAt: Timestamp | null;
  durationSeconds: number | null;
  createdAt: Timestamp;
};

/** Video session participant. */
export type Participant = {
  id: UUID;
  sessionId: UUID;
  userId: UUID;
  displayName: string;
  status: ParticipantStatus;
  isAudioEnabled: boolean;
  isVideoEnabled: boolean;
  joinedAt: Timestamp;
  leftAt: Timestamp | null;
};

/** Screen-share state for a participant. */
export type ScreenShareState = {
  sessionId: UUID;
  participantId: UUID;
  isSharing: boolean;
  startedAt: Timestamp | null;
};
