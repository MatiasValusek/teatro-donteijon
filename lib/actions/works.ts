"use server";

import { revalidatePath } from "next/cache";
import { redirect, unstable_rethrow } from "next/navigation";
import { isMissingColumnError } from "@/lib/queries/shared";
import type { DatabaseEnum } from "@/types/database";
import type { AdminFormState } from "./form-state";
import {
  ensureRequired,
  getBoolean,
  getInteger,
  getLineList,
  getList,
  getMutationClient,
  getRequiredInteger,
  getStoredImageValue,
  getString,
  getSupabaseErrorMessage,
  hasFieldErrors,
  normalizeSlug,
} from "./shared";

function parseWorkPayload(formData: FormData) {
  const fieldErrors: Record<string, string> = {};
  const title = getString(formData, "title");
  const slug = normalizeSlug(getString(formData, "slug"));
  const shortDescription = getString(formData, "short_description");
  const fullDescription = getString(formData, "full_description");
  const genre = getString(formData, "genre");
  const author = getString(formData, "author");
  const director = getString(formData, "director");
  const coverImageUrl = getStoredImageValue(formData, "cover_image_url");
  const cast = getList(formData, "cast");
  const ageRating = getString(formData, "age_rating");
  const technicalSheet = getLineList(formData, "technical_sheet");
  const featured = getBoolean(formData, "featured");
  const isPublished = getBoolean(formData, "is_published");
  const duration = getRequiredInteger(formData, "duration_minutes", { min: 1 });
  const sortOrder = getInteger(formData, "sort_order", { min: 0, fallback: 0 });
  const status = getString(formData, "status") as DatabaseEnum<"work_status">;

  ensureRequired(fieldErrors, "title", title);
  ensureRequired(fieldErrors, "slug", slug);
  ensureRequired(fieldErrors, "short_description", shortDescription);
  ensureRequired(fieldErrors, "full_description", fullDescription);
  ensureRequired(fieldErrors, "genre", genre);
  ensureRequired(fieldErrors, "director", director);
  ensureRequired(fieldErrors, "cover_image_url", coverImageUrl);

  if (duration.error) {
    fieldErrors.duration_minutes = duration.error;
  }

  if (sortOrder.error) {
    fieldErrors.sort_order = sortOrder.error;
  }

  if (status !== "active" && status !== "archive") {
    fieldErrors.status = "Seleccioná un estado válido.";
  }

  return {
    fieldErrors,
    payload: {
      title,
      slug,
      short_description: shortDescription,
      full_description: fullDescription,
      genre,
      duration_minutes: duration.value,
      status,
      author: author || null,
      age_rating: ageRating || null,
      director,
      cast,
      technical_sheet: technicalSheet,
      cover_image_url: coverImageUrl,
      featured,
      is_published: isPublished,
      sort_order: sortOrder.value,
    },
  };
}

function workErrorState(error: unknown): AdminFormState {
  // redirect() lanza una excepcion interna de Next: hay que dejarla pasar.
  unstable_rethrow(error);

  const message = getSupabaseErrorMessage(
    error,
    "No se pudo guardar la obra.",
  );

  if (message.includes("works_slug_lower_uidx")) {
    return {
      fieldErrors: {
        slug: "Ese slug ya existe.",
      },
    };
  }

  if (isMissingColumnError(error as { code?: string })) {
    return {
      error:
        "Para guardar la edad y la ficha técnica falta aplicar la migración en la base. Dejá esos campos vacíos o avisale a Matías.",
    };
  }

  return {
    error: message,
  };
}

type WorkPayload = ReturnType<typeof parseWorkPayload>["payload"];

/**
 * Sin la migración de edad y ficha técnica, la obra se guarda igual si esos
 * campos están vacíos. Si se completaron, el error llega al formulario.
 */
async function saveWork(
  payload: WorkPayload,
  save: (values: Partial<WorkPayload>) => PromiseLike<{
    data: { id: string; slug: string } | null;
    error: { code?: string; message: string } | null;
  }>,
) {
  const result = await save(payload);
  const hasNewFields = Boolean(payload.age_rating) || payload.technical_sheet.length > 0;

  if (isMissingColumnError(result.error) && !hasNewFields) {
    const basePayload: Partial<WorkPayload> = { ...payload };
    delete basePayload.age_rating;
    delete basePayload.technical_sheet;
    return save(basePayload);
  }

  return result;
}

export async function createWork(
  _previousState: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  const { fieldErrors, payload } = parseWorkPayload(formData);

  if (hasFieldErrors(fieldErrors)) {
    return { fieldErrors };
  }

  try {
    const client = await getMutationClient();
    const { data, error } = await saveWork(payload, (values) =>
      client
        .from("works")
        .insert(values as WorkPayload)
        .select("id, slug")
        .single(),
    );

    if (error || !data) {
      return workErrorState(error);
    }

    revalidatePath("/admin");

    revalidatePath("/", "layout");
    revalidatePath("/admin/obras");
    revalidatePath("/obras");
    revalidatePath(`/obras/${data.slug}`);
    redirect(`/admin/obras/${data.id}?saved=1`);
  } catch (error) {
    return workErrorState(error);
  }
}

export async function updateWork(
  _previousState: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  const id = getString(formData, "id");

  if (!id) {
    return {
      error: "Falta el identificador de la obra.",
    };
  }

  const { fieldErrors, payload } = parseWorkPayload(formData);

  if (hasFieldErrors(fieldErrors)) {
    return { fieldErrors };
  }

  try {
    const client = await getMutationClient();
    const { data, error } = await saveWork(payload, (values) =>
      client
        .from("works")
        .update(values)
        .eq("id", id)
        .select("id, slug")
        .maybeSingle(),
    );

    if (error) {
      return workErrorState(error);
    }

    if (!data) {
      return {
        error: "La obra que intentaste editar ya no existe.",
      };
    }

    revalidatePath("/admin");

    revalidatePath("/", "layout");
    revalidatePath("/admin/obras");
    revalidatePath("/obras");
    revalidatePath(`/obras/${data.slug}`);
    redirect(`/admin/obras/${data.id}?saved=1`);
  } catch (error) {
    return workErrorState(error);
  }
}
