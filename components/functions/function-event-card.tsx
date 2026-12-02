import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Panel } from "@/components/ui/panel";
import {
  getFunctionReservationHref,
  getFunctionReservationLabel,
  isWebReservationLink,
} from "@/lib/reservations";
import {
  formatDayNumber,
  formatLongDate,
  formatShortMonth,
} from "@/lib/utils";
import type { FunctionEvent } from "@/types/content";

type FunctionEventCardProps = {
  event: FunctionEvent;
  workTitle?: string;
};

export function FunctionEventCard({
  event,
  workTitle,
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
        <div className="flex h-20 w-16 shrink-0 flex-col items-center justify-center rounded-[1.4rem] border border-accent/25 surface-warm text-center">
          <span className="text-2xl font-semibold text-foreground">
            {formatDayNumber(event.date)}
          </span>
          <span className="mt-1 text-[0.68rem] uppercase tracking-[0.28em] text-accent-text">
            {formatShortMonth(event.date)}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          {workTitle ? (
            <p className="text-xs uppercase tracking-[0.3em] text-eyebrow">
              {workTitle}
            </p>
          ) : null}
          <h3 className="mt-2 text-3xl leading-none text-foreground">
            {event.venueName}
          </h3>
          <p className="mt-3 text-sm leading-7 text-muted">
            {event.venueAddress}
          </p>
          <p className="mt-4 text-sm uppercase tracking-[0.28em] text-accent-text">
            {formatLongDate(event.date)} - {event.time} hs
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start gap-3">
        <Badge variant="warm">
          {event.ticketPriceText?.trim() || "Entrada a confirmar"}
        </Badge>
        <ButtonLink
          href={getFunctionReservationHref(event)}
          external={isWebReservationLink(getFunctionReservationHref(event))}
          variant="secondary"
          size="md"
        >
          {getFunctionReservationLabel(event)}
        </ButtonLink>
      </div>
    </Panel>
  );
}
