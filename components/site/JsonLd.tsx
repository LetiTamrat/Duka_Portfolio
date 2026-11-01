/**
 * Server-rendered JSON-LD. CMS text flows into this, so "<" is escaped to
 * keep a stray "</script>" from breaking out of the tag.
 */
export function JsonLd({ graph }: { graph: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}
