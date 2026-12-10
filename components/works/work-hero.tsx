import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { workStatusLabel } from "@/lib/theme";
import type { Work } from "@/types/content";

type WorkHeroProps = {
  work: Work;
};

export function WorkHero({ work }: WorkHeroProps) {
  return (
    <section className="page-hero-space-compact">
      <Container>
        <div className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-[0_12px_32px_rgba(24,24,27,0.06)] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:order-1 lg:p-12">
            <div className="flex flex-wrap gap-2">
              <Badge variant="warm">{work.genre}</Badge>
              <Badge>{work.durationMinutes} min</Badge>
              {work.ageRating ? <Badge>{work.ageRating}</Badge> : null}
              <Badge variant={work.status === "active" ? "active" : "archive"}>
                {workStatusLabel[work.status]}
              </Badge>
            </div>

            <h1 className="mt-5 text-balance text-[2.25rem] leading-[1.05] text-foreground sm:text-[3rem] lg:text-[3.5rem]">
              {work.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:mt-5 sm:text-lg sm:leading-8">
              {work.shortDescription}
            </p>
          </div>

          <div className="relative order-first aspect-[4/3] bg-[#F3E4C7] sm:aspect-[16/10] lg:order-2 lg:aspect-[4/5]">
            <Image
              src={work.coverImage}
              alt={work.coverAlt}
              fill
              priority
              sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, calc(100vw - 2rem)"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
