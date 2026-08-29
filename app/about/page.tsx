import type React from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { PageShell } from "@/components/site/page-shell"
import { PageHeader } from "@/components/site/page-header"
import { ImageSlot } from "@/components/site/image-slot"
import { PageOutro } from "@/components/site/page-outro"
import { getImages } from "@/lib/cms/store"

export const metadata: Metadata = {
  title: "About | Saiyam Parmar",
  description:
    "Product engineer who takes something from an idea to a running system and then keeps it standing. Three years across EdTech and AI-driven fintech.",
}

const accent = (color: string) => ({ "--accent-c": color }) as React.CSSProperties

/** The files behind these are whatever /admin last uploaded to each slot. */
const PHOTOS = [
  { rot: "-2.5deg", delay: ".05s", slot: "about-photo-1" },
  { rot: "1.8deg", delay: ".13s", slot: "about-photo-2" },
  { rot: "-1.4deg", delay: ".21s", slot: "about-photo-3" },
  { rot: "2.6deg", delay: ".29s", slot: "about-photo-4" },
]

const CARDS: { icon: string; label: string; color: string; body: React.ReactNode }[] = [
  {
    icon: "ph-fill ph-broadcast",
    label: "Now",
    color: "var(--blue)",
    body: (
      <>
        Analyst at <strong>Aithon Solutions</strong>, an AI-driven fintech in alternative
        investment markets. Single point of contact for product quality and performance across
        the company.
      </>
    ),
  },
  {
    icon: "ph-fill ph-robot",
    label: "Built",
    color: "var(--orange)",
    body: (
      <>
        A <strong>prompt-driven automation framework</strong>. An LLM plans and authors the
        scenarios, Cucumber structures them, Playwright runs them, Allure reports them. Anyone on
        the team adds coverage without writing code.
      </>
    ),
  },
  {
    icon: "ph-fill ph-rocket-launch",
    label: "Shipped Solo",
    color: "var(--green)",
    body: (
      <>
        <strong>Kanchan Marble Arts</strong>, a business product I carried from market research
        through scope, design, build, testing and deployment by one person. In production today.
      </>
    ),
  },
  {
    icon: "ph-fill ph-gauge",
    label: "Performance",
    color: "var(--amber)",
    body: (
      <>
        Own performance engineering end to end: k6 and JMeter profiles in CI with{" "}
        <strong>p95/p99 and throughput budgets</strong> that fail the build, plus
        release-over-release benchmarks behind capacity decisions.
      </>
    ),
  },
]

const HABITS = [
  { icon: "ph-fill ph-barbell", label: "Gym · 5×/wk", color: "var(--rose)" },
  { icon: "ph-fill ph-mountains", label: "Hiking", color: "var(--green)" },
  { icon: "ph-fill ph-motorcycle", label: "Bikes", color: "var(--amber)" },
  { icon: "ph-fill ph-film-slate", label: "Photo & video", color: "var(--purple)" },
]

