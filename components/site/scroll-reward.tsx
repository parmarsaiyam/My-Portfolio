"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"

/** Radiating sparks, positioned once so every render is identical. */
const SPARKS = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2
  const dist = 90 + (i % 4) * 34
  const colors = ["var(--blue)", "var(--purple)", "var(--green)", "var(--amber)"]
  return {
    x: `${Math.cos(angle) * dist}px`,
    y: `${Math.sin(angle) * dist * 0.62}px`,
    color: colors[i % colors.length],
    delay: `${0.18 + (i % 5) * 0.05}s`,
  }
})

/**
 * A small payoff for readers who make it to the end of a page. Fires once,
 * on first intersection, and stays put afterwards.
 */
export function ScrollReward({
  title,
  body,
  children,
}: {
  title: string
  body: string
  children?: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // No IntersectionObserver (or reduced motion): just show it.
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setSeen(true)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.45 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className="sp-reward" data-seen={seen}>
      {SPARKS.map((s, i) => (
        <span
          key={i}
          className="sp-spark"
          style={
            {
              "--spark-x": s.x,
              "--spark-y": s.y,
              "--spark-c": s.color,
              "--spark-d": s.delay,
            } as React.CSSProperties
          }
        />
      ))}
      <div className="sp-reward-medal">
        <i className="ph-fill ph-medal" />
      </div>
      <h3>{title}</h3>
      <p>{body}</p>
      {children}
    </div>
  )
}
