import { Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export function FinalCtaSection() {
  return (
    <section className="section-space">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-zinc-950 px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(195,38,45,0.45),transparent_45%),radial-gradient(circle_at_85%_100%,rgba(226,166,43,0.3),transparent_45%)]" />
          <div className="relative mx-auto max-w-2xl">
            <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-white/10 text-white ring-1 ring-white/15">
              <Mail aria-hidden="true" className="size-5" />
            </span>
            <h2 className="mt-6 text-balance text-3xl leading-tight text-white sm:text-4xl">
              ¿Querés que llevemos una obra a tu escuela o institución?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-zinc-300">
              Hacemos funciones especiales para colegios, bibliotecas y
              espacios culturales. Escribinos y armamos una fecha juntos.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/contacto" arrow>
                Contactar al grupo
              </ButtonLink>
              <ButtonLink
                href="/nosotros"
                variant="ghost"
                className="text-white ring-1 ring-white/20 hover:bg-white/10 hover:text-white"
              >
                Conocer al grupo
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
