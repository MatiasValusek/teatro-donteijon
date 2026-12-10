import { Container } from "@/components/ui/container";
import { PhotoGallery } from "@/components/ui/photo-gallery";
import { SectionShell } from "@/components/ui/section-shell";
import type { GroupGalleryImage } from "@/types/about";

type GroupGalleryProps = {
  images: GroupGalleryImage[];
};

export function GroupGallery({ images }: GroupGalleryProps) {
  if (images.length === 0) {
    return null;
  }

  return (
    <SectionShell
      id="galeria"
      eyebrow="Galería"
      title="El grupo en escena y detrás de escena."
      description="Ensayos, funciones y momentos compartidos. Tocá una foto para verla en grande."
    >
      <Container>
        <PhotoGallery
          images={images.map((image) => ({ src: image.src, alt: image.alt }))}
        />
      </Container>
    </SectionShell>
  );
}
