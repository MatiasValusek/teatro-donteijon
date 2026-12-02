import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
  headingAs?: ElementType;
  className?: string;
  contentClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  headingAs: Heading = "h2",
  className,
  contentClassName,
  titleClassName,
  descriptionClassName,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:gap-6 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-3xl", contentClassName)}>
        <p className="section-eyebrow">{eyebrow}</p>
        <Heading
          className={cn(
            "mt-3 text-balance text-[1.7rem] leading-tight text-foreground sm:mt-4 sm:text-4xl lg:text-[2.75rem]",
            titleClassName,
          )}
        >
          {title}
        </Heading>
        <p
          className={cn(
            "mt-2 max-w-2xl text-sm leading-6 text-muted sm:mt-4 sm:text-base sm:leading-7",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
