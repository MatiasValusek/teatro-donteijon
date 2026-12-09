import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Panel } from "@/components/ui/panel";
import { WorkDetails } from "@/components/works/work-details";
import { WorkFunctions } from "@/components/works/work-functions";
import { WorkGallery } from "@/components/works/work-gallery";
import { WorkHero } from "@/components/works/work-hero";
import { WorkEventsJsonLd } from "@/components/seo/json-ld";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/lib/site";
import {
  getFunctionsByWorkId,
  getGroupPhone,
  getPublishedWorkSlugs,
  getWorkBySlug,
} from "@/lib/queries";
import {
  buildDescriptionFallback,
  buildPageTitle,
  createNotFoundMetadata,
  createPageMetadata,
} from "@/lib/seo/metadata";

type WorkDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

// Refresca la cartelera cada 5 minutos para que las fechas pasadas dejen de aparecer.
export const revalidate = 300;

export async function generateStaticParams() {
  const slugs = await getPublishedWorkSlugs();

  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);

  if (!work) {
    return createNotFoundMetadata(
      "Obra no encontrada",
      "Obras",
      `/obras/${slug}`,
    );
  }

  return createPageMetadata({
    title: buildPageTitle(work.title, "Obras"),
    description: buildDescriptionFallback(
      work.shortDescription,
      work.fullDescription,
    ),
    path: `/obras/${work.slug}`,
    image: work.coverImage,
    imageAlt: work.coverAlt,
  });
}

export default async function ObraDetallePage({
  params,
}: WorkDetailPageProps) {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);

  if (!work) {
    notFound();
  }

  const [relatedEvents, phone] = await Promise.all([
    getFunctionsByWorkId(work.id),
    getGroupPhone(),
  ]);

  const whatsappHref = buildWhatsAppUrl(
    `Hola! Quiero consultar por ${work.title}.`,
    phone,
  );

  return (
    <>
      <WorkEventsJsonLd work={work} events={relatedEvents} />
      <WorkHero work={work} />
      <WorkDetails work={work} />
      <WorkGallery work={work} />
      <WorkFunctions work={work} events={relatedEvents} phone={phone} />

      <section className="section-divider section-space">
        <Container>
          <Panel variant="cta" padding="lg">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-3xl">
                <p className="section-eyebrow">
                  Reservas
                </p>
                <h2 className="mt-4 text-2xl leading-tight text-foreground sm:text-3xl">
                  ¿Querés ver {work.title}?
                </h2>
                <p className="mt-3 text-base leading-7 text-muted">
                  Reservá tu lugar por WhatsApp o llamando al {siteConfig.phone}.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <ButtonLink href="/obras" variant="secondary">
                  Volver a obras
                </ButtonLink>
                {whatsappHref ? (
                  <ButtonLink href={whatsappHref} external>
                    Reservar por WhatsApp
                  </ButtonLink>
                ) : (
                  <ButtonLink href="/funciones">Ver toda la agenda</ButtonLink>
                )}
              </div>
            </div>
          </Panel>
        </Container>
      </section>
    </>
  );
}
