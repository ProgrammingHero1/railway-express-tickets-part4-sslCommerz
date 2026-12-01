import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Navbar } from "@/components/site/navbar"
import { readTrainSearchParams, trainSearchQuery } from "@/lib/train-search"

export const metadata: Metadata = {
  title: "Booking",
}

type BookingPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const searchHref = `/search?${trainSearchQuery(
    readTrainSearchParams(await searchParams)
  )}`

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-[calc(100vh-4.5rem)] bg-cream">
        <div className="mx-auto max-w-6xl px-5 pt-10 md:px-8 md:pt-14">
          <Link
            href={searchHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-navy/70 transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to search results
          </Link>

          <h1 className="mt-6 font-heading text-3xl font-semibold tracking-[-0.035em] text-navy md:text-4xl">
            Booking
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-navy/65">
            Your selected train is ready here. Seat selection and payment come
            next.
          </p>
        </div>
      </main>
    </>
  )
}
