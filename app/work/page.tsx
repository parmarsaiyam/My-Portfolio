import type { Metadata } from "next"
import Link from "next/link"
import type React from "react"
import { PageShell } from "@/components/site/page-shell"
import { PageHeader } from "@/components/site/page-header"
import { ImageSlot } from "@/components/site/image-slot"
import { ProjectGallery } from "@/components/site/project-gallery"
import { PageNext } from "@/components/site/page-next"
import { Reveal } from "@/components/site/reveal"
import { PROJECTS } from "@/lib/projects"
import { getImages } from "@/lib/cms/store"
import { OG_IMAGE } from "@/lib/site"
import { JsonLd } from "@/components/site/json-ld"
import { workIndexSchema } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Work: Automation, Performance & Product | Saiyam Parmar",
  description:
    "Four systems built end to end: a prompt-driven test automation framework, a CI performance gate, a business product shipped solo, and a Python test data suite.",
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    url: "/work",
    title: "Work: Automation, Performance & Product | Saiyam Parmar",
    description:
      "Four case studies, each with the problem, the decisions and what they cost, and the outcome.",
    images: [OG_IMAGE],
  },
}

const accent = (color: string) => ({ "--accent-c": color }) as React.CSSProperties

export default async function ProjectsPage() {
  const images = await getImages(PROJECTS.flatMap((p) => p.slots))

  return (
    <PageShell variant="projects">
      <main id="main" className="sp-wrap sp-page">
        <JsonLd data={workIndexSchema()} />
        <PageHeader
          emoji="🛠️"
          title="Work"
          leadMaxWidth="70ch"
          lead={
            <>
              Four systems, built{" "}
              <span style={{ color: "var(--amber)", fontWeight: 600 }}>end to end</span>. Each one
              started as something people were quietly working around. Every case study says what
              the problem was, what I decided, and what it cost.
            </>
          }
        />

        {/* Scan first, read second. */}
        <div
          className="sp-index"
          style={{ ...accent("var(--amber)"), marginTop: "var(--sp-7)" }}
        >
          {PROJECTS.map((p, i) => (
            <Link key={p.slug} href={`/work/${p.slug}`} className="sp-index-row">
              <span className="sp-index-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="sp-index-title">{p.title}</span>
              <span className="sp-index-note">{p.indexNote}</span>
              <i className="ph ph-arrow-right" aria-hidden="true" />
            </Link>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gap: "var(--sp-6)",
            marginTop: "var(--sp-8)",
          }}
        >
          {PROJECTS.map((p, i) => {
            const shots = p.slots.map((k) => images[k])
            return (
              <Reveal key={p.slug} delay={i * 0.05}>
                <article className="sp-workcard sp-spot" style={accent(p.accent)}>
                  <div className="sp-workcard-body">
                    <div className="sp-kicker">{p.kicker}</div>
                    <h2>
                      <Link href={`/work/${p.slug}`}>{p.title}</Link>
                    </h2>
                    <p>{p.lead}</p>

                    <div className="sp-workcard-out">
                      <b>Result</b>
                      <span>{p.result}</span>
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "7.5px" }}>
                      {p.tags.map((t) => (
                        <span key={t} className="sp-tag">
                          {t}
                        </span>
                      ))}
                    </div>

                    {p.live && (
                      <a
                        href={p.live.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sp-livelink"
                        style={{ position: "relative", zIndex: 1 }}
                      >
                        <span className="sp-blip" />
                        {p.live.label}
                        <i className="ph ph-arrow-up-right" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <div className="sp-workcard-shot">
                    {shots.length > 1 ? (
                      <ProjectGallery
                        label={p.title}
                        images={shots}
                        autoPlayMs={p.autoPlayMs}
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
                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="sp-cta">
          <p>Got a problem that needs someone to own it?</p>
          <Link href="/contact" className="sp-btn sp-btn-primary">
            Start a conversation
            <i className="ph ph-arrow-right" aria-hidden="true" />
          </Link>
        </div>

        <PageNext
          current="/work"
          note="Where these were built, and who built them."
          links={[
            { href: "/experience", label: "Experience" },
            { href: "/about", label: "About me" },
          ]}
        />
      </main>
    </PageShell>
  )
}
