/** Common shared types used across the platform. */

/** UUID string identifier. */
export type UUID = string;

/** ISO 8601 timestamp string. */
export type Timestamp = string;

/** Pagination parameters for list endpoints. */
export type PaginationParams = {
  page: number;
  pageSize: number;
};

/** Sort direction. */
export enum SortDirection {
  ASC = "asc",
  DESC = "desc",
}

/** Sort parameters for list endpoints. */
export type SortParams = {
  sortBy: string;
  sortDirection: SortDirection;
};

/** Generic select/dropdown option. */
export type SelectOption<V = string> = {
  label: string;
  value: V;
  disabled?: boolean;
};

/** Date range filter. */
export type DateRange = {
  from: Timestamp;
  to: Timestamp;
};
