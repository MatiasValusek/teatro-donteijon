import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { PhotoGallery } from "@/components/ui/photo-gallery";
import type { Work } from "@/types/content";

type WorkGalleryProps = {
  work: Work;
};

export function WorkGallery({ work }: WorkGalleryProps) {
  if (work.gallery.length === 0) {
    return null;
  }

  return (
    <section id="fotos" className="section-divider section-space">
      <Container>
        <SectionHeader
          eyebrow="Galería"
          title={`Fotos de ${work.title}.`}
          description="Funciones, ensayos y detrás de escena. Tocá una foto para verla en grande."
        />
        <PhotoGallery images={work.gallery} className="mt-8" />
      </Container>
    </section>
  );
}
