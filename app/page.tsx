import type React from "react"
import Link from "next/link"
import { PageShell } from "@/components/site/page-shell"
import { ImageSlot } from "@/components/site/image-slot"
import { ScrollReward } from "@/components/site/scroll-reward"
import { RESUME_URL, TILE, type TileName } from "@/components/site/site-config"
import { TechIcon } from "@/components/site/tech-icon"
import { BRAND_ICONS, type BrandName } from "@/components/site/brand-icons"

/** Custom properties aren't in React.CSSProperties, so cast at the boundary. */
const accent = (color: string) => ({ "--accent-c": color }) as React.CSSProperties

type Tile = { icon: string; tile: TileName }

const PROJECTS: {
  href: string
  accent: string
  kicker: string
  title: string
  blurb: string
  tiles: Tile[]
  tags: string[]
  more?: string
  slot: string
}[] = [
  {
    href: "/projects#framework",
    accent: "var(--blue)",
    kicker: "Flagship",
    title: "Prompt-Driven Automation Framework",
    blurb:
      "Type one sentence. An LLM plans and authors the suite, Cucumber structures it, Playwright runs it, Allure reports it.",
    tiles: [
      { icon: "ph-fill ph-brain", tile: "orange" },
      { icon: "ph-fill ph-list-dashes", tile: "neutral" },
      { icon: "ph-fill ph-browsers", tile: "blue" },
      { icon: "ph-fill ph-chart-donut", tile: "green" },
    ],
    tags: ["Claude Code", "Playwright", "Cucumber"],
    more: "+3 more",
    slot: "Allure report screenshot",
  },
  {
    href: "/projects#performance",
    accent: "var(--amber)",
    kicker: "Platform",
    title: "Performance Gate in CI/CD",
    blurb:
      "Load, stress and soak profiles at modelled peak. p95/p99 and throughput budgets fail the build before a customer feels it.",
    tiles: [
      { icon: "ph-fill ph-gauge", tile: "purple" },
      { icon: "ph-fill ph-speedometer", tile: "rose" },
      { icon: "ph-fill ph-chart-line-up", tile: "amber" },
    ],
    tags: ["k6", "JMeter", "CI/CD"],
    more: "+2 more",
    slot: "k6 or JMeter dashboard",
  },
  {
    href: "/projects#kanchan",
    accent: "var(--green)",
    kicker: "Shipped Solo · Live",
    title: "Kanchan Marble Arts",
    blurb:
      "A live business product taken from market research to production by one person — scope, design, build, test, deploy.",
    tiles: [
      { icon: "ph-fill ph-pen-nib", tile: "neutral" },
      { icon: "ph-fill ph-code", tile: "blue" },
      { icon: "ph-fill ph-rocket-launch", tile: "green" },
    ],
    tags: ["Next.js", "UI/UX", "SEO"],
    more: "+2 more",
    slot: "kanchanmarblearts.com screenshot",
  },
  {
    href: "/projects#datatools",
    accent: "var(--rose)",
    kicker: "Internal Tooling",
    title: "Test Data Generation Suite",
    blurb:
      "Python utilities producing large, relationally valid datasets on demand — roughly 80% less prep, bulk scenarios unblocked.",
    tiles: [
      { icon: "ph-fill ph-file-py", tile: "amber" },
      { icon: "ph-fill ph-database", tile: "rose" },
    ],
    tags: ["Python", "SQL", "MySQL"],
    slot: "Generator output or schema",
  },
]

/**
 * Official brand marks where one exists. Three keep a neutral glyph: Allure
 * has no mark in simple-icons or devicon, "CI / CD" is a practice rather than a
 * product, and simple-icons removed every Amazon/AWS mark at Amazon's
 * trademark request.
 */
const TECH: { label: string; brand?: BrandName; phosphor?: string; color?: string }[] = [
  { label: "TypeScript", brand: "typescript" },
  { label: "Python", brand: "python" },
  { label: "Node.js", brand: "nodejs" },
  { label: "Playwright", brand: "playwright" },
  { label: "Cucumber", brand: "cucumber" },
  { label: "Allure", phosphor: "ph ph-chart-donut", color: "var(--rose)" },
  { label: "k6", brand: "k6" },
  { label: "JMeter", brand: "jmeter" },
  { label: "Postman", brand: "postman" },
  { label: "Claude Code", brand: "claude" },
  { label: "MySQL", brand: "mysql" },
  { label: "PostgreSQL", brand: "postgresql" },
  { label: "AWS", phosphor: "ph ph-cloud", color: "var(--amber)" },
  { label: "Netlify", brand: "netlify" },
  { label: "Jenkins", brand: "jenkins" },
  { label: "CI / CD", phosphor: "ph ph-infinity", color: "var(--purple)" },
  { label: "Git", brand: "git" },
  { label: "Figma", brand: "figma" },
  { label: "Jira", brand: "jira" },
]

