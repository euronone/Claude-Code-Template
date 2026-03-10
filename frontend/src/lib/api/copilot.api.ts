import { apiClient } from "./client";
import type { ApiResponse } from "@/types/api.types";
import type { Suggestion, Draft, CopilotFeedback } from "@/types/copilot.types";

export async function getSuggestions(conversationId: string): Promise<ApiResponse<Suggestion[]>> {
  return apiClient.get(`/copilot/suggestions?conversationId=${conversationId}`);
}

export async function generateDraft(payload: {
  conversationId: string;
  suggestionId?: string;
  prompt?: string;
}): Promise<ApiResponse<Draft>> {
  return apiClient.post("/copilot/drafts", payload);
}

export async function submitFeedback(payload: {
  suggestionId: string;
  rating: CopilotFeedback["rating"];
  comment?: string;
}): Promise<ApiResponse<CopilotFeedback>> {
  return apiClient.post("/copilot/feedback", payload);
}

export async function getSummary(conversationId: string): Promise<ApiResponse<{ summary: string }>> {
  return apiClient.get(`/copilot/summary?conversationId=${conversationId}`);
}
