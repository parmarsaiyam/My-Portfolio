import type React from "react"
import type { Metadata } from "next"
import { PageShell } from "@/components/site/page-shell"
import { PageHeader } from "@/components/site/page-header"
import { PageOutro } from "@/components/site/page-outro"
import { TILE, type TileName } from "@/components/site/site-config"

export const metadata: Metadata = {
  title: "Education | Saiyam Parmar",
  description:
    "B.E. Information Technology from the University of Mumbai at 8.48/10, plus everything picked up on the job since.",
}

const accent = (color: string) => ({ "--accent-c": color }) as React.CSSProperties

const SNAPSHOTS = [
  {
    color: "var(--purple)",
    icon: "ph-fill ph-graduation-cap",
    tile: "purple" as TileName,
    badge: "Undergraduate",
    metric: "8.48",
    metricNote: "/ 10 CGPA",
    title: "University of Mumbai",
    sub: "B.E. Information Technology",
  },
  {
    color: "var(--green)",
    icon: "ph-fill ph-books",
    tile: "green" as TileName,
    badge: "Continuous",
    metric: "3+",
    metricNote: "years, on the job",
    title: "Self-directed learning",
    sub: "Automation architecture, performance engineering, AI agent development",
  },
]

const COURSEWORK = [
  "Data Structures & Algorithms",
  "Database Management Systems",
  "Software Engineering",
  "Computer Networks",
  "Operating Systems",
  "Web Technologies",
  "Computer Architecture",
]

const SKILLS = [
  "Python",
  "JavaScript",
  "SQL & database design",
  "Web development",
  "System design",
  "Project management",
]

const HIGHLIGHTS: React.ReactNode[] = [
  <>
    Graduated with <strong>8.48 / 10</strong> across the four-year program.
  </>,
  <>
    Delivered a final-year project end to end, from proposal through implementation and
    demonstration.
  </>,
  <>
    Moved straight into a QA engineering role and into{" "}
    <strong>automation within the first year</strong>.
  </>,
]

const PICKED_UP = [
  "Playwright & framework architecture",
  "Cucumber / BDD",
  "k6 & JMeter",
  "Performance engineering",
  "AI agent development",
  "Prompt engineering",
  "CI/CD pipelines",
  "Next.js",
  "WCAG 2.1 AA",
]

