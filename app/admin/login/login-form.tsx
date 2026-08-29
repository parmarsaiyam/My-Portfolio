"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

export function LoginForm({ disabled }: { disabled: boolean }) {
  const router = useRouter()
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (busy || disabled) return

    setBusy(true)
    setError(null)
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      })
      if (!res.ok) {
        setError((await res.json().catch(() => null))?.error ?? "Sign-in failed.")
        setBusy(false)
        return
      }
      // The dashboard is a server component reading the fresh cookie, so the
      // router cache has to be dropped before the push.
      router.refresh()
      router.push("/admin")
    } catch {
      setError("Could not reach the server.")
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="cms-auth-form">
      <label className="cms-field">
        <span>Password</span>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          autoFocus
          required
          disabled={disabled || busy}
          placeholder="••••••••"
          className="cms-input"
        />
      </label>

      {error && (
        <p className="cms-alert cms-alert-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="cms-btn cms-btn-primary" disabled={disabled || busy}>
        {busy ? "Signing in…" : "Sign in"}
        <i className={busy ? "ph ph-circle-notch cms-spin" : "ph ph-arrow-right"} aria-hidden="true" />
      </button>
    </form>
  )
}
