import { SubstrateMount } from "./substrate-mount"

/**
 * The ambient stack. Everything sits inside one fixed, clipped container so no
 * layer can contribute page overflow, and every animation is a transform only
 * — no animated blurs or background-position, which would repaint each frame.
 *
 * Four layers, back to front: the aurora sweep, the orbs, the Substrate canvas
 * field, and the grain. The orbs are the base state — server-rendered and
 * always present — and Substrate is a lazy enhancement layered over them, so
 * the ambient layer is complete from the first paint and only gets denser.
 */
export type OrbVariant =
  | "home"
  | "about"
  | "experience"
  | "projects"
  | "contact"

/**
 * Orb fills read from the `--glow-*` hues, never the `--blue`/`--purple`
 * accents. Those accents are picked for text contrast, which in light mode
 * makes them dark — building the ambient wash out of them turned the light
 * theme grey. The glow hues stay bright in both themes.
 */
const glow = (color: string, pct: number, stop: number) =>
  `radial-gradient(circle, color-mix(in srgb, var(--glow-${color}) ${pct}%, transparent) 0%, transparent ${stop}%)`

const VARIANTS: Record<OrbVariant, { className: string; background: string }[]> = {
  home: [
    { className: "sp-orb sp-orb-1", background: glow("blue", 18, 62) },
    { className: "sp-orb sp-orb-2", background: glow("purple", 15, 64) },
    { className: "sp-orb sp-orb-3", background: glow("green", 11, 66) },
  ],
  about: [
    { className: "sp-orb sp-orb-tl", background: glow("blue", 16, 62) },
    { className: "sp-orb sp-orb-br", background: glow("purple", 14, 64) },
  ],
  experience: [
    { className: "sp-orb sp-orb-tl", background: glow("blue", 16, 62) },
    { className: "sp-orb sp-orb-br", background: glow("green", 12, 64) },
  ],
  projects: [
    { className: "sp-orb sp-orb-tl", background: glow("blue", 16, 62) },
    { className: "sp-orb sp-orb-br", background: glow("orange", 12, 64) },
  ],
  contact: [
    { className: "sp-orb sp-orb-tl", background: glow("blue", 17, 62) },
    { className: "sp-orb sp-orb-br sp-orb-br-low", background: glow("rose", 12, 64) },
  ],
}

export function SiteBackground({ variant = "home" }: { variant?: OrbVariant }) {
  return (
    <div aria-hidden="true" className="sp-bg">
      <div className="sp-aurora" />
      <div className="sp-orbs">
        {VARIANTS[variant].map((orb, i) => (
          <div key={i} className={orb.className} style={{ background: orb.background }} />
        ))}
      </div>
      <SubstrateMount scene={variant} />
      <div className="sp-grain" />
    </div>
  )
}
