"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"
import type { SubstrateScene } from "./substrate-field"

/**
 * The gate in front of the Substrate canvas.
 *
 * Three jobs. The first is the theme: **the field is dark-mode only.** Its
 * scenes are thin luminous strokes authored against a near-black ground, and
 * on white they were either invisible or read as smudges. Rather than carry a
 * second palette for a layer nobody could see, light mode gets the orbs and
 * aurora (which are off in dark) and the canvas is not mounted at all — so in
 * light mode the chunk is never even fetched. Toggling the theme mounts or
 * unmounts it, and unmounting cancels the loop through the field's own
 * cleanup.
 *
 * The other two are about the first paint:
 *
 * 1. **The canvas is never in the critical path.** It is a separate chunk
 *    (`ssr: false`, so it is not in the server payload either) requested only
 *    once the browser goes idle. The page ships and paints with the CSS orbs
 *    alone — which are server-rendered, so the landing is never blank while
 *    anything here is pending, and a visitor who leaves before idle never pays
 *    for the chunk at all.
 *
 * 2. **It declines on devices that shouldn't run it.** Data Saver is an
 *    explicit request not to spend bytes on decoration. Reported cores and
 *    memory catch the low-end Android case the network can't: on those the
 *    orbs alone are the whole ambient layer, exactly as they are today.
 *
 * Reduced motion is *not* a reason to skip loading — the field still composes,
 * it simply paints one static frame and never animates. That decision lives in
 * the field itself.
 */

const SubstrateField = dynamic(() => import("./substrate-field"), {
  ssr: false,
  loading: () => null,
})

type NetworkInfo = { saveData?: boolean }

/** Declines on Data Saver, ≤2 cores, or ≤2GB of reported memory. */
function shouldRender() {
  const nav = navigator as Navigator & {
    connection?: NetworkInfo
    deviceMemory?: number
  }
  if (nav.connection?.saveData) return false
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2) return false
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) return false
  return true
}

/** Dark is the default, so the attribute is absent unless light is chosen. */
const isDark = () => document.documentElement.getAttribute("data-theme") !== "light"

export function SubstrateMount({ scene }: { scene: SubstrateScene }) {
  const [armed, setArmed] = useState(false)
  // Starts false on every render so the server and client agree; the effect
  // below settles it before the field could be armed anyway.
  const [dark, setDark] = useState(false)

  useEffect(() => {
    setDark(isDark())
    const observer = new MutationObserver(() => setDark(isDark()))
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!shouldRender()) return

    const idle = window.requestIdleCallback
    if (!idle) {
      // Safari has no requestIdleCallback. A timeout past the point the main
      // thread has settled is the closest equivalent that does not risk
      // landing inside the first paint.
      const t = window.setTimeout(() => setArmed(true), 1200)
      return () => window.clearTimeout(t)
    }

    // The timeout is the backstop: on a page that never goes idle the field
    // still arrives, just late.
    const handle = idle(() => setArmed(true), { timeout: 2500 })
    return () => window.cancelIdleCallback?.(handle)
  }, [])

  if (!armed || !dark) return null
  return <SubstrateField scene={scene} />
}
