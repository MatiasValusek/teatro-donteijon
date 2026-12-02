import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutCta } from "@/components/about/about-cta";
import { AboutHero } from "@/components/about/about-hero";
import { GroupGallery } from "@/components/about/group-gallery";
import { GroupHistory } from "@/components/about/group-history";
import { GroupManifesto } from "@/components/about/group-manifesto";
import { MembersGrid } from "@/components/about/members-grid";
import { getGroupGallery, getGroupInfo, getMembers } from "@/lib/queries";
import { createPageMetadata } from "@/lib/seo/metadata";

// Refresca la cartelera cada 5 minutos para que las fechas pasadas dejen de aparecer.
export const revalidate = 300;

export const metadata: Metadata = createPageMetadata({
  title: "Nosotros",
  description:
    "Historia, sala e integrantes de Vamos de Nuevo, grupo de teatro de Bolívar.",
  path: "/nosotros",
  image: "/images/about/about-hero.svg",
  imageAlt: "Imagen institucional de Vamos de Nuevo",
});

export default async function NosotrosPage() {
  const [groupInfo, galleryImages, members] = await Promise.all([
    getGroupInfo(),
    getGroupGallery(),
    getMembers(),
  ]);

  if (!groupInfo) {
    notFound();
  }

  return (
    <>
      <AboutHero group={groupInfo} />
      <GroupHistory group={groupInfo} />
      <GroupManifesto group={groupInfo} />
      <MembersGrid members={members} />
      <GroupGallery images={galleryImages} />
      <AboutCta
        contactEmail={groupInfo.contactEmail}
        instagramUrl={groupInfo.instagramUrl}
      />
    </>
  );
}
