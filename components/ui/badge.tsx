import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: "warm" | "soft" | "active" | "archive" | "success" | "solid";
  size?: "sm" | "md";
};

const variantStyles = {
  warm: "border border-accent/25 bg-accent/10 text-accent-text",
  soft: "border border-line bg-surface-soft text-muted-strong backdrop-blur-sm",
  active: "border border-accent/25 bg-accent/10 text-accent-text",
  archive: "border border-line bg-surface-soft text-foreground",
  solid: "border border-transparent bg-accent text-white shadow-sm",
  success: "border border-emerald-300/20 bg-emerald-400/10 text-emerald-800",
};

export function Badge({
  className,
  variant = "soft",
  size = "sm",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-semibold uppercase",
        size === "sm"
          ? "px-3 py-1 text-[0.68rem] tracking-[0.24em]"
          : "px-4 py-2 text-[0.72rem] tracking-[0.28em]",
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  );
}
