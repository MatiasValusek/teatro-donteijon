"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminNavigation, isAdminPathActive } from "@/lib/admin/navigation";
import { cn } from "@/lib/utils";

type AdminSidebarProps = {
  onNavigate?: () => void;
};

export function AdminSidebar({ onNavigate }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="rounded-[2rem] border border-line surface-card p-4 shadow-[0_22px_70px_rgba(60,35,20,0.08)]">
      <div className="border-b border-line px-2 pb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-eyebrow">
          VdN admin
        </p>
        <h1 className="mt-3 font-display text-4xl leading-none text-foreground">
          Panel interno
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted">
          Primera capa interna del sitio: gestion simple de obras, funciones, novedades, integrantes y configuracion general.
        </p>
      </div>

      <nav className="mt-4 grid gap-2">
        {adminNavigation.map((item) => {
          const active = isAdminPathActive(pathname, item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "rounded-[1.2rem] px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-none",
                active
                  ? "bg-accent/10 text-accent-deep text-foreground"
                  : "text-muted hover:bg-foreground/5 hover:text-foreground",
              )}
            >
              <span className="block">{item.label}</span>
              <span className="mt-1 block text-xs leading-5 text-muted/85">
                {item.description}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
