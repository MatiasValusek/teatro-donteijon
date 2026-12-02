import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock, MapPin, Theater } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Carousel } from "@/components/ui/carousel";
import { Container } from "@/components/ui/container";
import {
  getFunctionReservationHref,
  getFunctionReservationLabel,
  isWebReservationLink,
} from "@/lib/reservations";
import { formatAgendaDate } from "@/lib/utils";
import type { FunctionEvent, FunctionEventWithWork, Work } from "@/types/content";

type HeroSectionProps = {
  works: Work[];
  upcomingItems: FunctionEventWithWork[];
};

type BillboardSlide = {
  work: Work;
  nextEvent: FunctionEvent | null;
};

/** Obras en cartel (destacadas primero) con la próxima función de cada una. */
function buildBillboard(
  works: Work[],
  upcomingItems: FunctionEventWithWork[],
): BillboardSlide[] {
  const ordered = [...works].sort(
    (a, b) => Number(b.featured) - Number(a.featured),
  );

  return ordered.map((work) => ({
    work,
    nextEvent:
      upcomingItems.find((item) => item.work.id === work.id)?.event ?? null,
  }));
}

function BillboardCard({
  slide,
  priority,
}: {
  slide: BillboardSlide;
  priority: boolean;
}) {
  const { work, nextEvent } = slide;
  const workHref = `/obras/${work.slug}`;
  const reservationHref = nextEvent ? getFunctionReservationHref(nextEvent) : null;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_32px_rgba(24,24,27,0.08)]">
      <Link
        href={workHref}
        className="group relative block aspect-[16/10] overflow-hidden"
      >
        <Image
          src={work.coverImage}
          alt={work.coverAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 520px, (min-width: 640px) 60vw, 85vw"
          className="object-cover transition duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,0.6))]" />
        <Badge variant="solid" className="absolute left-3 top-3">
          En cartel
        </Badge>
        <h3 className="absolute inset-x-4 bottom-3 text-balance text-xl leading-tight text-white sm:text-2xl">
          {work.title}
        </h3>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="line-clamp-1 text-sm text-muted">{work.shortDescription}</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <Badge>
            <Theater aria-hidden="true" className="size-3.5" />
            {work.genre}
          </Badge>
          <Badge>
            <Clock aria-hidden="true" className="size-3.5" />
            {work.durationMinutes} min
          </Badge>
        </div>

        <div className="mt-auto pt-3">
          {nextEvent && reservationHref ? (
            <div className="rounded-xl bg-inset p-3">
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-accent shadow-sm">
                  <CalendarDays aria-hidden="true" className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted">Próxima función</p>
                  <p className="text-sm font-semibold leading-5 text-foreground first-letter:uppercase">
                    {formatAgendaDate(nextEvent.date)} · {nextEvent.time} hs
                  </p>
                  <p className="flex items-center gap-1 text-xs text-muted">
                    <MapPin aria-hidden="true" className="size-3 shrink-0" />
                    <span className="truncate">{nextEvent.venueName}</span>
                  </p>
                </div>
              </div>
              <ButtonLink
                href={reservationHref}
                external={isWebReservationLink(reservationHref)}
                size="sm"
                className="mt-3 w-full"
              >
                {getFunctionReservationLabel(nextEvent)}
              </ButtonLink>
            </div>
          ) : (
            <div className="flex items-center gap-3 rounded-xl bg-inset p-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-muted shadow-sm">
                <CalendarDays aria-hidden="true" className="size-4" />
              </span>
              <p className="min-w-0 flex-1 text-sm font-medium text-muted-strong">
                Próximamente nuevas fechas
              </p>
              <ButtonLink
                href={workHref}
                variant="secondary"
                size="sm"
                className="shrink-0"
              >
                Ver obra
              </ButtonLink>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function HeroSection({ works, upcomingItems }: HeroSectionProps) {
  const slides = buildBillboard(works, upcomingItems);

  return (
    <section className="relative overflow-hidden page-hero-space">
      <Container className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 [&>*]:min-w-0">
        <div className="max-w-2xl animate-fade-up">
          <p className="section-eyebrow">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Grupo de teatro · Bolívar
          </p>
          <h1 className="mt-5 text-balance text-[2.6rem] font-extrabold leading-[1.02] text-foreground sm:mt-6 sm:text-[3.5rem] lg:text-[4rem]">
            Vamos de <span className="text-accent">Nuevo</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted sm:mt-5 sm:text-lg sm:leading-8">
            Hacemos teatro en Bolívar desde nuestra sala de la Biblioteca
            Cabrera. Estrenos, funciones para escuelas y obras que van y
            vuelven a escena, una y otra vez.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <ButtonLink href="/funciones" arrow>
              Reservar una función
            </ButtonLink>
            <ButtonLink href="/obras" variant="secondary">
              Explorar obras
            </ButtonLink>
          </div>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_70%_20%,rgba(226,166,43,0.2),transparent_55%),radial-gradient(circle_at_20%_90%,rgba(195,38,45,0.12),transparent_55%)] blur-2xl" />

          <h2 className="mb-3 font-sans text-sm font-semibold tracking-normal text-foreground">
            En cartel
          </h2>

          {slides.length > 0 ? (
            <Carousel
              label="Obras en cartel"
              itemClassName="basis-[85%] sm:basis-[70%] lg:basis-[88%]"
            >
              {slides.map((slide, index) => (
                <BillboardCard
                  key={slide.work.id}
                  slide={slide}
                  priority={index === 0}
                />
              ))}
            </Carousel>
          ) : (
            <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_12px_32px_rgba(24,24,27,0.08)]">
              <p className="font-display text-xl font-bold text-foreground">
                Nuevas obras en camino
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Estamos ensayando lo próximo. Seguinos en Instagram para
                enterarte primero.
              </p>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
