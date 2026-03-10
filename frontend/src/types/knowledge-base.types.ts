/** Knowledge base article, document, and chunking types. */

import type { UUID, Timestamp } from "./common.types";

/** Article publication status. */
export enum ArticleStatus {
  DRAFT = "draft",
  IN_REVIEW = "in_review",
  PUBLISHED = "published",
  ARCHIVED = "archived",
}

/** Document processing status. */
export enum DocumentStatus {
  PENDING = "pending",
  PROCESSING = "processing",
  COMPLETED = "completed",
  FAILED = "failed",
}

/** Knowledge base category. */
export type Category = {
  id: UUID;
  name: string;
  slug: string;
  description: string | null;
  parentId: UUID | null;
  sortOrder: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Knowledge base article. */
export type Article = {
  id: UUID;
  title: string;
  slug: string;
  content: string;
  categoryId: UUID;
  status: ArticleStatus;
  authorId: UUID;
  tags: string[];
  viewCount: number;
  helpfulCount: number;
  notHelpfulCount: number;
  publishedAt: Timestamp | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Uploaded document for ingestion into the knowledge base. */
export type Document = {
  id: UUID;
  fileName: string;
  fileUrl: string;
  mimeType: string;
  sizeBytes: number;
  status: DocumentStatus;
  chunkCount: number | null;
  errorMessage: string | null;
  uploadedById: UUID;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Chunk configuration for RAG ingestion pipelines. */
export type ChunkConfig = {
  chunkSize: number;
  chunkOverlap: number;
  separators: string[];
  embeddingModel: string;
};
