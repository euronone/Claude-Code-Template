/**
 * Formats a duration in seconds into a human-readable string.
 *
 * @example
 * formatDuration(90)    // "1m 30s"
 * formatDuration(3661)  // "1h 1m 1s"
 * formatDuration(86400) // "1d 0h 0m"
 */
export function formatDuration(seconds: number): string {
  if (seconds < 0) {
    return "0s";
  }

  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (days > 0) {
    return `${days}d ${hours}h ${minutes}m`;
  }

  if (hours > 0) {
    return `${hours}h ${minutes}m ${secs}s`;
  }

  if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  }

  return `${secs}s`;
}

/**
 * Formats remaining SLA time with urgency context.
 * Returns a string indicating time remaining or how far overdue.
 *
 * @example
 * formatSLARemaining(1800)  // "30m remaining"
 * formatSLARemaining(-600)  // "10m overdue"
 * formatSLARemaining(0)     // "Due now"
 */
export function formatSLARemaining(secondsRemaining: number): string {
  if (secondsRemaining === 0) {
    return "Due now";
  }

  if (secondsRemaining < 0) {
    return `${formatDuration(Math.abs(secondsRemaining))} overdue`;
  }

  return `${formatDuration(secondsRemaining)} remaining`;
}
