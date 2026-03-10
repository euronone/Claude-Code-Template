import { apiClient } from "./client";
import type { ApiResponse } from "@/types/api.types";
import type { User, Session, LoginRequest, RegisterRequest, LoginResponseData, RegisterResponseData, PasswordResetRequest, PasswordResetConfirm } from "@/types/auth.types";

export async function login(payload: LoginRequest): Promise<ApiResponse<LoginResponseData>> {
  return apiClient.post("/auth/login", payload);
}

export async function register(payload: RegisterRequest): Promise<ApiResponse<RegisterResponseData>> {
  return apiClient.post("/auth/register", payload);
}

export async function logout(): Promise<void> {
  return apiClient.post("/auth/logout");
}

export async function refreshToken(): Promise<ApiResponse<{ accessToken: string }>> {
  return apiClient.post("/auth/refresh");
}

export async function getSession(): Promise<ApiResponse<Session>> {
  return apiClient.get("/auth/session");
}

export async function requestPasswordReset(payload: PasswordResetRequest): Promise<ApiResponse<{ message: string }>> {
  return apiClient.post("/auth/forgot-password", payload);
}

export async function confirmPasswordReset(payload: PasswordResetConfirm): Promise<ApiResponse<{ message: string }>> {
  return apiClient.post("/auth/reset-password", payload);
}
