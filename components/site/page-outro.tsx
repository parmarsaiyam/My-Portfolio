import Link from "next/link"
import { NAV_LINKS } from "./site-config"
import { RotatingQuote } from "./rotating-quote"
import { seedIndex } from "./quotes"

/**
 * Closes every page with a line worth reading and a way onward.
 *
 * Replaces the medal-and-confetti panel that used to sit here. That was a
 * reward for scrolling, which is not something a reader actually wants; what
 * they want at the bottom of a page is somewhere to go next. The links come
 * from the nav config, so a new page cannot be left out of one of these by
 * hand.
 */
export function PageOutro({
  /** Current route, so the page does not link to itself. */
  current,
}: {
  current: string
}) {
  const onward = NAV_LINKS.filter((l) => l.href !== current)

  return (
    <section className="sp-outro">
      <RotatingQuote seed={seedIndex(current)} />

      <nav className="sp-outro-nav" aria-label="Continue reading">
        {onward.map(({ href, label }) => (
          <Link key={href} href={href} className="sp-outro-link">
            <span>{label}</span>
            <i className="ph ph-arrow-right" aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </section>
  )
}
