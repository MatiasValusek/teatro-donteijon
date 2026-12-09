import { AdminEmptyState } from "@/components/admin/admin-list";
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
      <AdminEmptyState
        title="Todavía no hay reservas internas."
        description="Cuando una función use reserva desde la web, las solicitudes van a aparecer automáticamente en este listado."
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
          <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-medium text-muted">
                {item.workTitle}
              </p>
              <h3 className="mt-1 font-sans text-base font-semibold tracking-normal text-foreground">
                {item.fullName}
              </h3>
              <p className="mt-1 text-sm leading-6 text-muted">
                {item.functionLabel}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="soft">{item.createdAtLabel}</Badge>
                <Badge variant="soft">{item.quantity} entradas</Badge>
                <Badge variant="soft">{item.email}</Badge>
                <Badge variant="soft">{item.phone}</Badge>
                <ReservationStatusBadge status={item.status} />
              </div>

              <p className="mt-3 text-sm leading-6 text-muted">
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
                  className="h-10 rounded-lg border border-zinc-200 bg-white px-3 text-sm text-foreground shadow-sm"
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
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 text-sm font-semibold text-foreground shadow-sm hover:bg-zinc-50"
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
