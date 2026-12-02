import { siteConfig } from "@/data/site";

export const GENERAL_RESERVATION_MESSAGE =
  "Hola! Quiero consultar por reservas para las funciones de Vamos de Nuevo.";

/**
 * Normaliza un celular argentino al formato internacional que usa WhatsApp:
 * 54 + 9 + código de área sin 0 + número sin 15. Solo dígitos.
 * Ej.: "2314 15 610010", "02314-610010", "+54 9 2314 610010" -> "5492314610010".
 * Devuelve null si no se puede armar un número válido (10 dígitos nacionales).
 */
export function normalizeArgentineMobile(raw?: string | null): string | null {
  let digits = (raw ?? "").replace(/\D/g, "");

  if (digits.startsWith("00")) {
    digits = digits.slice(2);
  }

  if (digits.startsWith("54")) {
    digits = digits.slice(2);
  }

  if (digits.startsWith("9") && digits.length === 11) {
    digits = digits.slice(1);
  }

  if (digits.startsWith("0")) {
    digits = digits.slice(1);
  }

  // Código de área (2 a 4 dígitos) + "15" + número: se quita el 15.
  if (digits.length === 12) {
    for (const areaLength of [4, 3, 2]) {
      if (digits.slice(areaLength, areaLength + 2) === "15") {
        digits = digits.slice(0, areaLength) + digits.slice(areaLength + 2);
        break;
      }
    }
  }

  if (digits.length !== 10) {
    return null;
  }

  return `549${digits}`;
}

/**
 * Número de WhatsApp del grupo: el teléfono cargado en el admin
 * (group_info.phone, leído en el servidor) y, si falta o no es válido,
 * siteConfig.phone como respaldo.
 */
export function getWhatsAppNumber(preferredPhone?: string | null) {
  return (
    normalizeArgentineMobile(preferredPhone) ??
    normalizeArgentineMobile(siteConfig.phone)
  );
}

/** Link a WhatsApp con el mensaje precargado, o null si no hay número válido. */
export function buildWhatsAppUrl(
  message: string = GENERAL_RESERVATION_MESSAGE,
  preferredPhone?: string | null,
) {
  const number = getWhatsAppNumber(preferredPhone);

  if (!number) {
    return null;
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
