import { CornerMarks } from "@/components/site/CornerMarks";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Providers } from "@/components/site/Providers";

/** Public website chrome. The CMS Studio at /studio lives outside this group. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <Header />
      <CornerMarks />
      <main className="flex-1">{children}</main>
      <Footer />
    </Providers>
  );
}
