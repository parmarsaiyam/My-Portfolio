"use client"

import type React from "react"
import { useCallback, useEffect, useRef, useState } from "react"

/**
 * A miniature product demo of the prompt-driven automation framework.
 *
 * The case study can describe the pipeline in three paragraphs, or the reader
 * can watch one request travel through it in about six seconds. This is the
 * second option: pick a request, press run, and each stage produces the
 * artifact it actually produces — an interpretation, a coverage plan, a
 * feature file, step definitions, a run, a report.
 *
 * Honesty matters more than polish here, so the panel says plainly that the
 * artifacts are illustrative. They are hand-written to the shape of the real
 * output; no client code is reproduced.
 *
 * Everything is state and CSS. No timeline library, no canvas, and under
 * `prefers-reduced-motion` no timers at all — the demo lands on its finished
 * state and stays navigable by clicking the stages.
 */

type Stage = {
  key: string
  label: string
  icon: string
  color: string
  /** Milliseconds this stage holds before advancing. */
  ms: number
}

const STAGES: Stage[] = [
  { key: "prompt", label: "Prompt", icon: "ph-fill ph-chat-text", color: "var(--purple)", ms: 900 },
  { key: "interpret", label: "Interpret", icon: "ph-fill ph-brain", color: "var(--orange)", ms: 1200 },
  { key: "plan", label: "Plan", icon: "ph-fill ph-list-checks", color: "var(--amber)", ms: 1300 },
  { key: "generate", label: "Generate", icon: "ph-fill ph-file-code", color: "var(--green)", ms: 1600 },
  { key: "run", label: "Run", icon: "ph-fill ph-browsers", color: "var(--blue)", ms: 1400 },
  { key: "report", label: "Report", icon: "ph-fill ph-chart-donut", color: "var(--rose)", ms: 900 },
]

type Example = {
  id: string
  chip: string
  prompt: string
  interpret: { label: string; value: string }[]
  plan: { title: string; asked: boolean }[]
  feature: React.ReactNode
  steps: React.ReactNode
  run: { scenarios: number; steps: number; browsers: string; seconds: string }
}

