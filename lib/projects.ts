/**
 * The case studies, as data.
 *
 * One record per project drives three surfaces: the /projects index, the
 * /work/[slug] page, and the previous/next links between them. A project
 * that is added here appears in all three, in this order, with no other edit.
 *
 * Everything in this file is written from what actually happened. Where a
 * number is not available — client performance figures are not Saiyam's to
 * publish — the copy says what changed without inventing a figure to say it
 * with.
 */

export type Decision = {
  title: string
  body: string
  /** What choosing this way cost, or ruled out. A decision with no cost is a preference. */
  cost?: string
}

export type FlowStage = {
  icon: string
  color: string
  label: string
  note: string
}

export type Project = {
  slug: string
  title: string
  /** Short label above the title. */
  kicker: string
  accent: string
  /** One line for the index list. */
  indexNote: string
  /** The opening paragraph of the case study. */
  lead: string
  meta: { label: string; value: string }[]
  problem: string[]
  context?: string[]
  approach: string[]
  decisions: Decision[]
  /** Drives the flow diagram, where the project has one. */
  flow?: { title: string; stages: FlowStage[] }
  outcome: string[]
  learnings?: string[]
  improve?: string[]
  tags: string[]
  /** CMS slot keys for the imagery. */
  slots: string[]
  autoPlayMs?: number
  live?: { href: string; label: string }
  /** Shown as the cross-link back to the role it came out of. */
  builtAt: string
  /** Headline result for the index card. */
  result: string
  /** Search title. Falls back to `title`, which is not always self-explanatory. */
  seoTitle?: string
  /** Search description. Falls back to `lead`. */
  seoDescription?: string
  /** Subjects for the CreativeWork schema. Real topics, not keyword filler. */
  topics: string[]
}

