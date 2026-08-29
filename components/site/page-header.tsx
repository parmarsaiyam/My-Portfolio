import type React from "react"

/** The emoji + title + lead block every inner artboard opens with. */
export function PageHeader({
  emoji,
  title,
  lead,
  leadMaxWidth = "76ch",
  titleMarginBottom = "20px",
}: {
  emoji: string
  title: string
  lead?: React.ReactNode
  leadMaxWidth?: string
  titleMarginBottom?: string
}) {
  return (
    <>
      <div className="sp-page-emoji">{emoji}</div>
      <h1 className="sp-page-h1" style={{ marginBottom: titleMarginBottom }}>
        {title}
      </h1>
      {lead && (
        <p className="sp-page-lead" style={{ maxWidth: leadMaxWidth }}>
          {lead}
        </p>
      )}
    </>
  )
}
