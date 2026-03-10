import { apiClient } from "./client";
import type { ApiResponse, PaginatedResponse, ListParams } from "@/types/api.types";
import type { Agent, Team } from "@/types/agent.types";

export async function getAgents(params?: ListParams): Promise<PaginatedResponse<Agent>> {
  return apiClient.get("/agents");
}

export async function getAgentById(agentId: string): Promise<ApiResponse<Agent>> {
  return apiClient.get(`/agents/${agentId}`);
}

export async function createAgent(payload: {
  userId: string;
  displayName: string;
  email: string;
  teamId?: string;
  supportedChannels?: string[];
  maxConcurrentConversations?: number;
}): Promise<ApiResponse<Agent>> {
  return apiClient.post("/agents", payload);
}

export async function updateAgent(
  agentId: string,
  payload: Partial<Pick<Agent, "displayName" | "teamId" | "status" | "supportedChannels" | "maxConcurrentConversations">>,
): Promise<ApiResponse<Agent>> {
  return apiClient.patch(`/agents/${agentId}`, payload);
}

export async function getTeams(): Promise<ApiResponse<Team[]>> {
  return apiClient.get("/agents/teams");
}
