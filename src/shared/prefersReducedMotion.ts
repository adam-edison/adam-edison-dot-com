// jsdom does not have matchMedia, so a missing matchMedia counts as no preference.
export function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}
