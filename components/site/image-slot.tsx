"use client"

import { useEffect, useRef, useState } from "react"

/**
 * Stand-in for the canvas `<image-slot>` element. Slots that carry no image in
 * the design project — and any whose file has not been exported yet — fall back
 * to the slot's own placeholder caption rather than a broken image.
 */
export function ImageSlot({
  placeholder,
  src,
  alt,
  fit = "cover",
  priority = false,
}: {
  placeholder: string
  src?: string
  alt?: string
  /** Set on the one image above the fold. Everything else loads lazily. */
  priority?: boolean
  /**
   * `contain` for project graphics: they are diagrams and screenshots whose
   * edges carry meaning, and a `cover` crop at a frame ratio that does not
   * match the file silently eats them. `cover` stays the default for photos,
   * where filling the frame matters more than the corners.
   */
  fit?: "cover" | "contain"
}) {
  const imgRef = useRef<HTMLImageElement>(null)
  const [failed, setFailed] = useState(false)

  // The server-rendered <img> starts loading before React hydrates, so a file
  // that is already missing has fired — and lost — its error event by the time
  // `onError` is attached. Re-check the decoded size on mount to catch it;
  // without this a missing image shows browser alt text instead of the slot's
  // own placeholder.
  useEffect(() => {
    setFailed(false)
    const img = imgRef.current
    if (img?.complete && img.naturalWidth === 0) setFailed(true)
  }, [src])

  if (src && !failed) {
    return (
      <img
        ref={imgRef}
        src={src}
        alt={alt ?? placeholder}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        onError={() => setFailed(true)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: fit,
        }}
      />
    )
  }

  return (
    <div className="sp-slot">
      <i className="ph ph-image" aria-hidden="true" />
      <span>{placeholder}</span>
    </div>
  )
}
