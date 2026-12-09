import type { LucideIcon } from "lucide-react";
import {
  Armchair,
  DoorOpen,
  PersonWheelchair,
  Thermometer,
  Ticket,
  TicketPercent,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";

type VisitItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

// Datos confirmados por Carlos Teijón (diciembre de 2026).
const visitItems: VisitItem[] = [
  {
    icon: Armchair,
    title: "60 butacas, ubicación libre",
    description:
      "Es la sala del grupo, dentro de la Biblioteca Cabrera. Las butacas no son numeradas: te sentás donde quieras.",
  },
  {
    icon: Ticket,
    title: "Reservá y pagá antes",
    description:
      "Reservá por WhatsApp, por teléfono o por nuestras redes. Podés pagar por adelantado con transferencia (te pasamos los datos por WhatsApp cuando reservás) o en la boletería el día de la función.",
  },
  {
    icon: TicketPercent,
    title: "Precios especiales",
    description:
      "Depende de cada obra: en algunas hay precio para jubilados y estudiantes. Lo aclaramos en cada función.",
  },
  {
    icon: DoorOpen,
    title: "Llegá a horario",
    description:
      "Abrimos la sala entre 5 y 10 minutos antes de cada función. Te pedimos puntualidad, y si no vas a poder venir, avisanos para liberar tu lugar.",
  },
  {
    icon: PersonWheelchair,
    title: "Accesibilidad",
    description:
      "Se puede entrar con silla de ruedas y con cochecito. El baño no es accesible.",
  },
  {
    icon: Thermometer,
    title: "Sala climatizada",
    description: "Hay aire acondicionado en verano y calefacción en invierno.",
  },
];

export function VisitInfo() {
  return (
    <SectionShell
      eyebrow="Antes de venir"
      title="Lo que tenés que saber de la sala"
      description="Todo lo que nos suelen preguntar antes de una función."
    >
      <Container className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visitItems.map(({ icon: Icon, title, description }) => (
          <article
            key={title}
            className="flex gap-4 rounded-2xl border border-line surface-card p-5 sm:p-6"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[rgba(195,38,45,0.08)] text-accent">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="text-lg leading-snug text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{description}</p>
            </div>
          </article>
        ))}
      </Container>
    </SectionShell>
  );
}
