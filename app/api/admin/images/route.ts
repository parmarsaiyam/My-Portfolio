import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import { isAuthenticated } from "@/lib/cms/auth"
import { SLOT_MAP } from "@/lib/cms/registry"
import { getSlots, resetSlot, saveUpload, setSlot } from "@/lib/cms/store"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const unauthorised = () => NextResponse.json({ error: "Not signed in." }, { status: 401 })

/**
 * Every public page reads its images through the store at render time, and
 * those pages are statically generated — so a write has to invalidate the
 * whole tree or the site keeps serving the previous image.
 */
function refreshSite() {
  revalidatePath("/", "layout")
}

export async function GET() {
  if (!isAuthenticated()) return unauthorised()
  return NextResponse.json({ slots: await getSlots() })
}

export async function POST(req: Request) {
  if (!isAuthenticated()) return unauthorised()

  let form: FormData
  try {
    form = await req.formData()
  } catch {
    return NextResponse.json({ error: "Expected a multipart form." }, { status: 400 })
  }

  const key = String(form.get("key") ?? "")
  if (!SLOT_MAP[key]) {
    return NextResponse.json({ error: `Unknown image slot "${key}".` }, { status: 400 })
  }

  const patch: { src?: string | null; alt?: string } = {}

  const file = form.get("file")
  if (file instanceof File && file.size > 0) {
    try {
      patch.src = await saveUpload(key, file)
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Upload failed." },
        { status: 400 },
      )
    }
  }

  // A checked "remove image" wins over an upload only if no file came with it.
  if (patch.src === undefined && form.get("clear") === "true") patch.src = null

  const alt = form.get("alt")
  if (typeof alt === "string") patch.alt = alt.slice(0, 400)

  if (patch.src === undefined && patch.alt === undefined) {
    return NextResponse.json({ error: "Nothing to save." }, { status: 400 })
  }

  const slot = await setSlot(key, patch)
  refreshSite()
  return NextResponse.json({ slot })
}

export async function DELETE(req: Request) {
  if (!isAuthenticated()) return unauthorised()

  const key = new URL(req.url).searchParams.get("key") ?? ""
  if (!SLOT_MAP[key]) {
    return NextResponse.json({ error: `Unknown image slot "${key}".` }, { status: 400 })
  }

  const slot = await resetSlot(key)
  refreshSite()
  return NextResponse.json({ slot })
}
