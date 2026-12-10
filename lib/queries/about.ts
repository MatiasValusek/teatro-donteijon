import { cache } from "react";
import type { GroupGalleryImage } from "@/types/about";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { resolveStorageImageUrl } from "@/lib/supabase/storage";

export { getGroupInfo } from "./group";
export { getMembers } from "./members";

export const getGroupGallery = cache(async (): Promise<GroupGalleryImage[]> => {
  const client = getSupabaseServerClient();

  if (!client) {
    return [];
  }

  const { data, error } = await client
    .from("group_gallery")
    .select("id, image_url, alt_text, caption, category")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    console.error("No se pudo leer la galería del grupo:", error.message);
    return [];
  }

  return (data ?? []).map((row) => ({
    id: row.id,
    src: resolveStorageImageUrl(row.image_url),
    alt: row.alt_text,
    caption: row.caption,
    category: row.category,
  }));
});
