"use client";

import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { cn } from "@/lib/utils";

type AdminShellProps = {
  children: React.ReactNode;
};

export function AdminShell({ children }: AdminShellProps) {
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileNavOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileNavOpen]);

  useEffect(() => {
    if (!mobileNavOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileNavOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileNavOpen]);

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-line lg:block">
        <AdminSidebar />
      </div>

      <div className="lg:pl-64">
        <AdminHeader onOpenNavigation={() => setMobileNavOpen(true)} />
        <main
          key={pathname}
          className="mx-auto grid max-w-6xl animate-fade-up gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
        >
          {children}
        </main>
      </div>

      <div
        aria-hidden="true"
        onClick={() => setMobileNavOpen(false)}
        className={cn(
          "fixed inset-0 z-40 bg-zinc-950/40 backdrop-blur-sm transition-opacity duration-200 lg:hidden",
          mobileNavOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navegación del panel admin"
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] border-r border-line shadow-2xl transition-transform duration-200 lg:hidden",
          mobileNavOpen
            ? "pointer-events-auto translate-x-0"
            : "pointer-events-none -translate-x-full",
        )}
      >
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="absolute right-3 top-3.5 z-10 inline-flex size-9 items-center justify-center rounded-lg text-muted hover:bg-zinc-100 hover:text-foreground"
        >
          <span className="sr-only">Cerrar navegación</span>
          <X aria-hidden="true" className="size-5" />
        </button>
        <AdminSidebar onNavigate={() => setMobileNavOpen(false)} />
      </div>
    </div>
  );
}
