import { MapPin, Ticket } from "lucide-react";
import { Panel } from "@/components/ui/panel";
import { FunctionActions } from "@/components/functions/function-actions";
import { ReservationButton } from "@/components/functions/reservation-button";
import {
  formatDayNumber,
  formatShortMonth,
  formatWeekday,
} from "@/lib/utils";
import type { FunctionEvent, Work } from "@/types/content";

type FunctionEventCardProps = {
  event: FunctionEvent;
  workTitle?: string;
  /** Nombre de la obra solo para el mensaje de reserva (no se muestra). */
  reservationWorkTitle?: string;
  /** Teléfono del admin para WhatsApp (leído en el servidor). */
  phone?: string | null;
  /** Obra de la función, para agregar al calendario y compartir. */
  work?: Pick<Work, "title" | "slug" | "durationMinutes">;
};

/** Función de una obra: bloque día/mes y al lado día de semana, hora, sala y precio. */
export function FunctionEventCard({
  event,
  workTitle,
  reservationWorkTitle,
  phone,
  work,
}: FunctionEventCardProps) {
  return (
    <Panel
      as="article"
      variant="strong"
      padding="sm"
      interactive
      className="h-full"
    >
      <div className="flex gap-4">
        <div className="flex h-[4.5rem] w-16 shrink-0 flex-col items-center justify-center rounded-xl border border-accent/25 surface-warm text-center">
          <span className="font-display text-2xl font-semibold leading-none text-foreground">
            {formatDayNumber(event.date)}
          </span>
          <span className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-accent-text">
            {formatShortMonth(event.date).replace(".", "")}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          {workTitle ? (
            <p className="text-xs uppercase tracking-[0.12em] text-eyebrow">
              {workTitle}
            </p>
          ) : null}
          <p className="text-lg font-semibold leading-tight text-foreground">
            {formatWeekday(event.date)} · {event.time} hs
          </p>
          <p className="mt-1.5 flex items-start gap-1.5 text-sm text-muted-strong">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted" />
            <span className="min-w-0">
              {event.venueName}
              {event.venueAddress ? (
                <span className="text-muted"> · {event.venueAddress}</span>
              ) : null}
            </span>
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-accent-text">
            <Ticket aria-hidden="true" className="size-4 shrink-0" />
            {event.ticketPriceText?.trim() || "Entrada a confirmar"}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <ReservationButton
          event={event}
          workTitle={reservationWorkTitle ?? workTitle}
          phone={phone}
          variant="secondary"
          size="md"
          compact="mobile"
          className="min-w-0 flex-1 sm:flex-none"
        />
        {work ? <FunctionActions event={event} work={work} size="md" className="ml-auto" /> : null}
      </div>
    </Panel>
  );
}
