"use client";

import { Loader2 } from "lucide-react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { loginAdmin, type AdminLoginState } from "@/lib/actions/admin-auth";

const initialState: AdminLoginState = {};

type AdminLoginFormProps = {
  redirectTo?: string;
};

const inputClassName =
  "h-11 rounded-lg border border-zinc-200 bg-white px-3 text-sm text-foreground shadow-sm placeholder:text-muted/55 hover:border-zinc-300";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-accent px-6 text-sm font-semibold text-white shadow-sm hover:bg-accent-deep active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : null}
      {pending ? "Ingresando..." : "Iniciar sesión"}
    </button>
  );
}

export function AdminLoginForm({ redirectTo = "/admin" }: AdminLoginFormProps) {
  const [state, action] = useActionState(loginAdmin, initialState);

  return (
    <form action={action} className="mt-8 grid gap-4">
      <input type="hidden" name="redirect_to" value={redirectTo} />

      <label className="grid gap-1.5">
        <span className="text-sm font-medium text-foreground">Email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="tu@email.com"
          className={inputClassName}
        />
        {state.fieldErrors?.email ? (
          <span className="text-xs font-medium text-red-600">{state.fieldErrors.email}</span>
        ) : null}
      </label>

      <label className="grid gap-1.5">
        <span className="text-sm font-medium text-foreground">Contraseña</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          className={inputClassName}
        />
        {state.fieldErrors?.password ? (
          <span className="text-xs font-medium text-red-600">
            {state.fieldErrors.password}
          </span>
        ) : null}
      </label>

      {state.error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </div>
      ) : null}

      <SubmitButton />
    </form>
  );
}