export default async function AboutPage() {
  const photos = await getImages(PHOTOS.map((p) => p.slot))

  return (
    <PageShell variant="about">
      <main
        className="sp-wrap sp-page"
      >
        <PageHeader emoji="💬" title="About Me" titleMarginBottom="clamp(33px, 4.95vw, 53px)" />

        <div
          className="sp-photogrid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: "clamp(15.5px, 2.42vw, 29px)",
            marginBottom: "clamp(44px, 6.05vw, 70px)",
          }}
        >
          {PHOTOS.map((p, i) => {
            const photo = photos[p.slot]
            return (
              <div key={i} className="sp-photo-wrap" style={{ animationDelay: p.delay }}>
                <div className="sp-photo" style={{ ["--rot" as string]: p.rot }}>
                  <ImageSlot placeholder={photo.placeholder} src={photo.src} alt={photo.alt} />
                </div>
              </div>
            )
          })}
        </div>

        <p
          style={{
            fontSize: "clamp(17.5px, 2.09vw, 21px)",
            color: "var(--mute)",
            margin: "0 0 clamp(34px, 4.5vw, 52px)",
            maxWidth: "78ch",
            textWrap: "pretty",
          } as React.CSSProperties}
        >
          {"I'm "}
          <strong style={{ color: "var(--ink)", fontWeight: 700 }}>Saiyam Parmar</strong>, a{" "}
          <span style={{ color: "var(--blue)", fontWeight: 600 }}>product engineer</span> who takes
          something from an idea to a running system and then keeps it standing. I plan the
          sprints, design the flows, write the code, own the deploys, and attack the result until I
          know exactly where it fails. Three years across{" "}
          <span style={{ color: "var(--purple)", fontWeight: 600 }}>
            EdTech and AI-driven fintech
          </span>
          , and a{" "}
          <span style={{ color: "var(--green)", fontWeight: 600 }}>
            B.E. in Information Technology
          </span>{" "}
          from Mumbai University at 8.48/10.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
            gap: "clamp(15.5px, 2.2vw, 22px)",
            marginBottom: "clamp(37px, 4.95vw, 57px)",
          }}
        >
          {CARDS.map((c, i) => (
            <div
              key={c.label}
              className="sp-card sp-card-hover rv-scroll-c"
              style={{ ...accent(c.color), animationDelay: `${(i * 0.06).toFixed(2)}s` }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "11px", marginBottom: "15.5px" }}>
                <i className={c.icon} style={{ fontSize: "20px", color: c.color }} />
                <h3
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    letterSpacing: ".14em",
                    textTransform: "uppercase",
                    color: c.color,
                    margin: 0,
                  }}
                >
                  {c.label}
                </h3>
              </div>
              <p style={{ margin: 0, fontSize: "16.5px", color: "var(--mute)" }}>{c.body}</p>
            </div>
          ))}
        </div>

        <p
          style={{
            fontSize: "17.5px",
            color: "var(--mute)",
            margin: "0 0 20px",
            maxWidth: "78ch",
            textWrap: "pretty",
          } as React.CSSProperties}
        >
          On the build side I work in{" "}
          <span className="sp-hl" style={accent("var(--blue)")}>
            TypeScript, Python and SQL
          </span>
          ; on the tooling side{" "}
          <span className="sp-hl" style={accent("var(--green)")}>
            Playwright, Cucumber, Allure, k6 and JMeter
          </span>
          ; and day to day I&rsquo;m fluent with{" "}
          <span className="sp-hl" style={accent("var(--orange)")}>
            Claude Code, agent design and prompt engineering
          </span>{" "}
          for generating real, reviewable code rather than black-box output.
        </p>

        <p
          style={{
            fontSize: "17.5px",
            color: "var(--mute)",
            margin: "0 0 clamp(34px, 4.5vw, 52px)",
            maxWidth: "78ch",
            textWrap: "pretty",
          } as React.CSSProperties}
        >
          Away from the screen it&rsquo;s the gym five days a week, a hike every couple of months,
          bikes and engines, and photo and video editing. Graphic design is the thing I&rsquo;m
          picking up right now. The pattern is the same everywhere: take a thing apart, understand
          why it behaves the way it does, put it back together better.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(150px, 45%), 1fr))",
            gap: "clamp(13px, 1.98vw, 17.5px)",
            marginBottom: "clamp(37px, 4.95vw, 57px)",
          }}
        >
          {HABITS.map((h, i) => (
            <div
              key={h.label}
              className="sp-habit rv-scroll-s"
              style={{ ...accent(h.color), animationDelay: `${(i * 0.06).toFixed(2)}s` }}
            >
              <i className={h.icon} />
              <div>{h.label}</div>
            </div>
          ))}
        </div>

        <div className="sp-cta">
          <p>Give me a problem. I&rsquo;ll figure it out and get it done.</p>
          <Link href="/contact" className="sp-btn sp-btn-primary">
            Let&rsquo;s talk
            <i className="ph ph-arrow-right" />
          </Link>
        </div>

        <PageOutro current="/about" />
      </main>
    </PageShell>
  )
}
