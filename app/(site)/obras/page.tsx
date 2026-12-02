import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { WorksGrid } from "@/components/works/works-grid";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { PageIntro } from "@/components/ui/page-intro";
import { getPublishedWorks } from "@/lib/queries";
import { createPageMetadata } from "@/lib/seo/metadata";

// Refresca la cartelera cada 5 minutos para que las fechas pasadas dejen de aparecer.
export const revalidate = 300;

export const metadata: Metadata = createPageMetadata({
  title: "Obras",
  description:
    "Repertorio de obras en cartel y archivo reciente de Vamos de Nuevo, con fichas claras para explorar cada montaje.",
  path: "/obras",
});

export default async function ObrasPage() {
  const orderedWorks = await getPublishedWorks();

  return (
    <>
      <PageIntro
        eyebrow="Obras"
        title="Obras en cartel y repertorio del grupo."
        description="Las obras que estamos presentando y las que ya pasaron por nuestra sala."
      />

      <section className="section-divider section-space">
        <Container>
          {orderedWorks.length > 0 ? (
            <WorksGrid works={orderedWorks} />
          ) : (
            <EmptyState
              title="No hay obras publicadas en este momento."
              description="Muy pronto vas a encontrar acá el repertorio del grupo."
              action={
                <ButtonLink href="/contacto" variant="secondary" size="md">
                  Contactar al grupo
                </ButtonLink>
              }
            />
          )}
        </Container>
      </section>
    </>
  );
}
