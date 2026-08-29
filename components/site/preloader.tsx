"use client"

import { useEffect, useState } from "react"

/**
 * The cold-start curtain — shown once per session, and only when there is
 * genuinely something to wait for.
 *
 * Whether it appears at all is decided by the blocking script in the layout,
 * which sets `sp-cold` on the root element before the first paint; the CSS
 * keys the curtain off that class. Doing it there rather than here matters:
 * a decision made at hydration would drop a curtain over content the reader
 * can already see, which is worse than no curtain at all.
 *
 * This component only handles the dismissal — waiting on `document.fonts.ready`
 * and the window load event, with a floor so it cannot flash and a ceiling so
 * a hung asset can never trap the page behind it.
 */

const SESSION_KEY = "sp-loaded"
const MIN_MS = 500
const MAX_MS = 3500

function release() {
  const root = document.documentElement
  root.classList.remove("sp-loading")
  root.classList.remove("sp-cold")
}

export function Preloader() {
  const [done, setDone] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1")
    } catch {
      /* private mode — the curtain simply shows again next load */
    }

    const cold = document.documentElement.classList.contains("sp-cold")
    if (!cold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      release()
      setGone(true)
      return
    }

    const started = Date.now()
    let settled = false
    const finish = () => {
      if (settled) return
      settled = true
      window.setTimeout(() => setDone(true), Math.max(0, MIN_MS - (Date.now() - started)))
    }

    Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((r) => window.addEventListener("load", r, { once: true })),
    ]).then(finish)

    const ceiling = window.setTimeout(finish, MAX_MS)
    return () => window.clearTimeout(ceiling)
  }, [])

  // Entry animations are released as the curtain starts to lift, so the hero
  // is already moving by the time it clears.
  useEffect(() => {
    if (!done) return
    release()
    const t = window.setTimeout(() => setGone(true), 600)
    return () => window.clearTimeout(t)
  }, [done])

  if (gone) return null

  return (
    <div className="sp-preloader" data-done={done || undefined} aria-hidden="true">
      <div className="sp-preloader-mark">
        <span className="sp-preloader-ring" />
        <span className="sp-preloader-initials">SP</span>
      </div>
      <span className="sp-preloader-bar">
        <span />
      </span>
    </div>
  )
}
