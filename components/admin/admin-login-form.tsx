"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { loginAdmin, type AdminLoginState } from "@/lib/actions/admin-auth";

const initialState: AdminLoginState = {};

type AdminLoginFormProps = {
  redirectTo?: string;
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(195,38,45,0.22)] hover:bg-accent-deep disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Ingresando..." : "Iniciar sesion"}
    </button>
  );
}

export function AdminLoginForm({ redirectTo = "/admin" }: AdminLoginFormProps) {
  const [state, action] = useActionState(loginAdmin, initialState);

  return (
    <form action={action} className="mt-8 grid gap-4">
      <input type="hidden" name="redirect_to" value={redirectTo} />

      <label className="grid gap-2">
        <span className="text-sm font-medium text-foreground">Email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          className="min-h-12 rounded-[1.1rem] border border-line bg-inset px-4 text-sm text-foreground"
        />
        {state.fieldErrors?.email ? (
          <span className="text-sm text-red-700">{state.fieldErrors.email}</span>
        ) : null}
      </label>

      <label className="grid gap-2">
        <span className="text-sm font-medium text-foreground">Contrasena</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          className="min-h-12 rounded-[1.1rem] border border-line bg-inset px-4 text-sm text-foreground"
        />
        {state.fieldErrors?.password ? (
          <span className="text-sm text-red-700">
            {state.fieldErrors.password}
          </span>
        ) : null}
      </label>

      {state.error ? (
        <div className="rounded-[1.2rem] border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-700">
          {state.error}
        </div>
      ) : null}

      <SubmitButton />
    </form>
  );
}
