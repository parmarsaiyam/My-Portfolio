import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { isAuthenticated } from "@/lib/cms/auth"
import { getSlots } from "@/lib/cms/store"
import { PAGE_ORDER } from "@/lib/cms/registry"
import { AdminDashboard } from "./admin-dashboard"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Image admin",
  robots: { index: false, follow: false },
}

export default async function AdminPage() {
  if (!isAuthenticated()) redirect("/admin/login")

  const slots = await getSlots()
  const groups = [...PAGE_ORDER, ...new Set(slots.map((s) => s.page))]
    .filter((page, i, all) => all.indexOf(page) === i)
    .map((page) => ({ page, slots: slots.filter((s) => s.page === page) }))
    .filter((g) => g.slots.length > 0)

  return <AdminDashboard groups={groups} />
}
