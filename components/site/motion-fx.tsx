"use client"

import { useEffect, useState } from "react"

/**
 * The page-level motion layer: a scroll progress rail, a pointer-tracked
 * spotlight on every `.sp-spot` surface, and magnetic pull on any
 * `.sp-magnetic` element.
 *
 * All three are delegated from a single set of window listeners rather than
 * one per element, so a page with forty cards still costs two listeners. Every
 * effect writes a CSS custom property and lets CSS do the painting — no
 * per-frame style thrash beyond the variable itself.
 */
export function MotionFX() {
  const [progress, setProgress] = useState(0)

  // --- Scroll progress ------------------------------------------------------
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight
        setProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0)
      })
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  // --- Spotlight + magnetic -------------------------------------------------
  useEffect(() => {
    // Both effects are pointer affordances; neither means anything on touch,
    // and the magnetic one actively fights a tap.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let frame = 0
    let pending: PointerEvent | null = null

    const apply = (e: PointerEvent) => {
      const target = e.target as Element | null
      if (!target || typeof target.closest !== "function") return

      const spot = target.closest<HTMLElement>(".sp-spot")
      if (spot) {
        const r = spot.getBoundingClientRect()
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`)
        spot.style.setProperty("--my", `${e.clientY - r.top}px`)
      }

      // Magnetic pull reaches well past the element's own box, so the portrait
      // starts leaning toward the cursor before you arrive at it. The offset
      // eases off as the cursor nears the centre, so it settles rather than
      // snapping, and is capped so it can never drift out of its layout slot.
      const magnets = document.querySelectorAll<HTMLElement>(".sp-magnetic")
      magnets.forEach((el) => {
        const r = el.getBoundingClientRect()
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        const dx = e.clientX - cx
        const dy = e.clientY - cy
        const distance = Math.hypot(dx, dy)
        const radius = Math.max(r.width, r.height) * 1.6

        if (distance < radius) {
          const falloff = 1 - distance / radius
          const cap = r.width * 0.16
          const tx = Math.max(-cap, Math.min(cap, dx * 0.32 * falloff))
          const ty = Math.max(-cap, Math.min(cap, dy * 0.32 * falloff))
          el.style.setProperty("--tx", `${tx.toFixed(2)}px`)
          el.style.setProperty("--ty", `${ty.toFixed(2)}px`)
          el.dataset.pulling = "true"
        } else if (el.dataset.pulling) {
          el.style.removeProperty("--tx")
          el.style.removeProperty("--ty")
          delete el.dataset.pulling
        }
      })
    }

    const onMove = (e: PointerEvent) => {
      pending = e
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        if (pending) apply(pending)
      })
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onMove)
    }
  }, [])

  return (
    <div
      className="sp-progress"
      aria-hidden="true"
      style={{ "--progress": progress } as React.CSSProperties}
    />
  )
}
