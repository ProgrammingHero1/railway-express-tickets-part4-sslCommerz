import type { Metadata } from "next"

import { Navbar } from "@/components/site/navbar"
import { TrainSearchForm } from "@/components/site/train-search-form"
import { readTrainSearchParams, trainSearchQuery } from "@/lib/train-search"

export const metadata: Metadata = {
  title: "Search trains",
}

type SearchPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const criteria = readTrainSearchParams(await searchParams)

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-[calc(100vh-4.5rem)] bg-cream">
        <div className="mx-auto max-w-6xl px-5 pt-10 md:px-8 md:pt-14">
          <TrainSearchForm
            key={trainSearchQuery(criteria)}
            initialCriteria={criteria}
          />
        </div>
      </main>
    </>
  )
}
