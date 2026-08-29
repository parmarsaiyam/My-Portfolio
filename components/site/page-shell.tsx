import type React from "react"
import { SiteBackground, type OrbVariant } from "./site-background"
import { SiteNav } from "./site-nav"
import { SiteFooter } from "./site-footer"
import { PageTransition } from "./page-transition"

export function PageShell({
  children,
  variant = "home",
  fill = false,
}: {
  children: React.ReactNode
  variant?: OrbVariant
  /** Pushes the footer to the viewport bottom on pages shorter than one screen. */
  fill?: boolean
}) {
  return (
    <div className={fill ? "sp-shell sp-shell-fill" : "sp-shell"}>
      <SiteBackground variant={variant} />
      <div className="sp-content">
        <SiteNav />
        <PageTransition>{children}</PageTransition>
        <SiteFooter />
      </div>
    </div>
  )
}
