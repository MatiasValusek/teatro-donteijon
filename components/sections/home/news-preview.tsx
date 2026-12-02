import { NewsCompactCard } from "@/components/news/news-compact-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Carousel } from "@/components/ui/carousel";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionShell } from "@/components/ui/section-shell";
import type { NewsPost } from "@/types/content";

type NewsPreviewSectionProps = {
  posts: NewsPost[];
};

export function NewsPreviewSection({ posts }: NewsPreviewSectionProps) {
  return (
    <SectionShell
      eyebrow="Novedades"
      title="Lo que está pasando en el grupo."
      description="Estrenos, funciones especiales, ensayos y todo lo que vamos haciendo arriba y abajo del escenario."
      action={
        <ButtonLink href="/novedades" variant="secondary" size="md" arrow>
          Ir a novedades
        </ButtonLink>
      }
    >
      <Container>
        {posts.length > 0 ? (
          <Carousel label="Últimas novedades">
            {posts.map((post) => (
              <NewsCompactCard key={post.id} post={post} />
            ))}
          </Carousel>
        ) : (
          <EmptyState
            title="Todavía no hay novedades publicadas."
            description="Muy pronto vas a encontrar acá estrenos, anuncios y novedades del grupo."
            action={
              <ButtonLink href="/contacto" variant="secondary" size="md">
                Contactar al grupo
              </ButtonLink>
            }
          />
        )}
      </Container>
    </SectionShell>
  );
}
