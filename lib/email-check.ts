import { Resolver } from "node:dns/promises";

import { disposableEmailBlocklistSet } from "disposable-email-domains-js";

const DISPOSABLE_DOMAINS = disposableEmailBlocklistSet();

const resolver = new Resolver({ timeout: 2_000, tries: 2 });

/** Covers subdomains too: "x.mailinator.com" is checked as "mailinator.com" as well. */
function isDisposable(domain: string) {
  const labels = domain.split(".");
  return labels.some((_, i) => DISPOSABLE_DOMAINS.has(labels.slice(i).join(".")));
}

/** False only when DNS confirms the domain can't receive mail. A failed lookup counts as true. */
async function canReceiveMail(domain: string) {
  try {
    const records = await resolver.resolveMx(domain);
    // A "null MX" (exchange "." or empty) is a domain declaring that it takes no mail.
    return records.some(({ exchange }) => exchange && exchange !== ".");
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    return code !== "ENOTFOUND" && code !== "ENODATA";
  }
}

/**
 * Returns what's wrong with an address, or null if it looks usable.
 * This can reject temporary and made-up domains, but it can't prove a mailbox
 * exists: only a confirmation email can do that.
 */
export async function findEmailProblem(email: string): Promise<string | null> {
  if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(email)) return "Please add a valid email address.";

  const domain = email.split("@")[1].toLowerCase();
  if (isDisposable(domain)) return "Please use your regular email address, not a temporary one.";
  if (!(await canReceiveMail(domain))) return "We couldn't find that email domain. Please check it for typos.";
  return null;
}
