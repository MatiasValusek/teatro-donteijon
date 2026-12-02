import { Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  description,
  action,
  icon,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-2xl border border-dashed border-foreground/15 bg-white/60 px-6 py-12 text-center sm:py-16",
        className,
      )}
    >
      <span className="flex size-12 items-center justify-center rounded-xl border border-line bg-white text-accent shadow-sm">
        {icon ?? <Sparkles aria-hidden="true" className="size-5" />}
      </span>
      <h3 className="mt-5 text-balance text-lg text-foreground">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
