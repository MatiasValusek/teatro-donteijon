import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";
import { ReservationButton } from "@/components/functions/reservation-button";
import {
  formatDayNumber,
  formatLongDate,
  formatShortMonth,
} from "@/lib/utils";
import type { FunctionEvent } from "@/types/content";

type FunctionEventCardProps = {
  event: FunctionEvent;
  workTitle?: string;
  /** Nombre de la obra solo para el mensaje de reserva (no se muestra). */
  reservationWorkTitle?: string;
  /** Teléfono del admin para WhatsApp (leído en el servidor). */
  phone?: string | null;
};

export function FunctionEventCard({
  event,
  workTitle,
  reservationWorkTitle,
  phone,
}: FunctionEventCardProps) {
  return (
    <Panel
      as="article"
      variant="strong"
      padding="md"
      interactive
      className="h-full overflow-hidden"
    >
      <div className="flex gap-4">
        <div className="flex h-20 w-16 shrink-0 flex-col items-center justify-center rounded-xl border border-accent/25 surface-warm text-center">
          <span className="text-2xl font-semibold text-foreground">
            {formatDayNumber(event.date)}
          </span>
          <span className="mt-1 text-[0.68rem] uppercase tracking-[0.12em] text-accent-text">
            {formatShortMonth(event.date)}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          {workTitle ? (
            <p className="text-xs uppercase tracking-[0.12em] text-eyebrow">
              {workTitle}
            </p>
          ) : null}
          <h3 className="mt-2 text-2xl leading-tight text-foreground">
            {event.venueName}
          </h3>
          <p className="mt-3 text-sm leading-7 text-muted">
            {event.venueAddress}
          </p>
          <p className="mt-4 text-sm uppercase tracking-[0.12em] text-accent-text">
            {formatLongDate(event.date)} - {event.time} hs
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start gap-3">
        <Badge variant="warm">
          {event.ticketPriceText?.trim() || "Entrada a confirmar"}
        </Badge>
        <ReservationButton
          event={event}
          workTitle={reservationWorkTitle ?? workTitle}
          phone={phone}
          variant="secondary"
        />
      </div>
    </Panel>
  );
}
