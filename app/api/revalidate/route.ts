/**
 * Sanity webhook target. On every Publish/Unpublish/Delete, Sanity POSTs the
 * document's `_type` here; we expire every cached query tagged with it so the
 * change shows on the very next page load.
 */
import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

type WebhookPayload = { _type?: string; slug?: string };

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return new Response("SANITY_REVALIDATE_SECRET is not set", { status: 500 });
  }

  try {
    const { isValidSignature, body } = await parseBody<WebhookPayload>(req, secret, true);
    if (!isValidSignature) {
      return new Response("Invalid signature", { status: 401 });
    }
    if (!body?._type) {
      return new Response("Missing _type in payload", { status: 400 });
    }

    // Expire immediately (not stale-while-revalidate): the next visitor gets fresh content.
    revalidateTag(body._type, { expire: 0 });

    return NextResponse.json({ revalidated: true, tag: body._type, now: Date.now() });
  } catch (error) {
    console.error("[revalidate] webhook failed", error);
    return new Response("Webhook error", { status: 500 });
  }
}
