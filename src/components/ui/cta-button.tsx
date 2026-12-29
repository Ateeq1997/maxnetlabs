"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

// Uses a plain `outline` (not `ring`/`box-shadow`) for the focus indicator:
// the primary variant's `shadow-[...]` trick for the hover glow transition
// sets `box-shadow` as a literal value that silently overrides a
// box-shadow-based ring, so `outline` is the only mechanism guaranteed not
// to collide with it.
const ctaButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2.5 rounded-[2px] px-7 py-[18px] text-base leading-tight font-semibold whitespace-nowrap transition-all duration-200 outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-[#e3ae28] text-ink shadow-[0_14px_44px_-10px_rgb(227_174_40/0.65)] hover:-translate-y-0.5 hover:bg-[#f0c854] hover:shadow-[0_18px_56px_-10px_rgb(227_174_40/0.85)]",
        secondary:
          // Underlined mono link, like every secondary action on the site.
          "border-b border-text-primary/25 bg-transparent px-0 pt-0 pb-1.5 font-mono !text-[11px] font-normal tracking-[0.14em] text-text-secondary uppercase hover:border-[#e3ae28] hover:text-[#e3ae28]",
        light:
          "bg-ink text-white ring-1 ring-text-primary/10 hover:-translate-y-0.5 hover:bg-ink/85",
        outlineLight:
          "border border-text-primary/40 bg-text-primary/5 text-white hover:-translate-y-0.5 hover:border-white hover:bg-text-primary/10",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

type CTAButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof ctaButtonVariants> & {
    asChild?: boolean;
    /** When set, fires a `cta_click` GA4 event with this label on click. */
    trackingLabel?: string;
  };

function CTAButton({
  className,
  variant = "primary",
  asChild = false,
  trackingLabel,
  onClick,
  ...props
}: CTAButtonProps) {
  const Comp = asChild ? Slot.Root : "button";

  const handleClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {
    if (trackingLabel) {
      trackEvent("cta_click", { label: trackingLabel });
    }
    onClick?.(event);
  };

  return (
    <Comp
      data-slot="cta-button"
      data-variant={variant}
      className={cn(ctaButtonVariants({ variant, className }))}
      onClick={handleClick}
      {...props}
    />
  );
}

export { CTAButton, ctaButtonVariants };
