import { promises as fs } from "fs"
import path from "path"
import { IMAGE_SLOTS, SLOT_MAP, type SlotDefinition } from "./registry"

/**
 * Persistence for the image CMS.
 *
 * Overrides live in `data/site-images.json` and uploaded files in
 * `public/uploads/`, so the whole store is two paths on disk and nothing
 * else — no database, no external service, no credentials to hold. That buys
 * simplicity at the cost of needing a writable filesystem: this works under
 * `next dev` and `next start` on any normal server or container, but a
 * read-only serverless target (Vercel/Netlify functions) would need the three
 * `readOverrides`/`writeOverrides`/`saveUpload` functions repointed at a blob
 * store. Everything above this file is written against the exported API, so
 * that swap is local to this module.
 *
 * Uploads land in `public/uploads/` so that an image added from /admin on a
 * dev machine is a normal repo file: commit it and it ships with the build,
 * which is the whole point of authoring locally.
 *
 * They are still *served* by `app/api/uploads/[name]` rather than as a static
 * public asset, because Next enumerates `public/` once when the server boots —
 * a file written after that is not routable until a restart, so a freshly
 * uploaded image would 404 the moment you saved it. The route reads from disk
 * per request, so the same URL works immediately in dev and after a rebuild in
 * production.
 */

const DATA_FILE = path.join(process.cwd(), "data", "site-images.json")
export const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads")
const UPLOAD_PREFIX = "/api/uploads/"

export type Override = { src?: string | null; alt?: string; updatedAt?: string }

export type ResolvedSlot = SlotDefinition & {
  /** The image to render — the upload if there is one, else the shipped default. */
  src?: string
  alt: string
  /** True when an author has replaced or cleared this slot from /admin. */
  customised: boolean
  updatedAt?: string
  /**
   * Whether the file behind `src` is actually on disk. Only `getSlots` fills
   * this in — the admin needs to distinguish "no image set" from "set, but the
   * file was never committed", and a `src` alone cannot tell them apart.
   */
  exists?: boolean
}

export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024

/** SVG is deliberately absent: it is a script-carrying format. */
export const ALLOWED_IMAGE_TYPES: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/webp": ".webp",
  "image/avif": ".avif",
  "image/gif": ".gif",
}

export const ALLOWED_DOC_TYPES: Record<string, string> = {
  "application/pdf": ".pdf",
}

/** Everything the upload route can serve back, keyed by mime type. */
export const ALLOWED_TYPES: Record<string, string> = {
  ...ALLOWED_IMAGE_TYPES,
  ...ALLOWED_DOC_TYPES,
}

/** A slot only accepts the types that match what it is for. */
export function acceptedTypesFor(kind: SlotDefinition["kind"]) {
  return kind === "document" ? ALLOWED_DOC_TYPES : ALLOWED_IMAGE_TYPES
}

async function readOverrides(): Promise<Record<string, Override>> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8")
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === "object" ? parsed : {}
  } catch {
    // Missing file on a fresh checkout, or hand-edited into invalid JSON —
    // either way the shipped defaults are the correct answer.
    return {}
  }
}

async function writeOverrides(overrides: Record<string, Override>) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true })
  await fs.writeFile(DATA_FILE, `${JSON.stringify(overrides, null, 2)}\n`, "utf8")
}

function resolve(def: SlotDefinition, override?: Override): ResolvedSlot {
  const hasSrc = override ? Object.prototype.hasOwnProperty.call(override, "src") : false
  const src = hasSrc ? override!.src ?? undefined : def.defaultSrc
  return {
    ...def,
    src,
    alt: override?.alt ?? def.defaultAlt,
    customised: Boolean(override && (hasSrc || override.alt !== undefined)),
    updatedAt: override?.updatedAt,
  }
}

/** Maps a public URL back to the file on disk that serves it, if any. */
function diskPathFor(src: string | undefined) {
  if (!src) return undefined
  if (src.startsWith(UPLOAD_PREFIX)) {
    return path.join(UPLOAD_DIR, path.basename(src))
  }
  if (src.startsWith("/")) {
    return path.join(process.cwd(), "public", ...src.slice(1).split("/"))
  }
  return undefined
}

export async function getSlots(): Promise<ResolvedSlot[]> {
  const overrides = await readOverrides()
  const slots = IMAGE_SLOTS.map((def) => resolve(def, overrides[def.key]))

  // Ten stats on an admin page load is nothing, and it is the only way to tell
  // the author that a shipped default points at a file nobody ever added.
  return Promise.all(
    slots.map(async (slot) => {
      const file = diskPathFor(slot.src)
      if (!file) return { ...slot, exists: false }
      try {
        await fs.access(file)
        return { ...slot, exists: true }
      } catch {
        return { ...slot, exists: false }
      }
    }),
  )
}

