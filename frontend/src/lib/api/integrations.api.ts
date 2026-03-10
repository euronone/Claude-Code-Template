import { apiClient } from "./client";
import type { ApiResponse } from "@/types/api.types";
import type { Integration, WebhookConfig } from "@/types/integration.types";

export async function getIntegrations(): Promise<ApiResponse<Integration[]>> {
  return apiClient.get("/integrations");
}

export async function configureIntegration(
  integrationId: string,
  payload: Partial<Pick<Integration, "config" | "name">>,
): Promise<ApiResponse<Integration>> {
  return apiClient.patch(`/integrations/${integrationId}`, payload);
}

export async function testConnection(integrationId: string): Promise<ApiResponse<{ success: boolean; message: string }>> {
  return apiClient.post(`/integrations/${integrationId}/test`);
}

export async function getWebhooks(integrationId: string): Promise<ApiResponse<WebhookConfig[]>> {
  return apiClient.get(`/integrations/${integrationId}/webhooks`);
}
