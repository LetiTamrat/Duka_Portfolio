/**
 * Shared styling for the sticky stacking cards (components/motion/StackCards).
 * Kept out of the client module so server pages can use it too.
 */

export type StackTheme = "paper" | "accent" | "ink";

/** Per-theme classes for the card and the content placed on it. */
export const STACK_THEMES: Record<
  StackTheme,
  { card: string; number: string; body: string; rule: string; mark: string }
> = {
  paper: { card: "bg-paper text-ink", number: "text-ink/10", body: "text-ink/65", rule: "border-ink/10", mark: "text-accent" },
  accent: { card: "bg-accent text-ink", number: "text-ink/15", body: "text-ink/75", rule: "border-ink/20", mark: "text-ink" },
  ink: { card: "bg-ink text-canvas", number: "text-canvas/15", body: "text-canvas/65", rule: "border-canvas/15", mark: "text-accent" },
};

/**
 * Shared card grid: title top-left, visual on the right, copy bottom-left.
 * On phones: title, visual (takes the leftover height), copy.
 */
export const STACK_LAYOUT =
  "grid grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto] p-6 sm:p-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:grid-rows-[auto_minmax(0,1fr)] md:p-12 lg:p-16";

/** Cycles paper → accent → ink down a stack. */
export const stackTheme = (i: number): StackTheme => (["paper", "accent", "ink"] as const)[i % 3];
