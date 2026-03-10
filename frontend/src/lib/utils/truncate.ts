/**
 * Truncates text to a maximum length, appending an ellipsis if truncated.
 *
 * @example
 * truncateText("Hello World", 5) // "Hello…"
 */
export function truncateText(
  text: string,
  maxLength: number,
  suffix: string = "…"
): string {
  if (text.length <= maxLength) {
    return text;
  }

  return text.slice(0, maxLength).trimEnd() + suffix;
}

/**
 * Truncates text in the middle, preserving the start and end.
 * Useful for file names, IDs, or paths.
 *
 * @example
 * truncateMiddle("abcdefghijklmnop", 10) // "abcd…mnop"
 */
export function truncateMiddle(
  text: string,
  maxLength: number,
  separator: string = "…"
): string {
  if (text.length <= maxLength) {
    return text;
  }

  const separatorLength = separator.length;
  const charsToShow = maxLength - separatorLength;
  const frontChars = Math.ceil(charsToShow / 2);
  const backChars = Math.floor(charsToShow / 2);

  return text.slice(0, frontChars) + separator + text.slice(-backChars);
}
