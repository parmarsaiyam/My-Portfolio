import { ImageResponse } from "next/og"

/**
 * The card that appears when the site is pasted into Slack, LinkedIn or a
 * message. Generated rather than designed in a file so it stays in step with
 * the positioning copy, and rendered at build time — there is no runtime cost.
 */
export const alt = "Saiyam Parmar, Product Engineer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0b",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#4ade80",
            }}
          />
          <div
            style={{
              color: "#a1a1aa",
              fontSize: 24,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            Saiyam Parmar &nbsp;·&nbsp; Product Engineer
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              color: "#fafafa",
              fontSize: 78,
              lineHeight: 1.05,
              letterSpacing: -2.5,
              maxWidth: 940,
            }}
          >
            I build products, and the systems that keep them honest.
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              color: "#38bdf8",
              fontSize: 30,
              letterSpacing: -0.5,
            }}
          >
            <div style={{ width: 46, height: 3, background: "#38bdf8" }} />
            Give me a problem. I&rsquo;ll figure it out and get it done.
          </div>
        </div>

        <div style={{ display: "flex", gap: 34, color: "#85858e", fontSize: 24 }}>
          <div>Automation</div>
          <div>·</div>
          <div>Performance</div>
          <div>·</div>
          <div>AI tooling</div>
        </div>
      </div>
    ),
    size,
  )
}
