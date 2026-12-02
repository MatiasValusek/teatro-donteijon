import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";
import type { ContactChannel } from "@/types/content";

type ContactTopicsProps = {
  topics: ContactChannel[];
};

export function ContactTopics({ topics }: ContactTopicsProps) {
  return (
    <SectionShell
      eyebrow="Consultas"
      title="¿Sobre qué nos querés escribir?"
      description="Reservas, funciones para escuelas e instituciones, prensa o ganas de sumarte al grupo."
    >
      <Container className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {topics.map((topic) => (
          <article
            key={topic.title}
            className="rounded-[1.75rem] border border-line surface-card p-5 sm:p-6"
          >
            <p className="text-xs uppercase tracking-[0.32em] text-eyebrow">
              {topic.label}
            </p>
            <h3 className="mt-3 text-3xl leading-none text-foreground">
              {topic.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted">
              {topic.description}
            </p>
          </article>
        ))}
      </Container>
    </SectionShell>
  );
}
