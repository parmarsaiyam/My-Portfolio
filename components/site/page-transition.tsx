"use client"

import type React from "react"
import { usePathname } from "next/navigation"

/**
 * Keying on the pathname remounts the subtree on every navigation, so the
 * enter animation replays each time rather than only on first load.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <div key={pathname} className="sp-enter">
      {children}
    </div>
  )
}
