import type { Metadata } from "next"
import { redirect } from "next/navigation"
import Link from "next/link"
import { adminPassword, isAuthenticated, isProduction, usingFallbackPassword } from "@/lib/cms/auth"
import { LoginForm } from "./login-form"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Admin sign-in",
  robots: { index: false, follow: false },
}

export default function AdminLoginPage() {
  if (isAuthenticated()) redirect("/admin")

  const configured = Boolean(adminPassword())

  return (
    <main className="cms-auth">
      <div className="cms-auth-card">
        <div className="cms-auth-mark">
          <i className="ph-fill ph-lock-key" aria-hidden="true" />
        </div>
        <h1>Content admin</h1>
        <p className="cms-auth-sub">Sign in to replace the images across the site.</p>

        {!configured ? (
          <p className="cms-alert cms-alert-error">
            Admin access is not configured. Set <code>ADMIN_PASSWORD</code> in the server
            environment and restart.
          </p>
        ) : (
          /* Local authoring is the main way this CMS gets used, so on a dev
             server the hint says exactly where the password comes from. It is
             never rendered in production, and the password itself is only
             shown when it is the built-in fallback that is public anyway. */
          !isProduction() && (
            <p className="cms-alert">
              {usingFallbackPassword() ? (
                <>
                  No <code>ADMIN_PASSWORD</code> set, so this is using the local fallback{" "}
                  <code>admin</code>. Add one to <code>.env.local</code> and restart{" "}
                  <code>npm run dev</code>.
                </>
              ) : (
                <>
                  Local dev. The password is <code>ADMIN_PASSWORD</code> from{" "}
                  <code>.env.local</code>. Restart the dev server after changing it.
                </>
              )}
            </p>
          )
        )}

        <LoginForm disabled={!configured} />

        <Link href="/" className="cms-auth-back">
          <i className="ph ph-arrow-left" aria-hidden="true" />
          Back to the site
        </Link>
      </div>
    </main>
  )
}
