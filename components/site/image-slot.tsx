"use client"

import { useState } from "react"

/**
 * Stand-in for the canvas `<image-slot>` element. Slots that carry no image in
 * the design project — and any whose file has not been exported yet — fall back
 * to the slot's own placeholder caption rather than a broken image.
 */
export function ImageSlot({
  placeholder,
  src,
  alt,
}: {
  placeholder: string
  src?: string
  alt?: string
}) {
  const [failed, setFailed] = useState(false)

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt ?? placeholder}
        onError={() => setFailed(true)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    )
  }

  return (
    <div className="sp-slot">
      <i className="ph ph-image" />
      <span>{placeholder}</span>
    </div>
  )
}
