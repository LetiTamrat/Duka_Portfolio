"use client";

import type { FormEvent } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { STAGGER } from "@/lib/motion";

type CtaSectionProps = {
  /** Page-specific closing headline; the form itself is shared. */
  headline: string;
  id?: string;
};

const FIELD_CLASSES =
  "w-full border border-ink/30 bg-white/40 px-4 py-3 text-base text-ink placeholder:text-ink/45 transition-colors duration-300 focus:border-ink focus:outline-none";

const LABEL_CLASSES = "text-xs uppercase tracking-[0.18em] text-ink/60";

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
        {required && <span className="text-accent">*</span>}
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
 * Shared pre-footer contact block: one big headline that changes per page,
 * one identical form. Visual only for now — submission wiring comes later.
 */
export function CtaSection({ headline, id = "form" }: CtaSectionProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section id={id} className="border-t border-ink/15">
      <div className="container-x grid gap-16 py-24 md:grid-cols-2 md:gap-12 md:py-36">
        <div>
          <TextReveal
            as="h2"
            text={headline}
            stagger={STAGGER.tight}
            className="max-w-xl text-[clamp(2.25rem,4.5vw,3.75rem)]"
          />
          <Reveal delay={0.15} className="mt-8">
            <p className="max-w-md text-lg leading-relaxed text-ink/70">
              Interested in working with us? Ready to start a project? If
              you&rsquo;re excited, we&rsquo;re excited. Drop us a line to
              start a conversation.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <form
            onSubmit={handleSubmit}
            aria-label="Contact form"
            className="flex flex-col gap-9"
          >
            <div className="grid gap-9 sm:grid-cols-2">
              <Field
                id={`${id}-name`}
                label="Your Name"
                required
                autoComplete="name"
              />
              <Field
                id={`${id}-email`}
                label="Your Email"
                required
                type="email"
                autoComplete="email"
              />
              <Field
                id={`${id}-company`}
                label="Company Name"
                autoComplete="organization"
              />
              <Field
                id={`${id}-phone`}
                label="Phone Number"
                type="tel"
                autoComplete="tel"
              />
            </div>

            <Field id={`${id}-website`} label="Website" type="url" />

            <div className="flex flex-col gap-2">
              <label htmlFor={`${id}-message`} className={LABEL_CLASSES}>
                Message<span className="text-accent">*</span>
              </label>
              <textarea
                id={`${id}-message`}
                name="message"
                rows={4}
                required
                className={`${FIELD_CLASSES} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="self-start border border-ink bg-ink px-8 py-4 text-sm text-canvas transition-[background-color,border-color,color] duration-500 ease-out-expo hover:border-accent hover:bg-accent hover:text-ink"
            >
              Send message.
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
