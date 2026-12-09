import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { OrganizationJsonLd } from "@/components/seo/json-ld";
import { getGroupPhone } from "@/lib/queries";

export default async function PublicSiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const phone = await getGroupPhone();

  return (
    <>
      <OrganizationJsonLd />
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter phone={phone} />
      <WhatsAppFloat phone={phone} />
    </>
  );
}
