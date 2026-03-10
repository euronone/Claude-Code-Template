import { apiClient } from "./client";
import type { ApiResponse, PaginatedResponse, ListParams } from "@/types/api.types";
import type { Conversation, Message } from "@/types/chat.types";

export async function getConversations(params?: ListParams): Promise<PaginatedResponse<Conversation>> {
  return apiClient.get("/conversations", { headers: params as unknown as Record<string, string> });
}

export async function getMessages(conversationId: string, params?: ListParams): Promise<PaginatedResponse<Message>> {
  return apiClient.get(`/conversations/${conversationId}/messages`);
}

export async function sendMessage(
  conversationId: string,
  payload: { content: string; type?: string; attachments?: string[] },
): Promise<ApiResponse<Message>> {
  return apiClient.post(`/conversations/${conversationId}/messages`, payload);
}

export async function createConversation(payload: {
  customerId: string;
  channel: string;
  subject?: string;
}): Promise<ApiResponse<Conversation>> {
  return apiClient.post("/conversations", payload);
}

export async function updateConversation(
  conversationId: string,
  payload: Partial<Pick<Conversation, "status" | "assignedAgentId" | "tags" | "subject">>,
): Promise<ApiResponse<Conversation>> {
  return apiClient.patch(`/conversations/${conversationId}`, payload);
}
