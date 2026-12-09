import { Container } from "@/components/ui/container";
import { Panel } from "@/components/ui/panel";
import type { Work } from "@/types/content";

type WorkDetailsProps = {
  work: Work;
};

export function WorkDetails({ work }: WorkDetailsProps) {
  return (
    <section className="section-divider section-space">
      <Container className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-8">
          <Panel variant="soft" padding="lg">
            <p className="section-eyebrow">
              Sinopsis
            </p>
            <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
              {work.fullDescription}
            </p>
          </Panel>

          {work.artisticText ? (
            <Panel
              variant="strong"
              padding="lg"
              className="surface-warm"
            >
              <p className="section-eyebrow">
                Texto artístico
              </p>
              <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
                {work.artisticText}
              </p>
            </Panel>
          ) : null}
        </div>

        <aside className="grid content-start gap-4">
          {work.author ? (
            <Panel className="rounded-2xl" variant="inset">
              <p className="section-eyebrow">
                Autor
              </p>
              <p className="mt-3 text-xl text-foreground">{work.author}</p>
            </Panel>
          ) : null}

          <Panel className="rounded-2xl" variant="inset">
            <p className="section-eyebrow">
              Dirección
            </p>
            <p className="mt-3 text-xl text-foreground">{work.director}</p>
          </Panel>

          {work.cast.length > 0 ? (
            <Panel className="rounded-2xl" variant="inset">
              <p className="section-eyebrow">
                Elenco
              </p>
              <ul className="mt-4 grid gap-2 text-sm leading-7 text-muted">
                {work.cast.map((person) => (
                  <li key={person}>{person}</li>
                ))}
              </ul>
            </Panel>
          ) : null}

          {work.technicalSheet.length > 0 ? (
            <Panel className="rounded-2xl" variant="inset">
              <p className="section-eyebrow">
                Ficha técnica
              </p>
              <ul className="mt-4 grid gap-2 text-sm leading-7 text-muted">
                {work.technicalSheet.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </Panel>
          ) : null}
        </aside>
      </Container>
    </section>
  );
}
