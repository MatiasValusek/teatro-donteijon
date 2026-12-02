import Image from "next/image";
import { Container } from "@/components/ui/container";
import type { GroupInfo } from "@/types/about";

type AboutHeroProps = {
  group: GroupInfo;
};

export function AboutHero({ group }: AboutHeroProps) {
  return (
    <section className="page-hero-space-compact">
      <Container>
        <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_12px_32px_rgba(24,24,27,0.06)]">
          <div className="relative aspect-[16/10] bg-[#F3E4C7] sm:aspect-[16/8] lg:aspect-[16/7]">
            <Image
              src={group.heroImage}
              alt={`Escena grupal de ${group.name}`}
              fill
              priority
              sizes="(min-width: 1280px) 1216px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)"
              className="object-cover"
            />
          </div>

          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-10 lg:p-12">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-eyebrow">
                Grupo de teatro · Bolívar
              </p>
              <h1 className="mt-4 text-balance text-[2.5rem] leading-[1.05] text-foreground sm:text-[3.25rem] lg:text-[4rem]">
                Nosotros
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                {group.subtitle}
              </p>

              {group.focusAreas.length > 0 ? (
                <div className="mt-6 flex flex-wrap gap-2">
                  {group.focusAreas.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-accent/15 bg-accent/[0.06] px-3 py-1 text-xs font-medium text-accent-text"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="lg:justify-self-end">
              <div className="max-w-sm rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                  Lo que nos mueve
                </p>
                <blockquote className="mt-3 text-xl leading-snug text-foreground sm:text-[1.6rem]">
                  {group.highlightedQuote}
                </blockquote>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Teatro hecho entre amigos, para el público de Bolívar y para
                  quienes se acercan por primera vez a una sala.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
