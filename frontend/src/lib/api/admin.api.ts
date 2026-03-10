import { apiClient } from "./client";
import type { ApiResponse } from "@/types/api.types";
import type { AdminConfig, BrandConfig } from "@/types/admin.types";

export async function getConfig(): Promise<ApiResponse<AdminConfig>> {
  return apiClient.get("/admin/config");
}

export async function updateConfig(
  payload: Partial<Omit<AdminConfig, "id" | "updatedAt">>,
): Promise<ApiResponse<AdminConfig>> {
  return apiClient.patch("/admin/config", payload);
}

export async function getBranding(): Promise<ApiResponse<BrandConfig>> {
  return apiClient.get("/admin/branding");
}

export async function updateBranding(
  payload: Partial<Omit<BrandConfig, "id" | "updatedAt">>,
): Promise<ApiResponse<BrandConfig>> {
  return apiClient.patch("/admin/branding", payload);
}
