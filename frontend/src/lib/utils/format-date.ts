import {
  format,
  formatDistanceToNow,
  isToday,
  isYesterday,
  parseISO,
} from "date-fns";

/**
 * Formats a date string or Date object into a human-readable date.
 * Returns "Today", "Yesterday", or a formatted date string.
 */
export function formatDate(
  date: string | Date,
  pattern: string = "MMM d, yyyy"
): string {
  const parsed = typeof date === "string" ? parseISO(date) : date;

  if (isToday(parsed)) {
    return "Today";
  }

  if (isYesterday(parsed)) {
    return "Yesterday";
  }

  return format(parsed, pattern);
}

/**
 * Formats a date as a relative time string (e.g., "5 minutes ago", "in 2 hours").
 */
export function formatRelativeTime(
  date: string | Date,
  options?: { addSuffix?: boolean }
): string {
  const parsed = typeof date === "string" ? parseISO(date) : date;

  return formatDistanceToNow(parsed, {
    addSuffix: options?.addSuffix ?? true,
  });
}

/**
 * Formats a date string or Date object into a time string (e.g., "2:30 PM").
 */
export function formatTime(
  date: string | Date,
  pattern: string = "h:mm a"
): string {
  const parsed = typeof date === "string" ? parseISO(date) : date;
  return format(parsed, pattern);
}
