import { Plus } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";

type AdminPageTitleProps = {
  title: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
};

export function AdminPageTitle({
  title,
  description,
  actionHref,
  actionLabel,
}: AdminPageTitleProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-balance text-2xl leading-tight text-foreground sm:text-[1.75rem]">
          {title}
        </h1>
        {description ? (
          <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
        ) : null}
      </div>

      {actionHref && actionLabel ? (
        <ButtonLink href={actionHref} size="md" className="shrink-0">
          <Plus aria-hidden="true" className="size-4" />
          {actionLabel}
        </ButtonLink>
      ) : null}
    </div>
  );
}
