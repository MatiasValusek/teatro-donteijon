import { ButtonLink } from "@/components/ui/button-link";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Panel } from "@/components/ui/panel";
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
    { label: "Obras activas", value: String(works.length).padStart(2, "0") },
    {
      label: "Funciones abiertas",
      value: String(upcomingItems.length).padStart(2, "0"),
    },
    { label: "Temporada", value: String(new Date().getFullYear()) },
  ];

  return (
    <section className="relative overflow-hidden page-hero-space">
      <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="max-w-2xl">
          <p className="section-eyebrow">
            Grupo de teatro · Bolívar
          </p>
          <h1 className="mt-5 text-balance text-[3rem] leading-[0.92] text-foreground sm:text-[4.4rem] lg:text-[5.5rem]">
            Vamos de <span className="text-accent">Nuevo</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
            Hacemos teatro en Bolívar desde nuestra sala de la Biblioteca
            Cabrera. Estrenos, funciones para escuelas y obras que van y
            vuelven a escena, una y otra vez.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/funciones">Próximas funciones</ButtonLink>
            <ButtonLink href="/obras" variant="secondary">
              Ver obras
            </ButtonLink>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {heroStats.map((item, index) => (
              <Panel
                key={item.label}
                className={
                  index === heroStats.length - 1
                    ? "rounded-[1.5rem] px-4 py-4 max-sm:col-span-2"
                    : "rounded-[1.5rem] px-4 py-4"
                }
                padding="none"
              >
                <p className="text-2xl font-semibold text-foreground sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.24em] text-muted">
                  {item.label}
                </p>
              </Panel>
            ))}
          </div>
        </div>

        <div className="relative">
          <Panel className="grain-mask relative overflow-hidden rounded-[2.4rem] p-5 sm:p-7" variant="warm">
            <Panel className="rounded-[1.8rem]" variant="strong">
              <p className="section-eyebrow">
                En foco
              </p>
              {featuredWork ? (
                <>
                  <h2 className="mt-3 text-balance text-3xl leading-none text-foreground sm:text-4xl">
                    {featuredWork.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {featuredWork.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <Badge>{featuredWork.genre}</Badge>
                    <Badge>{featuredWork.durationMinutes} min</Badge>
                    <Badge>{workStatusLabel[featuredWork.status]}</Badge>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="mt-3 text-balance text-3xl leading-none text-foreground sm:text-4xl">
                    Nuevas obras en camino
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Estamos ensayando lo próximo. Seguinos en Instagram para
                    enterarte primero.
                  </p>
                </>
              )}
            </Panel>

            <div className="mt-4 grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
              <Panel className="rounded-[1.8rem]" variant="soft">
                <p className="section-eyebrow">
                  Próxima fecha
                </p>
                {nextItem ? (
                  <>
                    <p className="mt-3 text-xl text-foreground">
                      {formatLongDate(nextItem.event.date)}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      {nextItem.event.venueName}
                    </p>
                    <p className="mt-4 text-sm uppercase tracking-[0.28em] text-accent-text">
                      {nextItem.event.time} hs
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mt-3 text-xl text-foreground">
                      Pronto, nuevas fechas
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      Estamos armando la próxima temporada.
                    </p>
                  </>
                )}
              </Panel>

              <blockquote className="rounded-[1.8rem] border border-line surface-warm p-5">
                <p className="text-2xl leading-tight text-foreground sm:text-[2rem]">
                  Cada función es una excusa para volver a encontrarnos.
                </p>
                <footer className="mt-4 text-xs uppercase tracking-[0.32em] text-eyebrow">
                  Vamos de Nuevo
                </footer>
              </blockquote>
            </div>
          </Panel>
        </div>
      </Container>
    </section>
  );
}
