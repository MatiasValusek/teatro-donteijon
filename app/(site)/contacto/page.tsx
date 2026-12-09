import type { Metadata } from "next";
import { ContactCta } from "@/components/contact/contact-cta";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactInfo } from "@/components/contact/contact-info";
import { ContactTopics } from "@/components/contact/contact-topics";
import { VisitInfo } from "@/components/contact/visit-info";
import { Container } from "@/components/ui/container";
import { contactTopics, siteConfig } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contacto",
  description:
    "Reservas, info de la sala, funciones para escuelas y uso de la sala del grupo de teatro Vamos de Nuevo, de Bolívar.",
  path: "/contacto",
});

export default function ContactoPage() {
  return (
    <>
      <ContactHero topics={contactTopics.map((topic) => topic.label)} />

      <section className="section-divider section-space">
        {/* El formulario (ContactForm) vuelve cuando exista la tabla contact_messages en la base. */}
        <Container>
          <ContactInfo site={siteConfig} />
        </Container>
      </section>

      <VisitInfo />
      <ContactTopics topics={contactTopics} />
      <ContactCta />
    </>
  );
}
