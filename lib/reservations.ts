import type { FunctionEvent } from "@/types/content";
import { formatAgendaDate } from "@/lib/utils";
import { buildWhatsAppUrl, GENERAL_RESERVATION_MESSAGE } from "@/lib/whatsapp";

type ReservationEvent = Pick<
  FunctionEvent,
  "id" | "reservationUrl" | "date" | "time" | "venueName"
>;

export function hasExternalReservation(
  event: Pick<FunctionEvent, "reservationUrl">,
) {
  return Boolean(event.reservationUrl?.trim());
}

/** Mensaje precargado para reservar una función puntual por WhatsApp. */
export function buildFunctionReservationMessage(
  event: Pick<FunctionEvent, "date" | "time" | "venueName">,
  workTitle?: string,
) {
  if (!workTitle) {
    return GENERAL_RESERVATION_MESSAGE;
  }

  const date = formatAgendaDate(event.date).replace(",", "");

  return `Hola! Quiero reservar para ${workTitle} el ${date} a las ${event.time} en ${event.venueName}. ¿Hay lugar?`;
}

/**
 * Las reservas internas (formulario + tabla `reservations`) todavia no estan
 * activas en la base. Mientras tanto, las funciones sin enlace propio reservan
 * por WhatsApp con un mensaje precargado; si no hay numero, se consulta por
 * el formulario de contacto.
 */
export function getFunctionReservationHref(
  event: ReservationEvent,
  workTitle?: string,
  phone?: string | null,
) {
  if (hasExternalReservation(event)) {
    return event.reservationUrl?.trim() ?? "";
  }

  return (
    buildWhatsAppUrl(buildFunctionReservationMessage(event, workTitle), phone) ??
    "/contacto"
  );
}

export function isWebReservationLink(href: string) {
  return /^https?:\/\//i.test(href);
}

export function isWhatsAppLink(href: string) {
  return /^https:\/\/wa\.me\//i.test(href);
}

export function getFunctionReservationLabel(
  event: ReservationEvent,
  phone?: string | null,
) {
  if (hasExternalReservation(event)) {
    return "Reservar";
  }

  return buildWhatsAppUrl(undefined, phone) ? "Reservar por WhatsApp" : "Consultar";
}
