import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionShell } from "@/components/ui/section-shell";
import type { Member } from "@/types/about";
import { MemberCard } from "./member-card";

type MembersGridProps = {
  members: Member[];
};

export function MembersGrid({ members }: MembersGridProps) {
  return (
    <SectionShell
      id="integrantes"
      eyebrow="Quienes hacemos VdN"
      title="Quienes hacemos Vamos de Nuevo."
      description="Cada obra se arma entre todos: actuación, dirección, escenografía, técnica y producción."
    >
      <Container className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {members.length > 0 ? (
          members.map((member) => <MemberCard key={member.id} member={member} />)
        ) : (
          <div className="md:col-span-2 xl:col-span-3">
            <EmptyState
              title="Todavía no hay integrantes visibles."
              description="Muy pronto vas a conocer acá a quienes integran el grupo."
            />
          </div>
        )}
      </Container>
    </SectionShell>
  );
}
