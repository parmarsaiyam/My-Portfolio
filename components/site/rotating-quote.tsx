"use client"

import { useEffect, useState } from "react"
import { QUOTES } from "./quotes"

/**
 * Cycles the closing quote so no two visits read the same line.
 *
 * The server renders `seed`, and the client jumps to a random index on mount,
 * which is why the initial index is not randomised here: picking at render
 * time would make the server and client markup disagree and React would throw
 * a hydration mismatch. From there it advances on a timer, pausing while the
 * pointer is over it so nobody loses a line mid-sentence.
 */

const ROTATE_MS = 9000

export function RotatingQuote({ seed }: { seed: number }) {
  const [index, setIndex] = useState(seed)
  const [fading, setFading] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    setIndex(Math.floor(Math.random() * QUOTES.length))
  }, [])

  useEffect(() => {
    if (paused) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const id = window.setInterval(() => {
      if (document.hidden) return
      // Fade out, swap at the midpoint, fade back in.
      setFading(true)
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % QUOTES.length)
        setFading(false)
      }, 400)
    }, ROTATE_MS)
    return () => window.clearInterval(id)
  }, [paused])

  const quote = QUOTES[index]

  return (
    <figure
      className="sp-outro-quote"
      data-fading={fading || undefined}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <i className="ph-fill ph-quotes" aria-hidden="true" />
      <blockquote>{quote.text}</blockquote>
      <figcaption>{quote.author}</figcaption>
    </figure>
  )
}
