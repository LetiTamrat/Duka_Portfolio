"use server";

import { getContact } from "@/lib/cms/api";

export type ContactField = "name" | "email" | "company" | "phone" | "website" | "message";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  /** What the visitor typed, so a failed send never makes them retype it. */
  values?: Partial<Record<ContactField, string>>;
  errors?: Partial<Record<ContactField, string>>;
  /** Shown above the submit button when the send itself fails. */
  message?: string;
};

const MAX_LENGTH: Record<ContactField, number> = {
  name: 120,
  email: 254,
  company: 160,
  phone: 40,
  website: 300,
  message: 5000,
};

/** Resend's shared sender works without a verified domain. Set CONTACT_FROM_EMAIL once duka.agency is verified. */
const DEFAULT_FROM = "Duka Website <onboarding@resend.dev>";

const readField = (form: FormData, field: ContactField) =>
  String(form.get(field) ?? "").trim().slice(0, MAX_LENGTH[field]);

/** Sends a message from the shared contact form to the address set in the CMS. */
export async function sendContactMessage(
  _previous: ContactFormState,
  form: FormData,
): Promise<ContactFormState> {
  // Hidden from people; bots that fill every field get a success and no email.
  if (form.get("fax")) return { status: "success" };

  const values = {
    name: readField(form, "name"),
    email: readField(form, "email"),
    company: readField(form, "company"),
    phone: readField(form, "phone"),
    website: readField(form, "website"),
    message: readField(form, "message"),
  };

  const errors: ContactFormState["errors"] = {};
  if (!values.name) errors.name = "Please add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please add a valid email address.";
  if (!values.message) errors.message = "Please tell us about your project.";
  if (Object.keys(errors).length > 0) return { status: "error", values, errors };

  const { email: inbox } = await getContact();
  const failure: ContactFormState = {
    status: "error",
    values,
    message: `We couldn't send your message. Please email us at ${inbox}.`,
  };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set, so the message was not sent.");
    return failure;
  }

  const details = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    values.company && `Company: ${values.company}`,
    values.phone && `Phone: ${values.phone}`,
    values.website && `Website: ${values.website}`,
  ].filter(Boolean);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
        to: [inbox],
        reply_to: values.email,
        subject: `New website enquiry from ${values.name}`,
        text: `${details.join("\n")}\n\n${values.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error(`[contact] Resend rejected the message: ${response.status} ${await response.text()}`);
      return failure;
    }
  } catch (error) {
    console.error("[contact] Could not reach Resend.", error);
    return failure;
  }

  return { status: "success" };
}
