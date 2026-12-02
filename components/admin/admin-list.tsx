import Link from "next/link";
import { ChevronRight, Inbox } from "lucide-react";
import type { ReactNode } from "react";

export type AdminListItem = {
  id: string;
  title: string;
  href: string;
  description?: string;
  eyebrow?: string;
  badges?: ReactNode[];
  meta?: ReactNode[];
};

type AdminListProps = {
  emptyTitle: string;
  emptyDescription: string;
  items: AdminListItem[];
};

export function AdminEmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-14 text-center">
      <span className="flex size-12 items-center justify-center rounded-xl bg-zinc-100 text-muted">
        <Inbox aria-hidden="true" className="size-5" />
      </span>
      <h3 className="mt-4 text-base text-foreground">{title}</h3>
      <p className="mt-1 max-w-md text-sm leading-6 text-muted">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function AdminList({
  emptyTitle,
  emptyDescription,
  items,
}: AdminListProps) {
  if (items.length === 0) {
    return <AdminEmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-line bg-zinc-50/70 px-5 py-2.5 text-xs font-medium text-muted">
        <span>
          {items.length} {items.length === 1 ? "elemento" : "elementos"}
        </span>
        <span className="hidden sm:inline">Hacé clic en una fila para editar</span>
      </div>
      <ul className="divide-y divide-line">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              className="group flex items-center gap-4 px-5 py-4 hover:bg-zinc-50 focus-visible:bg-zinc-50 focus-visible:outline-none"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="truncate font-sans text-[0.95rem] font-semibold tracking-normal text-foreground group-hover:text-accent-text">
                    {item.title}
                  </h3>
                  {item.badges?.length ? (
                    <div className="flex flex-wrap gap-1.5">
                      {item.badges.map((badge, index) => (
                        <span key={`${item.id}-badge-${index}`}>{badge}</span>
                      ))}
                    </div>
                  ) : null}
                </div>

                {item.description ? (
                  <p className="mt-1 line-clamp-1 text-sm text-muted">
                    {item.description}
                  </p>
                ) : null}

                {item.eyebrow || item.meta?.length ? (
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {item.eyebrow ? (
                      <span className="mr-1 font-mono text-xs text-muted/80">
                        {item.eyebrow}
                      </span>
                    ) : null}
                    {item.meta?.map((entry, index) => (
                      <span key={`${item.id}-meta-${index}`}>{entry}</span>
                    ))}
                  </div>
                ) : null}
              </div>

              <span className="hidden items-center gap-1 text-sm font-medium text-muted group-hover:text-foreground sm:flex">
                Editar
                <ChevronRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                />
              </span>
              <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted sm:hidden" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
