import crypto from "crypto"
import { cookies } from "next/headers"

/**
 * Admin session handling for the image CMS.
 *
 * One password, one HMAC-signed cookie, no user table — the only account is
 * the site owner. The cookie carries an expiry inside the signed payload, so a
 * copied cookie stops working on its own even if the browser is told to keep
 * it, and rotating `ADMIN_SESSION_SECRET` invalidates every outstanding
 * session at once.
 */

export const SESSION_COOKIE = "sp_admin"
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7

/** Only usable off production, so a deployed site can never ship with it. */
const DEV_FALLBACK_PASSWORD = "admin"

export function isProduction() {
  return process.env.NODE_ENV === "production"
}

export function adminPassword(): string | undefined {
  const configured = process.env.ADMIN_PASSWORD?.trim()
  if (configured) return configured
  return isProduction() ? undefined : DEV_FALLBACK_PASSWORD
}

/** True when the deployment is running on the built-in development password. */
export function usingFallbackPassword() {
  return !process.env.ADMIN_PASSWORD?.trim()
}

function secret() {
  const configured = process.env.ADMIN_SESSION_SECRET?.trim()
  if (configured) return configured
  // Derived from the password so sessions still survive a restart without a
  // second env var, and still break the moment the password is changed.
  return `sp-admin-session::${adminPassword() ?? "unset"}`
}

function sign(value: string) {
  return crypto.createHmac("sha256", secret()).update(value).digest("base64url")
}

/** Constant-time compare that tolerates differing lengths. */
function safeEqual(a: string, b: string) {
  const ha = crypto.createHash("sha256").update(a).digest()
  const hb = crypto.createHash("sha256").update(b).digest()
  return crypto.timingSafeEqual(ha, hb)
}

export function verifyPassword(candidate: unknown): boolean {
  const expected = adminPassword()
  if (!expected || typeof candidate !== "string" || candidate.length === 0) return false
  return safeEqual(candidate, expected)
}

export function createSessionToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      exp: Date.now() + SESSION_TTL_SECONDS * 1000,
      jti: crypto.randomBytes(8).toString("hex"),
    }),
  ).toString("base64url")
  return `${payload}.${sign(payload)}`
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false
  const dot = token.lastIndexOf(".")
  if (dot <= 0) return false

  const payload = token.slice(0, dot)
  const signature = token.slice(dot + 1)
  if (!safeEqual(signature, sign(payload))) return false

  try {
    const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"))
    return typeof exp === "number" && exp > Date.now()
  } catch {
    return false
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: isProduction(),
  path: "/",
  maxAge: SESSION_TTL_SECONDS,
}

/** Reads the request cookie. Server components and route handlers only. */
export function isAuthenticated(): boolean {
  return verifySessionToken(cookies().get(SESSION_COOKIE)?.value)
}

/**
 * Crude in-process throttle on failed logins. It is not a distributed rate
 * limiter — it just makes an online guessing attack against a single instance
 * slow enough to be pointless.
 */
const attempts = new Map<string, { count: number; until: number }>()
const MAX_ATTEMPTS = 8
const LOCKOUT_MS = 10 * 60 * 1000

export function loginBlockedFor(ip: string): number {
  const entry = attempts.get(ip)
  if (!entry) return 0
  if (entry.until <= Date.now()) {
    attempts.delete(ip)
    return 0
  }
  return entry.count >= MAX_ATTEMPTS ? Math.ceil((entry.until - Date.now()) / 1000) : 0
}

export function recordFailedLogin(ip: string) {
  const entry = attempts.get(ip)
  const now = Date.now()
  if (!entry || entry.until <= now) {
    attempts.set(ip, { count: 1, until: now + LOCKOUT_MS })
    return
  }
  entry.count += 1
  entry.until = now + LOCKOUT_MS
}

export function clearFailedLogins(ip: string) {
  attempts.delete(ip)
}
