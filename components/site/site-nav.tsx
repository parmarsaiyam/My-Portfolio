"use client"

import type React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { NAV_LINKS } from "./site-config"

/**
 * React 18 has no boolean `inert` prop, and the DOM attribute is a string —
 * passing `true` logs "Received `true` for a non-boolean attribute".
 */
const drawerInert = (open: boolean) =>
  (open ? {} : { inert: "" }) as unknown as React.HTMLAttributes<HTMLDivElement>

export function SiteNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const barRef = useRef<HTMLElement>(null)

  // Close on navigation.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Close on Escape, and on a click outside the bar.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    const onDown = (e: PointerEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("pointerdown", onDown)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("pointerdown", onDown)
    }
  }, [open])

  /**
   * Theme lives entirely on the `data-theme` attribute, which the layout's
   * blocking script sets before first paint. Reading it at click time rather
   * than mirroring it into React state removes the hydration flash where the
   * icon rendered dark-mode-first and then swapped.
   */
  const toggleTheme = () => {
    const root = document.documentElement
    const isLight = root.getAttribute("data-theme") === "light"
    if (isLight) root.removeAttribute("data-theme")
    else root.setAttribute("data-theme", "light")
    try {
      localStorage.setItem("sp-theme", isLight ? "dark" : "light")
    } catch {
      /* storage unavailable — theme still applies for this page view */
    }
  }

  // Separate instances per row; a tap on the current page's own link must also
  // close the drawer, which the pathname effect alone cannot do.
  const renderLinks = (onNavigate?: () => void) =>
    NAV_LINKS.map(({ href, label }) => (
      <Link
        key={href}
        href={href}
        className="sp-navlink"
        aria-current={pathname === href ? "page" : undefined}
        onClick={onNavigate}
      >
        {label}
      </Link>
    ))

  return (
    <header className="sp-navbar" ref={barRef}>
      <nav className="sp-nav" aria-label="Primary">
        <Link href="/" className="sp-brand">
          Saiyam <span>Parmar</span>
        </Link>

        <div className="sp-navlinks">
          {renderLinks()}
          <span className="sp-navsep" />
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Switch theme"
          className="sp-theme-btn"
        >
          <i className="ph-fill ph-sun sp-ico-dark" aria-hidden="true" />
          <i className="ph-fill ph-moon sp-ico-light" aria-hidden="true" />
        </button>

        <button
          type="button"
          className="sp-navtoggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="sp-drawer"
          onClick={() => setOpen((v) => !v)}
        >
          <i className={open ? "ph ph-x" : "ph ph-list"} aria-hidden="true" />
        </button>
      </nav>

      <div id="sp-drawer" className="sp-drawer" data-open={open} {...drawerInert(open)}>
        <div className="sp-drawer-inner">{renderLinks(() => setOpen(false))}</div>
      </div>
    </header>
  )
}
