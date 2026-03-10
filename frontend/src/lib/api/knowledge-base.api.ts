import { apiClient } from "./client";
import type { ApiResponse, PaginatedResponse, ListParams } from "@/types/api.types";
import type { Article, Category } from "@/types/knowledge-base.types";

export async function getArticles(params?: ListParams): Promise<PaginatedResponse<Article>> {
  return apiClient.get("/knowledge-base/articles");
}

export async function getArticleById(articleId: string): Promise<ApiResponse<Article>> {
  return apiClient.get(`/knowledge-base/articles/${articleId}`);
}

export async function createArticle(payload: {
  title: string;
  content: string;
  categoryId: string;
  tags?: string[];
}): Promise<ApiResponse<Article>> {
  return apiClient.post("/knowledge-base/articles", payload);
}

export async function updateArticle(
  articleId: string,
  payload: Partial<Pick<Article, "title" | "content" | "categoryId" | "status" | "tags">>,
): Promise<ApiResponse<Article>> {
  return apiClient.patch(`/knowledge-base/articles/${articleId}`, payload);
}

export async function searchArticles(query: string): Promise<ApiResponse<Article[]>> {
  return apiClient.get(`/knowledge-base/articles/search?q=${encodeURIComponent(query)}`);
}

export async function getCategories(): Promise<ApiResponse<Category[]>> {
  return apiClient.get("/knowledge-base/categories");
}
