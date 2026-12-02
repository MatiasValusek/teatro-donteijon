import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";
import {
  getFunctionReservationHref,
  getFunctionReservationLabel,
  isWebReservationLink,
} from "@/lib/reservations";
import { formatLongDate } from "@/lib/utils";
import type { FunctionEventWithWork } from "@/types/content";

type FunctionCardProps = {
  item: FunctionEventWithWork;
};

export function FunctionCard({ item }: FunctionCardProps) {
  const { event, work } = item;

  return (
    <Panel
      as="article"
      variant="card"
      padding="sm"
      interactive
      className="h-full overflow-hidden"
    >
      <div className="grid gap-4 sm:grid-cols-[6.5rem_1fr] sm:items-start">
        <div className="relative overflow-hidden rounded-xl border border-line">
          <div className="relative aspect-[4/5]">
            <Image
              src={work.coverImage}
              alt={work.coverAlt}
              fill
              sizes="(min-width: 640px) 104px, calc(100vw - 3rem)"
              className="object-cover"
            />
            <div className="absolute inset-0 media-overlay" />
          </div>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap gap-2">
            <Badge variant="warm">{event.time} hs</Badge>
            <Badge>{work.genre}</Badge>
          </div>

          <h3 className="mt-4 text-balance text-2xl leading-tight text-foreground">
            {work.title}
          </h3>
          <p className="mt-3 text-sm uppercase tracking-[0.12em] text-accent-text">
            {formatLongDate(event.date)}
          </p>
          <p className="mt-3 text-lg text-foreground">{event.venueName}</p>
          <p className="mt-2 text-sm leading-7 text-muted">
            {event.venueAddress}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <ButtonLink
          href={getFunctionReservationHref(event)}
          external={isWebReservationLink(getFunctionReservationHref(event))}
          size="md"
        >
          {getFunctionReservationLabel(event)}
        </ButtonLink>
        <ButtonLink href={`/obras/${work.slug}`} variant="secondary" size="md" arrow>
          Ver obra
        </ButtonLink>
      </div>
    </Panel>
  );
}
