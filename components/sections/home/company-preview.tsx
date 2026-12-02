import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";
import { companyHighlights } from "@/lib/site";

export function CompanyPreviewSection() {
  return (
    <SectionShell
      id="nosotros"
      eyebrow="Nosotros"
      title="Un grupo de teatro de Bolívar que vuelve a escena una y otra vez."
      description="Actores y actrices de la ciudad que ensayan, producen y llevan sus obras a la sala, a las escuelas y a cada lugar donde haya público."
      action={
        <ButtonLink href="/nosotros" variant="secondary" size="md">
          Conocer al grupo
        </ButtonLink>
      }
    >
      <Container className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {companyHighlights.map((item) => (
          <article
            key={item.title}
            className="rounded-[1.75rem] border border-line surface-card p-5 sm:p-6"
          >
            <p className="text-xs uppercase tracking-[0.32em] text-eyebrow">
              {item.kicker}
            </p>
            <h3 className="mt-3 text-3xl leading-none text-foreground">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted">
              {item.description}
            </p>
          </article>
        ))}
      </Container>
    </SectionShell>
  );
}
