"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAdmin } from "@/lib/actions/admin-auth";
import { getAdminHeaderMeta } from "@/lib/admin/navigation";

type AdminHeaderProps = {
  onOpenNavigation?: () => void;
};

export function AdminHeader({ onOpenNavigation }: AdminHeaderProps) {
  const pathname = usePathname();
  const meta = getAdminHeaderMeta(pathname);

  return (
    <header className="rounded-[2rem] border border-line surface-card px-5 py-4 shadow-[0_18px_60px_rgba(60,35,20,0.08)] sm:px-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onOpenNavigation}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface-soft text-foreground lg:hidden"
          >
            <span className="sr-only">Abrir navegacion</span>
            <span aria-hidden="true" className="grid gap-1.5">
              <span className="block h-0.5 w-5 rounded-full bg-current" />
              <span className="block h-0.5 w-5 rounded-full bg-current" />
              <span className="block h-0.5 w-5 rounded-full bg-current" />
            </span>
          </button>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-eyebrow">
              {meta.breadcrumb}
            </p>
            <h2 className="mt-2 text-lg font-semibold text-foreground sm:text-xl">
              {meta.title}
            </h2>
            <p className="mt-2 text-sm leading-7 text-muted">
              {meta.description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-surface-soft px-5 text-sm font-semibold text-foreground hover:bg-foreground/5 focus-visible:outline-none"
          >
            Ver sitio
          </Link>
          <form action={logoutAdmin}>
            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-surface-soft px-5 text-sm font-semibold text-foreground hover:bg-foreground/5"
            >
              Cerrar sesion
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
