import { notFound } from "next/navigation";

/** Routes every unmatched URL to the branded 404, inside the site header and footer. */
export default function CatchAll() {
  notFound();
}
