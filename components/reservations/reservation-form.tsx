"use client";

import { useActionState, useEffect, useRef } from "react";
import { createReservation } from "@/lib/actions/reservations";
import {
  initialPublicFormState,
  type PublicFormState,
} from "@/lib/actions/public-form-state";
import type { ReservationFunctionSummary } from "@/types/inbox";
import {
  PublicFormNotice,
  PublicInputField,
  PublicTextareaField,
} from "@/components/forms/public-form-fields";

type ReservationFormProps = {
  item: ReservationFunctionSummary;
};

export function ReservationForm({ item }: ReservationFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState<PublicFormState, FormData>(
    createReservation,
    initialPublicFormState,
  );

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <div className="rounded-[2rem] border border-line bg-surface-soft p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-eyebrow">
        Datos de reserva
      </p>
      <h2 className="mt-4 text-4xl leading-none text-foreground sm:text-5xl">
        Reservá tu lugar.
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
        Dejanos tus datos y te confirmamos la reserva por mensaje,
        llamada o mail.
      </p>

      <form ref={formRef} action={formAction} className="mt-8 space-y-5">
        <input type="hidden" name="function_id" value={item.id} />

        <PublicFormNotice status={state.status} message={state.message} />

        <div className="grid gap-5 sm:grid-cols-2">
          <PublicInputField
            name="full_name"
            label="Nombre y apellido"
            placeholder="Tu nombre completo"
            error={state.fieldErrors?.full_name}
          />
          <PublicInputField
            name="email"
            label="Email"
            type="email"
            placeholder="tu@email.com"
            error={state.fieldErrors?.email}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <PublicInputField
            name="phone"
            label="Teléfono"
            type="tel"
            placeholder="11 5555 5555"
            error={state.fieldErrors?.phone}
          />
          <PublicInputField
            name="quantity"
            label="Cantidad de entradas"
            type="number"
            min={1}
            defaultValue={1}
            error={state.fieldErrors?.quantity}
          />
        </div>

        <PublicTextareaField
          name="message"
          label="Mensaje"
          rows={5}
          placeholder="Si quieres, puedes sumar aclaraciones sobre la reserva."
          hint="Opcional"
          error={state.fieldErrors?.message}
        />

        <div className="rounded-[1.5rem] border border-line bg-inset p-4">
          <p className="text-sm leading-7 text-muted">
            La reserva queda confirmada cuando te respondemos. Si es urgente,
            llamá al 2314-610010.
          </p>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 text-base font-semibold text-white transition hover:bg-accent-deep disabled:cursor-not-allowed disabled:opacity-75"
        >
          {isPending ? "Enviando..." : "Enviar reserva"}
        </button>
      </form>
    </div>
  );
}
