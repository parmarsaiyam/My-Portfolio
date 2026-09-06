import type React from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { PageShell } from "@/components/site/page-shell"
import { PageHeader } from "@/components/site/page-header"
import { getDocumentUrl } from "@/lib/cms/store"
import { OG_IMAGE } from "@/lib/site"
import { PageNext } from "@/components/site/page-next"
import { CountUp } from "@/components/site/count-up"
import { JsonLd } from "@/components/site/json-ld"
import { pageSchema } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Experience: QA to Product Engineering | Saiyam Parmar",
  description:
    "Three years across EdTech and AI-driven fintech: Playwright automation, performance budgets enforced in CI/CD, and full-cycle solo product delivery.",
  alternates: { canonical: "/experience" },
  openGraph: {
    type: "profile",
    url: "/experience",
    title: "Experience: QA to Product Engineering | Saiyam Parmar",
    description:
      "Two companies, one pattern: take the part nobody owns, work out how it behaves, and build what it is missing.",
    images: [OG_IMAGE],
  },
}

const accent = (color: string) => ({ "--accent-c": color }) as React.CSSProperties

const STATS: {
  icon: string
  count?: number
  suffix?: string
  value?: string
  label: string
  color: string
}[] = [
  { icon: "ph-fill ph-clock-countdown", count: 3, suffix: "+", label: "Years shipping", color: "var(--blue)" },
  { icon: "ph-fill ph-cube", count: 4, label: "Systems built", color: "var(--purple)" },
  { icon: "ph-fill ph-lightning", count: 80, suffix: "%", label: "Less test-data prep", color: "var(--green)" },
  { icon: "ph-fill ph-gauge", value: "p99", label: "Gated in CI", color: "var(--amber)" },
]

type Job = {
  color: string
  live?: boolean
  dates: string
  kind: { label: string; color: string }
  location: string
  role: string
  org: string
  /** One line: what this role was actually responsible for. */
  scope: string
  bullets: React.ReactNode[]
  /** Case studies that came out of this role. */
  built: { href: string; label: string }[]
  tags: string[]
}

/**
 * Newest first, so the page reads as progression: owning a module, then owning
 * the process, then owning quality and performance for a whole company.
 */
const JOBS: Job[] = [
  {
    color: "var(--blue)",
    live: true,
    dates: "Mar 2026 – Present",
    kind: { label: "Full-time", color: "var(--green)" },
    location: "Mumbai, India",
    role: "Analyst",
    org: "Aithon Solutions, AI-driven fintech in alternative investment markets",
    scope:
      "Single point of contact for product quality and performance across the company, and the one who built the tooling that let it scale.",
    bullets: [
      <>
        Built a <strong>prompt-driven automation framework</strong>: a plain-language request goes
        in, Cucumber features and Playwright code come out and run in CI. Adding coverage stopped
        depending on who can write test code.
      </>,
      <>
        Extended the same agent to draft <strong>developer unit tests</strong>, moving coverage to
        commit time instead of the regression window.
      </>,
      <>
        Own <strong>performance engineering end to end</strong>. k6 profiles at modelled peak, and
        JMeter thresholds in the pipeline, so p95/p99 and throughput regressions fail the build
        rather than reaching production.
      </>,
      <>
        Report trend, ageing and risk data that <strong>release go/no-go decisions</strong> get
        made against.
      </>,
    ],
    built: [
      { href: "/work/prompt-driven-automation", label: "Prompt-Driven Automation Framework" },
      { href: "/work/performance-gate", label: "Performance Gate in CI/CD" },
    ],
    tags: ["Python", "Claude Code", "Playwright", "Cucumber", "k6", "JMeter", "CI/CD"],
  },
  {
    color: "var(--purple)",
    dates: "Aug 2023 – Mar 2026",
    kind: { label: "Full-time", color: "var(--green)" },
    location: "Mumbai, India",
    role: "Senior QA Engineer",
    org: "Zeus Learning Pvt. Ltd., EdTech platforms at scale",
    scope:
      "Owned high-impact modules through to release sign-off, then rebuilt regression around tooling I wrote rather than around headcount.",
    bullets: [
      <>
        Designed <strong>Playwright suites in TypeScript</strong> on the Page Object Model, so
        smoke and regression coverage survived UI churn instead of being rewritten after it.
      </>,
      <>
        Moved the high-risk repetitive manual flows into automation, cutting per-cycle effort and
        making runs repeatable.
      </>,
      <>
        Automated <strong>50+ REST endpoints</strong> across schema, auth, negative and edge cases,
        catching contract breaks before UI work started.
      </>,
      <>
        Wrote Python generators for large, relationally valid datasets: roughly{" "}
        <strong>80% less prep</strong>, and bulk-processing scenarios that could not be exercised
        before finally became testable.
      </>,
      <>
        Validated transactional accuracy in SQL, and ran <strong>WCAG 2.1 AA</strong> checks as
        part of release sign-off.
      </>,
    ],
    built: [{ href: "/work/test-data-generation", label: "Test Data Generation Suite" }],
    tags: ["Playwright", "TypeScript", "Python", "Postman", "MySQL", "WCAG 2.1 AA"],
  },
  {
    color: "var(--green)",
    dates: "2024 – Present",
    kind: { label: "Freelance", color: "var(--amber)" },
    location: "Remote",
    role: "Independent Product Engineer",
    org: "Self-directed client work",
    scope: "Full-cycle delivery for small businesses: the whole problem, not a slice of it.",
    bullets: [
      <>
        Shipped <strong>Kanchan Marble Arts</strong> solo: research, requirements, UI/UX, build,
        testing, deployment, and the scaling since.
      </>,
      <>
        Ran it like a product, not a favour: functional, cross-browser, accessibility and usability
        passes before launch.
      </>,
    ],
    built: [{ href: "/work/kanchan-marble-arts", label: "Kanchan Marble Arts" }],
    tags: ["Next.js", "UI/UX", "SEO", "Deployment"],
  },
]

