import type { Metadata } from "next";

import { PillLink } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist. Find your way back to Duka's solutions and work.",
};

export default function NotFound() {
  return (
    <section className="container-x pb-24 pt-40 md:pb-36 md:pt-52">
      <p className="font-mono text-sm text-ink/55">(404)</p>
      <h1 className="mt-6 max-w-3xl text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.1]">
        We couldn&rsquo;t find that page.
      </h1>
      <div className="mt-10 flex flex-wrap gap-3">
        <PillLink href="/" tone="dark">
          Home
        </PillLink>
        <PillLink href="/services" tone="dark">
          Our solutions
        </PillLink>
        <PillLink href="/work" tone="dark">
          Our work
        </PillLink>
      </div>
    </section>
  );
}
