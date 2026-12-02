import Link from "next/link";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { FunctionForm } from "@/components/admin/functions/function-form";
import { AdminFormSection } from "@/components/admin/admin-form-section";
import { getAdminWorkOptions } from "@/lib/queries/admin";

export default async function NewFunctionPage() {
  const works = await getAdminWorkOptions();

  return (
    <>
      <AdminPageTitle
        title="Nueva funcion"
        description="Crea una nueva fecha de agenda asociada a una obra existente."
      />

      {works.length > 0 ? (
        <FunctionForm works={works} />
      ) : (
        <AdminFormSection
          title="Primero crea una obra"
          description="Para crear funciones necesitas al menos una obra cargada en Supabase."
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/admin/obras/nueva"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-white shadow-sm hover:bg-accent-deep focus-visible:outline-none"
            >
              Crear obra
            </Link>
            <Link
              href="/admin/obras"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 text-sm font-semibold text-foreground shadow-sm hover:bg-zinc-50 focus-visible:outline-none"
            >
              Ver obras
            </Link>
          </div>
        </AdminFormSection>
      )}
    </>
  );
}
