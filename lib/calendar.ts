import { formatAgendaDate } from "@/lib/utils";

/** Zona horaria de las funciones (Argentina no tiene horario de verano). */
export const EVENT_TIME_ZONE = "America/Argentina/Buenos_Aires";

/** Duración por defecto si la obra no la tiene cargada. */
const DEFAULT_DURATION_MINUTES = 90;

export type CalendarEventInput = {
  /** Identificador estable para el .ics (id de la función). */
  id: string;
  title: string;
  /** Fecha "YYYY-MM-DD" y hora "HH:mm" en hora de Buenos Aires. */
  date: string;
  time: string;
  durationMinutes?: number | null;
  venueName: string;
  venueAddress?: string | null;
  /** URL absoluta de la obra. */
  url: string;
};

/**
 * Suma minutos a una fecha/hora "de pared" sin depender de la zona del
 * navegador: se calcula como si fuera UTC y se formatea igual.
 * Devuelve "YYYYMMDDTHHmmss".
 */
function toLocalStamp(date: string, time: string, addMinutes = 0) {
  const [year, month, day] = date.split("-").map(Number);
  const [hours, minutes] = time.split(":").map(Number);
  const value = new Date(
    Date.UTC(year, month - 1, day, hours, minutes + addMinutes),
  );
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    `${value.getUTCFullYear()}${pad(value.getUTCMonth() + 1)}${pad(value.getUTCDate())}` +
    `T${pad(value.getUTCHours())}${pad(value.getUTCMinutes())}00`
  );
}

function getDuration(input: CalendarEventInput) {
  return input.durationMinutes && input.durationMinutes > 0
    ? input.durationMinutes
    : DEFAULT_DURATION_MINUTES;
}

export function getEventLocation(input: Pick<CalendarEventInput, "venueName" | "venueAddress">) {
  return [input.venueName, input.venueAddress?.trim()].filter(Boolean).join(", ");
}

function getEventDetails(input: CalendarEventInput) {
  return `${input.title} — Vamos de Nuevo, grupo de teatro de Bolívar.\n${input.url}`;
}

/** Link a Google Calendar con el evento precargado (action=TEMPLATE). */
export function buildGoogleCalendarUrl(input: CalendarEventInput) {
  const start = toLocalStamp(input.date, input.time);
  const end = toLocalStamp(input.date, input.time, getDuration(input));
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: input.title,
    dates: `${start}/${end}`,
    ctz: EVENT_TIME_ZONE,
    location: getEventLocation(input),
    details: getEventDetails(input),
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Escapa texto según RFC 5545. */
function escapeIcsText(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

/** Contenido de un archivo .ics con la función (zona de Buenos Aires). */
export function buildIcsContent(input: CalendarEventInput) {
  const start = toLocalStamp(input.date, input.time);
  const end = toLocalStamp(input.date, input.time, getDuration(input));
  const now = new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Vamos de Nuevo//Funciones//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VTIMEZONE",
    `TZID:${EVENT_TIME_ZONE}`,
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:-0300",
    "TZOFFSETTO:-0300",
    "TZNAME:-03",
    "END:STANDARD",
    "END:VTIMEZONE",
    "BEGIN:VEVENT",
    `UID:funcion-${input.id}@vamosdenuevo`,
    `DTSTAMP:${now}`,
    `DTSTART;TZID=${EVENT_TIME_ZONE}:${start}`,
    `DTEND;TZID=${EVENT_TIME_ZONE}:${end}`,
    `SUMMARY:${escapeIcsText(input.title)}`,
    `LOCATION:${escapeIcsText(getEventLocation(input))}`,
    `DESCRIPTION:${escapeIcsText(getEventDetails(input))}`,
    `URL:${input.url}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

/** Texto para compartir: "Vamos a ver X el sábado 12 de diciembre a las 21:00 en Sala 🎭 url". */
export function buildShareText(input: CalendarEventInput) {
  const date = formatAgendaDate(input.date).replace(",", "");

  return `Vamos a ver ${input.title} el ${date} a las ${input.time} en ${input.venueName} 🎭 ${input.url}`;
}

/** Nombre de archivo seguro para el .ics. */
export function buildIcsFileName(input: CalendarEventInput) {
  const slug = input.title
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${slug || "funcion"}-${input.date}.ics`;
}
