import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/ui/page-hero";
import { Panel } from "@/components/ui/panel";

type ContactHeroProps = {
  topics: string[];
};

export function ContactHero({ topics }: ContactHeroProps) {
  return (
    <PageHero
      eyebrow="Contacto"
      title="Contacto"
      description="¿Querés comunicarte con Vamos de Nuevo? Escribinos para reservas, funciones, prensa o propuestas. Para reservar, también podés llamar al 2314-610010."
      aside={
        <Panel className="max-w-sm rounded-[1.8rem]" variant="warm">
          <p className="section-eyebrow">Canales</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {topics.map((topic) => (
              <Badge key={topic} variant="soft" className="bg-inset text-accent-text">
                {topic}
              </Badge>
            ))}
          </div>
        </Panel>
      }
    />
  );
}
