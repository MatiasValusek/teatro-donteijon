import { notFound } from "next/navigation";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { WorkForm } from "@/components/admin/works/work-form";
import { GalleryManager } from "@/components/admin/media/gallery-manager";
import { getAdminWorkById, getAdminWorkGallery } from "@/lib/queries/admin";

type AdminWorkDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    saved?: string;
  }>;
};

export default async function AdminWorkDetailPage({
  params,
  searchParams,
}: AdminWorkDetailPageProps) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const [work, gallery] = await Promise.all([
    getAdminWorkById(id),
    getAdminWorkGallery(id),
  ]);

  if (!work) {
    notFound();
  }

  return (
    <>
      <AdminPageTitle
        title={work.title}
        description="Editar la ficha interna de la obra."
      />
      <div className="grid gap-8">
        <WorkForm work={work} saved={query.saved === "1"} />
        <GalleryManager
          target={{ kind: "work", parentId: work.id }}
          folder="works"
          defaultAlt={`Escena de ${work.title}`}
          description="Fotos reales de funciones, ensayos y detrás de escena. Se ven en la ficha de la obra, abajo de la ficha técnica. El afiche no se toca."
          images={gallery}
        />
      </div>
    </>
  );
}
