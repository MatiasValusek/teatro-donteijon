import { WorkCard } from "@/components/works/work-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionShell } from "@/components/ui/section-shell";
import type { Work } from "@/types/content";

type WorkPreviewSectionProps = {
  works: Work[];
};

export function WorkPreviewSection({ works }: WorkPreviewSectionProps) {
  return (
    <SectionShell
      eyebrow="Obras"
      title="Las obras que estamos haciendo."
      description="Conocé de qué se trata cada obra, quiénes la hacen y cuándo podés verla."
      action={
        <ButtonLink href="/obras" variant="secondary" size="md" arrow>
          Entrar a obras
        </ButtonLink>
      }
    >
      <Container className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {works.length > 0 ? (
          works.map((work) => <WorkCard key={work.id} work={work} />)
        ) : (
          <div className="md:col-span-2 xl:col-span-3">
            <EmptyState
              title="Todavía no hay obras publicadas."
              description="Pronto vas a encontrar acá las obras en cartel."
              action={
                <ButtonLink href="/contacto" variant="secondary" size="md">
                  Contactar al grupo
                </ButtonLink>
              }
            />
          </div>
        )}
      </Container>
    </SectionShell>
  );
}
