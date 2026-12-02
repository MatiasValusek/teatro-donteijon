import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  external?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

const variantStyles = {
  primary:
    "bg-accent text-white shadow-[0_12px_32px_rgba(195,38,45,0.22)] hover:bg-accent-deep",
  secondary:
    "border border-foreground/15 bg-white text-foreground hover:border-foreground/30 hover:bg-white",
};

const sizeStyles = {
  md: "min-h-11 px-5 text-sm sm:text-[0.95rem]",
  lg: "min-h-12 px-6 text-base",
};

export function ButtonLink({
  href,
  children,
  className,
  variant = "primary",
  size = "lg",
  external = false,
  onClick,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-full font-semibold transition-transform hover:-translate-y-0.5 focus-visible:outline-none",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
    >
      {children}
    </Link>
  );
}
