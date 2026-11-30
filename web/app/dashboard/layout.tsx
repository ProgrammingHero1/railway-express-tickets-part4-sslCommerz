import type { Metadata } from "next"

import { DashboardShell } from "@/components/dashboard/dashboard-shell"

export const metadata: Metadata = {
  title: {
    default: "Dashboard — Railway Express",
    template: "%s — Railway Express",
  },
  description: "Staff dashboard for Railway Express.",
}

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // TODO(UC-014): resolve the session and role on the server before rendering
  // this shell, and redirect anyone without a staff role. The dashboard is
  // intentionally open while the pages are being built.
  return <DashboardShell>{children}</DashboardShell>
}
