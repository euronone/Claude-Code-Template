/** API response and error types. */

import type { PaginationParams } from "./common.types";

/** Standard API success response wrapper. */
export type ApiResponse<T> = {
  success: true;
  data: T;
  message?: string;
};

/** Paginated API response wrapper. */
export type PaginatedResponse<T> = {
  success: true;
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
};

/** Structured API error. */
export type ApiError = {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
  statusCode: number;
};

/** Union type for any API result. */
export type ApiResult<T> = ApiResponse<T> | ApiError;

/** Request params combining pagination and optional search. */
export type ListParams = PaginationParams & {
  search?: string;
  filters?: Record<string, string | string[]>;
};
