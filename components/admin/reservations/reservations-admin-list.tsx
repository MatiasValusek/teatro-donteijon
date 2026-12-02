import { updateReservationStatus } from "@/lib/actions/reservations";
import type { AdminReservationListItem, ReservationStatus } from "@/types/inbox";
import { Badge } from "@/components/ui/badge";
import { ReservationStatusBadge } from "./reservation-status-badge";

const statusOptions: Array<{
  value: ReservationStatus;
  label: string;
}> = [
  { value: "pending", label: "Pendiente" },
  { value: "confirmed", label: "Confirmada" },
  { value: "cancelled", label: "Cancelada" },
];

type ReservationsAdminListProps = {
  items: AdminReservationListItem[];
};

export function ReservationsAdminList({ items }: ReservationsAdminListProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-[1.8rem] border border-dashed border-line bg-surface-soft p-6 sm:p-8">
        <h3 className="text-2xl text-foreground">Todavia no hay reservas internas.</h3>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Cuando una funcion use reserva interna desde la web, las solicitudes
          van a aparecer automaticamente en este listado.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {items.map((item) => (
        <article
          key={item.id}
          className="rounded-[1.8rem] border border-line surface-card p-5 sm:p-6"
        >
          <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-eyebrow">
                {item.workTitle}
              </p>
              <h3 className="mt-2 text-balance text-3xl leading-none text-foreground">
                {item.fullName}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                {item.functionLabel}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="soft">{item.createdAtLabel}</Badge>
                <Badge variant="soft">{item.quantity} entradas</Badge>
                <Badge variant="soft">{item.email}</Badge>
                <Badge variant="soft">{item.phone}</Badge>
                <ReservationStatusBadge status={item.status} />
              </div>

              <p className="mt-4 text-sm leading-7 text-muted">
                {item.message?.trim() || "Sin mensaje adicional."}
              </p>
            </div>

            <form action={updateReservationStatus} className="grid gap-3 xl:w-56">
              <input type="hidden" name="id" value={item.id} />
              <label className="grid gap-2">
                <span className="text-sm font-medium text-foreground">Estado</span>
                <select
                  name="status"
                  defaultValue={item.status}
                  className="min-h-12 rounded-[1.1rem] border border-line bg-inset px-4 text-sm text-foreground"
                >
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="submit"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-surface-soft px-4 text-sm font-semibold text-foreground hover:bg-foreground/5"
              >
                Guardar estado
              </button>
            </form>
          </div>
        </article>
      ))}
    </div>
  );
}
