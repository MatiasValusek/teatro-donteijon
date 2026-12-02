import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Lock } from "lucide-react";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import {
  hasAdminSession,
  isAdminAccessConfigured,
  normalizeAdminRedirectPath,
} from "@/lib/admin/auth";
import { noIndexRobots } from "@/lib/seo/metadata";

type LoginPageProps = {
  searchParams: Promise<{
    redirectTo?: string;
  }>;
};

export const metadata: Metadata = {
  title: "Iniciar sesion",
  robots: noIndexRobots,
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { redirectTo } = await searchParams;
  const nextPath = normalizeAdminRedirectPath(redirectTo);

  if (await hasAdminSession()) {
    redirect(nextPath);
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Volver al sitio
      </Link>

      <div className="w-full max-w-md animate-fade-up rounded-2xl border border-line bg-white p-6 shadow-[0_24px_60px_rgba(24,24,27,0.08)] sm:p-8">
        <div className="flex flex-col items-center text-center">
          <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-sm font-bold text-white shadow-sm">
            VdN
          </span>
          <h1 className="mt-5 text-2xl leading-tight text-foreground">
            Bienvenido de nuevo
          </h1>
          <p className="mt-1.5 text-sm leading-6 text-muted">
            Ingresá con tu cuenta para gestionar el sitio.
          </p>
        </div>

        {!isAdminAccessConfigured() ? (
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-800">
            Falta configurar <code>NEXT_PUBLIC_SUPABASE_URL</code> y{" "}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> para usar el acceso
            admin.
          </div>
        ) : (
          <AdminLoginForm redirectTo={nextPath} />
        )}
      </div>

      <p className="mt-6 inline-flex items-center gap-1.5 text-xs text-muted">
        <Lock aria-hidden="true" className="size-3.5" />
        Acceso exclusivo para integrantes del grupo.
      </p>
    </div>
  );
}
