/** Serialises JSON-LD for an inline script tag; escapes `<` so data can never close the tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
