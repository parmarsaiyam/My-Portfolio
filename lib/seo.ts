import { AUTHOR, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL, absolute } from "./site"
import { PROJECTS, type Project } from "./projects"

/**
 * Structured data for the site.
 *
 * Every graph here describes something that is actually on the page. There is
 * no `SearchAction` because the site has no search, no `aggregateRating`
 * because nothing is rated, and no dates on the case studies because the real
 * ones are not public. Schema that overstates is worse than none: it is the
 * kind of thing a manual review penalises, and it is dishonest besides.
 */

const PERSON_ID = `${SITE_URL}/#person`
const SITE_ID = `${SITE_URL}/#website`

export const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: AUTHOR.name,
  givenName: "Saiyam",
  familyName: "Parmar",
  jobTitle: AUTHOR.jobTitle,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  image: absolute("/opengraph-image"),
  email: `mailto:${AUTHOR.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: AUTHOR.locality,
    addressRegion: AUTHOR.region,
    addressCountry: AUTHOR.country,
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Mumbai",
  },
  worksFor: {
    "@type": "Organization",
    name: "Aithon Solutions",
  },
  knowsAbout: [
    "Product engineering",
    "Test automation",
    "Playwright",
    "Cucumber BDD",
    "Performance engineering",
    "k6",
    "JMeter",
    "CI/CD",
    "AI agent development",
    "Prompt engineering",
    "QA automation",
    "TypeScript",
    "Python",
    "Next.js",
  ],
  sameAs: [AUTHOR.linkedin, AUTHOR.github],
}

export const websiteSchema = {
  "@type": "WebSite",
  "@id": SITE_ID,
  url: SITE_URL,
  name: `${SITE_NAME} | ${SITE_TAGLINE}`,
  description: SITE_DESCRIPTION,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
}

/** The graph that ships on every page, in the root layout. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [personSchema, websiteSchema],
}

type PageKind = "WebPage" | "ProfilePage" | "CollectionPage" | "ContactPage" | "AboutPage"

export function pageSchema({
  kind = "WebPage",
  path,
  name,
  description,
  breadcrumb,
}: {
  kind?: PageKind
  path: string
  name: string
  description: string
  breadcrumb?: { name: string; path: string }[]
}) {
  const graph: Record<string, unknown>[] = [
    {
      "@type": kind,
      "@id": `${absolute(path)}#page`,
      url: absolute(path),
      name,
      description,
      inLanguage: "en",
      isPartOf: { "@id": SITE_ID },
      about: { "@id": PERSON_ID },
      ...(breadcrumb ? { breadcrumb: { "@id": `${absolute(path)}#breadcrumb` } } : {}),
    },
  ]

  if (breadcrumb) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${absolute(path)}#breadcrumb`,
      itemListElement: breadcrumb.map((crumb, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: crumb.name,
        item: absolute(crumb.path),
      })),
    })
  }

  return { "@context": "https://schema.org", "@graph": graph }
}

/** One case study: the work itself, plus the page and its breadcrumb trail. */
export function projectSchema(project: Project) {
  const path = `/work/${project.slug}`
  const base = pageSchema({
    path,
    name: project.seoTitle ?? project.title,
    description: project.lead,
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Work", path: "/work" },
      { name: project.title, path },
    ],
  })

  return {
    ...base,
    "@graph": [
      ...base["@graph"],
      {
        "@type": "CreativeWork",
        "@id": `${absolute(path)}#work`,
        name: project.title,
        headline: project.title,
        description: project.lead,
        url: absolute(path),
        inLanguage: "en",
        author: { "@id": PERSON_ID },
        creator: { "@id": PERSON_ID },
        keywords: project.tags.join(", "),
        about: project.topics,
        mainEntityOfPage: { "@id": `${absolute(path)}#page` },
        ...(project.live ? { sameAs: [project.live.href] } : {}),
      },
    ],
  }
}

/** The work index: a real ItemList of the case studies, in page order. */
export function workIndexSchema() {
  const base = pageSchema({
    kind: "CollectionPage",
    path: "/work",
    name: "Work: automation, performance and product case studies",
    description:
      "Four systems Saiyam Parmar designed and built end to end, with the problem, the decisions and the outcome for each.",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Work", path: "/work" },
    ],
  })

  return {
    ...base,
    "@graph": [
      ...base["@graph"],
      {
        "@type": "ItemList",
        "@id": `${absolute("/work")}#list`,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.title,
          url: absolute(`/work/${p.slug}`),
        })),
      },
    ],
  }
}
