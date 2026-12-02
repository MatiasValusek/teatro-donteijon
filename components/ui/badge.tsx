import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: "warm" | "soft" | "active" | "archive" | "success" | "solid";
  size?: "sm" | "md";
};

const variantStyles = {
  warm: "border border-accent/20 bg-accent/[0.07] text-accent-text",
  soft: "border border-line bg-surface-soft text-muted-strong backdrop-blur-sm",
  active: "border border-accent/20 bg-accent/[0.07] text-accent-text",
  archive: "border border-line bg-inset text-muted-strong",
  solid: "border border-transparent bg-accent text-white shadow-sm",
  success: "border border-emerald-500/20 bg-emerald-500/10 text-emerald-700",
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
        "inline-flex items-center gap-1 rounded-full font-medium",
        size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm",
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  );
}
