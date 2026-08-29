/**
 * The catalogue of every asset on the site that the admin CMS can swap —
 * images, plus the résumé PDF.
 *
 * A slot is addressed by a stable key, never by its file path — the file behind
 * a slot changes every time an image is replaced from /admin, but the key and
 * therefore the JSX that renders it stay put. `defaultSrc` is the image that
 * ships in the repo; a slot with no default renders its placeholder until one
 * is uploaded.
 */
export type SlotKind = "image" | "document"

export type SlotDefinition = {
  key: string
  /**
   * Images get a preview and alt text; documents get a filename and a link.
   * Both share one store, one API and one admin screen — the only difference
   * is which file types are accepted and how the slot is rendered.
   */
  kind?: SlotKind
  /** Shown as the card title in the admin grid. */
  label: string
  /** Which page the slot appears on — groups the admin grid. */
  page: string
  /** One line telling the author what belongs here. */
  hint: string
  /** Caption rendered in the empty-state placeholder on the public site. */
  placeholder: string
  defaultSrc?: string
  defaultAlt: string
  /** Preview box shape in the admin grid. Images only. */
  aspect: "16 / 9" | "1 / 1" | "4 / 5"
}

export const IMAGE_SLOTS: SlotDefinition[] = [
  {
    key: "hero-portrait",
    label: "Hero portrait",
    page: "Home",
    hint: "The photo beside your name. Square crop, face centred.",
    placeholder: "Portrait",
    defaultSrc: "/images/saiyam-photo.webp",
    defaultAlt: "Saiyam Parmar",
    aspect: "1 / 1",
  },
  {
    key: "project-framework",
    label: "Prompt-Driven Automation Framework",
    page: "Projects",
    hint: "Allure report, or a generated feature file next to a passing run.",
    placeholder: "Allure report or generated feature file",
    defaultSrc: "/images/prompt-automation.webp",
    defaultAlt:
      "One plain-English prompt fanning out into a generated Cucumber feature file, a Playwright spec and a passing run.",
    aspect: "16 / 9",
  },
  {
    key: "project-performance",
    label: "Performance Gate in CI/CD",
    page: "Projects",
    hint: "k6 summary output or a JMeter dashboard.",
    placeholder: "k6 summary or JMeter dashboard",
    defaultSrc: "/images/performance-gate.webp",
    defaultAlt:
      "Load, stress and soak stages stacked as gates, with latency budgets failing the build when p95 and p99 are exceeded.",
    aspect: "16 / 9",
  },
  {
    key: "project-kanchan",
    label: "Kanchan Marble Arts, delivery stack",
    page: "Projects",
    hint: "The research → design → build → deploy story in one graphic.",
    placeholder: "Delivery stack: research to production",
    defaultSrc: "/images/kanchan-delivery.webp",
    defaultAlt:
      "The delivery stack behind Kanchan Marble Arts: market research, UI/UX, build, and the live production site.",
    aspect: "16 / 9",
  },
  {
    key: "project-kanchan-live",
    label: "Kanchan Marble Arts, live site",
    page: "Projects",
    hint: "Screenshot of kanchanmarblearts.com as it looks today.",
    placeholder: "kanchanmarblearts.com home page",
    defaultSrc: "/images/kanchan-live.webp",
    defaultAlt:
      "The live kanchanmarblearts.com home page: hero, product carousel and trust metrics.",
    aspect: "16 / 9",
  },
  {
    key: "project-datatools",
    label: "Test Data Generation Suite",
    page: "Projects",
    hint: "Generator output, or the schema the data is built against.",
    placeholder: "Generator output or schema diagram",
    defaultSrc: "/images/unit-test-automation.webp",
    defaultAlt: "Jira stories resolved into atomic test cases and then into executing unit tests.",
    aspect: "16 / 9",
  },
  {
    key: "about-photo-1",
    label: "About photo 1",
    page: "About",
    hint: "Anything off-duty, so the wall reads as a person and not a CV.",
    placeholder: "Add a photo",
    defaultSrc: "/images/bike.webp",
    defaultAlt: "",
    aspect: "4 / 5",
  },
  {
    key: "about-photo-2",
    label: "About photo 2",
    page: "About",
    hint: "Anything off-duty, so the wall reads as a person and not a CV.",
    placeholder: "Add a photo",
    defaultSrc: "/images/lake.webp",
    defaultAlt: "",
    aspect: "4 / 5",
  },
  {
    key: "about-photo-3",
    label: "About photo 3",
    page: "About",
    hint: "Anything off-duty, so the wall reads as a person and not a CV.",
    placeholder: "Add a photo",
    defaultAlt: "",
    aspect: "4 / 5",
  },
  {
    key: "about-photo-4",
    label: "About photo 4",
    page: "About",
    hint: "Anything off-duty, so the wall reads as a person and not a CV.",
    placeholder: "Add a photo",
    defaultAlt: "",
    aspect: "4 / 5",
  },
  {
    key: "resume",
    kind: "document",
    label: "Résumé (PDF)",
    page: "Documents",
    hint: "Replaces the file behind every Résumé link and download button on the site.",
    placeholder: "No résumé uploaded",
    defaultSrc: "/resume-saiyam-parmar.pdf",
    defaultAlt: "Saiyam Parmar, résumé",
    aspect: "16 / 9",
  },
]

export const SLOT_MAP: Record<string, SlotDefinition> = Object.fromEntries(
  IMAGE_SLOTS.map((s) => [s.key, s]),
)

/** Page order for the admin grid, so groups don't shuffle between renders. */
export const PAGE_ORDER = ["Home", "Projects", "About", "Documents"] as const
