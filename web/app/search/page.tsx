import type { Metadata } from "next"
import { TrainFront } from "lucide-react"

import { Navbar } from "@/components/site/navbar"
import { TrainSearchForm } from "@/components/site/train-search-form"
import { loadTrains } from "@/lib/train-data"
import { readTrainSearchParams, trainSearchQuery } from "@/lib/train-search"

export const metadata: Metadata = {
  title: "Search trains",
}

// Train data must reflect the current API state on every search.
export const dynamic = "force-dynamic"

type SearchPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const criteria = readTrainSearchParams(await searchParams)
  const { trains, error } = await loadTrains(criteria)

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-[calc(100vh-4.5rem)] bg-cream">
        <div className="mx-auto max-w-6xl px-5 pt-10 md:px-8 md:pt-14">
          <TrainSearchForm
            key={trainSearchQuery(criteria)}
            initialCriteria={criteria}
          />

          <div
            aria-live="polite"
            className="mt-6 border border-navy/10 bg-white p-5"
          >
            {error ? (
              <p role="alert" className="text-sm text-red-700">
                Could not load trains right now.
              </p>
            ) : (
              <p className="flex items-center gap-3 text-sm text-navy/70">
                <TrainFront
                  className="size-5 shrink-0 text-navy"
                  aria-hidden="true"
                />
                <span>
                  <span className="font-heading text-2xl font-semibold text-navy">
                    {trains.length}
                  </span>{" "}
                  train{trains.length === 1 ? "" : "s"} available
                </span>
              </p>
            )}
          </div>
        </div>
      </main>
    </>
  )
}
