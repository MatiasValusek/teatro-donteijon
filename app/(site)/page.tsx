import type { Metadata } from "next";
import { CompanyPreviewSection } from "@/components/sections/home/company-preview";
import { FinalCtaSection } from "@/components/sections/home/final-cta";
import { HeroSection } from "@/components/sections/home/hero-section";
import { InstagramSection } from "@/components/sections/home/instagram-section";
import { NewsPreviewSection } from "@/components/sections/home/news-preview";
import { PerformancePreviewSection } from "@/components/sections/home/performance-preview";
import {
  getGroupPhone,
  getPublishedNews,
  getPublishedWorks,
  getUpcomingFunctions,
} from "@/lib/queries";
import { createPageMetadata } from "@/lib/seo/metadata";

// Refresca la cartelera cada 5 minutos para que las fechas pasadas dejen de aparecer.
export const revalidate = 300;

export const metadata: Metadata = createPageMetadata({
  title: "Inicio",
  description:
    "Vamos de Nuevo es un grupo de teatro de San Carlos de Bolívar. Mirá las obras en cartel, las próximas funciones en la Biblioteca Cabrera y reservá tu lugar.",
  path: "/",
});

export default async function HomePage() {
  const [works, upcomingItems, newsPosts, phone] = await Promise.all([
    getPublishedWorks(),
    getUpcomingFunctions(),
    getPublishedNews(),
    getGroupPhone(),
  ]);
  const activeWorks = works.filter((work) => work.status === "active");

  return (
    <>
      <HeroSection works={activeWorks} upcomingItems={upcomingItems} phone={phone} />
      <div className="home-flow">
        <CompanyPreviewSection />
        <PerformancePreviewSection items={upcomingItems.slice(0, 6)} phone={phone} />
        <NewsPreviewSection posts={newsPosts.slice(0, 6)} />
        <InstagramSection />
        <FinalCtaSection />
      </div>
    </>
  );
}
