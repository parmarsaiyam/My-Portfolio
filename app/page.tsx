import type React from "react"
import Link from "next/link"
import { PageShell } from "@/components/site/page-shell"
import { ImageSlot } from "@/components/site/image-slot"
import { Reveal } from "@/components/site/reveal"
import { SplitWords } from "@/components/site/split-words"
import { PageNext } from "@/components/site/page-next"
import { PhraseBand } from "@/components/site/phrase-band"
import { ProjectGallery } from "@/components/site/project-gallery"
import { TILE, type TileName } from "@/components/site/site-config"
import { TechIcon } from "@/components/site/tech-icon"
import { BRAND_ICONS, type BrandName } from "@/components/site/brand-icons"
import { getDocumentUrl, getImages } from "@/lib/cms/store"
import { JsonLd } from "@/components/site/json-ld"
import { pageSchema } from "@/lib/seo"
import { SITE_DESCRIPTION } from "@/lib/site"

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
    href: "/work/prompt-driven-automation",
    accent: "var(--blue)",
    kicker: "Flagship",
    title: "Prompt-Driven Automation Framework",
    blurb:
      "Coverage was capped by who could write Playwright. Now anyone describes a test in a sentence, and the framework writes it, runs it and reports back.",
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
    href: "/work/performance-gate",
    accent: "var(--amber)",
    kicker: "Platform",
    title: "Performance Gate in CI/CD",
    blurb:
      "Latency budgets belong in the pipeline, not a spreadsheet nobody opens. A regression now fails the build instead of reaching a customer.",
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
    href: "/work/kanchan-marble-arts",
    accent: "var(--green)",
    kicker: "Shipped Solo · Live",
    title: "Kanchan Marble Arts",
    blurb:
      "A real business with no product and nobody to build it. Research, design, build, test, deploy, all by one person. In production ever since.",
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
    href: "/work/test-data-generation",
    accent: "var(--rose)",
    kicker: "Internal Tooling",
    title: "Test Data Generation Suite",
    blurb:
      "Bulk scenarios went untested because nobody could build the data by hand. Generators now do it on demand. Prep time down by around 80%.",
    tiles: [
      { icon: "ph-fill ph-file-py", tile: "amber" },
      { icon: "ph-fill ph-database", tile: "rose" },
    ],
    tags: ["Python", "SQL", "MySQL"],
    slots: ["project-datatools"],
  },
]

/**
 * How the work gets done, in three lines. This is the "how I think" beat the
 * project cards cannot carry on their own — they show what was built, not why
 * it was built that way.
 */
const PRINCIPLES: { icon: string; color: string; title: string; body: string }[] = [
  {
    icon: "ph-fill ph-crosshair-simple",
    color: "var(--blue)",
    title: "Find the real bottleneck",
    body: "Most slow processes are a habit nobody questioned. I would rather delete the step than get faster at it.",
  },
  {
    icon: "ph-fill ph-wrench",
    color: "var(--green)",
    title: "Build the tool, not the workaround",
    body: "If something has to be done by hand twice, it becomes code the third time. That is where most of my work comes from.",
  },
  {
    icon: "ph-fill ph-flag-checkered",
    color: "var(--amber)",
    title: "Own it to production",
    body: "Scope, design, build, test, deploy. Handing over half a solution and calling it done is not finishing.",
  },
]

/**
 * The tools I actually reach for, not everything I have opened. Allure and
 * CI/CD keep a neutral glyph: Allure has no mark in simple-icons or devicon,
 * and CI/CD is a practice rather than a product.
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
    items: [
      "k6",
      "JMeter",
      "Load / stress / soak",
      "p95 / p99 budgets",
      "CI gating",
      "Capacity planning",
    ],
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

/** The credibility beat: three roles, one line each, then out to the page. */
const ROLES = [
  {
    role: "Analyst",
    org: "Aithon Solutions",
    note: "Quality and performance for an AI fintech, and the tooling behind both.",
    dates: "Mar 2026 – Present",
  },
  {
    role: "Senior QA Engineer",
    org: "Zeus Learning",
    note: "EdTech modules owned through to release sign-off.",
    dates: "Aug 2023 – Mar 2026",
  },
  {
    role: "Independent Product Engineer",
    org: "Freelance",
    note: "Full-cycle delivery for small businesses.",
    dates: "2024 – Present",
  },
]


