import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

/** Glifo de cámara (SVG propio, sin cargar nada de terceros). */
function CameraGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Invitación a seguir al grupo en Instagram (solo un link, sin embeds). */
export function InstagramSection() {
  return (
    <section className="section-divider pt-10 sm:pt-14 lg:pt-16">
      <Container>
        <div className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-5 shadow-[0_1px_2px_rgba(24,24,27,0.04)] sm:flex-row sm:items-center sm:gap-6 sm:p-7">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#e2a62b_0%,#c3262d_55%,#7d151b_100%)] text-white shadow-[0_8px_20px_rgba(195,38,45,0.25)] sm:size-16">
            <CameraGlyph className="size-7 sm:size-8" />
          </span>

          <div className="min-w-0 flex-1">
            <h2 className="text-xl leading-tight text-foreground sm:text-2xl">
              Seguinos en Instagram
            </h2>
            <p className="mt-0.5 break-all text-sm font-semibold text-accent-text sm:break-normal">
              {siteConfig.instagramHandle}
            </p>
            <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
              Ensayos, detrás de escena y las fechas nuevas antes que nadie.
            </p>
          </div>

          <ButtonLink
            href={siteConfig.instagramUrl}
            external
            variant="secondary"
            size="lg"
            className="w-full shrink-0 sm:w-auto"
          >
            Ir al perfil
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
