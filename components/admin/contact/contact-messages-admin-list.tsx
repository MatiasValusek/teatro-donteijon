import { AdminEmptyState } from "@/components/admin/admin-list";
import type { AdminContactMessageListItem } from "@/types/inbox";
import { Badge } from "@/components/ui/badge";

type ContactMessagesAdminListProps = {
  items: AdminContactMessageListItem[];
};

export function ContactMessagesAdminList({
  items,
}: ContactMessagesAdminListProps) {
  if (items.length === 0) {
    return (
      <AdminEmptyState
        title="Todavía no llegaron mensajes."
        description="Las consultas enviadas desde el formulario de contacto van a aparecer acá para que el grupo pueda responderlas."
      />
    );
  }

  return (
    <div className="grid gap-4">
      {items.map((item) => (
        <article
          key={item.id}
          className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6"
        >
          <p className="text-xs font-medium text-muted">
            {item.createdAtLabel}
          </p>
          <h3 className="mt-1 font-sans text-base font-semibold tracking-normal text-foreground">
            {item.subject}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="soft">{item.fullName}</Badge>
            <Badge variant="soft">{item.email}</Badge>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted">{item.message}</p>
        </article>
      ))}
    </div>
  );
}
