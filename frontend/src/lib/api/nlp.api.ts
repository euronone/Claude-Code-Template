import { apiClient } from "./client";
import type { ApiResponse } from "@/types/api.types";
import type { Classification, SentimentScore, LanguageDetection } from "@/types/nlp.types";

export async function classifyIntent(payload: {
  text: string;
  conversationId?: string;
}): Promise<ApiResponse<Classification>> {
  return apiClient.post("/nlp/classify", payload);
}

export async function analyzeSentiment(payload: {
  text: string;
}): Promise<ApiResponse<SentimentScore>> {
  return apiClient.post("/nlp/sentiment", payload);
}

export async function detectLanguage(payload: {
  text: string;
}): Promise<ApiResponse<LanguageDetection>> {
  return apiClient.post("/nlp/detect-language", payload);
}
