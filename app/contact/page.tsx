import type React from "react"
import type { Metadata } from "next"
import { PageShell } from "@/components/site/page-shell"
import { PageHeader } from "@/components/site/page-header"
import { ContactForm } from "@/components/site/contact-form"
import { TILE, type TileName } from "@/components/site/site-config"
import { getDocumentUrl } from "@/lib/cms/store"

export const metadata: Metadata = {
  title: "Contact | Saiyam Parmar",
  description:
    "Get in touch about roles, freelance builds, or a system that needs someone to own it end to end.",
}

const accent = (color: string) => ({ "--accent-c": color }) as React.CSSProperties

type Channel = {
  href?: string
  external?: boolean
  color: string
  icon: string
  tile: TileName
  kicker: string
  value: string
  trailing?: string
  breakAll?: boolean
  /** CMS slot supplying `href` at render time, for the résumé row. */
  slot?: string
}

const CHANNELS: Channel[] = [
  {
    href: "mailto:parmarsaiyam.in@gmail.com",
    color: "var(--blue)",
    icon: "ph-fill ph-envelope-simple",
    tile: "blue",
    kicker: "Email",
    value: "parmarsaiyam.in@gmail.com",
    trailing: "ph ph-arrow-up-right",
    breakAll: true,
  },
  {
    href: "tel:+919967245250",
    color: "var(--green)",
    icon: "ph-fill ph-phone",
    tile: "green",
    kicker: "Phone",
    value: "+91 99672 45250",
    trailing: "ph ph-arrow-up-right",
  },
  {
    href: "https://linkedin.com/in/parmarsaiyam",
    external: true,
    color: "var(--purple)",
    icon: "ph-fill ph-linkedin-logo",
    tile: "purple",
    kicker: "LinkedIn",
    value: "in/parmarsaiyam",
    trailing: "ph ph-arrow-up-right",
    breakAll: true,
  },
  {
    href: "https://github.com/parmarsaiyam",
    external: true,
    color: "var(--orange)",
    icon: "ph-fill ph-github-logo",
    tile: "orange",
    kicker: "GitHub",
    value: "parmarsaiyam",
    trailing: "ph ph-arrow-up-right",
    breakAll: true,
  },
  {
    href: "",  // filled from the CMS at render time
    slot: "resume",
    external: true,
    color: "var(--rose)",
    icon: "ph-fill ph-file-pdf",
    tile: "rose",
    kicker: "Résumé",
    value: "Download PDF",
    trailing: "ph ph-download-simple",
  },
  {
    color: "var(--amber)",
    icon: "ph-fill ph-map-pin",
    tile: "amber",
    kicker: "Based in",
    value: "Mumbai, India",
  },
]

function ChannelCard({ c, delay }: { c: Channel; delay: string }) {
  const inner = (
    <>
      <span className="sp-iconbox" style={TILE[c.tile]}>
        <i className={c.icon} />
      </span>
      <span style={{ minWidth: 0 }}>
        <span className="sp-channel-kicker">{c.kicker}</span>
        <span className="sp-channel-value" style={c.breakAll ? { wordBreak: "break-all" } : undefined}>
          {c.value}
        </span>
      </span>
      {c.trailing && <i className={c.trailing} />}
    </>
  )

  const style = {
    ...accent(c.color),
    animation: `rv .8s ${delay} cubic-bezier(.2,.7,.2,1) both`,
  } as React.CSSProperties

  if (!c.href) {
    return (
      <div className="sp-channel" style={style}>
        {inner}
      </div>
    )
  }

  return (
    <a
      href={c.href}
      className="sp-channel"
      style={style}
      target={c.external ? "_blank" : undefined}
      rel={c.external ? "noopener noreferrer" : undefined}
    >
      {inner}
    </a>
  )
}

export default async function ContactPage() {
  const resumeUrl = await getDocumentUrl("resume")

  // The résumé link points at whatever PDF /admin last uploaded; if there is
  // none, the row is dropped rather than offering a dead download.
  const channels = CHANNELS.map((c) =>
    c.slot === "resume" ? { ...c, href: resumeUrl ?? "" } : c,
  ).filter((c) => c.href)

  return (
    <PageShell variant="contact" fill adminLink>
      <main
        className="sp-wrap sp-page"
        style={{ width: "100%", boxSizing: "border-box" }}
      >
        <PageHeader
          emoji="✉️"
          title="Contact Me"
          leadMaxWidth="66ch"
          lead={
            <>
              Reach out over email or fill in the form below. I&rsquo;ll get back to you{" "}
              <span style={{ color: "var(--green)", fontWeight: 600 }}>within a day</span>. Roles,
              freelance builds, or a system that needs someone to own it end to end.
            </>
          }
        />

        <span
          className="sp-pill"
          style={{
            ...accent("var(--blue)"),
            marginTop: "22px",
            marginBottom: "clamp(35px, 4.95vw, 53px)",
            animation: "rv .8s .16s cubic-bezier(.2,.7,.2,1) both",
          }}
        >
          <span className="sp-blip" />
          Open to Full-time Roles
        </span>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
            gap: "clamp(17.5px, 2.64vw, 26px)",
            alignItems: "start",
          }}
        >
          <ContactForm />

          <div style={{ display: "grid", gap: "clamp(13px, 1.98vw, 17.5px)" }}>
            {channels.map((c, i) => (
              <ChannelCard key={c.kicker} c={c} delay={`${(0.14 + i * 0.06).toFixed(2)}s`} />
            ))}
          </div>
        </div>
      </main>
    </PageShell>
  )
}
