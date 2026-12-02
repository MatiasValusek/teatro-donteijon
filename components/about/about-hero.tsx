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
        <div className="theme-dark relative overflow-hidden rounded-[2.4rem] border border-line bg-black">
          <div className="absolute inset-0">
            <Image
              src={group.heroImage}
              alt={`Escena grupal de ${group.name}`}
              fill
              priority
              sizes="(min-width: 1280px) 1120px, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2rem)"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 media-overlay-strong" />

          <div className="relative grid min-h-[30rem] content-end gap-8 p-6 sm:min-h-[34rem] sm:p-8 lg:min-h-[39rem] lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:p-12">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-eyebrow">
                Grupo de teatro · Bolívar
              </p>
              <h1 className="mt-5 text-balance text-[3.4rem] leading-[0.9] text-foreground sm:text-[4.6rem] lg:text-[5.8rem]">
                Nosotros
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted-strong sm:text-lg">
                {group.subtitle}
              </p>

              {group.focusAreas.length > 0 ? (
                <div className="mt-6 flex flex-wrap gap-2">
                  {group.focusAreas.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line bg-inset px-4 py-2 text-xs uppercase tracking-[0.28em] text-accent-text backdrop-blur-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="lg:justify-self-end">
              <div className="max-w-sm rounded-[1.9rem] border border-line bg-black/55 p-5 backdrop-blur-sm sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-eyebrow">
                  Lo que nos mueve
                </p>
                <blockquote className="mt-4 text-2xl leading-tight text-foreground sm:text-[2rem]">
                  {group.highlightedQuote}
                </blockquote>
                <p className="mt-4 text-sm leading-7 text-muted">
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
