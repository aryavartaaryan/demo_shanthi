/**
 * The house motion language.
 *
 * One set of curves and durations used everywhere, so the whole page
 * breathes with a single rhythm:
 *
 *   EASE        — the everyday glide. Fast start, long soft landing.
 *                 Everything that enters, rises or settles uses this.
 *   EASE_LUXE   — the curtain. A symmetric ease for clip-paths and
 *                 full-width transitions (image reveals, hero clips).
 *   EASE_SOFT   — a slow exhale for gentle secondary settles.
 *
 * Durations are deliberately capped: nothing that gates interaction
 * runs longer than ~0.8s; only atmosphere (curtains, large images)
 * is allowed to take longer.
 */

export const EASE = [0.22, 0.61, 0.36, 1];
export const EASE_LUXE = [0.76, 0, 0.24, 1];
export const EASE_SOFT = [0.33, 1, 0.68, 1];

export const DUR = {
  micro: 0.28, // chevrons, tabs, icon nudges
  quick: 0.45, // hover responses, menu exits
  base: 0.7, // text & block reveals
  slow: 1.05, // large blocks, headlines
  scene: 1.5, // curtains, hero-scale moments
};

/** Viewport presets for scroll-triggered reveals. */
export const VIEW = {
  once: true,
  amount: 0.25,
};

/** 0 when the user prefers reduced motion — collapses every duration. */
export const calm = (reduce, value) => (reduce ? 0 : value);
