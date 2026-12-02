"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, ExternalLink, Menu } from "lucide-react";
import { getAdminHeaderMeta } from "@/lib/admin/navigation";

type AdminHeaderProps = {
  onOpenNavigation?: () => void;
};

export function AdminHeader({ onOpenNavigation }: AdminHeaderProps) {
  const pathname = usePathname();
  const meta = getAdminHeaderMeta(pathname);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/85 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onOpenNavigation}
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-white text-foreground shadow-sm lg:hidden"
        >
          <span className="sr-only">Abrir navegación</span>
          <Menu aria-hidden="true" className="size-[1.1rem]" />
        </button>

        <nav aria-label="Ruta" className="min-w-0 flex-1">
          <ol className="flex items-center gap-1.5 text-sm">
            {meta.crumbs.map((crumb, index) => {
              const isLast = index === meta.crumbs.length - 1;

              return (
                <li key={`${crumb.label}-${index}`} className="flex min-w-0 items-center gap-1.5">
                  {index > 0 ? (
                    <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 text-muted/60" />
                  ) : null}
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="truncate text-muted hover:text-foreground"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? "page" : undefined}
                      className="truncate font-medium text-foreground"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <Link
          href="/"
          target="_blank"
          className="hidden h-9 items-center gap-2 rounded-lg border border-line bg-white px-3 text-sm font-medium text-muted-strong shadow-sm hover:text-foreground sm:inline-flex"
        >
          <ExternalLink aria-hidden="true" className="size-4" />
          Ver sitio
        </Link>
      </div>
    </header>
  );
}
