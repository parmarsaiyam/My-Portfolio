import type React from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PageShell } from "@/components/site/page-shell"
import { ImageSlot } from "@/components/site/image-slot"
import { ProjectGallery } from "@/components/site/project-gallery"
import { PageNext } from "@/components/site/page-next"
import { JsonLd } from "@/components/site/json-ld"
import { projectSchema } from "@/lib/seo"
import { FrameworkDemo } from "@/components/site/framework-demo"
import { PROJECTS, PROJECT_MAP, neighbours, type Project } from "@/lib/projects"
import { getImages } from "@/lib/cms/store"
import { OG_IMAGE } from "@/lib/site"

const accent = (color: string) => ({ "--accent-c": color }) as React.CSSProperties

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = PROJECT_MAP[params.slug]
  if (!p) return {}

  /* The case study is optimised for its own subject rather than for the word
     "portfolio": someone searching for a performance gate in CI should land on
     the performance gate, not on the index. */
  const title = `${p.seoTitle ?? p.title} | Saiyam Parmar`
  const description = p.seoDescription ?? p.lead

  return {
    title,
    description,
    keywords: [...p.topics, ...p.tags, "Saiyam Parmar", "case study"],
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      type: "article",
      url: `/work/${p.slug}`,
      title,
      description,
      authors: ["Saiyam Parmar"],
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  }
}

/** A titled block. Every section on the page is one of these. */
function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="sp-case-sec rv-scroll">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="sp-prose">
      {paragraphs.map((t) => (
        <p key={t.slice(0, 24)}>{t}</p>
      ))}
    </div>
  )
}

