import type { Metadata } from "next"

import { DashboardPageHeader } from "@/components/dashboard/page-header"
import { TrainForm } from "@/components/dashboard/train-form"

export const metadata: Metadata = {
  title: "Trains",
}

export default function TrainsPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <DashboardPageHeader
        kicker="Operations"
        title="Trains"
        description="Create a train with its route, schedule, and fare. Capacity is fixed at 100 and managed by the server."
      />

      <div className="mt-8 max-w-3xl">
        <TrainForm />
      </div>
    </div>
  )
}
