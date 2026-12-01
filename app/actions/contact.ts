"use server";

import { getContact } from "@/lib/cms/api";
import { CONTACT_GOALS } from "@/lib/content";
import { findEmailProblem } from "@/lib/email-check";

export type ContactField = "name" | "email" | "company" | "phone" | "website" | "message";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  /** What the visitor typed, so a failed send never makes them retype it. */
  values?: Partial<Record<ContactField, string>>;
  /** Ticked "What are you looking to achieve?" boxes, kept for the same reason. */
  goals?: string[];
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
  // All fields together, ticked goals included, must fit Telegram's 4,096-character message limit.
  message: 2700,
};

/** Resend's shared sender works without a verified domain. Set CONTACT_FROM_EMAIL once duka.agency is verified. */
const DEFAULT_FROM = "Duka Website <onboarding@resend.dev>";

/** Allows international formats such as "+251 911 000 000", with 7 to 15 digits (the E.164 maximum). */
function isPhoneNumber(value: string) {
  const digits = value.replace(/\D/g, "").length;
  return /^\+?[\d\s().-]+$/.test(value) && digits >= 7 && digits <= 15;
}

const readField = (form: FormData, field: ContactField) =>
  String(form.get(field) ?? "").trim().slice(0, MAX_LENGTH[field]);

async function sendEmail(inbox: string, replyTo: string, subject: string, text: string) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set, so the email was not sent.");
    return false;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
        to: [inbox],
        reply_to: replyTo,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) console.error(`[contact] Resend rejected the email: ${response.status} ${await response.text()}`);
    return response.ok;
  } catch (error) {
    console.error("[contact] Could not reach Resend.", error);
    return false;
  }
}

async function sendTelegram(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error("[contact] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set, so Telegram was skipped.");
    return false;
  }

  try {
    // Plain text with no parse_mode, so visitors' symbols can't break the formatting.
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, link_preview_options: { is_disabled: true } }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) console.error(`[contact] Telegram rejected the message: ${response.status} ${await response.text()}`);
    return response.ok;
  } catch (error) {
    // Name only: the request URL contains the bot token, so never log the full error.
    console.error(`[contact] Could not reach Telegram: ${error instanceof Error ? error.name : "unknown error"}`);
    return false;
  }
}

/**
 * Sends a form message to Telegram and to the email address set in the CMS.
 * Either one arriving counts as delivered, so one outage can't lose a lead.
 */
export async function sendContactMessage(
  _previous: ContactFormState,
  form: FormData,
): Promise<ContactFormState> {
  // Hidden from people; bots that fill every field get a success and nothing is sent.
  if (form.get("fax")) return { status: "success" };

  const values = {
    name: readField(form, "name"),
    email: readField(form, "email"),
    company: readField(form, "company"),
    phone: readField(form, "phone"),
    website: readField(form, "website"),
    message: readField(form, "message"),
  };
  // Only the known options, so the field can't be used to pad the message.
  const ticked = new Set(form.getAll("goals").map(String));
  const goals = CONTACT_GOALS.filter((goal) => ticked.has(goal));

  const errors: ContactFormState["errors"] = {};
  if (!values.name) errors.name = "Please add your name.";
  const emailProblem = await findEmailProblem(values.email);
  if (emailProblem) errors.email = emailProblem;
  if (!isPhoneNumber(values.phone)) errors.phone = "Please add a valid phone number.";
  if (!values.message) errors.message = "Please tell us about your goals.";
  if (Object.keys(errors).length > 0) return { status: "error", values, goals, errors };

  const { email: inbox } = await getContact();

  const details = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    values.company && `Company: ${values.company}`,
    `Phone: ${values.phone}`,
    values.website && `Website: ${values.website}`,
    goals.length > 0 && `Looking to achieve: ${goals.join(", ")}`,
  ].filter(Boolean);
  const body = `${details.join("\n")}\n\n${values.message}`;
  const subject = `New website enquiry from ${values.name}`;

  const delivered = await Promise.all([
    sendTelegram(`${subject}\n\n${body}`),
    sendEmail(inbox, values.email, subject, body),
  ]);

  if (!delivered.includes(true)) {
    return {
      status: "error",
      values,
      goals,
      message: `We couldn't send your message. Please email us at ${inbox}.`,
    };
  }

  return { status: "success" };
}
