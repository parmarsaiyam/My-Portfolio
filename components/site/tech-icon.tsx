import { BRAND_ICONS, type BrandName } from "./brand-icons"

/**
 * Renders an official brand mark where one exists, falling back to a neutral
 * Phosphor glyph. Decorative: the tile's visible label carries the name, so the
 * mark is hidden from assistive tech rather than duplicating it.
 */
export function TechIcon({ brand, phosphor }: { brand?: BrandName; phosphor?: string }) {
  if (brand) {
    const icon = BRAND_ICONS[brand]
    return (
      <svg
        className="sp-brandmark"
        viewBox={icon.viewBox}
        aria-hidden="true"
        focusable="false"
      >
        <path d={icon.path} fill="currentColor" />
      </svg>
    )
  }
  return <i className={phosphor} aria-hidden="true" />
}
