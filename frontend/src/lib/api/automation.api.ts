import { apiClient } from "./client";
import type { ApiResponse, PaginatedResponse, ListParams } from "@/types/api.types";
import type { Workflow, AutoReplyTemplate, EscalationRule } from "@/types/automation.types";

export async function getWorkflows(params?: ListParams): Promise<PaginatedResponse<Workflow>> {
  return apiClient.get("/automation/workflows");
}

export async function createWorkflow(payload: {
  name: string;
  description?: string;
  trigger: Workflow["trigger"];
  nodes?: Workflow["nodes"];
  edges?: Workflow["edges"];
}): Promise<ApiResponse<Workflow>> {
  return apiClient.post("/automation/workflows", payload);
}

export async function updateWorkflow(
  workflowId: string,
  payload: Partial<Pick<Workflow, "name" | "description" | "status" | "trigger" | "nodes" | "edges">>,
): Promise<ApiResponse<Workflow>> {
  return apiClient.patch(`/automation/workflows/${workflowId}`, payload);
}

export async function getAutoReplies(): Promise<ApiResponse<AutoReplyTemplate[]>> {
  return apiClient.get("/automation/auto-replies");
}

export async function getEscalationRules(): Promise<ApiResponse<EscalationRule[]>> {
  return apiClient.get("/automation/escalation-rules");
}
