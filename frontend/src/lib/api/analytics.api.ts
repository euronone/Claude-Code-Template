import { apiClient } from "./client";
import type { ApiResponse } from "@/types/api.types";
import type { MetricCard, TimeSeriesPoint, AgentMetrics, ChannelMetrics, SLAMetrics } from "@/types/analytics.types";
import type { DateRange } from "@/types/common.types";

export async function getMetrics(range?: DateRange): Promise<ApiResponse<MetricCard[]>> {
  return apiClient.get("/analytics/metrics");
}

export async function getTimeSeries(payload: {
  metric: string;
  range: DateRange;
  interval?: "hour" | "day" | "week" | "month";
}): Promise<ApiResponse<TimeSeriesPoint[]>> {
  return apiClient.post("/analytics/time-series", payload);
}

export async function getAgentMetrics(range?: DateRange): Promise<ApiResponse<AgentMetrics[]>> {
  return apiClient.get("/analytics/agents");
}

export async function getChannelMetrics(range?: DateRange): Promise<ApiResponse<ChannelMetrics[]>> {
  return apiClient.get("/analytics/channels");
}

export async function getSLAMetrics(range?: DateRange): Promise<ApiResponse<SLAMetrics>> {
  return apiClient.get("/analytics/sla");
}