function ChipGroup({
  icon,
  title,
  color,
  items,
  marginBottom,
}: {
  icon: string
  title: string
  color: string
  items: string[]
  marginBottom?: string
}) {
  return (
    <div style={{ ...accent(color), marginBottom }}>
      <div className="sp-subhead">
        <i className={icon} />
        <h4>{title}</h4>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {items.map((c) => (
          <span key={c} className="sp-chip">
            {c}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function EducationPage() {
  return (
    <PageShell variant="education">
      <main
        className="sp-wrap sp-page"
      >
        <PageHeader
          emoji="🎓"
          title="Education"
          leadMaxWidth="74ch"
          lead={
            <>
              Four years of{" "}
              <span style={{ color: "var(--purple)", fontWeight: 600 }}>
                information technology
              </span>{" "}
              at Mumbai University: systems, algorithms and software engineering, plus the habit of{" "}
              <span style={{ color: "var(--green)", fontWeight: 600 }}>
                learning whatever the next problem needs
              </span>
              .
            </>
          }
        />

        <div
          className="sp-sec-head sp-sec-head-sm"
          style={{ margin: "clamp(37px, 4.95vw, 55px) 0 clamp(22px, 3.3vw, 31px)" }}
        >
          <h2>Academic Snapshot</h2>
          <span className="sp-sec-rule" />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))",
            gap: "clamp(15.5px, 2.2vw, 22px)",
            marginBottom: "clamp(44px, 6.05vw, 70px)",
          }}
        >
          {SNAPSHOTS.map((s, i) => (
            <div
              key={s.title}
              className="sp-card sp-card-hover rv-scroll-s"
              style={{ ...accent(s.color), animationDelay: `${(i * 0.07).toFixed(2)}s` }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "13px", marginBottom: "20px" }}>
                <span
                  className="sp-iconbox sp-iconbox-sm"
                  style={TILE[s.tile]}
                >
                  <i className={s.icon} />
                </span>
                <span className="sp-badge">{s.badge}</span>
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginBottom: "13px" }}>
                <span className="sp-edu-metric">{s.metric}</span>
                <span style={{ fontSize: "16px", color: "var(--faint)" }}>{s.metricNote}</span>
              </div>
              <div style={{ fontSize: "17.5px", fontWeight: 700, marginBottom: "5.5px" }}>{s.title}</div>
              <div style={{ fontSize: "16px", color: "var(--mute)" }}>{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="sp-sec-head sp-sec-head-sm" style={{ marginBottom: "clamp(22px, 3.3vw, 31px)" }}>
          <h2>Programs</h2>
          <span className="sp-sec-rule" />
        </div>

        <div style={{ display: "grid", gap: "clamp(17.5px, 2.42vw, 24px)" }}>
          <article className="sp-program rv-scroll" style={accent("var(--purple)")}>
            <h3>Bachelor of Engineering in Information Technology</h3>
            <div className="sp-program-org">
              University of Mumbai
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "24px" }}>
              <span className="sp-metapill">
                <i className="ph-fill ph-calendar-blank" style={{ fontSize: "14.5px" }} />
                2019 – 2023
              </span>
              <span className="sp-metapill" style={accent("var(--amber)")}>
                <i className="ph-fill ph-medal" style={{ fontSize: "14.5px" }} />
                CGPA 8.48 / 10
              </span>
              <span className="sp-metaplain">
                <i className="ph-fill ph-map-pin" style={{ fontSize: "14.5px" }} />
                Mumbai, India
              </span>
            </div>
            <p
              style={{
                fontSize: "16.5px",
                color: "var(--mute)",
                margin: "0 0 26px",
                maxWidth: "74ch",
                textWrap: "pretty",
              } as React.CSSProperties}
            >
              Built the foundations I still work from: data structures, databases, networks,
              operating systems and software engineering, alongside a final-year project that
              turned coursework into something that actually ran.
            </p>

            <ChipGroup
              icon="ph-fill ph-book-open-text"
              title="Coursework"
              color="var(--blue)"
              items={COURSEWORK}
              marginBottom="26px"
            />
            <ChipGroup
              icon="ph-fill ph-wrench"
              title="Skills Developed"
              color="var(--green)"
              items={SKILLS}
              marginBottom="26px"
            />

            <div style={accent("var(--amber)")}>
              <div className="sp-subhead">
                <i className="ph-fill ph-sparkle" />
                <h4>Highlights</h4>
              </div>
              <div style={{ display: "grid", gap: "12px" }}>
                {HIGHLIGHTS.map((h, i) => (
                  <div key={i} className="sp-bullet">
                    <i className="ph-fill ph-check-circle" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article
            className="sp-program rv-scroll"
            style={{ ...accent("var(--green)"), animationDelay: ".08s" }}
          >
            <h3>Learning on the Job</h3>
            <div className="sp-program-org">Self-directed · 2023 – present</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "24px" }}>
              <span className="sp-metapill">Ongoing</span>
              <span className="sp-metapill" style={accent("var(--blue)")}>
                Applied in production
              </span>
            </div>
            <p
              style={{
                fontSize: "16.5px",
                color: "var(--mute)",
                margin: "0 0 26px",
                maxWidth: "74ch",
                textWrap: "pretty",
              } as React.CSSProperties}
            >
              Everything I use professionally past the degree came from needing it and going and
              getting it: automation architecture, load modelling, agent design. Each one{" "}
              <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                shipped into a real system
              </strong>{" "}
              rather than staying a tutorial.
            </p>
            <ChipGroup
              icon="ph-fill ph-trend-up"
              title="Picked up since graduating"
              color="var(--orange)"
              items={PICKED_UP}
            />
          </article>
        </div>

        <PageOutro current="/education" />
      </main>
    </PageShell>
  )
}
