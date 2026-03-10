import { apiClient } from "./client";
import type { ApiResponse, PaginatedResponse, ListParams } from "@/types/api.types";
import type { Ticket, TicketComment } from "@/types/ticket.types";

export async function getTickets(params?: ListParams): Promise<PaginatedResponse<Ticket>> {
  return apiClient.get("/tickets");
}

export async function getTicketById(ticketId: string): Promise<ApiResponse<Ticket>> {
  return apiClient.get(`/tickets/${ticketId}`);
}

export async function createTicket(payload: {
  subject: string;
  description: string;
  priority: string;
  channel: string;
  customerId: string;
  categoryId?: string;
  tags?: string[];
}): Promise<ApiResponse<Ticket>> {
  return apiClient.post("/tickets", payload);
}

export async function updateTicket(
  ticketId: string,
  payload: Partial<Pick<Ticket, "status" | "priority" | "assignedAgentId" | "teamId" | "tags">>,
): Promise<ApiResponse<Ticket>> {
  return apiClient.patch(`/tickets/${ticketId}`, payload);
}

export async function addComment(
  ticketId: string,
  payload: { content: string; isInternal?: boolean },
): Promise<ApiResponse<TicketComment>> {
  return apiClient.post(`/tickets/${ticketId}/comments`, payload);
}

export async function getTicketTimeline(ticketId: string): Promise<ApiResponse<TicketComment[]>> {
  return apiClient.get(`/tickets/${ticketId}/timeline`);
}
