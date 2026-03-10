/** Agent, team, and skill types. */

import type { UUID, Timestamp } from "./common.types";
import type { Channel } from "./chat.types";

/** Agent availability status. */
export enum AgentStatus {
  ONLINE = "online",
  AWAY = "away",
  OFFLINE = "offline",
  BUSY = "busy",
}

/** Agent skill with proficiency level. */
export type AgentSkill = {
  id: UUID;
  name: string;
  proficiency: "beginner" | "intermediate" | "advanced" | "expert";
};

/** Support agent. */
export type Agent = {
  id: UUID;
  userId: UUID;
  displayName: string;
  email: string;
  avatarUrl: string | null;
  status: AgentStatus;
  teamId: UUID | null;
  skills: AgentSkill[];
  supportedChannels: Channel[];
  maxConcurrentConversations: number;
  activeConversationCount: number;
  lastActiveAt: Timestamp | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Agent team. */
export type Team = {
  id: UUID;
  name: string;
  description: string | null;
  leadAgentId: UUID | null;
  memberCount: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
