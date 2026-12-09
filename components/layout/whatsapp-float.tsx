import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type WhatsAppFloatProps = {
  /** Teléfono cargado en el admin (group_info.phone). */
  phone?: string | null;
};

/** Botón flotante de WhatsApp, siempre a mano para reservar o consultar. */
export function WhatsAppFloat({ phone }: WhatsAppFloatProps) {
  const href = buildWhatsAppUrl(undefined, phone);

  if (!href) {
    return null;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp para reservar o consultar"
      className="group fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_10px_30px_rgba(0,0,0,0.18)] hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(0,0,0,0.22)] sm:bottom-6 sm:right-6 sm:px-5"
    >
      <MessageCircle aria-hidden="true" className="size-6 sm:size-5" />
      <span className="hidden text-sm font-semibold sm:inline">
        Reservá por WhatsApp
      </span>
    </a>
  );
}
