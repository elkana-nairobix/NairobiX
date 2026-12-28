import { SolutionShowcase } from "@/components/home/SolutionShowcase";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { webPageJsonLd } from "@/lib/structured-data";

const title = "Marketing & Technology Solutions";
const description = "Explore NairobiX solutions for digital marketing, websites, AI and automation, CRM and connected business systems.";
const path = "/solutions";

export const metadata = pageMetadata({ title, description, path });

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ name: title, description, path })} />
      <SiteHeader />
      <main id="main-content" className="text-white">
        <SolutionShowcase standalone />
      </main>
      <SiteFooter />
    </>
  );
}