/**
 * The read path used by the public pages. Unknown keys resolve to an empty
 * slot rather than throwing, so a typo degrades to a placeholder instead of a
 * 500 on a page that is otherwise fine.
 */
export async function getImage(key: string): Promise<{
  src?: string
  alt: string
  placeholder: string
}> {
  const def = SLOT_MAP[key]
  if (!def) return { src: undefined, alt: "", placeholder: "Image" }
  const overrides = await readOverrides()
  const slot = resolve(def, overrides[key])
  return { src: slot.src, alt: slot.alt, placeholder: slot.placeholder }
}

/**
 * Resolves a document slot to the URL its link should point at, or `undefined`
 * when the file behind it is not actually on disk.
 *
 * The existence check is the point. The résumé slot carries a shipped default
 * path, so a slot that has never been filled still resolves to a URL — and
 * every Résumé button on the site then pointed at a 404. One stat per page
 * render is cheaper than a hiring manager finding a dead download.
 */
export async function getDocumentUrl(key: string): Promise<string | undefined> {
  const { src } = await getImage(key)
  const file = diskPathFor(src)
  if (!file) return undefined
  try {
    await fs.access(file)
    return src
  } catch {
    return undefined
  }
}

/** Batch form of `getImage` — one file read for a page with several slots. */
export async function getImages(keys: string[]) {
  const overrides = await readOverrides()
  const out: Record<string, { src?: string; alt: string; placeholder: string }> = {}
  for (const key of keys) {
    const def = SLOT_MAP[key]
    if (!def) {
      out[key] = { src: undefined, alt: "", placeholder: "Image" }
      continue
    }
    const slot = resolve(def, overrides[key])
    out[key] = { src: slot.src, alt: slot.alt, placeholder: slot.placeholder }
  }
  return out
}

/** Removes a previously uploaded file. Never touches images shipped in the repo. */
async function discardUpload(src?: string | null) {
  if (!src || !src.startsWith(UPLOAD_PREFIX)) return
  const name = path.basename(src)
  try {
    await fs.unlink(path.join(UPLOAD_DIR, name))
  } catch {
    // Already gone, or never written — nothing to clean up.
  }
}

export async function setSlot(key: string, patch: { src?: string | null; alt?: string }) {
  const def = SLOT_MAP[key]
  if (!def) throw new Error(`Unknown image slot: ${key}`)

  const overrides = await readOverrides()
  const previous = overrides[key]
  const next: Override = { ...previous, updatedAt: new Date().toISOString() }

  if (Object.prototype.hasOwnProperty.call(patch, "src")) {
    // Replacing or clearing the image orphans whatever upload was there.
    const currentSrc = previous && "src" in previous ? previous.src : def.defaultSrc
    if (currentSrc !== patch.src) await discardUpload(currentSrc)
    next.src = patch.src ?? null
  }
  if (patch.alt !== undefined) next.alt = patch.alt

  overrides[key] = next
  await writeOverrides(overrides)
  return resolve(def, next)
}

/** Drops every override for a slot, putting the shipped default back. */
export async function resetSlot(key: string) {
  const def = SLOT_MAP[key]
  if (!def) throw new Error(`Unknown image slot: ${key}`)

  const overrides = await readOverrides()
  const previous = overrides[key]
  if (previous && "src" in previous) await discardUpload(previous.src)
  delete overrides[key]
  await writeOverrides(overrides)
  return resolve(def, undefined)
}

/**
 * Writes an uploaded file under `public/uploads` and returns the URL that
 * `app/api/uploads/[name]` will serve it from.
 * The name is derived from the slot key plus a timestamp so a replacement is
 * never served from a stale CDN or browser cache entry.
 */
export async function saveUpload(key: string, file: File): Promise<string> {
  const def = SLOT_MAP[key]
  const accepted = acceptedTypesFor(def?.kind)
  const ext = accepted[file.type]
  if (!ext) {
    throw new Error(
      def?.kind === "document"
        ? `Unsupported file type "${file.type || "unknown"}". The résumé must be a PDF.`
        : `Unsupported file type "${file.type || "unknown"}". Use PNG, JPEG, WebP, AVIF or GIF.`,
    )
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error(`File is ${(file.size / 1048576).toFixed(1)} MB, and the limit is 8 MB.`)
  }
  if (file.size === 0) throw new Error("That file is empty.")

  // The key is registry-controlled, but basename it anyway so the filename can
  // never climb out of the upload directory.
  const safeKey = path.basename(key).replace(/[^a-z0-9-]/gi, "") || "image"
  const name = `${safeKey}-${Date.now().toString(36)}${ext}`

  await fs.mkdir(UPLOAD_DIR, { recursive: true })
  await fs.writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()))
  return `${UPLOAD_PREFIX}${name}`
}
