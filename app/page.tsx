import type React from "react"
import Link from "next/link"
import { PageShell } from "@/components/site/page-shell"
import { ImageSlot } from "@/components/site/image-slot"
import { Reveal } from "@/components/site/reveal"
import { SplitWords } from "@/components/site/split-words"
import { PageOutro } from "@/components/site/page-outro"
import { ProjectGallery } from "@/components/site/project-gallery"
import { TILE, type TileName } from "@/components/site/site-config"
import { TechIcon } from "@/components/site/tech-icon"
import { BRAND_ICONS, type BrandName } from "@/components/site/brand-icons"
import { getDocumentUrl, getImages } from "@/lib/cms/store"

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
  /** Registry keys — the files behind them are whatever /admin last uploaded. */
  slots: string[]
  /** Rotation interval for a multi-shot card. */
  autoPlayMs?: number
  /** Rendered as a separate link inside the card, above the card-wide one. */
  live?: { href: string; label: string }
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
    slots: ["project-framework"],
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
    slots: ["project-performance"],
  },
  {
    href: "/projects#kanchan",
    accent: "var(--green)",
    kicker: "Shipped Solo · Live",
    title: "Kanchan Marble Arts",
    blurb:
      "A live business product I took from market research to production on my own: scope, design, build, test, deploy.",
    tiles: [
      { icon: "ph-fill ph-pen-nib", tile: "neutral" },
      { icon: "ph-fill ph-code", tile: "blue" },
      { icon: "ph-fill ph-rocket-launch", tile: "green" },
    ],
    tags: ["Next.js", "UI/UX", "SEO"],
    more: "+2 more",
    slots: ["project-kanchan", "project-kanchan-live"],
    autoPlayMs: 4000,
    live: { href: "https://kanchanmarblearts.com", label: "kanchanmarblearts.com" },
  },
  {
    href: "/projects#datatools",
    accent: "var(--rose)",
    kicker: "Internal Tooling",
    title: "Test Data Generation Suite",
    blurb:
      "Python utilities that spin up large, relationally valid datasets on demand. Prep time fell by around 80%, and bulk scenarios stopped being a blocker.",
    tiles: [
      { icon: "ph-fill ph-file-py", tile: "amber" },
      { icon: "ph-fill ph-database", tile: "rose" },
    ],
    tags: ["Python", "SQL", "MySQL"],
    slots: ["project-datatools"],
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

const BADGES = [
  { label: "Open to Full-time Roles", color: "var(--green)" },
  { label: "Product Engineer", color: "var(--blue)" },
  { label: "SDET", color: "var(--purple)" },
]

export default async function HomePage() {
  const [images, resumeUrl] = await Promise.all([
    getImages(["hero-portrait", ...PROJECTS.flatMap((p) => p.slots)]),
    getDocumentUrl("resume"),
  ])
  const portrait = images["hero-portrait"]

  return (
    <PageShell>
      {/* ---------------------------------------------------------------- Hero */}
      <header className="sp-wrap-narrow sp-hero">
        <div className="sp-hero-row">
          <div
            className="sp-avatar sp-magnetic"
            style={{ animation: "rvs .8s cubic-bezier(.2,.7,.2,1) both" }}
          >
            <div aria-hidden="true" className="sp-aura" />
            <div className="sp-avatar-frame">
              <ImageSlot
                src={portrait.src}
                alt={portrait.alt || "Saiyam Parmar"}
                placeholder={portrait.placeholder}
              />
            </div>
          </div>

          <div className="sp-hero-copy">
            <div className="sp-hero-badges">
              {BADGES.map((b, i) => (
                <span
                  key={b.label}
                  className="sp-pill"
                  style={{
                    ...accent(b.color),
                    animation: `rv .6s ${0.05 + i * 0.06}s cubic-bezier(.2,.7,.2,1) both`,
                  }}
                >
                  {b.label}
                </span>
              ))}
            </div>

            <h1 className="sp-hero-title">
              <SplitWords text="I'm Saiyam Parmar" start={0.18} step={0.075} />
            </h1>

            <p
              className="sp-hero-lead"
              style={{ animation: "rv .8s .42s cubic-bezier(.2,.7,.2,1) both" }}
            >
              Product engineer building{" "}
              <span className="sp-mark" style={accent("var(--blue)")}>
                test automation
              </span>{" "}
              and{" "}
              <span className="sp-mark" style={accent("var(--blue)")}>
                products
              </span>{" "}
              from zero-to-one.
            </p>

            <p
              className="sp-hero-body"
              style={{ animation: "rv .8s .5s cubic-bezier(.2,.7,.2,1) both" }}
            >
              I design the flows, run the sprints, write the code and own the deploys. Then I
              built a <span className="sp-mark-plain">prompt-driven automation framework</span> so
              anyone on the team can generate and run a full suite from one sentence. Three years
              across <span className="sp-mark-plain">EdTech and AI fintech</span>, owning{" "}
              <span className="sp-mark-plain">performance end to end</span>. I lead with code and
              ship to production.
            </p>

            <div
              className="sp-hero-cta"
              style={{ animation: "rv .8s .58s cubic-bezier(.2,.7,.2,1) both" }}
            >
              <Link href="/projects" className="sp-btn sp-btn-primary">
                View Projects
                <i className="ph ph-arrow-right" />
              </Link>
              <a
                href={resumeUrl ?? "#"}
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
      <section className="sp-wrap-narrow sp-section">
        <div className="sp-sec-head">
          <h2>Projects</h2>
          <span className="sp-sec-rule" />
        </div>

        <div style={{ display: "grid", gap: "clamp(31px, 4.4vw, 53px)" }}>
          {PROJECTS.map((p, i) => {
            const shots = p.slots.map((k) => images[k])
            return (
              <Reveal key={p.href} delay={i * 0.06}>
                {/* An <article> rather than a <Link>: the Kanchan card carries
                    its own external link, and an anchor cannot nest inside an
                    anchor. The card-wide target is a stretched overlay on the
                    title link instead, which the live link then sits above. */}
                <article className="sp-pcard sp-spot" style={accent(p.accent)}>
                  <div style={{ minWidth: 0 }}>
                    <div className="sp-kicker">{p.kicker}</div>
                    <h3>
                      <Link href={p.href} className="sp-pcard-title">
                        {p.title}
                      </Link>
                    </h3>
                    <p>{p.blurb}</p>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "9px",
                        marginBottom: "20px",
                      }}
                    >
                      {p.tiles.map((t) => (
                        <span key={t.icon} className="sp-icontile" style={TILE[t.tile]}>
                          <i className={t.icon} />
                        </span>
                      ))}
                    </div>

                    <div
                      style={{ display: "flex", flexWrap: "wrap", gap: "7.5px", alignItems: "center" }}
                    >
                      {p.tags.map((t) => (
                        <span key={t} className="sp-tag">
                          {t}
                        </span>
                      ))}
                      {p.more && <span className="sp-tag sp-tag-more">{p.more}</span>}
                    </div>

                    {p.live && (
                      <a
                        href={p.live.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sp-livelink"
                      >
                        <span className="sp-blip" />
                        {p.live.label}
                        <i className="ph ph-arrow-up-right" />
                      </a>
                    )}
                  </div>

                  <div className="sp-shot">
                    {shots.length > 1 ? (
                      <ProjectGallery
                        label={p.title}
                        images={shots}
                        autoPlayMs={p.autoPlayMs}
                        fit="contain"
                      />
                    ) : (
                      <>
                        <ImageSlot
                          placeholder={shots[0].placeholder}
                          src={shots[0].src}
                          alt={shots[0].alt}
                          fit="contain"
                        />
                        <span className="sp-shot-veil" aria-hidden="true">
                          View project <i className="ph ph-arrow-right" />
                        </span>
                      </>
                    )}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* ---------------------------------------------------------- Tech stack */}
      <section className="sp-wrap-narrow sp-section">
        <div className="sp-sec-head">
          <h2>Tech Stack</h2>
          <span className="sp-sec-rule" />
        </div>
        <div className="sp-techgrid">
          {TECH.map((t, i) => {
            const mark = t.brand ? BRAND_ICONS[t.brand] : null
            return (
              <Reveal
                key={t.label}
                kind="scale"
                delay={(i % 6) * 0.05}
                className="sp-tech"
                style={
                  {
                    "--brand-dark": mark ? mark.dark : t.color,
                    "--brand-light": mark ? mark.light : t.color,
                  } as React.CSSProperties
                }
              >
                <TechIcon brand={t.brand} phosphor={t.phosphor} />
                <span>{t.label}</span>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* -------------------------------------------------------- Skill groups */}
      <section className="sp-wrap-narrow sp-section-tight">
        <div className="sp-skillgrid">
          {SKILL_GROUPS.map((g, i) => (
            <Reveal
              key={g.title}
              delay={(i % 2) * 0.08}
              className="sp-skill sp-spot"
              style={accent(g.color)}
            >
              <div className="sp-skill-head">
                <span className="sp-skill-dot" />
                <h3>{g.title}</h3>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {g.items.map((s) => (
                  <span key={s} className="sp-chip">
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sp-wrap-narrow" style={{ paddingBottom: "clamp(62px, 7.7vw, 106px)" }}>
        <PageOutro current="/" />
      </section>
    </PageShell>
  )
}
