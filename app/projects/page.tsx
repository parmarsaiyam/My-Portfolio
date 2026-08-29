import type React from "react"
import { Fragment } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { PageShell } from "@/components/site/page-shell"
import { PageHeader } from "@/components/site/page-header"
import { ImageSlot } from "@/components/site/image-slot"
import { ProjectGallery } from "@/components/site/project-gallery"
import { PageOutro } from "@/components/site/page-outro"
import { TILE, type TileName } from "@/components/site/site-config"
import { getImages } from "@/lib/cms/store"

export const metadata: Metadata = {
  title: "Projects | Saiyam Parmar",
  description:
    "Four systems designed and built end to end: a prompt-driven automation framework, a CI performance gate, a live business product, and a test data suite.",
}

const accent = (color: string) => ({ "--accent-c": color }) as React.CSSProperties

type Feature = {
  icon: string
  tile: TileName
  kicker?: string
  kickerColor?: string
  title: string
  note: string
}

function FeatureTile({ f, delay }: { f: Feature; delay: string }) {
  return (
    <div
      className="sp-feature rv-scroll-s"
      style={{ ...accent(f.kickerColor ?? "var(--blue)"), animationDelay: delay }}
    >
      <span className="sp-iconbox" style={TILE[f.tile]}>
        <i className={f.icon} />
      </span>
      {f.kicker ? (
        <div className="sp-feature-kicker">{f.kicker}</div>
      ) : (
        <div style={{ height: "17.5px" }} />
      )}
      <div className="sp-feature-title">{f.title}</div>
      <div className="sp-feature-note">{f.note}</div>
    </div>
  )
}

function Tags({ items, marginBottom }: { items: string[]; marginBottom?: string }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "9px", marginBottom }}>
      {items.map((t) => (
        <span key={t} className="sp-tagpill">
          {t}
        </span>
      ))}
    </div>
  )
}

const FRAMEWORK_FEATURES: Feature[] = [
  {
    icon: "ph-fill ph-chat-text",
    tile: "purple",
    kicker: "Input",
    kickerColor: "var(--purple)",
    title: "Plain prompt",
    note: "One sentence, from anyone on the team",
  },
  {
    icon: "ph-fill ph-brain",
    tile: "orange",
    kicker: "Brain",
    kickerColor: "var(--orange)",
    title: "Claude Code / LLM",
    note: "Resolves intent, plans coverage, authors steps",
  },
  {
    icon: "ph-fill ph-list-dashes",
    tile: "green",
    kicker: "Structure",
    kickerColor: "var(--green)",
    title: "Cucumber",
    note: "Readable features, versioned in git",
  },
  {
    icon: "ph-fill ph-browsers",
    tile: "blue",
    kicker: "Runner",
    kickerColor: "var(--blue)",
    title: "Playwright",
    note: "Cross-browser, in CI or on demand",
  },
  {
    icon: "ph-fill ph-chart-donut",
    tile: "rose",
    kicker: "Output",
    kickerColor: "var(--rose)",
    title: "Allure",
    note: "Traces and evidence the team reads unaided",
  },
]

const PERF_FEATURES: Feature[] = [
  {
    icon: "ph-fill ph-gauge",
    tile: "purple",
    kickerColor: "var(--purple)",
    title: "k6 profiles",
    note: "Load, stress and soak at modelled peak",
  },
  {
    icon: "ph-fill ph-speedometer",
    tile: "rose",
    kickerColor: "var(--rose)",
    title: "JMeter in CI",
    note: "Response-time and throughput thresholds gate the build",
  },
  {
    icon: "ph-fill ph-chart-line-up",
    tile: "amber",
    kickerColor: "var(--amber)",
    title: "p95 / p99",
    note: "Tracked release over release against SLAs",
  },
  {
    icon: "ph-fill ph-stack",
    tile: "blue",
    kickerColor: "var(--blue)",
    title: "Capacity",
    note: "Numbers that scaling decisions get made against",
  },
]

const DATA_FEATURES: Feature[] = [
  {
    icon: "ph-fill ph-file-py",
    tile: "amber",
    kickerColor: "var(--amber)",
    title: "Python generators",
    note: "Configurable volume and shape, run on demand",
  },
  {
    icon: "ph-fill ph-database",
    tile: "rose",
    kickerColor: "var(--rose)",
    title: "Relational validity",
    note: "Foreign keys and constraints hold across tables",
  },
  {
    icon: "ph-fill ph-lightning",
    tile: "green",
    kickerColor: "var(--green)",
    title: "80% less prep",
    note: "Setup time removed from every cycle",
  },
]

const KANCHAN_STEPS = [
  { icon: "ph-fill ph-magnifying-glass", label: "Research", color: "var(--purple)" },
  { icon: "ph-fill ph-pen-nib", label: "UI / UX", color: "var(--rose)" },
  { icon: "ph-fill ph-code", label: "Build", color: "var(--blue)" },
  { icon: "ph-fill ph-check-circle", label: "Test", color: "var(--amber)" },
  { icon: "ph-fill ph-rocket-launch", label: "Deploy", color: "var(--green)" },
]

