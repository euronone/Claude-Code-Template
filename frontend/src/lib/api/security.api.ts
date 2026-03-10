import { apiClient } from "./client";

export async function getRoles() {
  return apiClient.get("/security/roles");
}

export async function getPermissions(roleId: string) {
  return apiClient.get(`/security/roles/${roleId}/permissions`);
}

export async function updatePermissions(roleId: string, permissions: Record<string, string[]>) {
  return apiClient.put(`/security/roles/${roleId}/permissions`, permissions);
}

export async function getAuditLog(params?: { page?: number; limit?: number; userId?: string; action?: string; startDate?: string; endDate?: string }) {
  return apiClient.get("/security/audit-log", { params });
}

export async function getApiKeys() {
  return apiClient.get("/security/api-keys");
}

export async function createApiKey(data: { name: string; permissions: string[] }) {
  return apiClient.post("/security/api-keys", data);
}

export async function revokeApiKey(keyId: string) {
  return apiClient.delete(`/security/api-keys/${keyId}`);
}

export async function getComplianceSettings() {
  return apiClient.get("/security/compliance");
}

export async function updateComplianceSettings(data: Record<string, unknown>) {
  return apiClient.put("/security/compliance", data);
}
