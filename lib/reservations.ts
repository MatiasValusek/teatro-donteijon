import { siteConfig } from "@/data/site";
import type { FunctionEvent } from "@/types/content";

export function hasExternalReservation(
  event: Pick<FunctionEvent, "reservationUrl">,
) {
  return Boolean(event.reservationUrl?.trim());
}

/**
 * Las reservas internas (formulario + tabla `reservations`) todavia no estan
 * activas en la base. Mientras tanto, las funciones sin enlace propio reservan
 * por telefono, que es como el grupo toma reservas hoy.
 */
export function getFunctionReservationHref(
  event: Pick<FunctionEvent, "id" | "reservationUrl">,
) {
  if (hasExternalReservation(event)) {
    return event.reservationUrl?.trim() ?? "";
  }

  if (siteConfig.phone) {
    return `tel:+54${siteConfig.phone.replace(/\D/g, "")}`;
  }

  return "/contacto";
}

export function isWebReservationLink(href: string) {
  return /^https?:\/\//i.test(href);
}

export function getFunctionReservationLabel(
  event: Pick<FunctionEvent, "reservationUrl">,
) {
  if (hasExternalReservation(event)) {
    return "Reservar";
  }

  return siteConfig.phone ? "Reservar por teléfono" : "Consultar";
}
