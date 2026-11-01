import { CornerMarks } from "@/components/site/CornerMarks";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { JsonLd } from "@/components/site/JsonLd";
import { Providers } from "@/components/site/Providers";
import { getContact } from "@/lib/cms/api";
import { siteSchema } from "@/lib/seo";

/**
 * Entrance animations render content at opacity 0 until JavaScript runs.
 * Without JavaScript, nothing would ever reveal it, so show it straight away.
 */
const NO_JS_REVEAL = `<style>[style*="opacity:0"]{opacity:1!important;transform:none!important}</style>`;

/** Public website chrome. The CMS Studio at /studio lives outside this group. */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const contact = await getContact();

  return (
    <Providers>
      <JsonLd graph={siteSchema(contact)} />
      <noscript dangerouslySetInnerHTML={{ __html: NO_JS_REVEAL }} />
      <Header />
      <CornerMarks />
      <main className="flex-1">{children}</main>
      <Footer />
    </Providers>
  );
}
