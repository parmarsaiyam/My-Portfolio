/**
 * Five items, ordered as the reader's journey: who → what he built → where he
 * did it → who he is → how to reach him.
 *
 * Education used to sit here as a sixth. It was one degree and a chip list —
 * not a page's worth of anything — so it now lives as a block on About, and
 * `/education` redirects there.
 */
export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const

/** Drop the PDF at public/resume-saiyam-parmar.pdf to make this resolve. */
export const RESUME_URL = "/resume-saiyam-parmar.pdf"

export const SOCIALS = [
  {
    href: "https://linkedin.com/in/parmarsaiyam",
    label: "LinkedIn",
    icon: "ph ph-linkedin-logo",
    accent: "var(--blue)",
  },
  {
    href: "https://github.com/parmarsaiyam",
    label: "GitHub",
    icon: "ph ph-github-logo",
    accent: "var(--purple)",
  },
  {
    href: "mailto:parmarsaiyam.in@gmail.com",
    label: "Email",
    icon: "ph ph-envelope-simple",
    accent: "var(--green)",
  },
] as const

/**
 * Icon-tile fills. The values resolve per theme in globals.css: on the dark
 * ground the accents are deepened toward black so a white glyph reads, while
 * the light theme uses the accent straight (mixing toward black there produced
 * near-black tiles and, on buttons, dark-on-dark text).
 */
export const TILE = {
  blue: { background: "var(--tile-blue)", color: "var(--on-tile)" },
  purple: { background: "var(--tile-purple)", color: "var(--on-tile)" },
  orange: { background: "var(--tile-orange)", color: "var(--on-tile)" },
  rose: { background: "var(--tile-rose)", color: "var(--on-tile)" },
  green: { background: "var(--tile-green)", color: "var(--on-tile-green)" },
  amber: { background: "var(--tile-amber)", color: "var(--on-tile-amber)" },
  neutral: { background: "var(--tile-neutral)", color: "var(--on-tile-neutral)" },
} as const

export type TileName = keyof typeof TILE
