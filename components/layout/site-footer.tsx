import { ContactItem } from "@/components/contact/contact-item";
import { SocialLinks } from "@/components/contact/social-links";
import { Container } from "@/components/ui/container";
import { siteConfig, socialLinks } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 border-t border-line bg-white py-12 sm:py-14">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 lg:gap-16 [&>*]:min-w-0">
          <div className="max-w-md">
            <p className="text-sm font-semibold text-foreground">
              {siteConfig.shortName}
            </p>
            <h2 className="mt-3 text-2xl leading-tight text-foreground">
              {siteConfig.groupName}
            </h2>
            <p className="mt-2 text-sm font-medium text-accent-text">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              {siteConfig.footerDescription}
            </p>
          </div>


          <div className="md:justify-self-end">
            <p className="text-sm font-semibold text-foreground">
              Contacto y redes
            </p>
            <div className="mt-4 space-y-4">
              {siteConfig.email ? (
                <ContactItem
                  label="Email"
                  value={siteConfig.email}
                  href={`mailto:${siteConfig.email}`}
                  variant="inline"
                />
              ) : null}
              {siteConfig.pressEmail ? (
                <ContactItem
                  label="Prensa"
                  value={siteConfig.pressEmail}
                  href={`mailto:${siteConfig.pressEmail}`}
                  variant="inline"
                />
              ) : null}
              {siteConfig.phone ? (
                <ContactItem
                  label="Reservas"
                  value={siteConfig.phone}
                  href={`tel:+54${siteConfig.phone.replace(/\D/g, "")}`}
                  variant="inline"
                />
              ) : null}
              <ContactItem
                label="Ciudad"
                value={siteConfig.city}
                variant="inline"
              />
              <SocialLinks links={socialLinks} itemClassName="bg-transparent" />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.groupName}. Todos los derechos
            reservados.
          </p>
          <p>{siteConfig.city}</p>
        </div>
      </Container>
    </footer>
  );
}
