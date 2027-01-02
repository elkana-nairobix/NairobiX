import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { GrowthPartnerForm } from "@/components/forms/growth-partner-form";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { webPageJsonLd } from "@/lib/structured-data";

const TITLE = "Opportunity Network Application";
const DESCRIPTION = "Apply to the NairobiX Opportunity Network for business referrals, collaboration on existing client projects or both.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/partner" });

export default async function PartnerPage({ searchParams }: PageProps<"/partner">) {
  const interest = (await searchParams).interest;
  return (
    <>
      <JsonLd data={webPageJsonLd({ name: TITLE, description: DESCRIPTION, path: "/partner" })} />
      <SiteHeader />
      <main id="main-content" className="bg-[#0b0b0d] text-white">
        <GrowthPartnerForm initial={interest === "referrals" || interest === "projects" ? interest : ""} />
      </main>
      <SiteFooter />
    </>
  );
}
