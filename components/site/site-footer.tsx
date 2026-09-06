import Link from "next/link"
import { SOCIALS } from "./site-config"

/**
 * `showAdmin` is opt-in and only the contact page passes it. The CMS entrance
 * belongs on one page rather than every footer on the site.
 */
export function SiteFooter({ showAdmin = false }: { showAdmin?: boolean }) {
  return (
    <footer className="sp-footer">
      <div className="sp-footer-inner">
        <div style={{ fontSize: "13.5px", color: "var(--faint)" }}>
          &copy; {new Date().getFullYear()} &nbsp;|&nbsp; Saiyam Parmar
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          {/* The way in to the CMS. The page behind it is noindex and gated on
              the admin password, so a visible link costs nothing. */}
          {showAdmin && (
            <Link href="/admin/login" className="sp-footer-admin">
              <i className="ph ph-lock-key" aria-hidden="true" />
              Admin
            </Link>
          )}
          <div style={{ display: "flex", gap: "9px" }}>
            {SOCIALS.map(({ href, label, icon, accent }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={label}
                className="sp-social"
                style={{ ["--accent-c" as string]: accent }}
              >
                <i className={icon} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
