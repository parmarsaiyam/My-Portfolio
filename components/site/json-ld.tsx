/**
 * Renders a JSON-LD graph.
 *
 * `JSON.stringify` is the whole escaping story: the only character that can
 * break out of a script element here is `<`, which cannot appear in the output
 * of a stringified object that contains none. The replace below covers the
 * case where a string value legitimately holds one.
 */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}
