import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock, MapPin, Theater } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { workStatusLabel } from "@/lib/theme";
import { formatLongDate } from "@/lib/utils";
import type { FunctionEventWithWork, Work } from "@/types/content";

type HeroSectionProps = {
  works: Work[];
  upcomingItems: FunctionEventWithWork[];
};

export function HeroSection({ works, upcomingItems }: HeroSectionProps) {
  const featuredWork =
    works.find((work) => work.featured) ?? works[0] ?? upcomingItems[0]?.work;
  const nextItem = upcomingItems[0];
  const heroStats = [
    { label: "Obras en cartel", value: String(works.length) },
    { label: "Funciones abiertas", value: String(upcomingItems.length) },
    { label: "Temporada", value: String(new Date().getFullYear()) },
  ];

  return (
    <section className="relative overflow-hidden page-hero-space">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center [&>*]:min-w-0">
        <div className="max-w-2xl animate-fade-up">
          <p className="section-eyebrow">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Grupo de teatro · Bolívar
          </p>
          <h1 className="mt-6 text-balance text-[2.6rem] font-extrabold leading-[1.02] text-foreground sm:text-[3.5rem] lg:text-[4rem]">
            Vamos de <span className="text-accent">Nuevo</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Hacemos teatro en Bolívar desde nuestra sala de la Biblioteca
            Cabrera. Estrenos, funciones para escuelas y obras que van y
            vuelven a escena, una y otra vez.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/funciones" arrow>
              Reservar una función
            </ButtonLink>
            <ButtonLink href="/obras" variant="secondary">
              Explorar obras
            </ButtonLink>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 [&>*]:min-w-0 divide-x divide-line rounded-2xl border border-line bg-white/70 py-4 shadow-sm backdrop-blur">
            {heroStats.map((item) => (
              <div key={item.label} className="px-3 sm:px-5">
                <dt className="text-xs leading-4 text-muted">{item.label}</dt>
                <dd className="mt-1 font-display text-2xl font-bold tracking-tight text-foreground">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_70%_20%,rgba(226,166,43,0.2),transparent_55%),radial-gradient(circle_at_20%_90%,rgba(195,38,45,0.12),transparent_55%)] blur-2xl" />

          {featuredWork ? (
            <Link
              href={`/obras/${featuredWork.slug}`}
              className="group block overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_rgba(24,24,27,0.10)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_70px_rgba(24,24,27,0.14)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={featuredWork.coverImage}
                  alt={featuredWork.coverAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(0,0,0,0.55))]" />
                <div className="absolute left-4 top-4 flex gap-2">
                  <Badge variant="solid">En foco</Badge>
                  <Badge className="border-white/30 bg-black/30 text-white">
                    {workStatusLabel[featuredWork.status]}
                  </Badge>
                </div>
                <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4 text-white">
                  <h2 className="text-balance text-2xl leading-tight sm:text-3xl">
                    {featuredWork.title}
                  </h2>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/90 text-foreground transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight aria-hidden="true" className="size-5" />
                  </span>
                </div>
              </div>
              <div className="p-5">
                <p className="line-clamp-2 text-sm leading-6 text-muted">
                  {featuredWork.shortDescription}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge>
                    <Theater aria-hidden="true" className="size-3.5" />
                    {featuredWork.genre}
                  </Badge>
                  <Badge>
                    <Clock aria-hidden="true" className="size-3.5" />
                    {featuredWork.durationMinutes} min
                  </Badge>
                </div>
              </div>
            </Link>
          ) : (
            <div className="rounded-2xl border border-line bg-white p-8 shadow-[0_24px_60px_rgba(24,24,27,0.08)]">
              <h2 className="text-2xl text-foreground">Nuevas obras en camino</h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Estamos ensayando lo próximo. Seguinos en Instagram para
                enterarte primero.
              </p>
            </div>
          )}

          <div className="relative mx-auto -mt-6 w-[92%] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_12px_32px_rgba(24,24,27,0.08)] backdrop-blur sm:-mt-8">
            {nextItem ? (
              <div className="flex items-center gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/[0.08] text-accent">
                  <CalendarDays aria-hidden="true" className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-muted">Próxima función</p>
                  <p className="text-sm font-semibold leading-5 text-foreground">
                    {formatLongDate(nextItem.event.date)} · {nextItem.event.time} hs
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                    <MapPin aria-hidden="true" className="size-3" />
                    {nextItem.event.venueName}
                  </p>
                </div>
                <ButtonLink href="/funciones" size="sm" className="shrink-0">
                  Reservar
                </ButtonLink>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/[0.08] text-accent">
                  <CalendarDays aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Pronto, nuevas fechas
                  </p>
                  <p className="text-xs text-muted">
                    Estamos armando la próxima temporada.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
