import { cn } from "@/lib/utils";

import { MONOGRAM, WORDMARK } from "./brand-paths";

/** MAXNET wordmark. Used large on the intro screen and the opening slide. */
function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 -4 977 172" role="img" aria-label="MaxNet Labs" className={cn("brand-word", className)}>
      <path d={WORDMARK.ink} fill="currentColor" />
      <path d={WORDMARK.gold} fill="var(--brand)" />
    </svg>
  );
}

/** "M" monogram for the header. */
function BrandMonogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 -4 162 172" aria-hidden="true" className={cn("brand-monogram", className)}>
      <path d={MONOGRAM.ink} fill="currentColor" />
      <path d={MONOGRAM.gold} fill="var(--brand)" />
    </svg>
  );
}

export { BrandMark, BrandMonogram };
