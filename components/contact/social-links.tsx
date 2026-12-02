import { cn } from "@/lib/utils";
import type { SocialLink } from "@/types/site";

type SocialLinksProps = {
  links: SocialLink[];
  className?: string;
  itemClassName?: string;
};

export function SocialLinks({
  links,
  className,
  itemClassName,
}: SocialLinksProps) {
  return (
    <div className={cn("flex min-w-0 flex-wrap gap-3", className)}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.external ? "_blank" : undefined}
          rel={link.external ? "noreferrer" : undefined}
          className={cn(
            "inline-flex min-h-11 max-w-full flex-wrap items-center gap-x-2 rounded-2xl border border-line bg-surface-soft px-4 py-2 text-sm text-foreground hover:bg-foreground/5 focus-visible:outline-none",
            itemClassName,
          )}
        >
          <span>{link.label}</span>
          <span className="min-w-0 break-all text-muted">{link.value}</span>
        </a>
      ))}
    </div>
  );
}
