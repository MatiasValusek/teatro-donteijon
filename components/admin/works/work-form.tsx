"use client";

import { useActionState } from "react";
import { initialAdminFormState } from "@/lib/actions/form-state";
import { createWork, updateWork } from "@/lib/actions/works";
import type { AdminWorkRow } from "@/lib/queries/admin";
import { AdminActions } from "@/components/admin/admin-actions";
import { AdminFormSection } from "@/components/admin/admin-form-section";
import { ImageUploadField } from "@/components/admin/media/image-upload-field";
import {
  AdminCheckboxField,
  AdminFormNotice,
  AdminInputField,
  AdminSelectField,
  AdminTextareaField,
} from "@/components/admin/form-fields";
import { toCommaSeparatedValue, toTextareaValue } from "@/components/admin/helpers";

type WorkFormProps = {
  work?: AdminWorkRow | null;
  saved?: boolean;
};

export function WorkForm({ work, saved = false }: WorkFormProps) {
  const action = work ? updateWork : createWork;
  const [state, formAction] = useActionState(action, initialAdminFormState);

  return (
    <form action={formAction} className="grid gap-6">
      {work ? <input type="hidden" name="id" value={work.id} /> : null}

      <AdminFormNotice
        error={state.error}
        fieldErrors={state.fieldErrors}
        saved={saved}
        successMessage="Obra guardada correctamente."
      />

      <AdminFormSection
        title="Información principal"
        description="Datos base de identificación y lectura rápida."
      >
        <div className="grid gap-5 lg:grid-cols-2">
          <AdminInputField
            name="title"
            label="Título"
            defaultValue={work?.title}
            error={state.fieldErrors?.title}
            required
          />
          <AdminInputField
            name="slug"
            label="Slug"
            defaultValue={work?.slug}
            hint="Se normaliza automáticamente a minúsculas y guiones."
            error={state.fieldErrors?.slug}
            required
          />
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <AdminInputField
            name="genre"
            label="Género"
            defaultValue={work?.genre}
            error={state.fieldErrors?.genre}
            required
          />
          <AdminInputField
            name="author"
            label="Autor / dramaturgia"
            defaultValue={work?.author ?? ""}
            hint="Opcional. Se muestra arriba de Dirección en la ficha de la obra."
            error={state.fieldErrors?.author}
          />
          <AdminInputField
            name="director"
            label="Dirección"
            defaultValue={work?.director}
            error={state.fieldErrors?.director}
            required
          />
        </div>
      </AdminFormSection>

      <AdminFormSection
        title="Contenido"
        description="Textos públicos de la ficha."
      >
        <AdminTextareaField
          name="short_description"
          label="Descripción corta"
          rows={4}
          defaultValue={work?.short_description}
          error={state.fieldErrors?.short_description}
          required
        />

        <AdminTextareaField
          name="full_description"
          label="Descripción completa"
          rows={9}
          defaultValue={work?.full_description}
          error={state.fieldErrors?.full_description}
          required
        />

        <AdminTextareaField
          name="cast"
          label="Elenco"
          rows={4}
          defaultValue={toCommaSeparatedValue(work?.cast)}
          hint="Ingresá los nombres separados por coma."
        />

        <AdminTextareaField
          name="technical_sheet"
          label="Ficha técnica"
          rows={4}
          defaultValue={toTextareaValue(work?.technical_sheet)}
          hint="Opcional. Un rol por renglón, por ejemplo: Luces: Carlos Teijón."
          error={state.fieldErrors?.technical_sheet}
        />
      </AdminFormSection>

      <AdminFormSection
        title="Configuración"
        description="Estado editorial, portada y orden manual."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <AdminInputField
            name="duration_minutes"
            label="Duración (min)"
            type="number"
            min={1}
            defaultValue={work?.duration_minutes}
            error={state.fieldErrors?.duration_minutes}
            required
          />
          <AdminInputField
            name="age_rating"
            label="Edad recomendada"
            defaultValue={work?.age_rating ?? ""}
            hint="Opcional. Por ejemplo: Mayores de 13."
            error={state.fieldErrors?.age_rating}
          />
          <AdminSelectField
            name="status"
            label="Estado"
            defaultValue={work?.status ?? "active"}
            options={[
              { value: "active", label: "En cartel" },
              { value: "archive", label: "Archivo" },
            ]}
            error={state.fieldErrors?.status}
            required
          />
          <AdminInputField
            name="sort_order"
            label="Orden"
            type="number"
            min={0}
            defaultValue={work?.sort_order ?? 0}
            error={state.fieldErrors?.sort_order}
          />
        </div>

        <ImageUploadField
          name="cover_image_url"
          label="Imagen de portada"
          folder="works"
          defaultValue={work?.cover_image_url}
          error={state.fieldErrors?.cover_image_url}
          required
          previewAlt={work?.title ? `Portada de ${work.title}` : "Portada de la obra"}
          hint="Subí la portada principal de la obra. Si ya tenés una URL o path cargado, también podés mantenerlo."
        />

        <div className="grid gap-4 md:grid-cols-2">
          <AdminCheckboxField
            name="featured"
            label="Destacada"
            hint="Marca la obra para darle prioridad visual."
            defaultChecked={work?.featured}
          />
          <AdminCheckboxField
            name="is_published"
            label="Publicada"
            hint="Si está desmarcada, queda como borrador interno."
            defaultChecked={work?.is_published}
          />
        </div>
      </AdminFormSection>

      <AdminActions
        cancelHref="/admin/obras"
        submitLabel={work ? "Guardar cambios" : "Crear obra"}
      />
    </form>
  );
}
