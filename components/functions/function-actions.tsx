"use client";

import { CalendarPlus, Download, Share2 } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import {
  buildGoogleCalendarUrl,
  buildIcsContent,
  buildIcsFileName,
  buildShareText,
  type CalendarEventInput,
} from "@/lib/calendar";
import { cn } from "@/lib/utils";

type FunctionActionsProps = {
  event: {
    id: string;
    date: string;
    time: string;
    venueName: string;
    venueAddress?: string | null;
  };
  work: {
    title: string;
    slug: string;
    durationMinutes?: number | null;
  };
  className?: string;
  /** Igual al alto del botón de reserva de al lado: sm = 36px, md = 40px. */
  size?: "sm" | "md";
};

const iconButtonSizes = {
  sm: "size-9",
  md: "size-10",
};

const iconButton =
  "inline-flex shrink-0 items-center justify-center rounded-xl border border-line bg-white text-muted-strong shadow-[0_1px_2px_rgba(24,24,27,0.05)] hover:border-foreground/20 hover:text-foreground focus-visible:outline-none";

const menuItem =
  "flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-zinc-800 hover:bg-zinc-100 focus-visible:bg-zinc-100 focus-visible:outline-none";

function toCalendarInput(
  event: FunctionActionsProps["event"],
  work: FunctionActionsProps["work"],
): CalendarEventInput {
  return {
    id: event.id,
    title: work.title,
    date: event.date,
    time: event.time,
    durationMinutes: work.durationMinutes,
    venueName: event.venueName,
    venueAddress: event.venueAddress,
    url: `${window.location.origin}/obras/${work.slug}`,
  };
}

/**
 * Íconos chicos para una función: agregar al calendario (Google o .ics)
 * y compartir (menú nativo del celular o WhatsApp como respaldo).
 * El menú usa la Popover API: queda por encima de carruseles y tarjetas
 * con overflow, y se cierra solo con Esc o tocando afuera.
 */
export function FunctionActions({
  event,
  work,
  className,
  size = "sm",
}: FunctionActionsProps) {
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Si la página scrollea con el menú abierto, se cierra para no quedar desubicado.
  useEffect(() => {
    const close = () => {
      const menu = menuRef.current;

      if (menu?.matches(":popover-open")) {
        menu.hidePopover();
      }
    };

    window.addEventListener("scroll", close, { passive: true });
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", close);
      window.removeEventListener("resize", close);
    };
  }, []);

  const toggleMenu = () => {
    const menu = menuRef.current;
    const button = buttonRef.current;

    if (!menu || !button) {
      return;
    }

    if (menu.matches(":popover-open")) {
      menu.hidePopover();
      return;
    }

    menu.showPopover();

    // Se ubica debajo del botón (o arriba si no entra), sin salirse de la pantalla.
    const rect = button.getBoundingClientRect();
    const menuWidth = menu.offsetWidth;
    const menuHeight = menu.offsetHeight;
    const left = Math.min(
      Math.max(8, rect.right - menuWidth),
      window.innerWidth - menuWidth - 8,
    );
    const fitsBelow = rect.bottom + 8 + menuHeight <= window.innerHeight;
    const top = fitsBelow ? rect.bottom + 6 : rect.top - menuHeight - 6;

    menu.style.left = `${left}px`;
    menu.style.top = `${Math.max(8, top)}px`;
    menu.querySelector<HTMLElement>("a, button")?.focus();
  };

  const closeMenu = () => menuRef.current?.hidePopover();

  const downloadIcs = () => {
    const input = toCalendarInput(event, work);
    const blob = new Blob([buildIcsContent(input)], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = buildIcsFileName(input);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    closeMenu();
  };

  const openGoogleCalendar = () => {
    window.open(
      buildGoogleCalendarUrl(toCalendarInput(event, work)),
      "_blank",
      "noopener,noreferrer",
    );
    closeMenu();
  };

  const share = async () => {
    const input = toCalendarInput(event, work);
    const text = buildShareText(input);

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: work.title, text });
        return;
      } catch (error) {
        // Si la persona cerró el menú de compartir, no hacemos nada más.
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <div className={cn("flex shrink-0 items-center gap-1.5", className)}>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggleMenu}
        aria-haspopup="menu"
        aria-controls={menuId}
        aria-label={`Agregar ${work.title} al calendario`}
        title="Agregar al calendario"
        className={cn(iconButton, iconButtonSizes[size])}
      >
        <CalendarPlus aria-hidden="true" className="size-4" />
      </button>

      <button
        type="button"
        onClick={share}
        aria-label={`Compartir la función de ${work.title}`}
        title="Compartir"
        className={cn(iconButton, iconButtonSizes[size])}
      >
        <Share2 aria-hidden="true" className="size-4" />
      </button>

      <div
        ref={menuRef}
        id={menuId}
        popover="auto"
        role="menu"
        aria-label="Agregar al calendario"
        className="fixed inset-auto m-0 w-64 rounded-xl border border-zinc-200 bg-white p-1.5 text-zinc-900 shadow-[0_16px_40px_rgba(24,24,27,0.16)]"
      >
        <button type="button" role="menuitem" onClick={openGoogleCalendar} className={menuItem}>
          <CalendarPlus aria-hidden="true" className="size-4 text-accent" />
          Google Calendar
        </button>
        <button type="button" role="menuitem" onClick={downloadIcs} className={menuItem}>
          <Download aria-hidden="true" className="size-4 text-accent" />
          Descargar .ics (iPhone, Outlook)
        </button>
      </div>
    </div>
  );
}