/**
 * The identity pills. "Product Engineer" leads because that is the role being
 * applied for; the second pill names the three domains the work actually spans
 * so the reader does not have to infer them from the project cards.
 */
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
      <JsonLd
        data={pageSchema({
          path: "/",
          name: "Saiyam Parmar | Product Engineer",
          description: SITE_DESCRIPTION,
        })}
      />
      <main id="main">
        {/* -------------------------------------------------------------- Hero */}
        <header className="sp-wrap-narrow sp-hero">
          <PhraseBand />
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
                  priority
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
                <Link href="/work" className="sp-btn sp-btn-primary">
                  View Work
                  <i className="ph ph-arrow-right" aria-hidden="true" />
                </Link>
                {resumeUrl && (
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sp-btn sp-btn-ghost"
                  >
                    Résumé
                    <i className="ph ph-download-simple" aria-hidden="true" />
                  </a>
                )}
                <Link href="/contact" className="sp-btn sp-btn-ghost">
                  Contact
                  <i className="ph ph-paper-plane-tilt" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* ---------------------------------------------------------- Projects */}
        <section className="sp-wrap-narrow sp-section">
          <div className="sp-sec-head">
            <h2>Things I&rsquo;ve Built</h2>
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
                            <i className={t.icon} aria-hidden="true" />
                          </span>
                        ))}
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "7.5px",
                          alignItems: "center",
                        }}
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
                          <i className="ph ph-arrow-up-right" aria-hidden="true" />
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
                            View project <i className="ph ph-arrow-right" aria-hidden="true" />
                          </span>
                        </>
                      )}
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <div style={{ marginTop: "clamp(26px, 3.3vw, 37px)" }}>
            <Link href="/work" className="sp-btn sp-btn-ghost">
              Read the case studies
              <i className="ph ph-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* -------------------------------------------------------- Principles */}
        <section className="sp-wrap-narrow sp-section">
          <div className="sp-sec-head">
            <h2>How I Work</h2>
            <span className="sp-sec-rule" />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))",
              gap: "clamp(15.5px, 2.2vw, 22px)",
            }}
          >
            {PRINCIPLES.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 0.07}
                className="sp-card sp-card-hover sp-spot"
                style={accent(p.color)}
              >
                <i className={p.icon} style={{ fontSize: "24px", color: p.color }} aria-hidden="true" />
                <h3
                  style={{
                    fontSize: "17.5px",
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    margin: "15.5px 0 9px",
                  }}
                >
                  {p.title}
                </h3>
                <p style={{ margin: 0, fontSize: "16px", color: "var(--mute)" }}>{p.body}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* -------------------------------------------------------- Tech stack */}
        <section className="sp-wrap-narrow sp-section-tight">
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

        {/* ------------------------------------------------------ Skill groups */}
        <section className="sp-wrap-narrow sp-section">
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

        {/* -------------------------------------------------------- Experience */}
        <section className="sp-wrap-narrow sp-section">
          <div className="sp-sec-head">
            <h2>Where I&rsquo;ve Done It</h2>
            <span className="sp-sec-rule" />
          </div>

          <div className="sp-index">
            {ROLES.map((r) => (
              <Link key={r.role} href="/experience" className="sp-index-row">
                <span className="sp-index-title">{r.role}</span>
                <span className="sp-index-note">
                  {r.org} &nbsp;·&nbsp; {r.note}
                </span>
                <span className="sp-index-meta">{r.dates}</span>
                <i className="ph ph-arrow-right" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        {/* --------------------------------------------------------------- CTA */}
        <section className="sp-wrap-narrow" style={{ paddingBottom: "clamp(40px, 5vw, 62px)" }}>
          <div className="sp-cta" style={{ marginTop: 0 }}>
            <p>Hiring, or stuck on something?</p>
            <div
              style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "11px" }}
            >
              <Link href="/contact" className="sp-btn sp-btn-primary">
                Start a conversation
                <i className="ph ph-arrow-right" aria-hidden="true" />
              </Link>
              {resumeUrl && (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sp-btn sp-btn-ghost"
                >
                  Résumé
                  <i className="ph ph-download-simple" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <PageNext
            current="/"
            note="Or go straight to the detail."
            links={[
              { href: "/work", label: "Work" },
              { href: "/experience", label: "Experience" },
              { href: "/about", label: "About" },
            ]}
          />
        </section>
      </main>
    </PageShell>
  )
}
