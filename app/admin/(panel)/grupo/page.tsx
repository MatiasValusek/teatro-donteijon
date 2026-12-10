import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { GroupForm } from "@/components/admin/group-form";
import { GalleryManager } from "@/components/admin/media/gallery-manager";
import { getAdminGroupGallery, getAdminGroupInfo } from "@/lib/queries/admin";

type AdminGroupPageProps = {
  searchParams: Promise<{
    saved?: string;
  }>;
};

export default async function AdminGroupPage({
  searchParams,
}: AdminGroupPageProps) {
  const [group, query] = await Promise.all([getAdminGroupInfo(), searchParams]);
  const gallery = group ? await getAdminGroupGallery(group.id) : [];

  return (
    <>
      <AdminPageTitle
        title="Grupo"
        description="Editá la información institucional principal de Vamos de Nuevo en una sola pantalla."
      />
      <div className="grid gap-8">
        <GroupForm group={group} saved={query.saved === "1"} />
        {group ? (
          <GalleryManager
            target={{ kind: "group", parentId: group.id }}
            folder="group"
            defaultAlt="Vamos de Nuevo en escena"
            description="Fotos del grupo: funciones, ensayos, la sala y momentos compartidos. Se ven en /nosotros."
            images={gallery}
          />
        ) : null}
      </div>
    </>
  );
}
