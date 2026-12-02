import { FunctionEventCard } from "@/components/functions/function-event-card";
import { ButtonLink } from "@/components/ui/button-link";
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
      <Container className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.length > 0 ? (
          items.map((item) => (
            <FunctionEventCard
              key={item.event.id}
              event={item.event}
              workTitle={item.work.title}
            />
          ))
        ) : (
          <div className="md:col-span-2 xl:col-span-3">
            <EmptyState
              title="Todavía no hay funciones publicadas."
              description="Seguinos en Instagram para enterarte de las próximas fechas."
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
