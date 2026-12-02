import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { MouseEventHandler, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  /** Muestra una flecha que se desplaza al pasar el mouse. */
  arrow?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export const buttonVariantStyles = {
  primary:
    "bg-accent text-white shadow-[0_1px_2px_rgba(24,24,27,0.12),inset_0_1px_0_rgba(255,255,255,0.12)] hover:bg-accent-deep active:scale-[0.98]",
  secondary:
    "border border-line bg-white text-foreground shadow-[0_1px_2px_rgba(24,24,27,0.05)] hover:border-foreground/20 hover:bg-zinc-50 active:scale-[0.98]",
  ghost: "text-muted-strong hover:bg-foreground/5 hover:text-foreground",
};

export const buttonSizeStyles = {
  sm: "h-9 gap-1.5 px-3 text-sm",
  md: "h-10 gap-2 px-4 text-sm",
  lg: "h-11 gap-2 px-5 text-[0.95rem]",
};

export const buttonBaseStyles =
  "group/button inline-flex items-center justify-center whitespace-nowrap rounded-xl font-semibold focus-visible:outline-none disabled:pointer-events-none disabled:opacity-60";

export function ButtonLink({
  href,
  children,
  className,
  variant = "primary",
  size = "lg",
  external = false,
  arrow = false,
  onClick,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
      className={cn(
        buttonBaseStyles,
        buttonVariantStyles[variant],
        buttonSizeStyles[size],
        className,
      )}
    >
      {children}
      {arrow ? (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
        />
      ) : null}
    </Link>
  );
}
