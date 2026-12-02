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
        <div className="theme-dark relative overflow-hidden rounded-[2.5rem] border border-line">
          <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9]">
            <Image
              src={work.coverImage}
              alt={work.coverAlt}
              fill
              priority
              sizes="(min-width: 1280px) 1120px, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2rem)"
              className="object-cover"
            />
            <div className="absolute inset-0 media-overlay-strong" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
              <div className="max-w-3xl">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="warm">{work.genre}</Badge>
                  <Badge>{work.durationMinutes} min</Badge>
                  <Badge
                    variant={work.status === "active" ? "active" : "archive"}
                  >
                    {workStatusLabel[work.status]}
                  </Badge>
                </div>

                <h1 className="mt-5 text-balance text-[3rem] leading-[0.92] text-foreground sm:text-[4.2rem] lg:text-[5rem]">
                  {work.title}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-8 text-muted-strong sm:text-lg">
                  {work.shortDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
