import { FunctionCompactCard } from "@/components/functions/function-compact-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Carousel } from "@/components/ui/carousel";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionShell } from "@/components/ui/section-shell";
import type { FunctionEventWithWork } from "@/types/content";

type PerformancePreviewSectionProps = {
  items: FunctionEventWithWork[];
};

export function PerformancePreviewSection({
  items,
}: PerformancePreviewSectionProps) {
  return (
    <SectionShell
      eyebrow="Próximas funciones"
      title="Vení a vernos."
      description="Las próximas fechas en cartel. Reservá tu lugar antes de que se agoten."
      action={
        <ButtonLink href="/funciones" size="md" arrow>
          Ver toda la agenda
        </ButtonLink>
      }
    >
      <Container>
        {items.length > 0 ? (
          <Carousel
            label="Próximas funciones"
            itemClassName="basis-[78%] sm:basis-[45%] lg:basis-[calc((100%-3rem)/4)]"
          >
            {items.map((item) => (
              <FunctionCompactCard key={item.event.id} item={item} />
            ))}
          </Carousel>
        ) : (
          <EmptyState
            title="Todavía no hay funciones publicadas."
            description="Seguinos en Instagram para enterarte de las próximas fechas."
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
