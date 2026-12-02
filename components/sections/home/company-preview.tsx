import { Drama, GraduationCap, HeartHandshake, MapPin, Sparkles, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";
import { companyHighlights } from "@/lib/site";

const highlightIcons = [Drama, GraduationCap, Users, MapPin, HeartHandshake, Sparkles];

export function CompanyPreviewSection() {
  return (
    <SectionShell
      id="nosotros"
      eyebrow="Nosotros"
      title="Un grupo de teatro de Bolívar que vuelve a escena una y otra vez."
      description="Actores y actrices de la ciudad que ensayan, producen y llevan sus obras a la sala, a las escuelas y a cada lugar donde haya público."
      action={
        <ButtonLink href="/nosotros" variant="secondary" size="md" arrow>
          Conocer al grupo
        </ButtonLink>
      }
    >
      <Container className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {companyHighlights.map((item, index) => {
          const Icon = highlightIcons[index % highlightIcons.length];

          return (
            <article
              key={item.title}
              className="group rounded-2xl border border-line surface-card p-6 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-foreground/15 hover:shadow-[0_12px_32px_rgba(24,24,27,0.07)]"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent/[0.08] text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-white">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <p className="mt-5 text-xs font-semibold text-accent-text">
                {item.kicker}
              </p>
              <h3 className="mt-1.5 text-xl leading-snug text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {item.description}
              </p>
            </article>
          );
        })}
      </Container>
    </SectionShell>
  );
}
