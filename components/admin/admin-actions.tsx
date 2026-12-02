"use client";

import Link from "next/link";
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
    <div className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:justify-end">
      <Link
        href={cancelHref}
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-surface-soft px-5 text-sm font-semibold text-foreground hover:bg-foreground/5 focus-visible:outline-none"
      >
        {cancelLabel}
      </Link>
      <AdminSubmitButton
        submitLabel={submitLabel}
        pendingLabel={pendingLabel}
      />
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
      className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(195,38,45,0.22)] hover:bg-accent-deep disabled:cursor-not-allowed disabled:opacity-65"
    >
      {pending ? pendingLabel : submitLabel}
    </button>
  );
}
