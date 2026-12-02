import { Container } from "@/components/ui/container";
import type { GroupInfo } from "@/types/about";

type GroupManifestoProps = {
  group: GroupInfo;
};

export function GroupManifesto({ group }: GroupManifestoProps) {
  return (
    <section className="section-divider section-space">
      <Container>
        <div className="grain-mask overflow-hidden rounded-[2.5rem] border border-line surface-warm p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
            <div className="flex flex-col gap-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-eyebrow">
                  Cómo trabajamos
                </p>
                <h2 className="mt-4 text-4xl leading-none text-foreground sm:text-5xl lg:text-[3.8rem]">
                  Teatro cerca de la gente.
                </h2>
              </div>

              <blockquote className="border-l border-accent/25 pl-5 text-3xl leading-tight text-foreground sm:text-[2.8rem]">
                {group.highlightedQuote}
              </blockquote>

              {group.manifestoPillars.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {group.manifestoPillars.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line bg-inset px-4 py-2 text-xs uppercase tracking-[0.3em] text-accent-text"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="rounded-[2rem] border border-line bg-inset p-5 sm:p-6 lg:p-8">
              <div className="space-y-5">
                {group.manifesto.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-8 text-muted-strong sm:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
