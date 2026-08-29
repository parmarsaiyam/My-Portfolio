import type React from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { PageShell } from "@/components/site/page-shell"
import { PageHeader } from "@/components/site/page-header"
import { RESUME_URL } from "@/components/site/site-config"
import { ScrollReward } from "@/components/site/scroll-reward"
import { CountUp } from "@/components/site/count-up"

export const metadata: Metadata = {
  title: "Experience | Saiyam Parmar",
  description:
    "Three years across EdTech and AI fintech — automation frameworks, performance gating in CI/CD, and solo product delivery.",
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
  { icon: "ph-fill ph-cube", count: 4, label: "Products built", color: "var(--purple)" },
  { icon: "ph-fill ph-lightning", count: 80, suffix: "%", label: "Less manual prep", color: "var(--green)" },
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
  summary: string
  bullets: React.ReactNode[]
  tags: string[]
}

const JOBS: Job[] = [
  {
    color: "var(--blue)",
    live: true,
    dates: "Mar 2026 — Present",
    kind: { label: "Full-time", color: "var(--green)" },
    location: "Mumbai, India",
    role: "Analyst",
    org: "Aithon Solutions — AI-driven fintech, alternative investment markets",
    summary:
      "Single point of contact for product quality and performance across the company — and the person who built the tooling that makes it scale.",
    bullets: [
      <>
        Built a <strong>prompt-driven automation framework</strong>: an LLM interprets a
        plain-language request, plans the scenarios, and emits Cucumber features and Playwright
        code that run in CI with Allure reporting.
      </>,
      <>
        Extended the same agent to generate <strong>developer unit tests</strong>, moving coverage
        to commit time instead of the regression window.
      </>,
      <>
        Own <strong>performance engineering end to end</strong> — k6 load, stress and soak profiles
        at modelled peak concurrency, with p95/p99 and throughput budgets enforced in the pipeline.
      </>,
      <>
        Wired JMeter into CI/CD so response-time and throughput regressions{" "}
        <strong>fail the build</strong> rather than reaching production.
      </>,
      <>
        Report trend, ageing and risk data that shapes <strong>release go/no-go decisions</strong>.
      </>,
    ],
    tags: [
      "Python",
      "Claude Code",
      "Playwright",
      "Cucumber",
      "Allure",
      "k6",
      "JMeter",
      "CI/CD",
      "REST",
      "SQL",
    ],
  },
  {
    color: "var(--purple)",
    dates: "Aug 2023 — Mar 2026",
    kind: { label: "Full-time", color: "var(--green)" },
    location: "Mumbai, India",
    role: "Senior QA Engineer",
    org: "Zeus Learning Pvt. Ltd. — EdTech platforms at scale",
    summary:
      "Owned high-impact modules through to release sign-off and rebuilt the regression process around automation instead of headcount.",
    bullets: [
      <>
        Designed and maintained <strong>Playwright suites in TypeScript</strong> on the Page Object
        Model — smoke and regression coverage of critical journeys, built for low maintenance.
      </>,
      <>
        Converted the high-risk repetitive manual flows into automation, cutting per-cycle effort
        and making runs repeatable.
      </>,
      <>
        Automated <strong>50+ REST endpoints</strong> in Postman across schema, status, auth,
        negative and edge cases, surfacing contract breaks before UI work began.
      </>,
      <>
        Wrote Python utilities that generate large, relationally valid datasets — roughly{" "}
        <strong>80% less test-data preparation</strong> and previously blocked bulk-processing
        scenarios unblocked.
      </>,
      <>
        Validated transactional accuracy in SQL/MySQL, and ran <strong>WCAG 2.1 AA</strong>{" "}
        accessibility validation as part of release sign-off.
      </>,
    ],
    tags: [
      "Playwright",
      "TypeScript",
      "Python",
      "Postman",
      "MySQL",
      "Git",
      "Jira",
      "BrowserStack",
      "WCAG 2.1 AA",
    ],
  },
  {
    color: "var(--green)",
    dates: "2024 — Present",
    kind: { label: "Freelance", color: "var(--amber)" },
    location: "Remote",
    role: "Independent Product Engineer",
    org: "Self-directed client work",
    summary: "Full-cycle delivery for small businesses — the whole role, not a slice of it.",
    bullets: [
      <>
        Shipped <strong>Kanchan Marble Arts</strong> solo: market research, requirements, UI/UX,
        build, testing, deployment and ongoing scaling.
      </>,
      <>
        Ran it like a product — functional, regression, cross-browser, accessibility and usability
        passes before launch.
      </>,
    ],
    tags: ["Next.js", "UI/UX", "SEO", "Deployment"],
  },
]

