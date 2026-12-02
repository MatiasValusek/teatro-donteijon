import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type PanelProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "article" | "aside" | "section";
  variant?: "card" | "soft" | "strong" | "warm" | "inset" | "cta";
  padding?: "none" | "sm" | "md" | "lg";
  interactive?: boolean;
};

const variantStyles = {
  card: "surface-card",
  soft: "surface-panel",
  strong: "surface-panel-strong",
  warm: "surface-warm",
  inset: "surface-inset",
  cta: "surface-cta",
};

const paddingStyles = {
  none: "",
  sm: "p-4 sm:p-5",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8 lg:p-10",
};

export function Panel({
  as = "div",
  variant = "soft",
  padding = "md",
  interactive = false,
  className,
  ...props
}: PanelProps) {
  const Component = as;

  return (
    <Component
      className={cn(
        "rounded-2xl border border-line",
        variantStyles[variant],
        paddingStyles[padding],
        interactive &&
          "transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-foreground/15 hover:shadow-[0_12px_32px_rgba(24,24,27,0.08)]",
        className,
      )}
      {...props}
    />
  );
}
