import { MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import {
  getFunctionReservationHref,
  getFunctionReservationLabel,
  isWebReservationLink,
  isWhatsAppLink,
} from "@/lib/reservations";
import type { FunctionEvent } from "@/types/content";

type ReservationButtonProps = {
  event: FunctionEvent;
  /** Nombre de la obra, para el mensaje precargado de WhatsApp. */
  workTitle?: string;
  /** Teléfono del admin (group_info.phone), leído en el servidor. */
  phone?: string | null;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  className?: string;
  /**
   * Para botones angostos: muestra solo "Reservar" (con el ícono de WhatsApp)
   * y deja "por WhatsApp" para lectores de pantalla.
   * "mobile" lo hace solo en pantallas chicas (debajo de sm).
   */
  compact?: boolean | "mobile";
};

/** Botón de reserva de una función: enlace propio o WhatsApp con mensaje. */
export function ReservationButton({
  event,
  workTitle,
  phone,
  variant = "primary",
  size = "md",
  className,
  compact = false,
}: ReservationButtonProps) {
  const href = getFunctionReservationHref(event, workTitle, phone);
  const label = getFunctionReservationLabel(event, phone);
  const compactPrefix = "Reservar ";
  const showCompact = compact && label.startsWith(compactPrefix);

  return (
    <ButtonLink
      href={href}
      external={isWebReservationLink(href)}
      variant={variant}
      size={size}
      className={className}
    >
      {isWhatsAppLink(href) ? (
        <MessageCircle aria-hidden="true" className="size-4" />
      ) : null}
      {showCompact ? (
        <span>
          Reservar
          <span className={compact === "mobile" ? "max-sm:sr-only" : "sr-only"}>
            {" "}
            {label.slice(compactPrefix.length)}
          </span>
        </span>
      ) : (
        label
      )}
    </ButtonLink>
  );
}
