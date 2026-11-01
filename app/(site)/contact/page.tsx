import type { Metadata } from "next";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";
import { JsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { ArrowUpRight, SectionLabel } from "@/components/site/ui";
import { getContact, telHref } from "@/lib/cms/api";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const PAGE = {
  title: "Contact Us About a Branding or Website Project",
  description:
    "Every project starts with a conversation. Call, message, or email Duka to talk about your brand, website, or content, and reach the people doing the work.",
  path: "/contact",
};

export const metadata: Metadata = pageMetadata(PAGE);

const ROW = "grid gap-3 border-b border-ink py-7 md:grid-cols-[10rem_1fr] md:gap-8 md:py-9";
const ROW_LABEL = "font-mono text-xs uppercase text-ink/55 md:pt-3";
const BIG_LINK =
  "font-hero text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight tracking-[-0.04em] transition-colors duration-300 hover:text-accent";

export default async function ContactPage() {
  const contact = await getContact();

  return (
    <>
      <JsonLd
        graph={[
          webPageSchema("ContactPage", { name: PAGE.title, description: PAGE.description, path: PAGE.path }),
          breadcrumbSchema([{ name: "Contact", path: PAGE.path }]),
        ]}
      />
      <PageHero
        variant="contact"
        eyebrow="Contact Duka"
        lines={[
          { text: "Every project starts", mark: "*" },
          { text: "with a conversation.", mark: "#" },
          { text: "This is where you start it.", mark: "™" },
        ]}
        cta={{ label: "Let's talk", href: "#form" }}
      />

      {/* ── Intro ────────────────────────────────────────────── */}
      <section className="container-x studio-grid py-24 md:py-36">
        <SectionLabel>Say hello</SectionLabel>
        <div>
          <TextReveal
            as="h2"
            text={contact.introHeading}
            stagger={0.03}
            className="max-w-3xl text-[clamp(1.75rem,3vw,2.5rem)]"
          />
          <Reveal delay={0.15} className="mt-8">
            <p className="text-lg text-ink/65">{contact.introSub}</p>
          </Reveal>
        </div>
      </section>

      {/* ── Contact details ──────────────────────────────────── */}
      <section className="container-x studio-grid pb-24 md:pb-36">
        <div>
          <SectionLabel>Direct access</SectionLabel>
          <Reveal delay={0.1} className="mt-6">
            <p className="max-w-[16rem] text-[15px] leading-relaxed text-ink/60">{contact.directBody}</p>
          </Reveal>
        </div>

        <div>
          <TextReveal
            as="h2"
            text={contact.directHeading}
            className="mb-12 text-[clamp(2rem,3.4vw,2.75rem)]"
          />
          <Reveal delay={0.1}>
            <ul className="border-t border-ink">
              {contact.phones.length > 0 && (
                <li className={ROW}>
                  <p className={ROW_LABEL}>Phone</p>
                  <div className="flex flex-col gap-1">
                    {contact.phones.map((phone) => (
                      <a key={phone} href={telHref(phone)} className={BIG_LINK}>
                        {phone}
                      </a>
                    ))}
                  </div>
                </li>
              )}
              <li className={ROW}>
                <p className={ROW_LABEL}>Email</p>
                <a href={`mailto:${contact.email}`} className={`${BIG_LINK} break-all`}>
                  {contact.email}
                </a>
              </li>
              {contact.socials.length > 0 && (
                <li className={ROW}>
                  <p className={ROW_LABEL}>Social</p>
                  <div className="flex flex-wrap gap-x-10 gap-y-2">
                    {contact.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${BIG_LINK} inline-flex items-center gap-2`}
                      >
                        {social.label}
                        <ArrowUpRight className="text-[0.6em]" />
                      </a>
                    ))}
                  </div>
                </li>
              )}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaSection headline="Send us a message." />
    </>
  );
}
