"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"

type RevealKind = "up" | "left" | "right" | "scale" | "blur"

/**
 * Reveals its child the first time it scrolls into view, then stops watching.
 *
 * The hidden state is server-rendered rather than applied on mount, so nothing
 * paints in and then blinks out. Two failsafes keep that from stranding
 * content: `.sp-nojs` (set by a blocking script when JS is off) un-arms every
 * reveal in CSS, and a timer here forces the visible state if the observer
 * never reports at all — which is what happens when an element sits inside a
 * container that turns out never to scroll.
 */
export function Reveal({
  children,
  as: Tag = "div",
  kind = "up",
  delay = 0,
  className,
  style,
  ...rest
}: {
  children: React.ReactNode
  as?: React.ElementType
  kind?: RevealKind
  /** Seconds of stagger before this element animates. */
  delay?: number
  className?: string
  style?: React.CSSProperties
} & Omit<React.HTMLAttributes<HTMLElement>, "style">) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true)
      return
    }

    // An observer reports on every element it watches during the first frame,
    // off-screen ones included. That first callback is the proof it is working,
    // and is what the failsafe below waits for — a timer that fired regardless
    // would reveal the entire page two seconds after load, scrolled to or not.
    let reported = false

    const observer = new IntersectionObserver(
      ([entry]) => {
        reported = true
        if (!entry.isIntersecting) return
        setVisible(true)
        observer.disconnect()
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    )
    observer.observe(node)

    const failsafe = window.setTimeout(() => {
      if (!reported) setVisible(true)
    }, 2000)

    return () => {
      observer.disconnect()
      window.clearTimeout(failsafe)
    }
  }, [])

  return (
    <Tag
      ref={ref}
      data-reveal={kind}
      data-reveal-armed=""
      data-visible={visible || undefined}
      className={className}
      style={delay ? ({ ...style, "--reveal-delay": `${delay}s` } as React.CSSProperties) : style}
      {...rest}
    >
      {children}
    </Tag>
  )
}
