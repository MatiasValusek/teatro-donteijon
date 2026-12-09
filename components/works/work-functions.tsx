import { FunctionEventCard } from "@/components/functions/function-event-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionHeader } from "@/components/ui/section-header";
import type { FunctionEvent, Work } from "@/types/content";

type WorkFunctionsProps = {
  work: Work;
  events: FunctionEvent[];
  /** Teléfono del admin para WhatsApp (leído en el servidor). */
  phone?: string | null;
};

export function WorkFunctions({ work, events, phone }: WorkFunctionsProps) {
  return (
    <section className="section-divider section-space">
      <Container>
        <SectionHeader
          eyebrow="Funciones"
          title={`Próximas funciones de ${work.title}.`}
          description="Fechas, lugar y reservas para ver esta obra."
        />

        <div className="mt-8">
          {events.length > 0 ? (
            <div className="grid gap-5 lg:grid-cols-2">
              {events.map((event) => (
                <FunctionEventCard
                  key={event.id}
                  event={event}
                  reservationWorkTitle={work.title}
                  phone={phone}
                  work={work}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No hay funciones futuras programadas para esta obra."
              description="Seguinos en Instagram para enterarte de las próximas fechas."
              action={
                <ButtonLink href="/funciones" variant="secondary" size="md">
                  Ver funciones generales
                </ButtonLink>
              }
            />
          )}
        </div>
      </Container>
    </section>
  );
}
