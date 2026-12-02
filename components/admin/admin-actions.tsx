"use client";

import Link from "next/link";
import { Check, Loader2 } from "lucide-react";
import { useFormStatus } from "react-dom";

type AdminActionsProps = {
  cancelHref: string;
  cancelLabel?: string;
  submitLabel: string;
  pendingLabel?: string;
};

export function AdminActions({
  cancelHref,
  cancelLabel = "Cancelar",
  submitLabel,
  pendingLabel,
}: AdminActionsProps) {
  return (
    <div className="sticky bottom-0 z-20 -mx-4 border-t border-line bg-white/90 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
        <p className="mr-auto hidden text-xs text-muted sm:block">
          Los campos con <span className="text-accent">*</span> son obligatorios.
        </p>
        <Link
          href={cancelHref}
          className="inline-flex h-10 items-center justify-center rounded-xl border border-line bg-white px-4 text-sm font-semibold text-foreground shadow-sm hover:bg-zinc-50 focus-visible:outline-none"
        >
          {cancelLabel}
        </Link>
        <AdminSubmitButton submitLabel={submitLabel} pendingLabel={pendingLabel} />
      </div>
    </div>
  );
}

type AdminSubmitButtonProps = {
  submitLabel: string;
  pendingLabel?: string;
};

function AdminSubmitButton({
  submitLabel,
  pendingLabel = "Guardando...",
}: AdminSubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-white shadow-sm hover:bg-accent-deep active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? (
        <Loader2 aria-hidden="true" className="size-4 animate-spin" />
      ) : (
        <Check aria-hidden="true" className="size-4" />
      )}
      {pending ? pendingLabel : submitLabel}
    </button>
  );
}
