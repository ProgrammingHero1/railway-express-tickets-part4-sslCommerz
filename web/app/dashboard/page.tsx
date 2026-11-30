import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, LayoutDashboard } from "lucide-react"

import { Navbar } from "@/components/site/navbar"

export const metadata: Metadata = {
  title: "Dashboard — Railway Express",
  description: "Your Railway Express account dashboard.",
}

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="min-h-[calc(100vh-4.5rem)] bg-cream text-navy"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 border border-navy/20 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-navy/70 uppercase">
              <LayoutDashboard className="size-3.5" aria-hidden="true" />
              Dashboard
            </span>
            <h1 className="mt-5 font-heading text-[clamp(2.25rem,5vw,3.75rem)] leading-none font-semibold tracking-[-0.045em]">
              Your dashboard
            </h1>
            <p className="mt-5 text-base leading-7 text-navy/70">
              This is where role-specific tools will live. Passenger, operator,
              and admin views are still being designed.
            </p>
            <Link
              href="/#search"
              className="mt-8 inline-flex items-center gap-2 border border-navy bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
            >
              Find a train
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}
