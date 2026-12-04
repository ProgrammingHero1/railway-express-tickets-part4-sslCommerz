import type { Metadata } from "next"
import { Ticket } from "lucide-react"

import { DashboardPageHeader } from "@/components/dashboard/page-header"
import { requireRole } from "@/lib/session"

export const metadata: Metadata = {
  title: "My bookings",
}

// Booking history data is not connected yet. This page is the destination for
// "View my bookings" after a successful payment.
export default async function MyBookingsPage() {
  // UC-010: only the signed-in Passenger may open their own booking history.
  await requireRole(["PASSENGER"], "/dashboard")

  return (
    <div className="mx-auto max-w-6xl">
      <DashboardPageHeader
        kicker="Your travel"
        title="My bookings"
        description="Your confirmed bookings will appear here with the booking reference, train details, passenger names, total paid, and confirmation status."
      />

      <div className="mt-8 border border-dashed border-navy/25 bg-white p-8 md:p-12">
        <span className="grid size-12 place-items-center bg-cream text-navy">
          <Ticket className="size-5" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-heading text-xl font-semibold text-navy">
          Booking history is not connected yet.
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-navy/65">
          The page is in place. Booking data will be loaded here in a later
          pass.
        </p>
      </div>
    </div>
  )
}
