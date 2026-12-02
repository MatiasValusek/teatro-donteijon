import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";
import type { NewsPost } from "@/types/content";
import { NewsGrid } from "./news-grid";

type RelatedNewsProps = {
  posts: NewsPost[];
};

export function RelatedNews({ posts }: RelatedNewsProps) {
  if (!posts.length) {
    return null;
  }

  return (
    <SectionShell
      eyebrow="Relacionadas"
      title="Seguí leyendo"
      description="Otras novedades recientes del grupo."
      action={
        <ButtonLink href="/novedades" variant="secondary" size="md">
          Ver todas
        </ButtonLink>
      }
    >
      <Container>
        <NewsGrid posts={posts} />
      </Container>
    </SectionShell>
  );
}
