import { apiClient } from "./client";
import type { ApiResponse, PaginatedResponse, ListParams } from "@/types/api.types";
import type { Customer, CustomerProfile, Interaction } from "@/types/customer.types";

export async function getCustomers(params?: ListParams): Promise<PaginatedResponse<Customer>> {
  return apiClient.get("/customers");
}

export async function getCustomerById(customerId: string): Promise<ApiResponse<CustomerProfile>> {
  return apiClient.get(`/customers/${customerId}`);
}

export async function getCustomerHistory(
  customerId: string,
  params?: ListParams,
): Promise<PaginatedResponse<Interaction>> {
  return apiClient.get(`/customers/${customerId}/history`);
}
