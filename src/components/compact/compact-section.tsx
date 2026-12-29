import * as React from "react";

import { cn } from "@/lib/utils";

type CompactSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: React.ReactNode;
  intro?: string;
  align?: "left" | "center";
  className?: string;
  children: React.ReactNode;
};

/**
 * Editorial section for inner pages: hairline rule on top, mono kicker,
 * serif headline, then content. Fades up on scroll (CSS only).
 */
function CompactSection({ id, eyebrow, title, intro, align = "left", className, children }: CompactSectionProps) {
  const centered = align === "center";
  return (
    <section id={id} className={cn("relative scroll-mt-24", className)}>
      <div className="page-col">
        <div className="border-t border-text-primary/[0.09] py-12 md:py-16">
          {eyebrow || title ? (
            <div className={cn("reveal mb-10 flex max-w-2xl flex-col gap-4", centered && "mx-auto items-center text-center")}>
              {eyebrow ? <p className="label-mono text-text-secondary">{eyebrow}</p> : null}
              {title ? <h2 className="text-balance">{title}</h2> : null}
              {intro ? <p>{intro}</p> : null}
            </div>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  );
}

export { CompactSection };
