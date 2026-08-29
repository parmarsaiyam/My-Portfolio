import { SOCIALS } from "./site-config"

export function SiteFooter() {
  return (
    <footer className="sp-footer">
      <div className="sp-footer-inner">
        <div style={{ fontSize: "13.5px", color: "var(--faint)" }}>
          &copy; {new Date().getFullYear()} &nbsp;|&nbsp; Saiyam Parmar
        </div>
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
              <i className={icon} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
