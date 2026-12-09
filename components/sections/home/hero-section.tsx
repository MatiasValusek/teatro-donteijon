import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Theater } from "lucide-react";
import { AutoCarousel } from "@/components/ui/auto-carousel";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { ReservationButton } from "@/components/functions/reservation-button";
import { siteConfig } from "@/lib/site";
import {
  cn,
  formatAgendaDate,
  formatDayNumber,
  formatShortMonth,
} from "@/lib/utils";
import type { FunctionEvent, FunctionEventWithWork, Work } from "@/types/content";

type HeroSectionProps = {
  works: Work[];
  upcomingItems: FunctionEventWithWork[];
  /** Teléfono del admin para WhatsApp (leído en el servidor). */
  phone?: string | null;
};

type BillboardSlide = {
  work: Work;
  nextEvent: FunctionEvent | null;
};

/** Botón claro con borde, pensado para el fondo oscuro del escenario. */
const onStageButton =
  "border border-white/20 bg-white/[0.04] text-white hover:border-white/40 hover:bg-white/10";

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

function NextFunction({ event }: { event: FunctionEvent }) {
  return (
    <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.05] p-3 backdrop-blur-sm sm:p-3.5">
      <div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-xl bg-accent-strong text-[#1c090c]">
        <span className="font-display text-2xl font-semibold leading-none">
          {formatDayNumber(event.date)}
        </span>
        <span className="mt-0.5 text-[0.65rem] font-bold uppercase tracking-[0.12em]">
          {formatShortMonth(event.date).replace(".", "")}
        </span>
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f6c66b]">
          Próxima función
        </p>
        <p className="mt-0.5 text-sm font-semibold text-white first-letter:uppercase sm:text-base">
          {formatAgendaDate(event.date)} · {event.time} hs
        </p>
        <p className="mt-0.5 flex items-center gap-1 text-xs text-white/65 sm:text-sm">
          <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="truncate">{event.venueName}</span>
        </p>
      </div>
    </div>
  );
}

function BillboardSlideView({
  slide,
  priority,
  phone,
}: {
  slide: BillboardSlide;
  priority: boolean;
  phone?: string | null;
}) {
  const { work, nextEvent } = slide;
  const workHref = `/obras/${work.slug}`;

  return (
    <article className="grid gap-5 sm:gap-7 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-12">
      {/* Afiche: protagonista del escenario. */}
      <Link
        href={workHref}
        aria-label={`Ver ${work.title}`}
        className="stage-poster group relative block aspect-[3/2] overflow-hidden rounded-2xl bg-black"
      >
        <Image
          src={work.coverImage}
          alt={work.coverAlt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 660px, (min-width: 1024px) 55vw, calc(100vw - 2rem)"
          className="object-cover transition duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        {/* Viñeta para que cualquier foto real se integre a la sala oscura. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(10,3,4,0.55))]" />
        <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-white shadow-sm sm:left-4 sm:top-4">
          En cartel
        </span>
      </Link>

      <div className="min-w-0">
        <h2 className="text-balance text-[2rem] leading-[1.05] text-white sm:text-5xl lg:text-[3.4rem]">
          {work.title}
        </h2>
        <p className="mt-3 line-clamp-2 text-base leading-7 text-white/70 sm:line-clamp-3 sm:text-lg sm:leading-8">
          {work.shortDescription}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/60">
          <span className="inline-flex items-center gap-1.5">
            <Theater aria-hidden="true" className="size-4" />
            {work.genre}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden="true" className="size-4" />
            {work.durationMinutes} min
          </span>
        </div>

        <div className="mt-5 sm:mt-6">
          {nextEvent ? (
            <NextFunction event={nextEvent} />
          ) : (
            <p className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-sm font-medium text-white/80">
              Próximamente nuevas fechas. Seguinos para enterarte primero.
            </p>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
          {nextEvent ? (
            <ReservationButton
              event={nextEvent}
              workTitle={work.title}
              phone={phone}
              size="lg"
            />
          ) : null}
          <ButtonLink
            href={workHref}
            variant="ghost"
            size="lg"
            className={onStageButton}
            arrow
          >
            Ver la obra
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

/** Escenario vacío: telón bajo, luz encendida y la invitación a seguirnos. */
function EmptyStage() {
  return (
    <div className="mx-auto max-w-xl py-10 text-center sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f6c66b]">
        Entre funciones
      </p>
      <h2 className="mt-4 text-balance text-3xl leading-tight text-white sm:text-5xl">
        El telón se levanta pronto.
      </h2>
      <p className="mx-auto mt-4 max-w-md text-base leading-7 text-white/70">
        Estamos ensayando lo próximo. Mirá las obras que hicimos y seguinos en
        Instagram para enterarte primero de los estrenos.
      </p>
      <div className="mt-7 flex flex-col justify-center gap-2.5 sm:flex-row">
        <ButtonLink href={siteConfig.instagramUrl} external>
          Seguinos en Instagram
        </ButtonLink>
        <ButtonLink
          href="/obras"
          variant="ghost"
          className={onStageButton}
          arrow
        >
          Ver obras
        </ButtonLink>
      </div>
    </div>
  );
}

export function HeroSection({ works, upcomingItems, phone }: HeroSectionProps) {
  const slides = buildBillboard(works, upcomingItems);
  const hasSlides = slides.length > 0;

  return (
    <section className="stage theme-dark">
      <div aria-hidden="true" className="stage-valance" />
      <div aria-hidden="true" className="stage-curtain stage-curtain-left" />
      <div aria-hidden="true" className="stage-curtain stage-curtain-right" />
      <div
        aria-hidden="true"
        className={cn(
          "stage-spot",
          hasSlides ? "[--spot-x:50%] lg:[--spot-x:32%]" : "[--spot-x:50%]",
        )}
      />

      <Container className="relative z-[1] pb-10 pt-7 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div className="animate-fade-up">
            <h1 className="text-balance text-[1.9rem] leading-none text-white sm:text-4xl lg:text-[2.6rem]">
              Vamos de <span className="text-[#f6c66b]">Nuevo</span>
            </h1>
            <p className="mt-2 text-sm text-white/60 sm:text-base">
              Grupo de teatro de Bolívar<span className="hidden sm:inline">
                {" "}· Sala de la Biblioteca Cabrera
              </span>
            </p>
          </div>
          {hasSlides ? (
            <Link
              href="/funciones"
              className="group hidden w-fit items-center gap-1.5 text-sm font-semibold text-[#f6c66b] hover:text-white sm:inline-flex"
            >
              Ver toda la cartelera
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          ) : null}
        </div>

        <div
          aria-hidden="true"
          className="my-5 h-px bg-[linear-gradient(90deg,rgba(246,198,107,0.5),rgba(246,198,107,0.08)_60%,transparent)] sm:my-8"
        />

        <div className="animate-fade-up [animation-delay:120ms]">
          {hasSlides ? (
            <AutoCarousel label="Obras en cartel" interval={7000}>
              {slides.map((slide, index) => (
                <BillboardSlideView
                  key={slide.work.id}
                  slide={slide}
                  priority={index === 0}
                  phone={phone}
                />
              ))}
            </AutoCarousel>
          ) : (
            <EmptyStage />
          )}
        </div>
      </Container>

      <div aria-hidden="true" className="stage-footlights" />
    </section>
  );
}
