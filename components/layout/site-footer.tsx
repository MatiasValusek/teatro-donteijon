import type { LucideIcon } from "lucide-react";
import { AtSign, Clapperboard, Mail, MapPin, Phone, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

const VENUE_LABEL = "Biblioteca Cabrera · Falucho 780";
const VENUE_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Biblioteca+Cabrera+Falucho+780+Bol%C3%ADvar";

type FooterLink = {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
  /** Ocupa las dos columnas (el email no entra en una). */
  wide?: boolean;
};

export function SiteFooter() {
  const year = new Date().getFullYear();

  const links: FooterLink[] = [
    ...(siteConfig.phone
      ? [
          {
            icon: Phone,
            label: "Reservas",
            value: siteConfig.phone,
            href: `tel:+54${siteConfig.phone.replace(/\D/g, "")}`,
          },
        ]
      : []),
    {
      icon: AtSign,
      label: "Instagram",
      value: siteConfig.instagramHandle,
      href: siteConfig.instagramUrl,
    },
    ...(siteConfig.facebookUrl
      ? [
          {
            icon: Users,
            label: "Facebook",
            value: "Vamos de Nuevo",
            href: siteConfig.facebookUrl,
          },
        ]
      : []),
    ...(siteConfig.youtubeUrl
      ? [
          {
            icon: Clapperboard,
            label: "YouTube",
            value: "Canal del grupo",
            href: siteConfig.youtubeUrl,
          },
        ]
      : []),
    {
      icon: MapPin,
      label: "Sala",
      value: VENUE_LABEL,
      href: VENUE_MAP_URL,
      wide: true,
    },
    ...(siteConfig.email
      ? [
          {
            icon: Mail,
            label: "Email",
            value: siteConfig.email,
            href: `mailto:${siteConfig.email}`,
            wide: true,
          },
        ]
      : []),
  ];

  return (
    <footer className="mt-10 border-t border-line bg-white py-10 sm:py-12">
      <Container>
        <div className="grid gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-12 [&>*]:min-w-0">
          <div className="max-w-sm">
            <p className="text-xl font-semibold leading-tight text-foreground">
              {siteConfig.officialName}
            </p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Teatro hecho en {siteConfig.city}.
            </p>
          </div>

          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {links.map(({ icon: Icon, label, value, href, wide }) => {
              const external = href.startsWith("http");
              return (
                <li
                  key={label}
                  className={wide ? "min-w-0 sm:col-span-2" : "min-w-0"}
                >
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex items-start gap-3 rounded-lg focus-visible:outline-none"
                  >
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-[rgba(195,38,45,0.08)] text-accent">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-eyebrow">
                        {label}
                      </span>
                      <span className="block break-words text-sm text-foreground group-hover:text-accent-text">
                        {value}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="mt-8 border-t border-line pt-5 text-sm text-muted">
          © {year} {siteConfig.officialName}
        </p>
      </Container>
    </footer>
  );
}