const EXAMPLES: Example[] = [
  {
    id: "session",
    chip: "Session expiry",
    prompt:
      "Check that a user with an expired session is sent back to login when they try to open a portfolio.",
    interpret: [
      { label: "Area", value: "Session handling on portfolio routes" },
      { label: "Actor", value: "Signed-in user, session expired" },
      { label: "Trigger", value: "Opening a portfolio" },
      { label: "Expected", value: "Redirect to login; portfolio never rendered" },
    ],
    plan: [
      { title: "Expired session is redirected to login", asked: true },
      { title: "Valid session still renders the portfolio", asked: false },
      { title: "Session expiring mid-visit redirects on next navigation", asked: false },
    ],
    feature: (
      <code>
        <span className="k">Feature:</span> Portfolio access control{"\n\n"}
        {"  "}
        <span className="k">Scenario:</span> Expired session is redirected to login{"\n"}
        {"    "}
        <span className="k">Given</span> a signed-in user whose session has expired{"\n"}
        {"    "}
        <span className="k">When</span> they open a portfolio{"\n"}
        {"    "}
        <span className="k">Then</span> they are redirected to the login page{"\n"}
        {"    "}
        <span className="k">And</span> the portfolio is not rendered{"\n\n"}
        {"  "}
        <span className="c"># planned, not asked for</span>
        {"\n"}
        {"  "}
        <span className="k">Scenario:</span> Valid session still renders the portfolio{"\n"}
        {"    "}
        <span className="k">Given</span> a signed-in user with a valid session{"\n"}
        {"    "}
        <span className="k">When</span> they open a portfolio{"\n"}
        {"    "}
        <span className="k">Then</span> the portfolio is rendered
      </code>
    ),
    steps: (
      <code>
        <span className="k">When</span>(<span className="s">&quot;they open a portfolio&quot;</span>,{" "}
        <span className="k">async</span> function () {"{\n"}
        {"  "}
        <span className="k">await</span> <span className="f">this</span>.page.
        <span className="f">goto</span>(<span className="s">`/portfolios/${"${"}this.portfolioId{"}"}`</span>)
        {"\n}"})
        {"\n\n"}
        <span className="k">Then</span>(
        <span className="s">&quot;they are redirected to the login page&quot;</span>,{" "}
        <span className="k">async</span> function () {"{\n"}
        {"  "}
        <span className="k">await</span> <span className="f">expect</span>(
        <span className="f">this</span>.page).<span className="f">toHaveURL</span>(
        <span className="s">/\/login/</span>){"\n}"})
      </code>
    ),
    run: { scenarios: 3, steps: 11, browsers: "chromium · firefox · webkit", seconds: "18.4" },
  },
  {
    id: "export",
    chip: "Disabled export",
    prompt: "Make sure the export button stays disabled until at least one row is selected.",
    interpret: [
      { label: "Area", value: "Bulk actions on the results table" },
      { label: "Actor", value: "Any user with export permission" },
      { label: "Trigger", value: "Row selection changing" },
      { label: "Expected", value: "Export enabled only while a selection exists" },
    ],
    plan: [
      { title: "Export is disabled with nothing selected", asked: true },
      { title: "Selecting one row enables it", asked: false },
      { title: "Clearing the selection disables it again", asked: false },
    ],
    feature: (
      <code>
        <span className="k">Feature:</span> Bulk export availability{"\n\n"}
        {"  "}
        <span className="k">Scenario:</span> Export is disabled with nothing selected{"\n"}
        {"    "}
        <span className="k">Given</span> the results table has loaded{"\n"}
        {"    "}
        <span className="k">When</span> no rows are selected{"\n"}
        {"    "}
        <span className="k">Then</span> the export button is disabled{"\n\n"}
        {"  "}
        <span className="c"># planned, not asked for</span>
        {"\n"}
        {"  "}
        <span className="k">Scenario:</span> Clearing the selection disables it again{"\n"}
        {"    "}
        <span className="k">Given</span> one row is selected{"\n"}
        {"    "}
        <span className="k">When</span> the selection is cleared{"\n"}
        {"    "}
        <span className="k">Then</span> the export button is disabled
      </code>
    ),
    steps: (
      <code>
        <span className="k">Then</span>(<span className="s">&quot;the export button is disabled&quot;</span>,{" "}
        <span className="k">async</span> function () {"{\n"}
        {"  "}
        <span className="k">const</span> exportBtn = <span className="f">this</span>.page.
        <span className="f">getByRole</span>(<span className="s">&quot;button&quot;</span>, {"{ "}name:{" "}
        <span className="s">&quot;Export&quot;</span>
        {" }"}){"\n"}
        {"  "}
        <span className="k">await</span> <span className="f">expect</span>(exportBtn).
        <span className="f">toBeDisabled</span>(){"\n}"})
      </code>
    ),
    run: { scenarios: 3, steps: 9, browsers: "chromium · firefox · webkit", seconds: "12.1" },
  },
]