export default async function ExperiencePage() {
  const resumeUrl = await getDocumentUrl("resume")

  return (
    <PageShell variant="experience">
      <main id="main" className="sp-wrap sp-page">
        <JsonLd
          data={pageSchema({
            path: "/experience",
            name: "Experience: QA to Product Engineering",
            description:
              "Three years across EdTech and AI-driven fintech: automation frameworks, performance gating in CI/CD, and solo product delivery.",
            breadcrumb: [
              { name: "Home", path: "/" },
              { name: "Experience", path: "/experience" },
            ],
          })}
        />
        <PageHeader
          emoji="💼"
          title="Experience"
          lead={
            <>
              Two companies, one pattern: take the part nobody owns,{" "}
              <span style={{ color: "var(--blue)", fontWeight: 600 }}>
                work out how it actually behaves
              </span>
              , build what it is missing, and leave it{" "}
              <span style={{ color: "var(--green)", fontWeight: 600 }}>harder to break</span> than I
              found it.
            </>
          }
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(150px, 45%), 1fr))",
            gap: "clamp(13px, 1.98vw, 17.5px)",
            margin: "clamp(37px, 4.95vw, 55px) 0 clamp(44px, 6.05vw, 70px)",
          }}
        >
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className="sp-statcard rv-scroll-s"
              style={{ ...accent(s.color), animationDelay: `${(i * 0.06).toFixed(2)}s` }}
            >
              <i className={s.icon} style={{ fontSize: "24px", color: s.color }} aria-hidden="true" />
              <div className="sp-statnum">
                {s.count !== undefined ? <CountUp to={s.count} suffix={s.suffix} /> : s.value}
              </div>
              <div className="sp-statlabel">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="sp-sec-head">
          <h2>Work History</h2>
          <span className="sp-sec-rule" />
        </div>

        <div className="sp-timeline">
          <div aria-hidden="true" className="sp-timeline-line" />

          {JOBS.map((job, i) => (
            <article
              key={job.role}
              className="sp-job rv-scroll"
              style={{
                ...accent(job.color),
                marginBottom: i < JOBS.length - 1 ? "clamp(17.5px, 2.42vw, 24px)" : undefined,
              }}
            >
              <span
                aria-hidden="true"
                className={`sp-job-dot${job.live ? " sp-job-dot-live" : ""}`}
              />

              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "17.5px" }}>
                <span className="sp-metapill">
                  <i className="ph-fill ph-calendar-blank" style={{ fontSize: "14.5px" }} aria-hidden="true" />
                  {job.dates}
                </span>
                <span className="sp-metapill" style={accent(job.kind.color)}>
                  {job.kind.label}
                </span>
                <span className="sp-metaplain">
                  <i className="ph-fill ph-map-pin" style={{ fontSize: "14.5px" }} aria-hidden="true" />
                  {job.location}
                </span>
              </div>

              <h3>{job.role}</h3>
              <div className="sp-job-org">{job.org}</div>
              <p style={{ fontSize: "16.5px", color: "var(--mute)", margin: "0 0 20px", maxWidth: "74ch" }}>
                {job.scope}
              </p>

              <div style={{ display: "grid", gap: "13px", marginBottom: "24px" }}>
                {job.bullets.map((b, bi) => (
                  <div key={bi} className="sp-bullet">
                    <i className="ph-fill ph-check-circle" aria-hidden="true" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              {/* Straight from the role to the system that came out of it. */}
              <div className="sp-related">
                Built here
                {job.built.map((b) => (
                  <Link key={b.href} href={b.href}>
                    {b.label}
                    <i className="ph ph-arrow-right" aria-hidden="true" />
                  </Link>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "9px" }}>
                {job.tags.map((t) => (
                  <span key={t} className="sp-tagpill">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="sp-cta">
          <p>{resumeUrl ? "Prefer the one-page version?" : "Seen enough?"}</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "11px" }}>
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sp-btn sp-btn-primary"
              >
                Download Résumé
                <i className="ph ph-download-simple" aria-hidden="true" />
              </a>
            )}
            <Link
              href="/contact"
              className={resumeUrl ? "sp-btn sp-btn-ghost" : "sp-btn sp-btn-primary"}
            >
              Start a conversation
              <i className="ph ph-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <PageNext
          current="/experience"
          note="The systems these roles produced, in detail."
          links={[
            { href: "/work", label: "Projects" },
            { href: "/about", label: "About me" },
          ]}
        />
      </main>
    </PageShell>
  )
}
