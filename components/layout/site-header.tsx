"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { primaryNavigation, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const syncScroll = () => {
      const nextScrolled = window.scrollY > 8;

      setIsScrolled((current) =>
        current === nextScrolled ? current : nextScrolled,
      );
    };

    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });

    return () => window.removeEventListener("scroll", syncScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300",
        isScrolled || isOpen
          ? "border-line bg-white/85 shadow-[0_1px_0_rgba(24,24,27,0.02),0_8px_24px_rgba(24,24,27,0.04)]"
          : "border-transparent bg-background/60",
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            onClick={closeMenu}
            className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-none"
          >
            <Image
              src="/brand/logo-mascaras.svg"
              alt=""
              width={44}
              height={44}
              unoptimized
              priority
              className="size-11 shrink-0"
            />
            <span className="flex min-w-0 flex-col leading-none">
              <span className="truncate font-display text-[1.05rem] font-bold tracking-tight text-foreground">
                {siteConfig.name}
              </span>
              <span className="mt-1 truncate text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-eyebrow">
                Grupo de teatro
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {primaryNavigation.map((item) => {
              const active = isActivePath(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium focus-visible:outline-none",
                    active
                      ? "bg-foreground/[0.06] text-foreground"
                      : "text-muted hover:bg-foreground/[0.04] hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <ButtonLink href="/funciones" size="md">
              <CalendarDays aria-hidden="true" className="size-4" />
              Ver funciones
            </ButtonLink>
          </div>

          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setIsOpen((current) => !current)}
            className="flex size-10 items-center justify-center rounded-xl border border-line bg-white text-foreground shadow-sm lg:hidden"
          >
            {isOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>

        <div
          id="mobile-menu"
          className={cn(
            "overflow-hidden transition-[max-height,opacity] duration-300 lg:hidden",
            isOpen ? "max-h-[36rem] opacity-100" : "max-h-0 opacity-0",
          )}
        >
          <nav className="grid gap-1 border-t border-line py-3">
            {primaryNavigation.map((item) => {
              const active = isActivePath(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-xl px-3 py-3 text-base font-medium focus-visible:outline-none",
                    active
                      ? "bg-accent/[0.07] text-accent-text"
                      : "text-muted-strong hover:bg-foreground/[0.04] hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="grid gap-2 pb-4 sm:grid-cols-2">
            <ButtonLink href="/funciones" onClick={closeMenu} className="w-full">
              Ver funciones
            </ButtonLink>
            <ButtonLink
              href="/obras"
              variant="secondary"
              onClick={closeMenu}
              className="w-full"
            >
              Ver obras
            </ButtonLink>
          </div>
        </div>
      </Container>
    </header>
  );
}
