import type { Metadata } from "next";
import { FeaturedNewsCard } from "@/components/news/featured-news-card";
import { NewsGrid } from "@/components/news/news-grid";
import { NewsHeader } from "@/components/news/news-header";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { getPublishedNews } from "@/lib/queries";
import { createPageMetadata } from "@/lib/seo/metadata";

// Refresca la cartelera cada 5 minutos para que las fechas pasadas dejen de aparecer.
export const revalidate = 300;

export const metadata: Metadata = createPageMetadata({
  title: "Novedades",
  description:
    "Estrenos, talleres, prensa, festivales y anuncios de Vamos de Nuevo.",
  path: "/novedades",
});

export default async function NovedadesPage() {
  const posts = await getPublishedNews();
  const featuredPost = posts.find((post) => post.featured) ?? posts[0] ?? null;
  const remainingPosts = posts.filter((post) => post.slug !== featuredPost?.slug);
  const hasPosts = posts.length > 0;
  const hasRemainingPosts = remainingPosts.length > 0;

  return (
    <>
      <NewsHeader posts={posts} />

      {featuredPost ? (
        <section className="section-divider section-space">
          <Container>
            <FeaturedNewsCard post={featuredPost} />
          </Container>
        </section>
      ) : null}

      <section className="section-divider section-space">
        <Container>
          {hasRemainingPosts ? (
            <NewsGrid posts={remainingPosts} />
          ) : !hasPosts ? (
            <EmptyState
              title="No hay novedades publicadas en este momento."
              description="Seguinos en Instagram para enterarte de todo."
              action={
                <ButtonLink href="/contacto" variant="secondary" size="md">
                  Contactar al grupo
                </ButtonLink>
              }
            />
          ) : null}
        </Container>
      </section>
    </>
  );
}