/** Right-hand pane content for the stage currently reached. */
function StageOutput({ stage, example }: { stage: number; example: Example }) {
  if (stage <= 0) {
    return (
      <div className="sp-demo-pane">
        <div className="sp-code" style={{ margin: 0 }}>
          <div className="sp-code-head">
            <i className="ph-fill ph-chat-text" aria-hidden="true" />
            The request, in plain language
          </div>
          <pre>
            <code>{example.prompt}</code>
          </pre>
        </div>
      </div>
    )
  }

  if (stage === 1) {
    return (
      <div className="sp-demo-pane">
        <dl className="sp-demo-kv">
          {example.interpret.map((row, i) => (
            <div key={row.label} style={{ animationDelay: `${i * 0.08}s` }}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    )
  }

  if (stage === 2) {
    return (
      <div className="sp-demo-pane">
        <ul className="sp-demo-plan">
          {example.plan.map((p, i) => (
            <li key={p.title} style={{ animationDelay: `${i * 0.12}s` }}>
              <i className="ph-fill ph-check-square-offset" aria-hidden="true" />
              <span>
                {p.title}
                {!p.asked && <em>planned, not asked for</em>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  if (stage === 3) {
    return (
      <div className="sp-demo-pane">
        <div className="sp-code">
          <div className="sp-code-head">
            <i className="ph-fill ph-file-code" aria-hidden="true" />
            portfolio-access.feature
          </div>
          <pre>{example.feature}</pre>
        </div>
        <div className="sp-code" style={{ marginBottom: 0 }}>
          <div className="sp-code-head">
            <i className="ph-fill ph-brackets-curly" aria-hidden="true" />
            steps, committed to the repo
          </div>
          <pre>{example.steps}</pre>
        </div>
      </div>
    )
  }

  if (stage === 4) {
    return (
      <div className="sp-demo-pane">
        <div className="sp-demo-runlist">
          {Array.from({ length: example.run.scenarios }).map((_, i) => (
            <div key={i} className="sp-demo-runrow" style={{ animationDelay: `${i * 0.22}s` }}>
              <i className="ph-fill ph-check-circle" aria-hidden="true" />
              <span>{example.plan[i]?.title ?? "scenario"}</span>
              <b>passed</b>
            </div>
          ))}
        </div>
        <p className="sp-demo-meta">
          {example.run.browsers} &nbsp;·&nbsp; {example.run.steps} steps &nbsp;·&nbsp;{" "}
          {example.run.seconds}s
        </p>
      </div>
    )
  }

  return (
    <div className="sp-demo-pane">
      <div className="sp-demo-report">
        <div className="sp-demo-donut" aria-hidden="true">
          <span>100%</span>
        </div>
        <div>
          <b>{example.run.scenarios} scenarios passed</b>
          <span>
            Traces, screenshots and step timings attached. The team reads this without asking
            anyone what it means.
          </span>
        </div>
      </div>
      <p className="sp-demo-meta">
        The feature file and the steps are now ordinary files in the repository: reviewable in a
        pull request, editable by hand, and diffed like anything else.
      </p>
    </div>
  )
}

export function FrameworkDemo() {
  const [example, setExample] = useState(0)
  const [stage, setStage] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [reduced, setReduced] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])

  // Advance while playing. One timeout per stage rather than a global clock,
  // so a stage can hold for as long as its content needs to be read.
  useEffect(() => {
    if (!playing) return
    if (stage >= STAGES.length - 1) {
      setPlaying(false)
      return
    }
    timer.current = window.setTimeout(() => setStage((s) => s + 1), STAGES[stage].ms)
    return () => window.clearTimeout(timer.current)
  }, [playing, stage])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const run = useCallback(() => {
    window.clearTimeout(timer.current)
    if (reduced) {
      // No timed sequence for a reader who asked for less motion: go straight
      // to the finished state, which is still fully explorable stage by stage.
      setStage(STAGES.length - 1)
      setPlaying(false)
      return
    }
    setStage(0)
    setPlaying(true)
  }, [reduced])

  const pickExample = (i: number) => {
    window.clearTimeout(timer.current)
    setExample(i)
    setStage(0)
    setPlaying(false)
  }

  const finished = !playing && stage === STAGES.length - 1

  return (
    <div className="sp-demo">
      <div className="sp-demo-top">
        <div className="sp-demo-title">
          <i className="ph-fill ph-play-circle" aria-hidden="true" />
          Try it
        </div>
        <p>
          Pick a request and watch it become a running test. Artifacts are illustrative: the shape
          of the real output, not client code.
        </p>
      </div>

      <div className="sp-demo-controls">
        <div className="sp-demo-chips" role="group" aria-label="Choose a request">
          {EXAMPLES.map((e, i) => (
            <button
              key={e.id}
              type="button"
              className="sp-demo-chip"
              data-active={i === example}
              aria-pressed={i === example}
              onClick={() => pickExample(i)}
            >
              {e.chip}
            </button>
          ))}
        </div>

        <button type="button" className="sp-demo-run" onClick={run} disabled={playing}>
          <i className={playing ? "ph-fill ph-circle-notch sp-demo-spin" : "ph-fill ph-play"} aria-hidden="true" />
          {playing ? "Running" : finished ? "Run again" : "Run it"}
        </button>
      </div>

      <ol className="sp-demo-rail">
        {STAGES.map((s, i) => (
          <li key={s.key}>
            <button
              type="button"
              className="sp-demo-stage"
              style={{ ["--stage-c" as string]: s.color }}
              data-state={i < stage ? "done" : i === stage ? "active" : "todo"}
              aria-current={i === stage ? "step" : undefined}
              onClick={() => {
                window.clearTimeout(timer.current)
                setPlaying(false)
                setStage(i)
              }}
            >
              <i className={s.icon} aria-hidden="true" />
              <span>{s.label}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="sp-demo-output" aria-live="polite">
        <StageOutput stage={stage} example={EXAMPLES[example]} />
      </div>
    </div>
  )
}
