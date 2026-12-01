"use client";

import { useActionState } from "react";

import { type ContactField, type ContactFormState, sendContactMessage } from "@/app/actions/contact";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Arrow, GridGutter } from "@/components/site/ui";
import { CONTACT_GOALS } from "@/lib/content";

type CtaSectionProps = {
  /** Page-specific closing headline; the form itself is shared. */
  headline: string;
  /** Page-specific line under the headline. */
  sub?: string;
  /** Label of the message box. */
  messageLabel?: string;
  /** Adds the "What are you looking to achieve?" checkboxes. */
  showGoals?: boolean;
  id?: string;
};

const DEFAULT_SUB =
  "Whether you need tailored systems to run smoother, a web platform that drives sales, a sharper market position, or steady customer acquisition, let's start a practical conversation about what your company needs next.";

const FIELD_CLASSES =
  "w-full border-0 border-b border-ink/25 bg-transparent px-0 pb-3 pt-1 font-display text-lg text-ink placeholder:text-ink/35 transition-colors duration-300 focus:border-ink focus:outline-none focus:ring-0";

const LABEL_CLASSES = "font-mono text-xs uppercase text-ink/55";

const ERROR_CLASSES = "font-display text-sm text-[#b42318]";

const INITIAL_STATE: ContactFormState = { status: "idle" };

function Field({
  id,
  name,
  label,
  state,
  required,
  type = "text",
  inputMode,
  autoComplete,
  maxLength,
}: {
  id: string;
  name: ContactField;
  label: string;
  state: ContactFormState;
  required?: boolean;
  type?: string;
  inputMode?: "url";
  autoComplete?: string;
  maxLength: number;
}) {
  const error = state.errors?.[name];
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={LABEL_CLASSES}>
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        inputMode={inputMode}
        required={required}
        autoComplete={autoComplete}
        maxLength={maxLength}
        defaultValue={state.values?.[name]}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={FIELD_CLASSES}
      />
      {error && (
        <p id={`${id}-error`} className={ERROR_CLASSES}>
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Shared pre-footer contact block: a headline that changes per page,
 * one identical form that emails the team through sendContactMessage.
 */
export function CtaSection({
  headline,
  sub = DEFAULT_SUB,
  messageLabel = "What goal are you looking to achieve?",
  showGoals = false,
  id = "form",
}: CtaSectionProps) {
  const [state, formAction, pending] = useActionState(sendContactMessage, INITIAL_STATE);

  return (
    <section id={id} className="bg-paper">
      <div className="container-x studio-grid py-24 md:py-36">
        <GridGutter />

        <div>
          <TextReveal
            as="h2"
            text={headline}
            className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
          />
          <Reveal delay={0.15} className="mt-6">
            <p className="max-w-2xl text-lg leading-relaxed text-ink/65">{sub}</p>
          </Reveal>

          <Reveal delay={0.2} className="mt-16">
            {state.status === "success" ? (
              <div role="status" className="border-t border-ink/25 pt-8">
                <p className="font-hero text-[clamp(1.75rem,3vw,2.5rem)] leading-tight tracking-[-0.04em]">
                  Message sent.
                </p>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/65">
                  Thanks for reaching out. We&rsquo;ll reply by email soon.
                </p>
              </div>
            ) : (
              <form action={formAction} aria-label="Contact form" className="flex flex-col gap-10">
                {/* Honeypot: invisible to people, tempting to bots. */}
                <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor={`${id}-fax`}>Leave this empty</label>
                  <input id={`${id}-fax`} name="fax" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="grid gap-10 sm:grid-cols-2">
                  <Field id={`${id}-name`} name="name" label="Your name" state={state} required autoComplete="name" maxLength={120} />
                  <Field id={`${id}-email`} name="email" label="Your email" state={state} required type="email" autoComplete="email" maxLength={254} />
                  <Field id={`${id}-company`} name="company" label="Company name" state={state} autoComplete="organization" maxLength={160} />
                  <Field id={`${id}-phone`} name="phone" label="Phone number" state={state} required type="tel" autoComplete="tel" maxLength={40} />
                </div>

                {/* Text, not type="url": browsers would reject "duka.agency" without https://. */}
                <Field id={`${id}-website`} name="website" label="Website (optional)" state={state} inputMode="url" autoComplete="url" maxLength={300} />

                {showGoals && (
                  <fieldset className="flex flex-col gap-4">
                    <legend className={`${LABEL_CLASSES} mb-4`}>What are you looking to achieve?</legend>
                    <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {CONTACT_GOALS.map((goal, i) => (
                        <label
                          key={goal}
                          htmlFor={`${id}-goal-${i}`}
                          className="flex cursor-pointer items-start gap-3 font-display text-base leading-snug text-ink"
                        >
                          <input
                            id={`${id}-goal-${i}`}
                            type="checkbox"
                            name="goals"
                            value={goal}
                            defaultChecked={state.goals?.includes(goal)}
                            className="mt-1 h-4 w-4 shrink-0 accent-ink"
                          />
                          {goal}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}

                <div className="flex flex-col gap-2">
                  <label htmlFor={`${id}-message`} className={LABEL_CLASSES}>
                    {messageLabel}
                    <span className="text-accent"> *</span>
                  </label>
                  <textarea
                    id={`${id}-message`}
                    name="message"
                    rows={3}
                    required
                    maxLength={2700}
                    defaultValue={state.values?.message}
                    aria-invalid={state.errors?.message ? true : undefined}
                    aria-describedby={state.errors?.message ? `${id}-message-error` : undefined}
                    className={`${FIELD_CLASSES} resize-none`}
                  />
                  {state.errors?.message && (
                    <p id={`${id}-message-error`} className={ERROR_CLASSES}>
                      {state.errors.message}
                    </p>
                  )}
                </div>

                {state.message && (
                  <p role="alert" className={ERROR_CLASSES}>
                    {state.message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={pending}
                  className="group inline-flex items-center gap-2.5 self-start rounded-full bg-ink px-6 py-3.5 font-display text-sm uppercase tracking-wide text-canvas transition-colors duration-300 hover:bg-accent hover:text-ink disabled:cursor-wait disabled:opacity-60"
                >
                  {pending ? "Sending…" : "Send message"}
                  <Arrow className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
