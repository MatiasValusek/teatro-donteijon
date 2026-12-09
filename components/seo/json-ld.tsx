import { buildAbsoluteUrl } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/site";
import type { FunctionEvent, Work } from "@/types/content";

/**
 * Datos estructurados (schema.org) para que Google entienda quién es el grupo
 * y pueda mostrar las funciones como eventos en los resultados de búsqueda.
 */
function JsonLdScript({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // El contenido es JSON generado por nosotros; se escapa "<" por seguridad.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const venueAddress = {
  "@type": "PostalAddress",
  streetAddress: "Falucho 780",
  addressLocality: "San Carlos de Bolívar",
  addressRegion: "Buenos Aires",
  addressCountry: "AR",
};

export function OrganizationJsonLd() {
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "TheaterGroup",
        name: siteConfig.officialName,
        alternateName: [siteConfig.name, siteConfig.shortName],
        description: siteConfig.description,
        url: buildAbsoluteUrl("/"),
        logo: buildAbsoluteUrl("/brand/logo.svg"),
        email: siteConfig.email,
        telephone: siteConfig.phone ? `+54 ${siteConfig.phone}` : undefined,
        sameAs: [
          siteConfig.instagramUrl,
          siteConfig.facebookUrl,
          siteConfig.youtubeUrl,
        ].filter(Boolean),
        address: venueAddress,
      }}
    />
  );
}

export function WorkEventsJsonLd({
  work,
  events,
}: {
  work: Work;
  events: FunctionEvent[];
}) {
  if (events.length === 0) {
    return null;
  }

  const data = events.map((event) => {
    const isFree = /gratu|libre/i.test(event.ticketPriceText ?? "");

    return {
      "@context": "https://schema.org",
      "@type": "TheaterEvent",
      name: work.title,
      description: work.shortDescription,
      image: [buildAbsoluteUrl(work.coverImage)],
      startDate: `${event.date}T${event.time}:00-03:00`,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      isAccessibleForFree: isFree || undefined,
      url: buildAbsoluteUrl(`/obras/${work.slug}`),
      location: {
        "@type": "Place",
        name: event.venueName,
        address: {
          ...venueAddress,
          streetAddress: event.venueAddress || venueAddress.streetAddress,
        },
      },
      organizer: {
        "@type": "TheaterGroup",
        name: siteConfig.name,
        url: buildAbsoluteUrl("/"),
      },
      performer: {
        "@type": "TheaterGroup",
        name: siteConfig.name,
      },
    };
  });

  return <JsonLdScript data={data} />;
}
