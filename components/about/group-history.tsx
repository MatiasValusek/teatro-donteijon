import Image from "next/image";
import { Container } from "@/components/ui/container";
import type { GroupInfo } from "@/types/about";

type GroupHistoryProps = {
  group: GroupInfo;
};

export function GroupHistory({ group }: GroupHistoryProps) {
  return (
    <section className="section-divider section-space">
      <Container className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-eyebrow">
            Historia del grupo
          </p>
          <h2 className="mt-4 text-3xl leading-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            Una sala en la Biblioteca Cabrera, abierta a la ciudad y a sus escuelas.
          </h2>

          <div className="mt-6 space-y-5">
            {group.history.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-8 text-muted sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {group.milestones.length > 0 ? (
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {group.milestones.map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-line surface-card p-4 sm:p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-eyebrow">
                    {item.label}
                  </p>
                  <h3 className="mt-3 text-2xl leading-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          ) : null}
        </div>

        <div className="lg:sticky lg:top-28">
          <div className="grain-mask overflow-hidden rounded-2xl border border-line surface-warm">
            <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/5]">
              <Image
                src={group.historyImage}
                alt={`Proceso de ensayo de ${group.name}`}
                fill
                sizes="(min-width: 1280px) 520px, (min-width: 1024px) 44vw, calc(100vw - 2rem)"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.06),rgba(0,0,0,0.56))]" />
            </div>

            <div className="border-t border-line p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-eyebrow">
                Nuestra sala
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">
                Ensayamos y hacemos funciones en la Biblioteca Cabrera, Falucho
                780. Cuando la sala nos queda chica, otros grupos amigos nos
                abren sus puertas.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
