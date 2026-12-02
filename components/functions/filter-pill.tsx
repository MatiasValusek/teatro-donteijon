import { cn } from "@/lib/utils";

type FilterPillProps = {
  label: string;
  active?: boolean;
  onClick?: () => void;
};

export function FilterPill({
  label,
  active = false,
  onClick,
}: FilterPillProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none",
        active
          ? "border-accent/25 bg-accent/10 text-accent-text"
          : "border-line bg-surface-soft text-muted hover:border-foreground/25 hover:text-foreground",
      )}
    >
      {label}
    </button>
  );
}
