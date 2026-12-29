/**
 * Runs decorative, CPU-heavy work once the page has loaded and the browser is
 * idle, so it never delays the content or the first tap (Core Web Vitals).
 * `start` may return a cleanup; the returned function cancels or cleans up.
 */
export function startWhenIdle(start: () => void | (() => void)): () => void {
  let cleanup: void | (() => void);
  let idle = 0;
  let timer = 0;

  const run = () => {
    cleanup = start();
  };
  const schedule = () => {
    // Safari has no requestIdleCallback.
    if ("requestIdleCallback" in window) idle = window.requestIdleCallback(run, { timeout: 1500 });
    else timer = globalThis.setTimeout(run, 200) as unknown as number;
  };

  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });

  return () => {
    window.removeEventListener("load", schedule);
    if (idle) window.cancelIdleCallback(idle);
    window.clearTimeout(timer);
    cleanup?.();
  };
}