const SKILL_GROUPS: { title: string; color: string; items: string[] }[] = [
  {
    title: "Languages",
    color: "var(--blue)",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "Gherkin", "HTML / CSS", "Bash"],
  },
  {
    title: "Automation & Frameworks",
    color: "var(--green)",
    items: [
      "Playwright",
      "Cucumber / BDD",
      "Selenium",
      "Page Object Model",
      "Allure",
      "Framework architecture",
      "Next.js",
    ],
  },
  {
    title: "Performance & Reliability",
    color: "var(--amber)",
    items: ["k6", "JMeter", "Load / stress / soak", "p95 / p99 budgets", "CI gating", "Capacity planning"],
  },
  {
    title: "AI & Tooling",
    color: "var(--orange)",
    items: [
      "Claude Code",
      "AI agent development",
      "Prompt engineering",
      "LLM test generation",
      "Unit-test synthesis",
    ],
  },
  {
    title: "Platform & Data",
    color: "var(--purple)",
    items: [
      "REST APIs",
      "Postman",
      "Schema & contract",
      "MySQL",
      "CI/CD pipelines",
      "Git / GitHub",
      "BrowserStack",
    ],
  },
  {
    title: "Product & Process",
    color: "var(--rose)",
    items: [
      "Sprint planning",
      "Requirement analysis",
      "Risk-based strategy",
      "Release ownership",
      "Jira",
      "WCAG 2.1 AA",
    ],
  },
]

