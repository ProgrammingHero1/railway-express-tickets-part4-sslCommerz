import type { Metadata } from "next"

import { DashboardComingSoon } from "@/components/dashboard/coming-soon"

export const metadata: Metadata = {
  title: "Trains",
}

export default function TrainsPage() {
  return (
    <DashboardComingSoon
      kicker="Operations"
      title="Trains"
      description="Create trains and keep schedules and fares up to date. Capacity is fixed at 100 and never editable."
      points={[
        "Create a train with name, number, origin, destination, times, and fare.",
        "Update schedule fields and fare only.",
        "Capacity stays at 100; confirmed counts are managed by bookings.",
      ]}
    />
  )
}
