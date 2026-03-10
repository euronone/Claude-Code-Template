/**
 * Creates a throttled version of the provided function.
 * The throttled function is invoked at most once per `interval` milliseconds.
 * The first call is executed immediately; subsequent calls within the interval are deferred.
 *
 * @param fn - The function to throttle
 * @param interval - Minimum interval in milliseconds between invocations
 * @returns A throttled function with a `cancel` method
 *
 * @example
 * const throttledScroll = throttle(() => updatePosition(), 100);
 * window.addEventListener("scroll", throttledScroll);
 */
export function throttle<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  interval: number
): ((...args: TArgs) => void) & { cancel: () => void } {
  let lastCallTime = 0;
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  const throttled = (...args: TArgs): void => {
    const now = Date.now();
    const elapsed = now - lastCallTime;

    if (elapsed >= interval) {
      lastCallTime = now;
      fn(...args);
    } else if (timeoutId === null) {
      timeoutId = setTimeout(() => {
        lastCallTime = Date.now();
        timeoutId = null;
        fn(...args);
      }, interval - elapsed);
    }
  };

  throttled.cancel = (): void => {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  };

  return throttled;
}