export default function HomePage() {
  return (
    <PageShell>
      {/* ---------------------------------------------------------------- Hero */}
      <header className="sp-wrap sp-hero">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))",
            gap: "clamp(28px, 4vw, 64px)",
            alignItems: "center",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "min(250px, 72vw)",
              justifySelf: "center",
              animation: "rvs .9s cubic-bezier(.2,.7,.2,1) both",
            }}
          >
            <div aria-hidden="true" className="sp-aura" />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: "-6%",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, transparent 58%, color-mix(in srgb, var(--blue) 22%, transparent) 100%)",
                opacity: "var(--halo-opacity)",
                animation: "halo 6s ease-in-out infinite",
              }}
            />
            <div
              className="sp-portrait"
              style={{
                position: "relative",
                aspectRatio: "1",
                borderRadius: "50%",
                overflow: "hidden",
                border: "1px solid var(--rule)",
              }}
            >
              <img
                src="/images/saiyam-photo.webp"
                width={437}
                height={437}
                alt="Saiyam Parmar"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 12%",
                }}
              />
            </div>
          </div>

          <div style={{ minWidth: 0, gridColumn: "span 2" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "9px",
                marginBottom: "clamp(20px, 3vw, 28px)",
              }}
            >
              <span
                className="sp-pill sp-pill-status"
                style={{ ...accent("var(--green)"), animation: "rv .7s .05s cubic-bezier(.2,.7,.2,1) both" }}
              >
                <span className="sp-blip" />
                Open to Full-time Roles
              </span>
              <span
                className="sp-pill"
                style={{ ...accent("var(--purple)"), animation: "rv .7s .12s cubic-bezier(.2,.7,.2,1) both" }}
              >
                Product Engineer
              </span>
              <span
                className="sp-pill"
                style={{ ...accent("var(--green)"), animation: "rv .7s .19s cubic-bezier(.2,.7,.2,1) both" }}
              >
                SDET
              </span>
            </div>

            <h1
              className="sp-hero-title"
              style={{
                fontSize: "clamp(34px, 6.1vw, 66px)",
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: "-0.038em",
                margin: "0 0 clamp(20px, 3vw, 28px)",
              }}
            >
              {"I'm Saiyam Parmar"}
            </h1>

            <p
              style={{
                fontSize: "clamp(17px, 2.05vw, 23px)",
                fontWeight: 500,
                lineHeight: 1.5,
                letterSpacing: "-0.02em",
                margin: "0 0 clamp(20px, 3vw, 28px)",
                maxWidth: "44ch",
                animation: "rv .9s .2s cubic-bezier(.2,.7,.2,1) both",
              }}
            >
              Product engineer building{" "}
              <span className="sp-mark" style={accent("var(--blue)")}>
                test automation
              </span>{" "}
              and{" "}
              <span className="sp-mark" style={accent("var(--purple)")}>
                products
              </span>{" "}
              from zero-to-one.
            </p>

            <p
              style={{
                fontSize: "15.5px",
                color: "var(--mute)",
                margin: "0 0 clamp(28px, 4vw, 38px)",
                maxWidth: "68ch",
                textWrap: "pretty",
                animation: "rv .9s .28s cubic-bezier(.2,.7,.2,1) both",
              } as React.CSSProperties}
            >
              I design the flows, run the sprints, write the code and own the deploys — then I
              built a <span className="sp-mark-plain">prompt-driven automation framework</span> so
              anyone on the team can generate and run a full suite from one sentence. Three years
              across <span className="sp-mark-plain">EdTech and AI fintech</span>, owning{" "}
              <span className="sp-mark-plain">performance end to end</span>. I lead with code and
              ship to production.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                animation: "rv .9s .36s cubic-bezier(.2,.7,.2,1) both",
              }}
            >
              <Link href="/projects" className="sp-btn sp-btn-primary">
                View Projects
                <i className="ph ph-arrow-right" />
              </Link>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="sp-btn sp-btn-ghost"
              >
                Résumé
                <i className="ph ph-download-simple" />
              </a>
              <Link href="/contact" className="sp-btn sp-btn-ghost">
                Contact
                <i className="ph ph-paper-plane-tilt" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------------ Projects */}
      <section className="sp-wrap sp-section">
        <div className="sp-sec-head">
          <h2>Projects</h2>
          <span className="sp-sec-rule" />
        </div>

        <div style={{ display: "grid", gap: "clamp(16px, 2.2vw, 22px)" }}>
          {PROJECTS.map((p) => (
            <Link key={p.href} href={p.href} className="sp-pcard rv-scroll" style={accent(p.accent)}>
              <div style={{ minWidth: 0 }}>
                <div className="sp-kicker">{p.kicker}</div>
                <h3>{p.title}</h3>
                <p>{p.blurb}</p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "10px",
                    marginBottom: "20px",
                  }}
                >
                  {p.tiles.map((t) => (
                    <span
                      key={t.icon}
                      className="sp-icontile"
                      style={TILE[t.tile]}
                    >
                      <i className={t.icon} />
                    </span>
                  ))}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
                  {p.tags.map((t) => (
                    <span key={t} className="sp-tag">
                      {t}
                    </span>
                  ))}
                  {p.more && <span className="sp-tag sp-tag-more">{p.more}</span>}
                </div>
              </div>

              <div className="sp-shot">
                <ImageSlot placeholder={p.slot} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------- Tech stack */}
      <section className="sp-wrap sp-section">
        <div className="sp-sec-head">
          <h2>Tech Stack</h2>
          <span className="sp-sec-rule" />
        </div>
        <div className="sp-techgrid">
          {TECH.map((t, i) => {
            const mark = t.brand ? BRAND_ICONS[t.brand] : null
            return (
              <div
                key={t.label}
                className="sp-tech rv-scroll-s"
                style={
                  {
                    "--brand-dark": mark ? mark.dark : t.color,
                    "--brand-light": mark ? mark.light : t.color,
                    animationDelay: `${(i * 0.04).toFixed(2)}s`,
                  } as React.CSSProperties
                }
              >
                <TechIcon brand={t.brand} phosphor={t.phosphor} />
                <span>{t.label}</span>
              </div>
            )
          })}
        </div>
      </section>

      {/* -------------------------------------------------------- Skill groups */}
      <section className="sp-wrap sp-section-tight">
        <div className="sp-skillgrid">
          {SKILL_GROUPS.map((g, i) => (
            <div
              key={g.title}
              className="sp-skill rv-scroll-c"
              style={{ ...accent(g.color), animationDelay: `${(i * 0.06).toFixed(2)}s` }}
            >
              <div className="sp-skill-head">
                <span className="sp-skill-dot" />
                <h3>{g.title}</h3>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "9px" }}>
                {g.items.map((s) => (
                  <span key={s} className="sp-chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sp-wrap" style={{ paddingBottom: "clamp(64px, 8vw, 110px)" }}>
        <ScrollReward
          title="You read the whole thing"
          body="Most people bounce at the hero. Since you are still here — the deep dives on each project go a lot further than these cards do."
        >
          <Link href="/projects" className="sp-btn sp-btn-primary">
            Read the case studies
            <i className="ph ph-arrow-right" />
          </Link>
        </ScrollReward>
      </section>
    </PageShell>
  )
}
