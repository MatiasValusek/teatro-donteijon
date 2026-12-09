import { ContactItem } from "@/components/contact/contact-item";
import type { SiteConfig } from "@/types/site";

type ContactInfoProps = {
  site: SiteConfig;
};

export function ContactInfo({ site }: ContactInfoProps) {
  const infoItems = [
    {
      label: "Reservas",
      value: site.phone ?? "Próximamente",
      href: site.phone ? `tel:+54${site.phone.replace(/\D/g, "")}` : undefined,
      note: "WhatsApp o llamada. También por nuestras redes.",
    },
    {
      label: "Instagram",
      value: site.instagramHandle,
      href: site.instagramUrl,
      note: "Ensayos, estrenos y novedades del día a día.",
    },
    ...(site.facebookUrl
      ? [
          {
            label: "Facebook",
            value: "Vamos de Nuevo",
            href: site.facebookUrl,
            note: "Fotos y anuncios de cada función.",
          },
        ]
      : []),
    ...(site.youtubeUrl
      ? [
          {
            label: "YouTube",
            value: "Canal del grupo",
            href: site.youtubeUrl,
            note: "Videos de nuestras obras.",
          },
        ]
      : []),
    ...(site.email
      ? [
          {
            label: "Email",
            value: site.email,
            href: `mailto:${site.email}`,
            note: "Escuelas, prensa, propuestas y uso de la sala.",
          },
        ]
      : []),
    {
      label: "Nuestra sala",
      value: "Biblioteca Cabrera · Falucho 780",
      href: "https://www.google.com/maps/search/?api=1&query=Biblioteca+Cabrera+Falucho+780+Bol%C3%ADvar",
      note: site.city,
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-line surface-warm">
      <div className="p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-eyebrow">
          Información de contacto
        </p>
        <h2 className="mt-4 text-2xl leading-tight text-foreground sm:text-3xl">
          Hablemos.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
          La forma más rápida de reservar es por WhatsApp o teléfono. Para todo
          lo demás, escribinos por email o por Instagram y te respondemos.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {infoItems.map((item) => (
            <ContactItem
              key={item.label}
              label={item.label}
              value={item.value}
              href={item.href}
              note={item.note}
            />
          ))}
        </div>
      </div>

      {/* Mapa de la sala: lo más consultado antes de ir a una función. */}
      <iframe
        title="Mapa: Biblioteca Cabrera, Falucho 780, Bolívar"
        src="https://www.google.com/maps?q=Biblioteca%20Cabrera%2C%20Falucho%20780%2C%20San%20Carlos%20de%20Bol%C3%ADvar&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-64 w-full border-0 border-t border-line sm:h-80"
      />
    </div>
  );
}
