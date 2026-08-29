"use client"

import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import type { ResolvedSlot } from "@/lib/cms/store"

type Group = { page: string; slots: ResolvedSlot[] }

export function AdminDashboard({ groups }: { groups: Group[] }) {
  const router = useRouter()
  const [toast, setToast] = useState<{ kind: "ok" | "error"; text: string } | null>(null)

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(t)
  }, [toast])

  const signOut = async () => {
    await fetch("/api/admin/logout", { method: "POST" })
    router.refresh()
    router.push("/admin/login")
  }

  const total = groups.reduce((n, g) => n + g.slots.length, 0)
  const filled = groups.reduce((n, g) => n + g.slots.filter((s) => s.exists).length, 0)

  return (
    <div className="cms">
      <header className="cms-bar">
        <div className="cms-bar-inner">
          <div className="cms-bar-title">
            <i className="ph-fill ph-images-square" aria-hidden="true" />
            <div>
              <strong>Image admin</strong>
              <span>
                {filled} of {total} assets in place
              </span>
            </div>
          </div>
          <div className="cms-bar-actions">
            <a href="/" target="_blank" rel="noopener noreferrer" className="cms-btn cms-btn-ghost">
              View site
              <i className="ph ph-arrow-up-right" aria-hidden="true" />
            </a>
            <button type="button" onClick={signOut} className="cms-btn cms-btn-ghost">
              Sign out
              <i className="ph ph-sign-out" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main className="cms-main">
        <p className="cms-lede">
          Replace any image on the site, rewrite its alt text, or clear it back to a placeholder.
          Changes go live as soon as you save, with no rebuild.
        </p>

        {groups.map((group) => (
          <section key={group.page} className="cms-group">
            <div className="cms-group-head">
              <h2>{group.page}</h2>
              <span />
              <em>
                {group.slots.length}{" "}
                {group.slots.every((s) => s.kind === "document")
                  ? group.slots.length === 1
                    ? "file"
                    : "files"
                  : group.slots.length === 1
                    ? "image"
                    : "images"}
              </em>
            </div>
            <div className="cms-grid">
              {group.slots.map((slot) => (
                <SlotCard
                  key={slot.key}
                  slot={slot}
                  onDone={(kind, text) => {
                    setToast({ kind, text })
                    if (kind === "ok") router.refresh()
                  }}
                />
              ))}
            </div>
          </section>
        ))}
      </main>

      {toast && (
        <div className={`cms-toast ${toast.kind === "error" ? "cms-toast-error" : ""}`} role="status">
          <i
            className={toast.kind === "error" ? "ph-fill ph-warning-circle" : "ph-fill ph-check-circle"}
            aria-hidden="true"
          />
          {toast.text}
        </div>
      )}
    </div>
  )
}

