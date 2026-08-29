import { NextResponse } from "next/server"
import {
  SESSION_COOKIE,
  adminPassword,
  clearFailedLogins,
  createSessionToken,
  loginBlockedFor,
  recordFailedLogin,
  sessionCookieOptions,
  verifyPassword,
} from "@/lib/cms/auth"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

function clientIp(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for")
  return forwarded?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "local"
}

export async function POST(req: Request) {
  const ip = clientIp(req)

  const blockedFor = loginBlockedFor(ip)
  if (blockedFor > 0) {
    return NextResponse.json(
      { error: `Too many attempts. Try again in ${Math.ceil(blockedFor / 60)} min.` },
      { status: 429 },
    )
  }

  if (!adminPassword()) {
    return NextResponse.json(
      { error: "Admin access is not configured. Set ADMIN_PASSWORD on the server." },
      { status: 503 },
    )
  }

  let password: unknown
  try {
    password = (await req.json())?.password
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 })
  }

  if (!verifyPassword(password)) {
    recordFailedLogin(ip)
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 })
  }

  clearFailedLogins(ip)
  const res = NextResponse.json({ ok: true })
  res.cookies.set(SESSION_COOKIE, createSessionToken(), sessionCookieOptions)
  return res
}
