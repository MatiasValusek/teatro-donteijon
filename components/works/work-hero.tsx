import Image from "next/image";
import { Clock, Theater } from "lucide-react";
import { Container } from "@/components/ui/container";
import { workStatusLabel } from "@/lib/theme";
import { cn } from "@/lib/utils";
import type { Work } from "@/types/content";

type WorkHeroProps = {
  work: Work;
};

/** Cabecera de obra estilo cartel: afiche a sangre, overlay oscuro y título encima. */
export function WorkHero({ work }: WorkHeroProps) {
  const isActive = work.status === "active";

  return (
    <section className="pt-4 sm:pt-6 lg:pt-8">
      <Container>
        <div className="stage-poster theme-dark relative isolate flex flex-col overflow-hidden rounded-3xl bg-[#140709] lg:aspect-[21/9] lg:justify-end">
          {/* En celular el afiche va arriba y se funde en el panel; en escritorio ocupa todo el cartel. */}
          <div className="relative -z-10 aspect-[3/2] lg:absolute lg:inset-0 lg:aspect-auto">
            <Image
              src={work.coverImage}
              alt={work.coverAlt}
              fill
              priority
              sizes="(min-width: 1280px) 1216px, calc(100vw - 2rem)"
              className="object-cover"
            />
            {/* Overlay: oscurece para que el título se lea sobre cualquier foto. */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,#140709_100%)] lg:bg-[linear-gradient(90deg,rgba(20,7,9,0.92)_0%,rgba(20,7,9,0.6)_45%,rgba(20,7,9,0.1)_80%),linear-gradient(180deg,transparent_50%,rgba(20,7,9,0.6))]" />
          </div>

          <div className="relative -mt-10 p-5 pt-0 sm:-mt-16 sm:p-8 sm:pt-0 lg:mt-0 lg:max-w-[60%] lg:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f6c66b]">
              Vamos de Nuevo presenta
            </p>
            <h1 className="mt-3 text-balance text-[2.4rem] leading-[1.02] text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.5)] sm:text-6xl lg:text-[4.25rem]">
              {work.title}
            </h1>
            <p className="mt-3 max-w-xl text-base leading-7 text-white/80 sm:mt-4 sm:text-lg sm:leading-8">
              {work.shortDescription}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/75">
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                  isActive
                    ? "bg-accent text-white"
                    : "border border-white/25 text-white/80",
                )}
              >
                {workStatusLabel[work.status]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Theater aria-hidden="true" className="size-4" />
                {work.genre}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="size-4" />
                {work.durationMinutes} min
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
