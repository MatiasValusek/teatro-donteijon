"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, LogOut } from "lucide-react";
import { logoutAdmin } from "@/lib/actions/admin-auth";
import { adminNavigation, isAdminPathActive } from "@/lib/admin/navigation";
import { cn } from "@/lib/utils";

type AdminSidebarProps = {
  onNavigate?: () => void;
};

export function AdminSidebar({ onNavigate }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full flex-col bg-white">
      <div className="flex h-16 items-center gap-2.5 border-b border-line px-5">
        <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-[0.7rem] font-bold text-white shadow-sm">
          VdN
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold tracking-tight text-foreground">
            Vamos de Nuevo
          </p>
          <p className="text-xs text-muted">Panel de gestión</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <p className="px-3 pb-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted/80">
          Menú
        </p>
        <ul className="grid gap-0.5">
          {adminNavigation.map((item) => {
            const active = isAdminPathActive(pathname, item.href);
            const Icon = item.icon;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  title={item.description}
                  className={cn(
                    "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium focus-visible:outline-none",
                    active
                      ? "bg-accent/[0.08] text-accent-text"
                      : "text-muted-strong hover:bg-zinc-100 hover:text-foreground",
                  )}
                >
                  <Icon
                    aria-hidden="true"
                    className={cn(
                      "size-[1.1rem] shrink-0",
                      active ? "text-accent" : "text-muted group-hover:text-foreground",
                    )}
                  />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="grid gap-0.5 border-t border-line p-3">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-strong hover:bg-zinc-100 hover:text-foreground"
        >
          <ExternalLink aria-hidden="true" className="size-[1.1rem] text-muted" />
          Ver sitio público
        </Link>
        <form action={logoutAdmin}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-muted-strong hover:bg-red-50 hover:text-red-700"
          >
            <LogOut aria-hidden="true" className="size-[1.1rem] text-muted" />
            Cerrar sesión
          </button>
        </form>
      </div>
    </aside>
  );
}
