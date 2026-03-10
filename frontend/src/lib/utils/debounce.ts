/**
 * Creates a debounced version of the provided function.
 * The debounced function delays invocation until after `delay` milliseconds
 * have elapsed since the last time it was called.
 *
 * @param fn - The function to debounce
 * @param delay - Delay in milliseconds
 * @returns A debounced function with a `cancel` method
 *
 * @example
 * const debouncedSearch = debounce((query: string) => fetchResults(query), 300);
 * input.addEventListener("input", (e) => debouncedSearch(e.target.value));
 */
export function debounce<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  delay: number
): ((...args: TArgs) => void) & { cancel: () => void } {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  const debounced = (...args: TArgs): void => {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      fn(...args);
      timeoutId = null;
    }, delay);
  };

  debounced.cancel = (): void => {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  };

  return debounced;
}
