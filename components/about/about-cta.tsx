import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Panel } from "@/components/ui/panel";

type AboutCtaProps = {
  contactEmail: string;
  instagramUrl: string;
};

export function AboutCta({ contactEmail, instagramUrl }: AboutCtaProps) {
  return (
    <section className="section-divider section-space">
      <Container>
        <Panel className="grain-mask overflow-hidden rounded-[2.5rem]" variant="cta" padding="lg">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="max-w-3xl">
              <p className="section-eyebrow">
                Nos vemos en la sala
              </p>
              <h2 className="mt-4 text-4xl leading-none text-foreground sm:text-5xl lg:text-6xl">
                La historia del grupo sigue en cada función.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
                Mirá las obras en cartel, reservá tu lugar o escribinos si
                querés llevar una función a tu escuela.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <ButtonLink href="/obras">Conocé nuestras obras</ButtonLink>
              <ButtonLink href="/funciones" variant="secondary">
                Ver próximas funciones
              </ButtonLink>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            {contactEmail.trim() ? (
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex min-h-11 w-fit items-center rounded-full border border-line px-4 py-2 text-foreground hover:bg-foreground/5 focus-visible:outline-none"
              >
                {contactEmail}
              </a>
            ) : (
              <span />
            )}
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 w-fit items-center rounded-full border border-line px-4 py-2 text-foreground hover:bg-foreground/5 focus-visible:outline-none"
            >
              Seguir en Instagram
            </a>
          </div>
        </Panel>
      </Container>
    </section>
  );
}