function NoteList({ items, icon }: { items: string[]; icon: string }) {
  return (
    <ul className="sp-notelist">
      {items.map((t) => (
        <li key={t.slice(0, 24)}>
          <i className={icon} aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  )
}

/** What the site changed for the business, without inventing figures for it. */
function KanchanBeforeAfter() {
  return (
    <div className="sp-ba">
      <div className="sp-ba-panel sp-ba-before">
        <h3>
          <i className="ph-fill ph-circle-dashed" aria-hidden="true" />
          Before
        </h3>
        <ul>
          <li>Offline only, found by word of mouth or not at all.</li>
          <li>No way for a customer to see finished work before calling.</li>
          <li>Competitors owned every relevant local search.</li>
          <li>Nobody in the business who could build or maintain anything.</li>
        </ul>
      </div>
      <div className="sp-ba-panel sp-ba-after">
        <h3>
          <i className="ph-fill ph-check-circle" aria-hidden="true" />
          After
        </h3>
        <ul>
          <li>A product that can be found, structured around what people search for.</li>
          <li>Work visible before the first phone call.</li>
          <li>Fast on the mid-range phones customers actually use.</li>
          <li>Runs without a developer on call, and I still maintain it.</li>
        </ul>
      </div>
    </div>
  )
}

function Flow({ flow, color }: { flow: NonNullable<Project["flow"]>; color: string }) {
  return (
    <div className="sp-flow" style={accent(color)}>
      {flow.stages.map((s, i) => (
        <div
          key={s.label}
          className="sp-flow-stage rv-scroll-s"
          style={
            { "--stage-c": s.color, animationDelay: `${(i * 0.05).toFixed(2)}s` } as React.CSSProperties
          }
        >
          <i className={s.icon} aria-hidden="true" />
          <span className="sp-flow-n">{String(i + 1).padStart(2, "0")}</span>
          <b>{s.label}</b>
          <span>{s.note}</span>
        </div>
      ))}
    </div>
  )
}

export default async function CaseStudyPage({ params }: { params: { slug: string } }) {
  const project = PROJECT_MAP[params.slug]
  if (!project) notFound()

  const images = await getImages(project.slots)
  const shots = project.slots.map((k) => images[k])
  const { prev, next } = neighbours(project.slug)

  return (
    <PageShell variant="projects">
      <main id="main" className="sp-wrap sp-page" style={accent(project.accent)}>
        <JsonLd data={projectSchema(project)} />

        <nav className="sp-crumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/work">Work</Link>
            </li>
            <li aria-current="page">{project.title}</li>
          </ol>
        </nav>

        <div className="sp-case-head">
          <p className="sp-page-eyebrow" style={{ color: project.accent }}>
            {project.kicker}
          </p>
          <h1 className="sp-page-h1">{project.title}</h1>
          <p className="sp-case-lead">{project.lead}</p>
        </div>

        <dl className="sp-case-meta">
          {project.meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="sp-case-shot">
          {shots.length > 1 ? (
            <ProjectGallery
              label={project.title}
              images={shots}
              autoPlayMs={project.autoPlayMs}
              fit="contain"
            />
          ) : (
            <ImageSlot
              placeholder={shots[0].placeholder}
              src={shots[0].src}
              alt={shots[0].alt}
              fit="contain"
            />
          )}
        </div>

        <Section id="problem" title="The problem">
          <Prose paragraphs={project.problem} />
        </Section>

        {project.context && (
          <Section id="context" title="Context and constraints">
            <Prose paragraphs={project.context} />
          </Section>
        )}

        <Section id="approach" title="Approach">
          <Prose paragraphs={project.approach} />
        </Section>

        {project.flow && (
          <Section id="how" title={project.flow.title}>
            <Flow flow={project.flow} color={project.accent} />
          </Section>
        )}

        {project.slug === "prompt-driven-automation" && (
          <Section id="demo" title="Watch one go through">
            <FrameworkDemo />
          </Section>
        )}

        {project.slug === "kanchan-marble-arts" && (
          <Section id="change" title="What changed">
            <KanchanBeforeAfter />
          </Section>
        )}

        <Section id="decisions" title="Key decisions">
          <div>
            {project.decisions.map((d) => (
              <div key={d.title} className="sp-decision rv-scroll">
                <h3>{d.title}</h3>
                <p>{d.body}</p>
                {d.cost && (
                  <span className="sp-decision-cost">
                    <b>Cost</b>
                    {d.cost}
                  </span>
                )}
              </div>
            ))}
          </div>
        </Section>

        <Section id="outcome" title="Outcome">
          <Prose paragraphs={project.outcome} />
        </Section>

        {project.learnings && (
          <Section id="learnings" title="What I took from it">
            <NoteList items={project.learnings} icon="ph-fill ph-lightbulb" />
          </Section>
        )}

        {project.improve && (
          <Section id="next" title="What I'd improve">
            <NoteList items={project.improve} icon="ph-fill ph-arrow-bend-right-up" />
          </Section>
        )}

        <div style={{ display: "flex", flexWrap: "wrap", gap: "9px", marginBottom: "var(--sp-5)" }}>
          {project.tags.map((t) => (
            <span key={t} className="sp-tagpill">
              {t}
            </span>
          ))}
        </div>

        <div className="sp-related">
          Built at
          <Link href="/experience">
            {project.builtAt}
            <i className="ph ph-arrow-right" aria-hidden="true" />
          </Link>
          {project.live && (
            <a href={project.live.href} target="_blank" rel="noopener noreferrer">
              {project.live.label}
              <i className="ph ph-arrow-up-right" aria-hidden="true" />
            </a>
          )}
        </div>

        <nav className="sp-projnav" aria-label="Other case studies">
          {prev && (
            <Link href={`/work/${prev.slug}`}>
              <i className="ph ph-arrow-left" aria-hidden="true" />
              {prev.title}
            </Link>
          )}
          {next && (
            <Link href={`/work/${next.slug}`}>
              {next.title}
              <i className="ph ph-arrow-right" aria-hidden="true" />
            </Link>
          )}
          <Link href="/work" className="sp-projnav-end">
            <i className="ph ph-list-dashes" aria-hidden="true" />
            All work
          </Link>
        </nav>

        <div className="sp-cta">
          <p>Want this kind of thing built for you?</p>
          <Link href="/contact" className="sp-btn sp-btn-primary">
            Start a conversation
            <i className="ph ph-arrow-right" aria-hidden="true" />
          </Link>
        </div>

        <PageNext
          current={`/work/${project.slug}`}
          note="Where this was built, and who built it."
          links={[
            { href: "/experience", label: "Experience" },
            { href: "/about", label: "About me" },
          ]}
        />
      </main>
    </PageShell>
  )
}
