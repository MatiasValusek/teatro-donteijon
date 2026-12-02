import { Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export function FinalCtaSection() {
  return (
    <section className="section-space">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-accent/15 bg-[rgba(195,38,45,0.06)] px-5 py-8 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(195,38,45,0.10),transparent_45%),radial-gradient(circle_at_90%_100%,rgba(226,166,43,0.18),transparent_45%)]" />
          <div className="relative mx-auto max-w-2xl">
            <span className="mx-auto hidden size-12 items-center justify-center rounded-2xl border border-accent/15 bg-white text-accent shadow-sm sm:flex">
              <Mail aria-hidden="true" className="size-5" />
            </span>
            <h2 className="text-balance text-2xl leading-tight text-foreground sm:mt-6 sm:text-4xl">
              ¿Querés que llevemos una obra a tu escuela o institución?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted sm:mt-4 sm:text-base sm:leading-7">
              Hacemos funciones especiales para colegios, bibliotecas y
              espacios culturales. Escribinos y armamos una fecha juntos.
            </p>

            <div className="mt-6 flex flex-col justify-center gap-2.5 sm:mt-8 sm:flex-row sm:gap-3">
              <ButtonLink href="/contacto" arrow>
                Contactar al grupo
              </ButtonLink>
              <ButtonLink href="/nosotros" variant="secondary">
                Conocer al grupo
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
