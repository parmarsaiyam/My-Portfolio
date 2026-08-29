import { promises as fs } from "fs"
import path from "path"
import { ALLOWED_TYPES, UPLOAD_DIR } from "@/lib/cms/store"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/**
 * Serves CMS uploads off disk.
 *
 * They live in `public/uploads` so they are committable repo files, but they
 * cannot be *served* from there: Next enumerates `public/` once at boot, so a
 * file written by an admin upload is unroutable until the next restart.
 * Reading per request here is what makes a replaced image visible immediately.
 */

const CONTENT_TYPES: Record<string, string> = Object.fromEntries(
  Object.entries(ALLOWED_TYPES).map(([type, ext]) => [ext, type]),
)

export async function GET(_req: Request, { params }: { params: { name: string } }) {
  // Nothing but a bare filename is ever addressable — `basename` strips any
  // traversal, and the extension has to be one this CMS writes.
  const name = path.basename(params.name)
  const contentType = CONTENT_TYPES[path.extname(name).toLowerCase()]
  if (!contentType || name !== params.name) {
    return new Response("Not found", { status: 404 })
  }

  try {
    const file = await fs.readFile(path.join(UPLOAD_DIR, name))
    return new Response(new Uint8Array(file), {
      headers: {
        "content-type": contentType,
        // Every upload gets a fresh timestamped name, so a given URL's bytes
        // never change and can be cached hard.
        "cache-control": "public, max-age=31536000, immutable",
      },
    })
  } catch {
    return new Response("Not found", { status: 404 })
  }
}
