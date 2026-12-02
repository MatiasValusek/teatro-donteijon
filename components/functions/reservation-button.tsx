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
};

/** Botón de reserva de una función: enlace propio o WhatsApp con mensaje. */
export function ReservationButton({
  event,
  workTitle,
  phone,
  variant = "primary",
  size = "md",
  className,
}: ReservationButtonProps) {
  const href = getFunctionReservationHref(event, workTitle, phone);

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
      {getFunctionReservationLabel(event, phone)}
    </ButtonLink>
  );
}
