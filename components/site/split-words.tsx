import type React from "react"

/**
 * Splits a line into words that rise into place one after another.
 *
 * Pure CSS — each word carries its own `animation-delay`, so this renders on
 * the server with no hydration cost and no first-paint gap. The whole string
 * stays in an `aria-label` and the pieces are hidden from assistive tech,
 * because a screen reader walking twelve separate spans reads the headline as
 * twelve fragments.
 */
export function SplitWords({
  text,
  start = 0,
  step = 0.055,
  className,
  style,
}: {
  text: string
  /** Seconds before the first word moves. */
  start?: number
  /** Seconds between consecutive words. */
  step?: number
  className?: string
  style?: React.CSSProperties
}) {
  const words = text.split(" ")

  return (
    <span className={className} style={style} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden="true">
          <span
            className="sp-word"
            style={{ "--d": `${(start + i * step).toFixed(3)}s` } as React.CSSProperties}
          >
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  )
}
