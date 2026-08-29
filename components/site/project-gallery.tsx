"use client"

import type React from "react"
import { useCallback, useEffect, useRef, useState } from "react"
import { ImageSlot } from "./image-slot"

/** `src` is optional: an unfilled CMS slot still renders as a slide. */
export type GalleryImage = { src?: string; alt: string; placeholder: string }

/**
 * A scroll-snap gallery for projects that need more than one shot. Native
 * horizontal scrolling does the work — swipe on touch, trackpad on desktop —
 * with arrows and dots layered on for pointer users. Each slide falls back to
 * the standard `ImageSlot` placeholder if its file is missing, so an unfilled
 * gallery degrades exactly like a single unfilled shot.
 */
export function ProjectGallery({
  images,
  label,
  autoPlayMs,
  fit,
}: {
  images: GalleryImage[]
  label: string
  /** Advance every N ms. Omit for a manual-only gallery. */
  autoPlayMs?: number
  fit?: "cover" | "contain"
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  // Derive the active slide from real scroll position, so a swipe, a trackpad
  // fling and an arrow press all agree on which dot is lit.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const i = Math.round(track.scrollLeft / track.clientWidth)
        setIndex(Math.max(0, Math.min(images.length - 1, i)))
      })
    }
    track.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener("scroll", onScroll)
    }
  }, [images.length])

  const goTo = useCallback((i: number) => {
    const track = trackRef.current
    if (!track) return
    const clamped = Math.max(0, Math.min(images.length - 1, i))
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    track.scrollTo({ left: clamped * track.clientWidth, behavior: reduced ? "auto" : "smooth" })
  }, [images.length])

  /**
   * Autoplay stops the moment the reader takes over — hover, focus, or a tab
   * in the background. It also never runs under reduced-motion, where an
   * unrequested slide change is exactly the thing being opted out of.
   */
  useEffect(() => {
    if (!autoPlayMs || paused || images.length < 2) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const id = window.setInterval(() => {
      if (document.hidden) return
      setIndex((i) => {
        const next = (i + 1) % images.length
        const track = trackRef.current
        if (track) track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" })
        return next
      })
    }, autoPlayMs)
    return () => window.clearInterval(id)
  }, [autoPlayMs, paused, images.length])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      goTo(index + 1)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      goTo(index - 1)
    }
  }

  return (
    <div
      className="sp-gallery"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="sp-gallery-track" ref={trackRef} tabIndex={0}>
        {images.map((img, i) => (
          <div
            key={i}
            className="sp-gallery-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${images.length}`}
          >
            <ImageSlot src={img.src} alt={img.alt} placeholder={img.placeholder} fit={fit} />
          </div>
        ))}
      </div>

      <button
        type="button"
        className="sp-gallery-btn sp-gallery-prev"
        aria-label="Previous image"
        disabled={index === 0}
        onClick={() => goTo(index - 1)}
      >
        <i className="ph ph-caret-left" aria-hidden="true" />
      </button>

      <button
        type="button"
        className="sp-gallery-btn sp-gallery-next"
        aria-label="Next image"
        disabled={index === images.length - 1}
        onClick={() => goTo(index + 1)}
      >
        <i className="ph ph-caret-right" aria-hidden="true" />
      </button>

      <div className="sp-gallery-dots">
        {images.map((_img, i) => (
          <button
            key={i}
            type="button"
            className="sp-gallery-dot"
            data-active={i === index}
            aria-label={`Go to image ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  )
}
