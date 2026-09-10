"use client"

import { useEffect, useState } from "react"

/**
 * The hero's phrase marks, from the Substrate design.
 *
 * Six working phrases set in the negative space around the hero — three down
 * each side — with a highlight that advances one step every 2.6s. They started
 * life as a single strip across the bottom of the page; standing them up in the
 * margins is what the reference calls for, and it also puts them where the eye
 * already is rather than at the end of a scroll.
 *
 * Each phrase stacks one word per line, split on the `·` it is authored with,
 * so the data stays a single readable string and the layout does the breaking.
 *
 * The band is decoration: `aria-hidden`, and the container takes no pointer
 * events so it can never sit between a reader and the hero's buttons. Only the
 * labels themselves opt back in, for the hover.
 *
 * Placement is a CSS decision — the labels are absolutely positioned in the
 * hero's margins and hidden outright when those margins are too narrow to hold
 * them. The one media query here shortens the highlight's cycle to match, so it
 * never spends a step on a label nobody can see.
 */

const PHRASES = [
  "Ideas · Tested · Shipped",
  "Better Systems · Brighter Outcomes",
  "Tech · Product · People · Impact",
  "Analyse · Automate · Improve · Repeat",
  "Build · Test · Deploy",
  "Measure · Iterate · Own",
]

const STEP_MS = 2600

/** Must match the CSS: below this only the four corner labels are shown. */
const NO_MID = "(max-width: 1599px)"

export function PhraseBand() {
  const [lit, setLit] = useState(0)
  const [count, setCount] = useState(PHRASES.length)

  useEffect(() => {
    const query = window.matchMedia(NO_MID)
    const sync = () => {
      // The two mid-height labels are the pair that goes first, and they are
      // the last two indices, so the cycle simply gets shorter.
      const n = query.matches ? 4 : PHRASES.length
      setCount(n)
      setLit((i) => (i < n ? i : 0))
    }
    sync()
    query.addEventListener("change", sync)
    return () => query.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    // Reduced motion keeps the first phrase lit and never advances — the marks
    // still read as marks, they just stop being a timer.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const id = window.setInterval(() => {
      // A backgrounded tab should not be stepping a highlight nobody can see.
      if (document.hidden) return
      setLit((i) => (i + 1) % count)
    }, STEP_MS)
    return () => window.clearInterval(id)
  }, [count])

  return (
    <div className="sp-band" aria-hidden="true">
      {PHRASES.map((phrase, i) => (
        <span
          key={phrase}
          className={`sp-band-item sp-band-${i}`}
          data-lit={i === lit || undefined}
        >
          {phrase.split("·").map((word) => (
            <span key={word} className="sp-band-word">
              {word.trim()}
            </span>
          ))}
        </span>
      ))}
    </div>
  )
}
