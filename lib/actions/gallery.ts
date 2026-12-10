"use server";

import { revalidatePath } from "next/cache";
import { MEDIA_BUCKET_NAME, isStoragePath } from "@/lib/supabase/storage";
import { getMutationClient, getSupabaseErrorMessage } from "./shared";

/**
 * Galerías de fotos: la de cada obra (`work_gallery`) y la del grupo
 * (`group_gallery`, en /nosotros). Las dos tablas comparten id, image_url,
 * alt_text, sort_order y created_at; cambia la columna que apunta al padre.
 */
export type GalleryKind = "work" | "group";

export type GalleryTarget = {
  kind: GalleryKind;
  parentId: string;
};

export type GalleryActionResult = {
  error?: string;
};

type NewGalleryImage = {
  path: string;
  alt: string;
};

function tableFor(kind: GalleryKind) {
  // Se tipa como work_gallery porque las columnas que se usan acá son comunes.
  return (kind === "work" ? "work_gallery" : "group_gallery") as "work_gallery";
}

function parentColumnFor(kind: GalleryKind) {
  return (kind === "work" ? "work_id" : "group_info_id") as "work_id";
}

async function revalidateTarget({ kind, parentId }: GalleryTarget) {
  if (kind === "group") {
    revalidatePath("/admin/grupo");
    revalidatePath("/nosotros");
    return;
  }

  const client = await getMutationClient();
  const { data } = await client
    .from("works")
    .select("slug")
    .eq("id", parentId)
    .maybeSingle();

  revalidatePath(`/admin/obras/${parentId}`);

  if (data?.slug) {
    revalidatePath(`/obras/${data.slug}`);
  }
}

async function getOrderedIds(target: GalleryTarget) {
  const client = await getMutationClient();
  return client
    .from(tableFor(target.kind))
    .select("id, sort_order")
    .eq(parentColumnFor(target.kind), target.parentId)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
}

export async function addGalleryImages(
  target: GalleryTarget,
  images: NewGalleryImage[],
): Promise<GalleryActionResult> {
  const validImages = images.filter((image) => image.path.trim());

  if (!target.parentId || validImages.length === 0) {
    return { error: "No hay fotos para guardar." };
  }

  try {
    const client = await getMutationClient();
    const { data: rows, error: readError } = await getOrderedIds(target);

    if (readError) {
      return { error: getSupabaseErrorMessage(readError, "No se pudo leer la galería.") };
    }

    const start =
      Math.max(-1, ...(rows ?? []).map((row) => row.sort_order)) + 1;
    const base = validImages.map((image, index) => ({
      image_url: image.path.trim(),
      alt_text: image.alt.trim() || "Foto de Vamos de Nuevo",
      sort_order: start + index,
    }));

    const { error } =
      target.kind === "work"
        ? await client
            .from("work_gallery")
            .insert(base.map((row) => ({ ...row, work_id: target.parentId })))
        : await client.from("group_gallery").insert(
            base.map((row) => ({
              ...row,
              group_info_id: target.parentId,
              caption: "",
              category: "",
            })),
          );

    if (error) {
      return { error: getSupabaseErrorMessage(error, "No se pudieron guardar las fotos.") };
    }

    await revalidateTarget(target);
    return {};
  } catch (error) {
    return { error: getSupabaseErrorMessage(error, "No se pudieron guardar las fotos.") };
  }
}

export async function updateGalleryAlt(
  target: GalleryTarget,
  imageId: string,
  alt: string,
): Promise<GalleryActionResult> {
  const value = alt.trim();

  if (!value) {
    return { error: "Escribí una descripción corta de la foto." };
  }

  try {
    const client = await getMutationClient();
    const { error } = await client
      .from(tableFor(target.kind))
      .update({ alt_text: value })
      .eq("id", imageId)
      .eq(parentColumnFor(target.kind), target.parentId);

    if (error) {
      return { error: getSupabaseErrorMessage(error, "No se pudo guardar la descripción.") };
    }

    await revalidateTarget(target);
    return {};
  } catch (error) {
    return { error: getSupabaseErrorMessage(error, "No se pudo guardar la descripción.") };
  }
}

export async function moveGalleryImage(
  target: GalleryTarget,
  imageId: string,
  direction: "up" | "down",
): Promise<GalleryActionResult> {
  try {
    const client = await getMutationClient();
    const { data: rows, error } = await getOrderedIds(target);

    if (error || !rows) {
      return { error: getSupabaseErrorMessage(error, "No se pudo leer la galería.") };
    }

    const ids = rows.map((row) => row.id);
    const index = ids.indexOf(imageId);
    const swapWith = direction === "up" ? index - 1 : index + 1;

    if (index === -1 || swapWith < 0 || swapWith >= ids.length) {
      return {};
    }

    [ids[index], ids[swapWith]] = [ids[swapWith], ids[index]];

    // Renumera todo para que el orden quede limpio aunque haya valores repetidos.
    for (const [position, id] of ids.entries()) {
      const { error: updateError } = await client
        .from(tableFor(target.kind))
        .update({ sort_order: position })
        .eq("id", id);

      if (updateError) {
        return { error: getSupabaseErrorMessage(updateError, "No se pudo cambiar el orden.") };
      }
    }

    await revalidateTarget(target);
    return {};
  } catch (error) {
    return { error: getSupabaseErrorMessage(error, "No se pudo cambiar el orden.") };
  }
}

export async function deleteGalleryImage(
  target: GalleryTarget,
  imageId: string,
): Promise<GalleryActionResult> {
  try {
    const client = await getMutationClient();
    const { data, error } = await client
      .from(tableFor(target.kind))
      .delete()
      .eq("id", imageId)
      .eq(parentColumnFor(target.kind), target.parentId)
      .select("image_url")
      .maybeSingle();

    if (error) {
      return { error: getSupabaseErrorMessage(error, "No se pudo borrar la foto.") };
    }

    // Si el archivo está en el bucket, se intenta borrar también. Si falla, la foto
    // igual deja de verse en la web.
    if (data?.image_url && isStoragePath(data.image_url)) {
      await client.storage.from(MEDIA_BUCKET_NAME).remove([data.image_url]);
    }

    await revalidateTarget(target);
    return {};
  } catch (error) {
    return { error: getSupabaseErrorMessage(error, "No se pudo borrar la foto.") };
  }
}
