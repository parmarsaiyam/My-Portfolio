import type React from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { PageShell } from "@/components/site/page-shell"
import { PageHeader } from "@/components/site/page-header"
import { ImageSlot } from "@/components/site/image-slot"
import { PageNext } from "@/components/site/page-next"
import { Reveal } from "@/components/site/reveal"
import { getImages } from "@/lib/cms/store"
import { OG_IMAGE } from "@/lib/site"
import { JsonLd } from "@/components/site/json-ld"
import { pageSchema } from "@/lib/seo"

export const metadata: Metadata = {
  title: "About Saiyam Parmar | Product Engineer in Mumbai",
  description:
    "Product engineer in Mumbai with a B.E. in Information Technology. How I think about problems, what I do away from the screen, and what I am learning now.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    url: "/about",
    title: "About Saiyam Parmar | Product Engineer in Mumbai",
    description:
      "Take it apart, understand why it behaves that way, put it back together better. The person behind the work.",
    images: [OG_IMAGE],
  },
}

const accent = (color: string) => ({ "--accent-c": color }) as React.CSSProperties

/** The files behind these are whatever /admin last uploaded to each slot. */
const PHOTOS = [
  { rot: "-2deg", delay: ".05s", slot: "about-photo-1" },
  { rot: "1.4deg", delay: ".13s", slot: "about-photo-2" },
  { rot: "-1.2deg", delay: ".21s", slot: "about-photo-3" },
  { rot: "2deg", delay: ".29s", slot: "about-photo-4" },
]

/**
 * The way of thinking, in three beats. This is the one thing on the site that
 * is a philosophy rather than a claim, so it gets its own composition and
 * nothing else on the page competes with it.
 */
const BEATS = [
  {
    title: "Take it apart",
    body: "Anything that behaves in a way I do not understand gets opened: an engine, a build pipeline, a page that loads slower than it should. Not to fix it yet. Just to see what is actually in there, because most explanations people give for how something works are a step or two behind the truth.",
  },
  {
    title: "Understand why it behaves that way",
    body: "This is the part that takes the time and the part most people skip. A bug is rarely the problem; it is the visible end of a decision somebody made months ago for a reason that made sense then. I want the reason, because that is what tells me whether the obvious fix is a fix or a patch.",
  },
  {
    title: "Put it back together better",
    body: "Better usually means simpler, or harder to break, or one less step for whoever has to touch it next. It almost never means more clever. Then I go looking for where the new version fails, because it does, and I would rather find it than have someone else find it.",
  },
]

/**
 * Deliberately short and dated. Edit this array and the timestamp below it —
 * that is the whole maintenance story for this section.
 */
const EXPLORING = [
  {
    icon: "ph-fill ph-pen-nib",
    title: "Graphic design, properly",
    note: "Years of looking at good design taught me what I liked, not why. Learning the reasons underneath it.",
  },
  {
    icon: "ph-fill ph-robot",
    title: "Agents past test generation",
    note: "Working out what else in a delivery pipeline turns out to be a language problem in disguise.",
  },
  {
    icon: "ph-fill ph-film-slate",
    title: "Video editing",
    note: "Photo editing was the easy half. Cutting something that holds attention for two minutes is much harder.",
  },
  {
    icon: "ph-fill ph-code",
    title: "Getting quicker in Next.js",
    note: "This site and Kanchan both run on it. Fast enough now that the build is no longer the slow part of an idea.",
  },
]

const EXPLORING_UPDATED = "September 2026"

const HABITS = [
  { icon: "ph-fill ph-barbell", label: "Gym · 5×/wk", color: "var(--rose)" },
  { icon: "ph-fill ph-mountains", label: "Hiking", color: "var(--green)" },
  { icon: "ph-fill ph-motorcycle", label: "Bikes", color: "var(--amber)" },
  { icon: "ph-fill ph-film-slate", label: "Photo & video", color: "var(--purple)" },
]

const PICKED_UP = [
  "Playwright & framework architecture",
  "Cucumber / BDD",
  "k6 & JMeter",
  "Performance engineering",
  "AI agent design",
  "Prompt engineering",
  "CI/CD pipelines",
  "Next.js",
]

