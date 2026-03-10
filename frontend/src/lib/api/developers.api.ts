import { apiClient } from "./client";

export async function getApiDocs() {
  return apiClient.get("/developers/api-docs");
}

export async function getEndpoints() {
  return apiClient.get("/developers/endpoints");
}

export async function getWebhookConfigs() {
  return apiClient.get("/developers/webhooks");
}

export async function createWebhookConfig(data: { url: string; events: string[]; secret?: string }) {
  return apiClient.post("/developers/webhooks", data);
}

export async function updateWebhookConfig(id: string, data: { url?: string; events?: string[]; active?: boolean }) {
  return apiClient.put(`/developers/webhooks/${id}`, data);
}

export async function deleteWebhookConfig(id: string) {
  return apiClient.delete(`/developers/webhooks/${id}`);
}

export async function testWebhook(id: string) {
  return apiClient.post(`/developers/webhooks/${id}/test`);
}

export async function sendSandboxRequest(data: { method: string; path: string; headers?: Record<string, string>; body?: string }) {
  return apiClient.post("/developers/sandbox", data);
}