export const PROJECTS: Project[] = [
  /* ------------------------------------------------------------------ 01 */
  {
    slug: "prompt-driven-automation",
    seoTitle: "Prompt-Driven Test Automation Framework",
    seoDescription:
      "A framework where a plain-language request becomes Cucumber features, Playwright code and an Allure report, with every generated test landing in the repo.",
    topics: [
      "Test automation",
      "AI code generation",
      "Playwright",
      "Cucumber BDD",
      "Allure",
      "Continuous integration",
    ],
    title: "Prompt-Driven Automation Framework",
    kicker: "Flagship · In production",
    accent: "var(--blue)",
    indexNote: "Coverage that no longer depends on who can write test code",
    result: "Anyone on the team adds coverage in a sentence.",
    lead: "A plain-language request goes in. Cucumber features, Playwright code, a CI run and an Allure report come out. No scripting knowledge, no handoff, and no waiting on me.",
    meta: [
      { label: "Role", value: "Designed and built it end to end" },
      { label: "Where", value: "Aithon Solutions" },
      { label: "Status", value: "In production, used by the team" },
      { label: "Stack", value: "Claude Code · Playwright · Cucumber · Allure · TypeScript · CI" },
    ],
    problem: [
      "Test coverage was bounded by headcount, not by risk. Writing a Playwright scenario by hand takes someone who can write Playwright, and there were more flows worth covering than there were people able to cover them.",
      "The backlog of untested journeys grew faster than we cleared it, and the flows that stayed uncovered were the ones nobody had time to script, not the ones that mattered least.",
    ],
    context: [
      "A QA who knows exactly what needs testing but does not write code has to describe it to someone who does. That handoff is where intent gets lost, and it puts a person in the middle of every new test.",
      "The constraint I cared about most: whatever came out had to be something the team could read, review and correct. Generated tests that only a model understands are worse than no tests, because they fail in ways nobody can diagnose.",
    ],
    approach: [
      "I put the model in front of the framework rather than inside it. It never runs the tests and it is not part of the runtime; it resolves intent, plans the coverage, and authors steps into the structure that already existed.",
      "The pipeline is deliberately boring after the first stage. Once the model has written a feature file and its step definitions, everything downstream is the normal Cucumber and Playwright toolchain the repository already used, running in the same CI job as everything else.",
    ],
    decisions: [
      {
        title: "The output is real code in the repository, not a runtime black box",
        body: "The framework writes feature files and step definitions to disk. They get reviewed in a pull request, edited by hand when they are wrong, and diffed like anything else. A hosted 'AI test agent' that generates and executes in one opaque step would have been faster to stand up.",
        cost: "More plumbing, and the generated code has to meet the repo's conventions rather than its own.",
      },
      {
        title: "Cucumber sits between the prompt and the runner",
        body: "Gherkin is the layer a non-engineer can actually read and correct, so it is the artifact the model is asked to produce. Playwright code is generated against those steps rather than directly from the prompt.",
        cost: "An extra layer to maintain, in exchange for output the person who asked for the test can verify.",
      },
      {
        title: "The model plans before it writes",
        body: "A single request usually implies several scenarios: the happy path, the obvious failure, the edge the requester did not mention. Planning coverage as a separate step made the output noticeably less shallow than generating a test straight from the sentence.",
      },
      {
        title: "It runs where everything else runs",
        body: "No separate service, no separate dashboard. Generated suites execute in the existing CI job and report through Allure, which is what the team was already reading.",
        cost: "The framework cannot do anything CI cannot do, which has turned out to be the right limit.",
      },
    ],
    flow: {
      title: "How it works",
      stages: [
        { icon: "ph-fill ph-chat-text", color: "var(--purple)", label: "Prompt", note: "One sentence, from anyone on the team" },
        { icon: "ph-fill ph-brain", color: "var(--orange)", label: "Interpret", note: "Intent resolved against the app's real flows" },
        { icon: "ph-fill ph-list-checks", color: "var(--amber)", label: "Plan", note: "Scenarios, edges and failure paths chosen" },
        { icon: "ph-fill ph-file-code", color: "var(--green)", label: "Generate", note: "Gherkin features plus Playwright steps, into the repo" },
        { icon: "ph-fill ph-browsers", color: "var(--blue)", label: "Run", note: "Cross-browser, in the existing CI job" },
        { icon: "ph-fill ph-chart-donut", color: "var(--rose)", label: "Report", note: "Allure traces the team reads unaided" },
      ],
    },
    outcome: [
      "Adding coverage stopped being an engineering task. Anyone on the team describes what they want tested and gets a reviewable test out of it, which moved the bottleneck out of the tooling entirely.",
      "The same agent was extended to draft developer unit tests, which moves coverage to commit time instead of waiting for the regression window.",
      "Because the output is ordinary code, the suites it wrote are maintained the same way everything else is: no special knowledge, no dependency on me.",
    ],
    learnings: [
      "Generation quality lives or dies on the planning step, not the prompt. Asking for scenarios first and code second changed the output more than any amount of prompt tuning.",
      "The reviewability constraint turned out to be the feature. It is what made people trust the tests enough to act on a failure.",
      "Constraining the model to an existing structure produced better results than giving it freedom. It has fewer ways to be creatively wrong.",
    ],
    improve: [
      "Feed failures back in: a scenario that breaks on a UI change should be able to propose its own repair as a pull request rather than waiting for someone to notice.",
      "Coverage awareness: the framework currently answers the request it is given, and does not yet know what is already covered.",
    ],
    tags: ["Claude Code", "Playwright", "Cucumber", "Allure", "TypeScript", "CI/CD"],
    slots: ["project-framework"],
    builtAt: "Aithon Solutions",
  },

  /* ------------------------------------------------------------------ 02 */
  {
    slug: "performance-gate",
    seoTitle: "Performance Gate in CI/CD with k6 and JMeter",
    seoDescription:
      "Peak concurrency modelled, then load, stress and soak profiles on every build, so p95, p99 and throughput regressions fail CI instead of reaching users.",
    topics: [
      "Performance engineering",
      "Load testing",
      "k6",
      "JMeter",
      "Continuous integration",
      "Latency budgets",
    ],
    title: "Performance Gate in CI/CD",
    kicker: "Platform · In production",
    accent: "var(--amber)",
    indexNote: "Latency budgets that fail the build, not the customer",
    result: "Latency regressions stop at CI instead of reaching production.",
    lead: "Peak concurrency is modelled first, then load, stress and soak profiles run against that model on every build. A regression fails the build instead of reaching a customer.",
    meta: [
      { label: "Role", value: "Own performance engineering end to end" },
      { label: "Where", value: "Aithon Solutions" },
      { label: "Status", value: "In production, enforced on every build" },
      { label: "Stack", value: "k6 · JMeter · CI/CD · REST" },
    ],
    problem: [
      "Performance was something we found out about after release, from production. There was no point in the process where a slower build was treated as a broken build.",
      "Numbers existed, but they lived in reports that were read after the fact. Nothing in the pipeline was obliged to do anything about them.",
    ],
    context: [
      "The product is an AI-driven platform in alternative investment markets, where a slow response is not cosmetic; it lands during the part of the workflow the user cares most about.",
      "The honest constraint: I cannot publish the client's latency figures or traffic volumes here. What follows is the shape of the system rather than its numbers.",
    ],
    approach: [
      "I started from capacity rather than from tooling. Modelling realistic peak concurrency first meant the profiles that came afterwards were testing something the system will actually meet, instead of an arbitrary number of virtual users.",
      "Three profiles, each answering a different question. Load asks whether we meet the budget at expected peak. Stress asks where it stops holding. Soak asks what leaks when it runs for hours instead of minutes.",
      "Those profiles run as part of the build, with thresholds attached. Crossing a threshold is a build failure, not a note in a report.",
    ],
    decisions: [
      {
        title: "Budgets gate the build; they do not decorate a report",
        body: "A threshold that only produces a chart is advisory, and advisory numbers get deprioritised behind features. Wiring p95, p99 and throughput budgets into the pipeline as pass/fail conditions is what made them matter.",
        cost: "A failing build for a performance regression is disruptive by design. That is the point, and it takes agreement up front on what the budgets are.",
      },
      {
        title: "Percentiles, not averages",
        body: "An average hides the tail, and the tail is the experience people complain about. Budgets are set on p95 and p99 so the slowest real sessions are what the gate is measured against.",
      },
      {
        title: "Two tools, on purpose",
        body: "k6 for scripted profiles that live beside the code and version with it; JMeter where the existing suites and reporting were already established. Consolidating onto one would have been tidier and would have thrown away working coverage.",
        cost: "Two toolchains to maintain instead of one.",
      },
      {
        title: "Trends are kept release over release",
        body: "A single run tells you whether today passed. The series tells you whether the system is drifting, which is the input capacity decisions actually need.",
      },
    ],
    flow: {
      title: "The gate",
      stages: [
        { icon: "ph-fill ph-git-commit", color: "var(--purple)", label: "Commit", note: "Change lands on the branch" },
        { icon: "ph-fill ph-users-three", color: "var(--blue)", label: "Model peak", note: "Concurrency profile from real usage shape" },
        { icon: "ph-fill ph-gauge", color: "var(--amber)", label: "Load · stress · soak", note: "k6 profiles and JMeter suites run in CI" },
        { icon: "ph-fill ph-ruler", color: "var(--orange)", label: "Thresholds", note: "p95, p99 and throughput budgets evaluated" },
        { icon: "ph-fill ph-shield-check", color: "var(--green)", label: "Pass or fail", note: "A regression fails the build, not the customer" },
        { icon: "ph-fill ph-chart-line-up", color: "var(--rose)", label: "Trend", note: "Release-over-release series behind capacity calls" },
      ],
    },
    outcome: [
      "Latency and throughput regressions are caught in CI, before a release, rather than being discovered in production by the people using the product.",
      "Performance became a shared, visible constraint instead of a specialist's report. The budget is in the pipeline, so everyone shipping code is working against it.",
      "The release-over-release series is now what capacity and scaling conversations are held against.",
    ],
    learnings: [
      "Enforcement is the whole difference. The measurements were not the hard part; making something happen when they moved was.",
      "Soak profiles found the problems that load profiles never could. Time is a test dimension, not just concurrency.",
      "A gate is only as credible as its budgets. Set them where a real user would notice, or the team will learn to ignore the build.",
    ],
    improve: [
      "Per-endpoint budgets rather than service-wide ones, so a regression points at where it happened instead of just that it did.",
      "Automatic correlation between a threshold breach and the commits in that build, to cut the time between failing and knowing why.",
    ],
    tags: ["k6", "JMeter", "CI/CD", "REST", "SLA design"],
    slots: ["project-performance"],
    builtAt: "Aithon Solutions",
  },

  /* ------------------------------------------------------------------ 03 */
  {
    slug: "kanchan-marble-arts",
    seoTitle: "Kanchan Marble Arts: a product shipped solo",
    seoDescription:
      "A live Next.js product taken from market research to production by one person: information architecture, UI, testing, accessibility, SEO and deployment.",
    topics: [
      "Product development",
      "Next.js",
      "Information architecture",
      "Technical SEO",
      "Web accessibility",
      "Solo delivery",
    ],
    title: "Kanchan Marble Arts",
    kicker: "Shipped solo · Live",
    accent: "var(--green)",
    indexNote: "A business product taken from research to production, solo",
    result: "Live in production, built and maintained by one person.",
    lead: "A real business with no product and nobody to build it. I took the whole thing: research, scope, information architecture, UI, build, testing, accessibility, SEO, deployment, and what came after.",
    meta: [
      { label: "Role", value: "Everything, research through deployment" },
      { label: "Client", value: "Kanchan Marble Arts" },
      { label: "Status", value: "Live, and still maintained by me" },
      { label: "Stack", value: "Next.js · UI/UX · SEO · Accessibility · Deployment" },
    ],
    problem: [
      "The business existed offline only. Customers looking for marble work in the area searched, found competitors, and never learned this business was an option.",
      "There was no in-house technical anyone. Whatever got built had to be something one person could ship and then keep standing without a team behind it.",
    ],
    context: [
      "This is a considered purchase, not an impulse one. People compare, they want to see finished work, and they want to know the business is real before they call. That shaped the site more than any visual preference did.",
      "Constraints: one person, no budget for ongoing infrastructure, and an owner who needs the result to keep working without touching code.",
    ],
    approach: [
      "I started with what people actually search for, and let that decide the structure. The pages, their order and their words came out of the research rather than out of a template.",
      "Then the ordinary product sequence: requirements, information architecture, UI, build, and a full pass of functional, cross-browser, accessibility and usability testing before it went anywhere near production.",
      "Deployment was chosen for the same reason as everything else: it had to keep running without maintenance from someone who is not there.",
    ],
    decisions: [
      {
        title: "Built for search and load speed over visual ambition",
        body: "The site's job is to be found and to open fast on a mid-range phone. Every effect that would have cost either was cut, including several I wanted to keep.",
        cost: "A quieter design than I would have made for a portfolio piece.",
      },
      {
        title: "Structure from research, not from a layout",
        body: "The page list and the language came from what customers actually search for. Picking a template and filling it would have been days faster and would have optimised for the wrong reader.",
      },
      {
        title: "Tested it like a product, not a favour",
        body: "Functional, regression, cross-browser, accessibility and usability passes before launch, the same sequence I would run at work, on a project where nobody was asking me to.",
        cost: "A launch date that moved. It shipped correct instead of shipping early.",
      },
      {
        title: "Shipped in three languages",
        body: "The customers are local, and a good part of them read Hindi or Gujarati more comfortably than English. The site ships in all three, with the switch in the header rather than buried, because a language toggle nobody finds is the same as not having one.",
      },
      {
        title: "Handover-shaped from the start",
        body: "The owner is not technical. Anything that would have needed a developer to change routinely either did not get built or got built so it did not need one.",
      },
    ],
    outcome: [
      "The business has a product where it previously had nothing: live in production, findable, and fast on the devices its customers actually use.",
      "It has stayed mine to maintain and extend since launch, which is the part that tells you whether the original decisions were any good.",
      "Honest note: I am not going to publish traffic or revenue figures for a client's business, so this case study makes no claims about either.",
    ],
    learnings: [
      "Doing the research first changed the site more than any design decision that came after it.",
      "Building for someone who cannot maintain code is a real constraint, and it makes you simplify things you would otherwise leave clever.",
      "Owning every stage means nowhere to hide. The scope, the design and the bugs were all mine, which is the most useful thing I have done for my own judgement.",
    ],
    improve: [
      "Structured data for the product ranges, so search results carry more than a title and a description.",
      "A lightweight way for the owner to add finished work herself, without me in the loop.",
    ],
    tags: ["Next.js", "UI/UX", "SEO", "Accessibility", "Deployment"],
    slots: ["project-kanchan", "project-kanchan-live"],
    autoPlayMs: 4000,
    live: { href: "https://kanchanmarblearts.com", label: "kanchanmarblearts.com" },
    builtAt: "Independent client work",
  },

  /* ------------------------------------------------------------------ 04 */
  {
    slug: "test-data-generation",
    seoTitle: "Test Data Generation Suite in Python",
    seoDescription:
      "Python generators producing large, relationally valid datasets on demand, cutting test-data prep by roughly 80% and making bulk scenarios testable.",
    topics: ["Test data generation", "Python", "SQL", "MySQL", "Data modelling"],
    title: "Test Data Generation Suite",
    kicker: "Internal tooling",
    accent: "var(--rose)",
    indexNote: "Datasets on demand, so bulk scenarios stop being untestable",
    result: "Roughly 80% less test-data preparation per cycle.",
    lead: "Whole classes of bulk-processing scenarios went untested because nobody could build the data by hand. These Python utilities generate it on demand, large and relationally valid across every table.",
    meta: [
      { label: "Role", value: "Wrote and maintained the utilities" },
      { label: "Where", value: "Zeus Learning" },
      { label: "Status", value: "Used across regression cycles" },
      { label: "Stack", value: "Python · SQL · MySQL" },
    ],
    problem: [
      "Test-data preparation was manual, slow, and the reason certain scenarios were never exercised. Anything needing thousands of related records simply did not get tested, because building the data cost more than the test was worth.",
    ],
    approach: [
      "Python generators that produce records at configurable volume and shape, honouring foreign keys and constraints across tables so the result is a dataset the application will actually accept.",
      "Run on demand as part of setting up a cycle, rather than maintained as a fixture that drifts out of date.",
    ],
    decisions: [
      {
        title: "Relational validity over speed of generation",
        body: "It would have been quicker to emit rows per table and let the database complain. Generating data that satisfies the constraints in the first place is what made the output usable for real scenarios rather than for smoke tests.",
      },
      {
        title: "Configurable volume, not fixed fixtures",
        body: "A checked-in fixture is out of date the first time the schema moves. Generating to a spec at run time survived schema changes that a fixture would not have.",
      },
    ],
    outcome: [
      "Test-data preparation fell by roughly 80% per cycle, and bulk-processing scenarios that were previously impossible to exercise became routine parts of regression.",
    ],
    tags: ["Python", "SQL", "MySQL", "Data modelling"],
    slots: ["project-datatools"],
    builtAt: "Zeus Learning",
  },
]

export const PROJECT_MAP: Record<string, Project> = Object.fromEntries(
  PROJECTS.map((p) => [p.slug, p]),
)

/** Previous and next along the list above, for the case-study footer. */
export function neighbours(slug: string) {
  const i = PROJECTS.findIndex((p) => p.slug === slug)
  return {
    prev: i > 0 ? PROJECTS[i - 1] : null,
    next: i >= 0 && i < PROJECTS.length - 1 ? PROJECTS[i + 1] : null,
  }
}
