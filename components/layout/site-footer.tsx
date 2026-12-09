import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { AtSign, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { primaryNavigation, siteConfig } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const VENUE_LABEL = "Biblioteca Cabrera · Falucho 780";
const VENUE_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Biblioteca+Cabrera+Falucho+780+Bol%C3%ADvar";

type FooterLink = {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
};

type SiteFooterProps = {
  /** Teléfono del admin (group_info.phone) para el link de WhatsApp. */
  phone?: string | null;
};

export function SiteFooter({ phone }: SiteFooterProps) {
  const year = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl(undefined, phone);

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
    ...(siteConfig.email
      ? [
          {
            icon: Mail,
            label: "Email",
            value: siteConfig.email,
            href: `mailto:${siteConfig.email}`,
          },
        ]
      : []),
    {
      icon: MapPin,
      label: "Sala",
      value: VENUE_LABEL,
      href: VENUE_MAP_URL,
    },
  ];

  return (
    <footer className="mt-10 border-t border-line bg-white py-10 sm:py-12">
      <Container>
        <div className="grid gap-8 md:grid-cols-2 md:gap-x-12 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.1fr)] [&>*]:min-w-0">
          <div className="max-w-sm">
            <p className="font-display text-xl font-semibold leading-tight text-foreground">
              {siteConfig.groupName}
            </p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Grupo de teatro de {siteConfig.city}.
            </p>
            {whatsappHref ? (
              <ButtonLink
                href={whatsappHref}
                external
                size="md"
                className="mt-4 w-full sm:w-auto"
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                Reservar por WhatsApp
              </ButtonLink>
            ) : null}
          </div>

          <nav aria-label="Navegación del pie">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-eyebrow">
              Secciones
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 lg:flex-col lg:gap-y-1.5">
              {primaryNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-strong hover:text-accent-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="grid content-start gap-x-8 gap-y-4 sm:grid-cols-2 md:col-span-2 lg:col-span-1 lg:grid-cols-1">
            {links.map(({ icon: Icon, label, value, href }) => {
              const external = href.startsWith("http");
              return (
                <li key={label} className="min-w-0">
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
          © {year} {siteConfig.groupName}
        </p>
      </Container>
    </footer>
  );
}
