import { apiClient } from "./client";
import type { ApiResponse } from "@/types/api.types";
import type { ServiceHealth, QueueMetric, AlertHistory, AlertRule } from "@/types/monitoring.types";

export async function getServiceHealth(): Promise<ApiResponse<ServiceHealth[]>> {
  return apiClient.get("/monitoring/health");
}

export async function getQueueMetrics(): Promise<ApiResponse<QueueMetric[]>> {
  return apiClient.get("/monitoring/queues");
}

export async function getAlerts(): Promise<ApiResponse<AlertHistory[]>> {
  return apiClient.get("/monitoring/alerts");
}

export async function getAlertRules(): Promise<ApiResponse<AlertRule[]>> {
  return apiClient.get("/monitoring/alert-rules");
}
