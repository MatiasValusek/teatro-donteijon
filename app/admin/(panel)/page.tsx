import Link from "next/link";
import {
  ArrowUpRight,
  CalendarPlus,
  CheckCircle2,
  CircleDashed,
  FilePlus2,
  Plus,
  UserPlus,
} from "lucide-react";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { adminNavigation } from "@/lib/admin/navigation";
import { getAdminDashboardSummary } from "@/lib/queries/admin";

const quickActions = [
  { href: "/admin/funciones/nueva", label: "Nueva función", icon: CalendarPlus },
  { href: "/admin/obras/nueva", label: "Nueva obra", icon: Plus },
  { href: "/admin/novedades/nueva", label: "Nueva novedad", icon: FilePlus2 },
  { href: "/admin/integrantes/nuevo", label: "Nuevo integrante", icon: UserPlus },
];

export default async function AdminDashboardPage() {
  const summary = await getAdminDashboardSummary();

  const metrics: Record<string, { value: string; caption: string }> = {
    "/admin/obras": { value: String(summary.worksCount), caption: "obras cargadas" },
    "/admin/funciones": {
      value: String(summary.functionsCount),
      caption: "funciones programadas",
    },
    "/admin/novedades": {
      value: String(summary.newsCount),
      caption: "publicadas o en borrador",
    },
    "/admin/reservas": {
      value: String(summary.reservationsCount),
      caption: "reservas recibidas",
    },
    "/admin/contacto": {
      value: String(summary.contactMessagesCount),
      caption: "mensajes recibidos",
    },
    "/admin/integrantes": {
      value: String(summary.membersCount),
      caption: "perfiles cargados",
    },
  };

  const sections = adminNavigation.filter(
    (item) => item.href !== "/admin" && item.href !== "/admin/grupo",
  );
  const groupSection = adminNavigation.find((item) => item.href === "/admin/grupo");

  return (
    <>
      <AdminPageTitle
        title="¡Hola de nuevo!"
        description="Esto es lo que está pasando en el sitio. Elegí una sección o usá un acceso rápido."
      />

      <section aria-label="Accesos rápidos" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {quickActions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.href}
              href={action.href}
              className="group flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 text-sm font-semibold text-foreground shadow-sm hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-md"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent/[0.08] text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                <Icon aria-hidden="true" className="size-4" />
              </span>
              <span className="truncate">{action.label}</span>
            </Link>
          );
        })}
      </section>

      <section aria-label="Secciones" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sections.map((section) => {
          const Icon = section.icon;
          const metric = metrics[section.href];

          return (
            <Link
              key={section.href}
              href={section.href}
              className="group relative rounded-2xl border border-line bg-white p-5 shadow-sm transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex size-10 items-center justify-center rounded-xl bg-zinc-100 text-muted-strong transition-colors group-hover:bg-accent/[0.08] group-hover:text-accent">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 text-muted/60 transition-[transform,color] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                />
              </div>
              <p className="mt-4 text-sm font-medium text-muted">{section.label}</p>
              {metric ? (
                <p className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-bold tracking-tight text-foreground">
                    {metric.value}
                  </span>
                  <span className="text-sm text-muted">{metric.caption}</span>
                </p>
              ) : null}
              <p className="mt-3 text-sm leading-6 text-muted">{section.description}</p>
            </Link>
          );
        })}
      </section>

      {groupSection ? (
        <Link
          href={groupSection.href}
          className="group flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm hover:border-foreground/15 hover:shadow-md sm:flex-row sm:items-center"
        >
          <span
            className={
              summary.hasGroupInfo
                ? "flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600"
                : "flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600"
            }
          >
            {summary.hasGroupInfo ? (
              <CheckCircle2 aria-hidden="true" className="size-5" />
            ) : (
              <CircleDashed aria-hidden="true" className="size-5" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">
              Información del grupo{" "}
              <span className={summary.hasGroupInfo ? "text-emerald-600" : "text-amber-600"}>
                · {summary.hasGroupInfo ? "Configurada" : "Pendiente de carga"}
              </span>
            </p>
            <p className="mt-0.5 text-sm text-muted">{groupSection.description}</p>
          </div>
          <span className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line px-3 text-sm font-medium text-foreground group-hover:bg-zinc-50">
            Editar
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </span>
        </Link>
      ) : null}
    </>
  );
}
