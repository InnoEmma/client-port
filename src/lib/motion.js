/**
 * Motion preferences.
 *
 * `prefers-reduced-motion` is a CSS media query, but CSS can't reach GSAP or
 * Lenis — they animate on the transform/scroll axis regardless. Everything that
 * moves should call these so the site actually honours the setting.
 */

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scroll-to-section duration in seconds; 0 = jump instantly. */
export const scrollDuration = () => (prefersReducedMotion() ? 0 : 1.2);

/** Easing for scroll-to-section; irrelevant when the duration is 0. */
export const scrollEasing = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
