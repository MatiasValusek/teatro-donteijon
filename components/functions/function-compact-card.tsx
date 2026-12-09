import Link from "next/link";
import { Clock, MapPin, Ticket } from "lucide-react";
import { FunctionActions } from "@/components/functions/function-actions";
import { ReservationButton } from "@/components/functions/reservation-button";
import { formatDayNumber, formatShortMonth } from "@/lib/utils";
import type { FunctionEventWithWork } from "@/types/content";

type FunctionCompactCardProps = {
  item: FunctionEventWithWork;
  /** Teléfono del admin para WhatsApp (leído en el servidor). */
  phone?: string | null;
};

/**
 * Tarjeta compacta para carruseles: fecha, obra, hora, precio y reserva.
 * La sala va en una línea chica; la dirección completa queda en el detalle.
 */
export function FunctionCompactCard({ item, phone }: FunctionCompactCardProps) {
  const { event, work } = item;
  const priceText = event.ticketPriceText?.trim() || "Entrada a confirmar";

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-4 shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-foreground/15 hover:shadow-md">
      <div className="flex gap-3">
        <div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.06] text-center">
          <span className="font-display text-xl font-bold leading-none text-foreground">
            {formatDayNumber(event.date)}
          </span>
          <span className="mt-0.5 text-[0.68rem] font-semibold uppercase text-accent-text">
            {formatShortMonth(event.date).replace(".", "")}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-balance break-words text-lg leading-tight text-foreground">
            <Link href={`/obras/${work.slug}`} className="hover:text-accent-text">
              {work.title}
            </Link>
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-strong">
            <Clock aria-hidden="true" className="size-3.5 shrink-0 text-muted" />
            {event.time} hs
          </p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
            <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="truncate">{event.venueName}</span>
          </p>
        </div>
      </div>

      {/* El precio va en su propia línea completa: hace salto si es largo. */}
      <p className="mt-3 flex items-start gap-1.5 text-sm font-medium leading-5 text-accent-text">
        <Ticket aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        <span className="min-w-0 break-words">{priceText}</span>
      </p>

      {/* Siempre abajo, aunque cambie el largo del precio: las tarjetas del carrusel miden lo mismo. */}
      <div className="mt-auto flex items-center gap-1.5 pt-3">
        <ReservationButton
          event={event}
          workTitle={work.title}
          phone={phone}
          variant="secondary"
          size="sm"
          compact
          className="min-w-0 flex-1"
        />
        <FunctionActions event={event} work={work} />
      </div>
    </article>
  );
}
