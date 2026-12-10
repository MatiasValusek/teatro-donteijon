"use client";

import { useRouter } from "next/navigation";
import { useId, useState, useTransition } from "react";
import { AdminFormSection } from "@/components/admin/admin-form-section";
import {
  addGalleryImages,
  deleteGalleryImage,
  moveGalleryImage,
  updateGalleryAlt,
  type GalleryActionResult,
  type GalleryTarget,
} from "@/lib/actions/gallery";
import type { AdminGalleryImage } from "@/lib/queries/admin";
import type { StorageFolder, StorageUploadResult } from "@/lib/supabase/storage";
import { cn } from "@/lib/utils";

type GalleryManagerProps = {
  target: GalleryTarget;
  folder: StorageFolder;
  /** Descripción que se pone por defecto a cada foto nueva. */
  defaultAlt: string;
  description: string;
  images: AdminGalleryImage[];
};

const smallButton =
  "inline-flex min-h-9 items-center justify-center rounded-full border border-line bg-surface-soft px-3 text-xs font-medium text-foreground transition hover:border-foreground/25 hover:bg-foreground/5 disabled:cursor-not-allowed disabled:opacity-40";

async function uploadFile(file: File, folder: StorageFolder) {
  const body = new FormData();
  body.set("folder", folder);
  body.set("file", file);

  const response = await fetch("/api/admin/storage/upload", {
    method: "POST",
    body,
  });
  const payload = (await response.json().catch(() => null)) as
    | { error?: string }
    | StorageUploadResult
    | null;

  if (!response.ok || !payload || !("path" in payload)) {
    throw new Error(
      payload && "error" in payload && payload.error
        ? `${file.name}: ${payload.error}`
        : `${file.name}: no se pudo subir.`,
    );
  }

  return payload.path;
}

export function GalleryManager({
  target,
  folder,
  defaultAlt,
  description,
  images,
}: GalleryManagerProps) {
  const router = useRouter();
  const inputId = useId();
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  function run(action: () => Promise<GalleryActionResult>) {
    setError(null);
    startTransition(async () => {
      const result = await action();

      if (result.error) {
        setError(result.error);
      }

      router.refresh();
    });
  }

  function handleFiles(files: File[]) {
    if (files.length === 0) {
      return;
    }

    setError(null);
    startTransition(async () => {
      const uploaded: { path: string; alt: string }[] = [];
      const failures: string[] = [];

      for (const [index, file] of files.entries()) {
        setProgress(`Subiendo ${index + 1} de ${files.length}…`);

        try {
          uploaded.push({
            path: await uploadFile(file, folder),
            alt: defaultAlt,
          });
        } catch (uploadError) {
          failures.push(
            uploadError instanceof Error ? uploadError.message : file.name,
          );
        }
      }

      if (uploaded.length > 0) {
        const result = await addGalleryImages(target, uploaded);

        if (result.error) {
          failures.push(result.error);
        }
      }

      setProgress(null);
      setError(failures.length > 0 ? failures.join(" ") : null);
      router.refresh();
    });
  }

  return (
    <AdminFormSection
      title="Galería de fotos"
      description={description}
    >
      <div className="grid gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <label
            htmlFor={inputId}
            className={cn(
              "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-white transition hover:brightness-95",
              isPending && "cursor-progress opacity-60",
            )}
          >
            {progress ?? "Agregar fotos"}
          </label>
          <input
            id={inputId}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="sr-only"
            disabled={isPending}
            onChange={(event) => {
              const files = Array.from(event.currentTarget.files ?? []);
              event.currentTarget.value = "";
              handleFiles(files);
            }}
          />
          <span className="text-xs leading-6 text-muted">
            Podés elegir varias a la vez. JPG, PNG o WebP, hasta 8 MB cada una.
          </span>
        </div>
        <p className="text-xs leading-6 text-muted">
          En funciones para escuelas, no subas fotos donde se vean caras de chicos.
        </p>
        {error ? (
          <p className="text-sm leading-6 text-red-700" role="alert">
            {error}
          </p>
        ) : null}
      </div>

      {images.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line bg-inset px-4 py-6 text-center text-sm text-muted">
          Todavía no hay fotos. Mientras no haya, la sección no aparece en la web.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {images.map((image, index) => {
            const draft = drafts[image.id] ?? image.altText;
            const changed = draft.trim() !== image.altText;

            return (
              <li
                key={image.id}
                className="grid gap-3 overflow-hidden rounded-xl border border-line bg-inset p-3"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface-soft">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.previewUrl}
                    alt={image.altText}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-xs font-medium text-foreground">
                    {index + 1}
                  </span>
                </div>

                <label className="grid gap-1 text-xs text-muted">
                  Descripción (para lectores de pantalla y buscadores)
                  <input
                    type="text"
                    value={draft}
                    onChange={(event) =>
                      setDrafts((current) => ({
                        ...current,
                        [image.id]: event.target.value,
                      }))
                    }
                    className="h-9 rounded-lg border border-line bg-white px-3 text-sm text-foreground"
                  />
                </label>

                <div className="flex flex-wrap gap-2">
                  {changed ? (
                    <button
                      type="button"
                      className={smallButton}
                      disabled={isPending}
                      onClick={() =>
                        run(() => updateGalleryAlt(target, image.id, draft))
                      }
                    >
                      Guardar descripción
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className={smallButton}
                    disabled={isPending || index === 0}
                    onClick={() =>
                      run(() => moveGalleryImage(target, image.id, "up"))
                    }
                    aria-label="Mover antes"
                  >
                    ← Antes
                  </button>
                  <button
                    type="button"
                    className={smallButton}
                    disabled={isPending || index === images.length - 1}
                    onClick={() =>
                      run(() => moveGalleryImage(target, image.id, "down"))
                    }
                    aria-label="Mover después"
                  >
                    Después →
                  </button>
                  <button
                    type="button"
                    className={cn(smallButton, "text-red-700")}
                    disabled={isPending}
                    onClick={() => {
                      if (window.confirm("¿Borrar esta foto? No se puede deshacer.")) {
                        run(() => deleteGalleryImage(target, image.id));
                      }
                    }}
                  >
                    Borrar
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </AdminFormSection>
  );
}
