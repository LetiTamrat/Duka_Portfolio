/**
 * Shared motion vocabulary for the whole site.
 * One easing language everywhere keeps the choreography coherent.
 */

/** Primary entrance ease — long, confident settle. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/** Symmetric ease for elements that move and return (menus, accordions). */
export const EASE_SOFT = [0.65, 0, 0.35, 1] as const;

/** Fast, decisive ease for hover/press micro-interactions. */
export const EASE_SNAP = [0.83, 0, 0.17, 1] as const;

export const DURATION = {
  fast: 0.35,
  base: 0.7,
  slow: 1.1,
} as const;

/**
 * Default viewport contract: animate once, as soon as a sliver is visible.
 * Threshold-based (`amount`) — rootMargin strings proved unreliable and can
 * leave content stuck at its hidden initial state.
 */
export const VIEWPORT = { once: true, amount: 0.1 } as const;

export const STAGGER = {
  tight: 0.05,
  base: 0.09,
  loose: 0.14,
} as const;
