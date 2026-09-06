import type React from "react"

/**
 * The block every inner page opens with: the page's mark, the title, and an
 * optional lead.
 *
 * The emoji is decorative and hidden from assistive tech — a screen reader
 * announcing "hammer and wrench" before the word "Work" is noise, and the
 * heading underneath already says what the page is.
 */
export function PageHeader({
  emoji,
  title,
  lead,
  leadMaxWidth = "68ch",
  titleMarginBottom,
}: {
  emoji: string
  title: string
  lead?: React.ReactNode
  leadMaxWidth?: string
  titleMarginBottom?: string
}) {
  return (
    <>
      <div className="sp-page-emoji" aria-hidden="true">
        {emoji}
      </div>
      <h1
        className="sp-page-h1"
        style={titleMarginBottom ? { marginBottom: titleMarginBottom } : undefined}
      >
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
