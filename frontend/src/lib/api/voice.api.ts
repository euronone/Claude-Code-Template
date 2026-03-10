import { apiClient } from "./client";
import type { ApiResponse, PaginatedResponse, ListParams } from "@/types/api.types";
import type { Call, Recording, Transcript } from "@/types/voice.types";

export async function getCalls(params?: ListParams): Promise<PaginatedResponse<Call>> {
  return apiClient.get("/calls");
}

export async function getCallById(callId: string): Promise<ApiResponse<Call>> {
  return apiClient.get(`/calls/${callId}`);
}

export async function getRecording(callId: string): Promise<ApiResponse<Recording>> {
  return apiClient.get(`/calls/${callId}/recording`);
}

export async function getTranscript(callId: string): Promise<ApiResponse<Transcript>> {
  return apiClient.get(`/calls/${callId}/transcript`);
}

export async function startCall(payload: {
  customerId: string;
  phoneNumber: string;
}): Promise<ApiResponse<Call>> {
  return apiClient.post("/calls", payload);
}

export async function endCall(callId: string): Promise<ApiResponse<Call>> {
  return apiClient.post(`/calls/${callId}/end`);
}