const PIPELINE = [
  { label: "prompt", color: "var(--purple)", bold: true },
  { label: "plan", color: "var(--orange)" },
  { label: "generate", color: "var(--green)" },
  { label: "run", color: "var(--blue)" },
  { label: "report", color: "var(--rose)", bold: true },
]

const OUTCOMES = [
  {
    icon: "ph-fill ph-warning-circle",
    label: "Why",
    color: "var(--amber)",
    body: "Coverage was bounded by how many people could write Playwright by hand.",
  },
  {
    icon: "ph-fill ph-check-circle",
    label: "Now",
    color: "var(--green)",
    body: "Anyone adds coverage in a sentence. The bottleneck left the tooling entirely.",
  },
  {
    icon: "ph-fill ph-compass-tool",
    label: "Design call",
    color: "var(--blue)",
    body: "Output is real code in the repo, so it is reviewable, editable and diffable. Not a black box.",
  },
]

const featureGrid = (min: string) =>
  ({
    display: "grid",
    gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}, 100%), 1fr))`,
    gap: "14.5px",
    marginBottom: "29px",
  }) as React.CSSProperties

const SLOTS = [
  "project-framework",
  "project-performance",
  "project-kanchan",
  "project-kanchan-live",
  "project-datatools",
] as const

export default async function ProjectsPage() {
  const images = await getImages([...SLOTS])

  return (
    <PageShell variant="projects">
      <main
        className="sp-wrap sp-page"
      >
        <PageHeader
          emoji="🛠️"
          title="Projects"
          leadMaxWidth="72ch"
          lead={
            <>
              Four things I designed and built{" "}
              <span style={{ color: "var(--blue)", fontWeight: 600 }}>end to end</span>. Each one
              replaced a process nobody wanted to keep doing by hand.
            </>
          }
        />

        <div
          style={{
            display: "grid",
            gap: "clamp(20px, 2.86vw, 29px)",
            marginTop: "clamp(37px, 4.95vw, 55px)",
          }}
        >
          {/* ------------------------------------------------------ Framework */}
          <article id="framework" className="sp-project rv-scroll" style={accent("var(--blue)")}>
            <div className="sp-project-shot">
              <ImageSlot {...images["project-framework"]} fit="contain" />
            </div>
            <div className="sp-project-body">
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "17.5px" }}>
                <span className="sp-badge">
                  <i className="ph-fill ph-star" style={{ fontSize: "13px" }} />
                  Flagship
                </span>
                <span className="sp-badge" style={accent("var(--green)")}>
                  In Production
                </span>
              </div>
              <h2>Prompt-Driven Automation Framework</h2>
              <p
                style={{
                  fontSize: "17.5px",
                  color: "var(--mute)",
                  margin: "0 0 26px",
                  maxWidth: "72ch",
                  textWrap: "pretty",
                } as React.CSSProperties}
              >
                A QA, or anyone on the team, writes what they want tested in plain language. The
                framework interprets it, plans the scenarios, writes the code, runs it and reports
                back.{" "}
                <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                  No scripting knowledge, no handoff, no waiting on me.
                </strong>
              </p>

              <div style={featureGrid("220px")}>
                {FRAMEWORK_FEATURES.map((f, i) => (
                  <FeatureTile key={f.title} f={f} delay={`${(i * 0.05).toFixed(2)}s`} />
                ))}
              </div>

              <div className="sp-pipeline" style={{ marginBottom: "29px" }}>
                {PIPELINE.map((s, i) => (
                  <Fragment key={s.label}>
                    <span style={{ color: s.color, fontWeight: s.bold ? 700 : undefined }}>
                      {s.label}
                    </span>
                    {i < PIPELINE.length - 1 && <i className="ph ph-arrow-right" />}
                  </Fragment>
                ))}
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
                  gap: "22px",
                  marginBottom: "26px",
                }}
              >
                {OUTCOMES.map((o) => (
                  <div key={o.label}>
                    <div style={{ display: "flex", alignItems: "center", gap: "9px", marginBottom: "9px" }}>
                      <i className={o.icon} style={{ fontSize: "16.5px", color: o.color }} />
                      <span
                        style={{
                          fontSize: "12.5px",
                          fontWeight: 700,
                          letterSpacing: ".11em",
                          textTransform: "uppercase",
                          color: o.color,
                        }}
                      >
                        {o.label}
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: "16px", color: "var(--mute)" }}>{o.body}</p>
                  </div>
                ))}
              </div>

              <Tags items={["Claude Code", "Playwright", "Cucumber", "Allure", "TypeScript", "CI/CD"]} />
            </div>
          </article>

          {/* ---------------------------------------------------- Performance */}
          <article id="performance" className="sp-project rv-scroll" style={accent("var(--amber)")}>
            <div className="sp-project-shot">
              <ImageSlot {...images["project-performance"]} fit="contain" />
            </div>
            <div className="sp-project-body">
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "17.5px" }}>
                <span className="sp-badge">Platform</span>
                <span className="sp-badge" style={accent("var(--green)")}>
                  In Production
                </span>
              </div>
              <h2>Performance Gate in CI/CD</h2>
              <p
                style={{
                  fontSize: "17.5px",
                  color: "var(--mute)",
                  margin: "0 0 26px",
                  maxWidth: "72ch",
                  textWrap: "pretty",
                } as React.CSSProperties}
              >
                Latency budgets live in the pipeline instead of a spreadsheet. Load, stress and soak
                profiles model real peak concurrency, and{" "}
                <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                  a regression fails the build
                </strong>{" "}
                before anyone downstream feels it.
              </p>

              <div style={featureGrid("198px")}>
                {PERF_FEATURES.map((f, i) => (
                  <FeatureTile key={f.title} f={f} delay={`${(i * 0.05).toFixed(2)}s`} />
                ))}
              </div>

              <Tags items={["k6", "JMeter", "CI/CD", "REST", "SLA design"]} />
            </div>
          </article>

          {/* -------------------------------------------------------- Kanchan */}
          <article id="kanchan" className="sp-project rv-scroll" style={accent("var(--green)")}>
            <div className="sp-project-shot">
              <ProjectGallery
                label="Kanchan Marble Arts"
                images={[images["project-kanchan"], images["project-kanchan-live"]]}
                autoPlayMs={4000}
                fit="contain"
              />
            </div>
            <div className="sp-project-body">
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "17.5px" }}>
                <span className="sp-badge">Shipped Solo</span>
                <span className="sp-badge" style={accent("var(--blue)")}>
                  Live
                </span>
              </div>
              <h2>Kanchan Marble Arts</h2>
              <p
                style={{
                  fontSize: "17.5px",
                  color: "var(--mute)",
                  margin: "0 0 26px",
                  maxWidth: "72ch",
                  textWrap: "pretty",
                } as React.CSSProperties}
              >
                A real business product taken from nothing to production{" "}
                <strong style={{ color: "var(--ink)", fontWeight: 600 }}>by one person</strong>:
                market research, requirements, information architecture, UI, build, testing,
                deployment and the scaling afterwards.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(140px, 45%), 1fr))",
                  gap: "14.5px",
                  marginBottom: "29px",
                }}
              >
                {KANCHAN_STEPS.map((s, i) => (
                  <div
                    key={s.label}
                    className="sp-step rv-scroll-s"
                    style={{ ...accent(s.color), animationDelay: `${(i * 0.05).toFixed(2)}s` }}
                  >
                    <i className={s.icon} />
                    <div>{s.label}</div>
                  </div>
                ))}
              </div>

              <Tags
                items={["Next.js", "UI/UX", "SEO", "Accessibility", "Deployment"]}
                marginBottom="26px"
              />

              <a
                href="https://kanchanmarblearts.com"
                target="_blank"
                rel="noopener noreferrer"
                className="sp-btn sp-btn-green"
              >
                kanchanmarblearts.com
                <i className="ph ph-arrow-up-right" />
              </a>
            </div>
          </article>

          {/* ------------------------------------------------------ Data tools */}
          <article id="datatools" className="sp-project rv-scroll" style={accent("var(--rose)")}>
            <div className="sp-project-shot">
              <ImageSlot {...images["project-datatools"]} fit="contain" />
            </div>
            <div className="sp-project-body">
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "17.5px" }}>
                <span className="sp-badge">Internal Tooling</span>
              </div>
              <h2>Test Data Generation Suite</h2>
              <p
                style={{
                  fontSize: "17.5px",
                  color: "var(--mute)",
                  margin: "0 0 26px",
                  maxWidth: "72ch",
                  textWrap: "pretty",
                } as React.CSSProperties}
              >
                Python utilities that produce large, relationally valid datasets on demand. Cut
                test-data preparation by{" "}
                <strong style={{ color: "var(--ink)", fontWeight: 600 }}>roughly 80%</strong> and
                unblocked bulk-processing scenarios that were previously impossible to exercise.
              </p>

              <div style={featureGrid("198px")}>
                {DATA_FEATURES.map((f, i) => (
                  <FeatureTile key={f.title} f={f} delay={`${(i * 0.05).toFixed(2)}s`} />
                ))}
              </div>

              <Tags items={["Python", "SQL", "MySQL", "Data modelling"]} />
            </div>
          </article>
        </div>

        <div className="sp-cta">
          <p>Got something to build?</p>
          <Link href="/contact" className="sp-btn sp-btn-primary">
            Get in touch
            <i className="ph ph-arrow-right" />
          </Link>
        </div>

        <PageOutro current="/projects" />
      </main>
    </PageShell>
  )
}