function SlotCard({
  slot,
  onDone,
}: {
  slot: ResolvedSlot
  onDone: (kind: "ok" | "error", text: string) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [alt, setAlt] = useState(slot.alt)
  const [clear, setClear] = useState(false)
  const [busy, setBusy] = useState(false)
  const [dragging, setDragging] = useState(false)

  // Object URLs are a leak if the component re-picks or unmounts without one.
  useEffect(() => {
    if (!file) {
      setPreview(null)
      return
    }
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  // A server refresh brings new props; drop local state that the save consumed.
  useEffect(() => {
    setAlt(slot.alt)
    setFile(null)
    setClear(false)
    if (inputRef.current) inputRef.current.value = ""
  }, [slot.src, slot.alt])

  const isDoc = slot.kind === "document"
  const dirty = Boolean(file) || clear || alt !== slot.alt
  const shown = preview ?? (clear ? null : slot.src ?? null)
  // A document has no meaningful preview, so its card is driven off the
  // stored path rather than an object URL.
  const docName = file?.name ?? (clear ? null : slot.src?.split("/").pop() ?? null)

  const pick = (picked: File | undefined) => {
    if (!picked) return
    setFile(picked)
    setClear(false)
  }

  const save = async () => {
    if (!dirty || busy) return
    setBusy(true)

    const body = new FormData()
    body.set("key", slot.key)
    if (file) body.set("file", file)
    if (clear && !file) body.set("clear", "true")
    if (alt !== slot.alt) body.set("alt", alt)

    try {
      const res = await fetch("/api/admin/images", { method: "POST", body })
      const data = await res.json().catch(() => null)
      if (!res.ok) {
        onDone("error", data?.error ?? "Save failed.")
      } else {
        onDone("ok", `Saved “${slot.label}”.`)
      }
    } catch {
      onDone("error", "Could not reach the server.")
    } finally {
      setBusy(false)
    }
  }

  const reset = async () => {
    if (busy) return
    setBusy(true)
    try {
      const res = await fetch(`/api/admin/images?key=${encodeURIComponent(slot.key)}`, {
        method: "DELETE",
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) onDone("error", data?.error ?? "Reset failed.")
      else onDone("ok", `Reset “${slot.label}” to its original.`)
    } catch {
      onDone("error", "Could not reach the server.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <article className="cms-card" data-busy={busy || undefined}>
      <div className="cms-card-head">
        <h3>{slot.label}</h3>
        {slot.src && !slot.exists && !file ? (
          <span className="cms-flag cms-flag-missing">File missing</span>
        ) : (
          slot.customised && <span className="cms-flag">Edited</span>
        )}
      </div>
      <p className="cms-hint">{slot.hint}</p>

      <div
        className={isDoc ? "cms-drop cms-drop-doc" : "cms-drop"}
        data-dragging={dragging || undefined}
        style={isDoc ? undefined : { aspectRatio: slot.aspect }}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          pick(e.dataTransfer.files?.[0])
        }}
      >
        {isDoc ? (
          <div className="cms-doc">
            <i className={docName ? "ph-fill ph-file-pdf" : "ph ph-file-dashed"} aria-hidden="true" />
            <div>
              <strong>{docName ?? slot.placeholder}</strong>
              {slot.src && slot.exists && !file && (
                <a href={slot.src} target="_blank" rel="noopener noreferrer">
                  Open current PDF
                  <i className="ph ph-arrow-up-right" aria-hidden="true" />
                </a>
              )}
              {slot.src && !slot.exists && !file && <em>No file at this path yet.</em>}
            </div>
            <button
              type="button"
              className="cms-btn cms-btn-ghost"
              onClick={() => inputRef.current?.click()}
              disabled={busy}
            >
              <i className="ph ph-upload-simple" aria-hidden="true" />
              {docName ? "Replace" : "Choose"}
            </button>
          </div>
        ) : (
          <>
            <Preview
              src={preview ?? (clear || !slot.exists ? null : slot.src ?? null)}
              placeholder={slot.placeholder}
            />
            <button
              type="button"
              className="cms-drop-cta"
              onClick={() => inputRef.current?.click()}
              disabled={busy}
            >
              <i className="ph ph-upload-simple" aria-hidden="true" />
              {shown ? "Replace image" : "Choose image"}
            </button>
          </>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={isDoc ? "application/pdf" : "image/png,image/jpeg,image/webp,image/avif,image/gif"}
        hidden
        onChange={(e) => pick(e.target.files?.[0])}
      />

      {file && (
        <p className="cms-filename">
          <i className="ph ph-paperclip" aria-hidden="true" />
          {file.name} · {(file.size / 1024).toFixed(0)} KB
        </p>
      )}

      {!isDoc && (
      <label className="cms-field">
        <span>Alt text</span>
        <textarea
          value={alt}
          onChange={(e) => setAlt(e.target.value)}
          rows={3}
          maxLength={400}
          placeholder="Describe the image for screen readers"
          className="cms-input cms-textarea"
          disabled={busy}
        />
      </label>
      )}

      <div className="cms-card-actions">
        <button type="button" className="cms-btn cms-btn-primary" onClick={save} disabled={!dirty || busy}>
          {busy ? "Saving…" : "Save"}
        </button>
        {(isDoc ? docName : shown) && (
          <button
            type="button"
            className="cms-btn cms-btn-ghost"
            onClick={() => {
              setFile(null)
              setClear(true)
              if (inputRef.current) inputRef.current.value = ""
            }}
            disabled={busy}
          >
            Remove
          </button>
        )}
        {slot.customised && (
          <button type="button" className="cms-btn cms-btn-quiet" onClick={reset} disabled={busy}>
            Reset
          </button>
        )}
      </div>
    </article>
  )
}

/**
 * The preview image, with the same empty state as the public site.
 *
 * A slot can point at a file that is not in the repo — that is exactly the
 * case the CMS exists to fix — so the preview has to survive a 404. The mount
 * check catches an image that already failed before React attached `onError`,
 * which is the usual outcome for a server-rendered `src`.
 */
function Preview({ src, placeholder }: { src: string | null; placeholder: string }) {
  const ref = useRef<HTMLImageElement>(null)
  const [broken, setBroken] = useState(false)

  useEffect(() => {
    setBroken(false)
    const img = ref.current
    if (img?.complete && img.naturalWidth === 0) setBroken(true)
  }, [src])

  if (!src || broken) {
    return (
      <div className="cms-empty">
        <i className="ph ph-image" aria-hidden="true" />
        <span>{placeholder}</span>
      </div>
    )
  }

  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img ref={ref} src={src} alt="" className="cms-preview" onError={() => setBroken(true)} />
  )
}
