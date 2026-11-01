/**
 * Fixed glyphs pinned to the lower viewport corners — a quiet frame around
 * every page. Difference blending keeps them visible on light and dark.
 */
export function CornerMarks() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40 hidden mix-blend-difference lg:block">
      <span className="absolute bottom-6 left-8 block h-[3px] w-6 bg-white" />
      <span className="absolute bottom-3 right-8 font-display text-4xl leading-none text-white">*</span>
    </div>
  );
}
