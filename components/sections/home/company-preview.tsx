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
      description="Actores y actrices de la ciudad que ensayan, producen y estrenan obras en su propia sala, para el público de Bolívar y para las escuelas."
      action={
        <ButtonLink href="/nosotros" variant="secondary" size="md" arrow>
          Conocer al grupo
        </ButtonLink>
      }
    >
      {/* En celular: filas compactas con ícono al costado. Desde md: grilla de 3. */}
      <Container className="grid gap-3 md:grid-cols-3 md:gap-4">
        {companyHighlights.map((item, index) => {
          const Icon = highlightIcons[index % highlightIcons.length];

          return (
            <article
              key={item.title}
              className="group flex gap-3.5 rounded-2xl border border-line surface-card p-4 transition-[transform,box-shadow,border-color] duration-200 md:block md:p-6 md:hover:-translate-y-1 md:hover:border-foreground/15 md:hover:shadow-[0_12px_32px_rgba(24,24,27,0.07)]"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/[0.08] text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-white md:size-11">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0 md:mt-5">
                <p className="text-xs font-semibold text-accent-text">
                  {item.kicker}
                </p>
                <h3 className="mt-0.5 text-base leading-snug text-foreground md:mt-1.5 md:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted md:mt-2">
                  {item.description}
                </p>
              </div>
            </article>
          );
        })}
      </Container>
    </SectionShell>
  );
}