export default function ExperiencePage() {
  return (
    <PageShell variant="experience">
      <main
        className="sp-wrap sp-page"
      >
        <PageHeader
          emoji="💼"
          title="Experience"
          lead={
            <>
              Two teams, one pattern — take a piece of the product,{" "}
              <span style={{ color: "var(--blue)", fontWeight: 600 }}>own it end to end</span>, ship
              it, and leave the system{" "}
              <span style={{ color: "var(--green)", fontWeight: 600 }}>
                measurably harder to break
              </span>{" "}
              than it was.
            </>
          }
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(150px, 45%), 1fr))",
            gap: "clamp(12px, 1.8vw, 16px)",
            margin: "clamp(34px, 4.5vw, 50px) 0 clamp(40px, 5.5vw, 64px)",
          }}
        >
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className="sp-statcard rv-scroll-s"
              style={{ ...accent(s.color), animationDelay: `${(i * 0.06).toFixed(2)}s` }}
            >
              <i className={s.icon} style={{ fontSize: "22px", color: s.color }} />
              <div className="sp-statnum">
                {s.count !== undefined ? (
                  <CountUp to={s.count} suffix={s.suffix} />
                ) : (
                  s.value
                )}
              </div>
              <div className="sp-statlabel">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="sp-sec-head sp-sec-head-sm" style={{ marginBottom: "clamp(24px, 3.5vw, 34px)" }}>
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
                marginBottom: i < JOBS.length - 1 ? "clamp(16px, 2.2vw, 22px)" : undefined,
              }}
            >
              <span
                aria-hidden="true"
                className={`sp-job-dot${job.live ? " sp-job-dot-live" : ""}`}
              />

              <div style={{ display: "flex", flexWrap: "wrap", gap: "9px", marginBottom: "16px" }}>
                <span className="sp-metapill">
                  <i className="ph-fill ph-calendar-blank" style={{ fontSize: "13px" }} />
                  {job.dates}
                </span>
                <span className="sp-metapill" style={accent(job.kind.color)}>
                  {job.kind.label}
                </span>
                <span className="sp-metaplain">
                  <i className="ph-fill ph-map-pin" style={{ fontSize: "13px" }} />
                  {job.location}
                </span>
              </div>

              <h3>{job.role}</h3>
              <div className="sp-job-org">{job.org}</div>
              <p style={{ fontSize: "15px", color: "var(--mute)", margin: "0 0 20px", maxWidth: "74ch" }}>
                {job.summary}
              </p>

              <div style={{ display: "grid", gap: "12px", marginBottom: "22px" }}>
                {job.bullets.map((b, bi) => (
                  <div key={bi} className="sp-bullet">
                    <i className="ph-fill ph-check-circle" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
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
          <p>Want the one-page version?</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px" }}>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sp-btn sp-btn-primary"
            >
              Download Résumé
              <i className="ph ph-download-simple" />
            </a>
            <Link href="/projects" className="sp-btn sp-btn-ghost">
              See the projects
              <i className="ph ph-arrow-right" />
            </Link>
          </div>
        </div>

        <ScrollReward
          title="Three years, end to end"
          body="You have now seen every role, every system and every number behind them. The projects page shows how the biggest of them was actually built."
        >
          <Link href="/projects" className="sp-btn sp-btn-primary">
            See how it was built
            <i className="ph ph-arrow-right" />
          </Link>
        </ScrollReward>
      </main>
    </PageShell>
  )
}
