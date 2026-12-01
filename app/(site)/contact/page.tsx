import type { Metadata } from "next";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";
import { JsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { ArrowUpRight, GridGutter } from "@/components/site/ui";
import { getContact, telHref } from "@/lib/cms/api";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const PAGE = {
  title: "Contact Duka | Let's Achieve Your Business Goals",
  description:
    "Ready to streamline operations with custom systems, launch a web platform, sharpen how your company competes, or accelerate customer acquisition? Talk directly with the team that does the work.",
  path: "/contact",
};

export const metadata: Metadata = pageMetadata({ ...PAGE, absoluteTitle: true });

/** CMS text split into paragraphs on blank lines. */
const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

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
        lines={[
          { text: "Every business", mark: "*" },
          { text: "breakthrough starts with", mark: "#" },
          { text: "the right conversation.", mark: "™" },
        ]}
        sub="Let's talk about your goals and how smarter digital systems, sharper market positioning, and steady customer growth can help you reach them faster."
        cta={{ label: "Start the Conversation", href: "#form" }}
      />

      {/* ── Intro ────────────────────────────────────────────── */}
      <section className="container-x studio-grid py-24 md:py-36">
        <GridGutter />
        <div>
          <TextReveal
            as="h2"
            text={contact.introHeading}
            stagger={0.03}
            className="max-w-3xl text-[clamp(1.75rem,3vw,2.5rem)]"
          />
          <Reveal delay={0.15} className="mt-8 flex max-w-2xl flex-col gap-5 text-lg leading-relaxed text-ink/65">
            {paragraphs(contact.introSub).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── Contact details ──────────────────────────────────── */}
      <section className="container-x studio-grid pb-24 md:pb-36">
        <div>
          <Reveal delay={0.1}>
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

      <CtaSection
        headline="Share your goals with us."
        sub="Fill out the details below and our team will respond promptly to schedule a discovery conversation."
        messageLabel="Tell us about your business goals and timeline"
        showGoals
      />
    </>
  );
}
