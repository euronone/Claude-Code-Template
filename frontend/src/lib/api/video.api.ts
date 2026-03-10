import { apiClient } from "./client";
import type { ApiResponse } from "@/types/api.types";
import type { VideoSession } from "@/types/video.types";

export async function createSession(payload: {
  conversationId?: string;
}): Promise<ApiResponse<VideoSession>> {
  return apiClient.post("/video/sessions", payload);
}

export async function joinSession(sessionId: string): Promise<ApiResponse<VideoSession>> {
  return apiClient.post(`/video/sessions/${sessionId}/join`);
}

export async function endSession(sessionId: string): Promise<ApiResponse<VideoSession>> {
  return apiClient.post(`/video/sessions/${sessionId}/end`);
}
