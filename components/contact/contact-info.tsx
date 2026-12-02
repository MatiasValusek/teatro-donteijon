import { ContactItem } from "@/components/contact/contact-item";
import { SocialLinks } from "@/components/contact/social-links";
import type { SiteConfig, SocialLink } from "@/types/site";

type ContactInfoProps = {
  site: SiteConfig;
  socialLinks: SocialLink[];
};

export function ContactInfo({ site, socialLinks }: ContactInfoProps) {
  const infoItems = [
    {
      label: "Reservas",
      value: site.phone ?? "Próximamente",
      href: site.phone ? `tel:+54${site.phone.replace(/\D/g, "")}` : undefined,
      note: "Reservá tu entrada o consultá por funciones.",
    },
    {
      label: "Instagram",
      value: site.instagramHandle,
      href: site.instagramUrl,
      note: "Ensayos, estrenos y novedades del día a día.",
    },
    ...(site.email
      ? [
          {
            label: "Email",
            value: site.email,
            href: `mailto:${site.email}`,
            note: "Consultas generales, prensa y propuestas.",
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
    <div className="rounded-[2rem] border border-line surface-warm p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-eyebrow">
        Información de contacto
      </p>
      <h2 className="mt-4 text-4xl leading-none text-foreground sm:text-5xl">
        Hablemos.
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
        La forma más rápida de reservar es por teléfono. Para todo lo demás,
        escribinos por Instagram y te respondemos.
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

      <div className="mt-8 border-t border-line pt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-eyebrow">
          También podés seguirnos en redes
        </p>
        <SocialLinks className="mt-4" links={socialLinks} />
      </div>
    </div>
  );
}
