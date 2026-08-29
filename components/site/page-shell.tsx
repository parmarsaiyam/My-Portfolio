import type React from "react"
import { SiteBackground, type OrbVariant } from "./site-background"
import { SiteNav } from "./site-nav"
import { SiteFooter } from "./site-footer"
import { PageTransition } from "./page-transition"
import { MotionFX } from "./motion-fx"
import { Preloader } from "./preloader"

export function PageShell({
  children,
  variant = "home",
  fill = false,
  adminLink = false,
}: {
  children: React.ReactNode
  variant?: OrbVariant
  /** Pushes the footer to the viewport bottom on pages shorter than one screen. */
  fill?: boolean
  /** Renders the CMS entrance in the footer. Contact page only. */
  adminLink?: boolean
}) {
  return (
    <div className={fill ? "sp-shell sp-shell-fill" : "sp-shell"}>
      <Preloader />
      <SiteBackground variant={variant} />
      <MotionFX />
      <div className="sp-content">
        <SiteNav />
        <PageTransition>{children}</PageTransition>
        <SiteFooter showAdmin={adminLink} />
      </div>
    </div>
  )
}
