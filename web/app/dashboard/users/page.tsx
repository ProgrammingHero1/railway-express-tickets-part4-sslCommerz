import type { Metadata } from "next"

import { DashboardPageHeader } from "@/components/dashboard/page-header"
import { UsersRolesPanel } from "@/components/dashboard/users-roles-panel"
import { normalizeUser, type AdminUser } from "@/lib/users"

export const metadata: Metadata = {
  title: "Users & roles",
}

// Account data is never static: fetch it per request while the dashboard is
// open to every role.
export const dynamic = "force-dynamic"

const apiUrl = process.env.API_URL ?? "http://localhost:5000"

async function loadUsers(): Promise<{
  users: AdminUser[]
  error: string | null
}> {
  try {
    const response = await fetch(`${apiUrl}/api/v1/admin/users`, {
      headers: { accept: "application/json" },
      cache: "no-store",
    })

    if (!response.ok) {
      return {
        users: [],
        error: "Could not load users from the API. Try refreshing.",
      }
    }

    const body = await response.json().catch(() => null)
    const users: AdminUser[] = Array.isArray(body?.data)
      ? body.data
          .map(normalizeUser)
          .filter((user: AdminUser | null): user is AdminUser => user !== null)
      : []

    return { users, error: null }
  } catch {
    return {
      users: [],
      error:
        "Could not reach the API. Check that it is running, then try again.",
    }
  }
}

export default async function UsersPage() {
  const { users, error } = await loadUsers()

  return (
    <div className="mx-auto max-w-6xl">
      <DashboardPageHeader
        kicker="Administration"
        title="Users & roles"
        description="Every Railway Express account appears here. Change a user between Passenger, Operator, and Admin; the server validates the role and saves it to the account."
      />
      <UsersRolesPanel initialUsers={users} initialError={error} />
    </div>
  )
}
