import Link from "next/link"
import { RotatingQuote } from "./rotating-quote"
import { seedIndex } from "./quotes"

/**
 * The end of a page: a line worth reading, then where to go next.
 *
 * The quote rotates per visit and is seeded per route, so two pages never open
 * on the same line. The onward links are chosen by each page rather than being
 * every route in the nav — a link dump is not a next step.
 */
export type NextLink = { href: string; label: string }

export function PageNext({
  note,
  links,
  /** Current route. Seeds which quote this page opens on. */
  current,
}: {
  note: string
  links: NextLink[]
  current: string
}) {
  return (
    <section className="sp-outro" aria-label="Continue">
      <RotatingQuote seed={seedIndex(current)} />

      <p className="sp-next-note">{note}</p>
      <nav className="sp-outro-nav" aria-label="Where to go next">
        {links.map(({ href, label }) => (
          <Link key={href} href={href} className="sp-outro-link">
            <span>{label}</span>
            <i className="ph ph-arrow-right" aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </section>
  )
}