export default async function AboutPage() {
  const photos = await getImages(PHOTOS.map((p) => p.slot))

  return (
    <PageShell variant="about">
      <main id="main" className="sp-wrap sp-page">
        <JsonLd
          data={pageSchema({
            kind: "ProfilePage",
            path: "/about",
            name: "About Saiyam Parmar",
            description:
              "Product engineer in Mumbai. How he thinks about problems, what he does away from the screen, and what he is currently learning.",
            breadcrumb: [
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
            ],
          })}
        />
        <PageHeader emoji="💬" title="About Me" titleMarginBottom="var(--sp-6)" />

        <div className="sp-photowall" style={{ marginBottom: "var(--sp-8)" }}>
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

        <p className="sp-about-lead">
          I&rsquo;m a product engineer who got here by being unable to leave things alone.
        </p>

        <div style={{ maxWidth: "66ch", marginBottom: "var(--sp-8)" }}>
          <p className="sp-about-body">
            The IT degree gave me the foundations. Everything I actually use professionally came
            afterwards, from problems that needed something I did not have yet: automation
            architecture, load modelling, agent design. I learn things because they are in the way,
            which turns out to be the only reliable motivation I have.
          </p>
          <p className="sp-about-body">
            Three years in, that has meant owning quality and performance for a company, building
            the tooling that made it scale past one person, and shipping a business product on my
            own from research to production. The through-line is not the job title. It is that I
            would rather understand a system than work around it.
          </p>
        </div>

        {/* ------------------------------------------------------- How I think */}
        <div className="sp-sec-head">
          <h2>How I Think</h2>
          <span className="sp-sec-rule" />
        </div>

        <div className="sp-beats">
          {BEATS.map((b, i) => (
            <Reveal key={b.title} className="sp-beat" delay={i * 0.06}>
              <h3>{b.title}</h3>
              <p>{b.body}</p>
            </Reveal>
          ))}
        </div>

        <p className="sp-about-body" style={{ marginBottom: "var(--sp-9)" }}>
          That is the whole method, and it is the same one whether the thing in front of me is a
          flaky test suite, a bike that is running rich, or a page that takes two seconds too long
          to paint. <strong>Curiosity is the useful part.</strong> The engineering is what makes it
          land somewhere.
        </p>

        {/* ----------------------------------------------------- Away from work */}
        <div className="sp-sec-head">
          <h2>Away From The Screen</h2>
          <span className="sp-sec-rule" />
        </div>

        <div style={{ maxWidth: "66ch", marginBottom: "var(--sp-6)" }}>
          <p className="sp-about-body">
            The gym five days a week, which is mostly about having one thing in the week that is
            purely mechanical; the numbers go up or they do not, and no amount of clever
            reasoning changes it. A hike every couple of months for the opposite reason.
          </p>
          <p className="sp-about-body">
            Bikes and engines are the oldest version of the same habit as the work: something makes
            a noise it should not, and I want to know why before I want it fixed. Photo and video
            editing is where the fiddling goes when there is no engine around.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(150px, 45%), 1fr))",
            gap: "var(--sp-3)",
            marginBottom: "var(--sp-9)",
          }}
        >
          {HABITS.map((h, i) => (
            <div
              key={h.label}
              className="sp-habit rv-scroll-s"
              style={{ ...accent(h.color), animationDelay: `${(i * 0.06).toFixed(2)}s` }}
            >
              <i className={h.icon} aria-hidden="true" />
              <div>{h.label}</div>
            </div>
          ))}
        </div>

        {/* ------------------------------------------------ Currently exploring */}
        <div className="sp-now" style={{ ...accent("var(--green)"), marginBottom: "var(--sp-9)" }}>
          <div className="sp-now-head">
            <h3>Currently exploring</h3>
            <span>Updated {EXPLORING_UPDATED}</span>
          </div>
          <ul className="sp-now-list">
            {EXPLORING.map((e) => (
              <li key={e.title}>
                <i className={e.icon} aria-hidden="true" />
                <span>
                  <b>{e.title}</b>
                  <span>{e.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* ----------------------------------------------------- Foundations */}
        <div className="sp-sec-head">
          <h2>Foundations</h2>
          <span className="sp-sec-rule" />
        </div>

        <div
          id="education"
          className="sp-card rv-scroll-c"
          style={{ ...accent("var(--purple)"), marginBottom: "var(--sp-9)" }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "9px", marginBottom: "var(--sp-5)" }}>
            <span className="sp-metapill">
              <i className="ph-fill ph-graduation-cap" style={{ fontSize: "14px" }} aria-hidden="true" />
              University of Mumbai
            </span>
            <span className="sp-metapill" style={accent("var(--amber)")}>
              <i className="ph-fill ph-medal" style={{ fontSize: "14px" }} aria-hidden="true" />
              CGPA 8.48 / 10
            </span>
            <span className="sp-metaplain">
              <i className="ph-fill ph-calendar-blank" style={{ fontSize: "14px" }} aria-hidden="true" />
              2019 – 2023
            </span>
          </div>

          <h3
            style={{
              fontSize: "var(--step-1)",
              fontWeight: 600,
              letterSpacing: "-0.015em",
              margin: "0 0 var(--sp-3)",
            }}
          >
            B.E. Information Technology
          </h3>
          <p
            className="sp-about-body"
            style={{ fontSize: "var(--step-0)", marginBottom: "var(--sp-6)" }}
          >
            Data structures, databases, networks, operating systems, software engineering. Useful
            foundations, and the last time I learned anything in an order somebody else chose.
          </p>

          <div style={accent("var(--green)")}>
            <div className="sp-subhead">
              <i className="ph-fill ph-trend-up" aria-hidden="true" />
              <h4>Picked up since, because a problem needed it</h4>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "9px" }}>
              {PICKED_UP.map((c) => (
                <span key={c} className="sp-chip">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="sp-cta" style={{ marginTop: 0 }}>
          <p>Give me a problem. I&rsquo;ll figure it out and get it done.</p>
          <Link href="/contact" className="sp-btn sp-btn-primary">
            Let&rsquo;s talk
            <i className="ph ph-arrow-right" aria-hidden="true" />
          </Link>
        </div>

        <PageNext
          current="/about"
          note="What all of that looks like when it is pointed at real work."
          links={[
            { href: "/work", label: "Case studies" },
            { href: "/experience", label: "Experience" },
          ]}
        />
      </main>
    </PageShell>
  )
}
