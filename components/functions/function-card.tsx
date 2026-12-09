import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";
import { FunctionActions } from "@/components/functions/function-actions";
import { ReservationButton } from "@/components/functions/reservation-button";
import { formatLongDate } from "@/lib/utils";
import type { FunctionEventWithWork } from "@/types/content";

type FunctionCardProps = {
  item: FunctionEventWithWork;
  /** Teléfono del admin para WhatsApp (leído en el servidor). */
  phone?: string | null;
};

export function FunctionCard({ item, phone }: FunctionCardProps) {
  const { event, work } = item;

  return (
    <Panel
      as="article"
      variant="card"
      padding="sm"
      interactive
      className="h-full overflow-hidden"
    >
      <div className="grid grid-cols-[5rem_1fr] items-start gap-4 sm:grid-cols-[6.5rem_1fr]">
        <div className="relative overflow-hidden rounded-xl border border-line">
          <div className="relative aspect-[4/5]">
            <Image
              src={work.coverImage}
              alt={work.coverAlt}
              fill
              sizes="(min-width: 640px) 104px, 80px"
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

          <h3 className="mt-3 text-balance text-xl leading-tight text-foreground sm:mt-4 sm:text-2xl">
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

      <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-3">
        <ReservationButton
          event={event}
          workTitle={work.title}
          phone={phone}
          className="w-full sm:w-auto"
        />
        <ButtonLink href={`/obras/${work.slug}`} variant="secondary" size="md" arrow>
          Ver obra
        </ButtonLink>
        <FunctionActions event={event} work={work} size="md" className="ml-auto" />
      </div>
    </Panel>
  );
}
