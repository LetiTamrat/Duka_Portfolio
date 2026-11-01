"use client";

import type { FormEvent } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Arrow, SectionLabel } from "@/components/site/ui";

type CtaSectionProps = {
  /** Page-specific closing headline; the form itself is shared. */
  headline: string;
  id?: string;
};

const FIELD_CLASSES =
  "w-full border-0 border-b border-ink/25 bg-transparent px-0 pb-3 pt-1 font-display text-lg text-ink placeholder:text-ink/35 transition-colors duration-300 focus:border-ink focus:outline-none focus:ring-0";

const LABEL_CLASSES = "font-mono text-xs uppercase text-ink/55";

function Field({
  id,
  label,
  required,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={LABEL_CLASSES}>
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className={FIELD_CLASSES}
      />
    </div>
  );
}

/**
 * Shared pre-footer contact block: a headline that changes per page,
 * one identical form. Visual only for now — submission wiring comes later.
 */
export function CtaSection({ headline, id = "form" }: CtaSectionProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section id={id} className="bg-paper">
      <div className="container-x studio-grid py-24 md:py-36">
        <SectionLabel>Start a project</SectionLabel>

        <div>
          <TextReveal
            as="h2"
            text={headline}
            className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
          />
          <Reveal delay={0.15} className="mt-6">
            <p className="max-w-2xl text-lg leading-relaxed text-ink/65">
              Interested in working with us? Ready to start a project? If
              you&rsquo;re excited, we&rsquo;re excited. Drop us a line to
              start a conversation.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-16">
            <form onSubmit={handleSubmit} aria-label="Contact form" className="flex flex-col gap-10">
              <div className="grid gap-10 sm:grid-cols-2">
                <Field id={`${id}-name`} label="Your name" required autoComplete="name" />
                <Field id={`${id}-email`} label="Your email" required type="email" autoComplete="email" />
                <Field id={`${id}-company`} label="Company name" autoComplete="organization" />
                <Field id={`${id}-phone`} label="Phone number" type="tel" autoComplete="tel" />
              </div>

              <Field id={`${id}-website`} label="Website" type="url" />

              <div className="flex flex-col gap-2">
                <label htmlFor={`${id}-message`} className={LABEL_CLASSES}>
                  Message<span className="text-accent"> *</span>
                </label>
                <textarea
                  id={`${id}-message`}
                  name="message"
                  rows={3}
                  required
                  className={`${FIELD_CLASSES} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="group inline-flex items-center gap-2.5 self-start rounded-full bg-ink px-6 py-3.5 font-display text-sm uppercase tracking-wide text-canvas transition-colors duration-300 hover:bg-accent hover:text-ink"
              >
                Send message
                <Arrow className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
