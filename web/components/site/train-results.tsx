"use client"

import { useState } from "react"
import { AlertCircle, SearchX } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { formatFare, type TrainListItem } from "@/lib/trains"
import { cn } from "@/lib/utils"

type TrainResultsProps = {
  trains: TrainListItem[]
  error: string | null
}

export function TrainResults({ trains, error }: TrainResultsProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selectedTrain = trains.find((train) => train.id === selectedId) ?? null

  return (
    <section aria-labelledby="train-results-heading" className="mt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-navy/15 pb-3">
        <h2
          id="train-results-heading"
          className="font-heading text-lg font-semibold text-navy"
        >
          Available trains
        </h2>
        <p aria-live="polite" className="text-sm text-navy/65">
          {error
            ? "Results unavailable"
            : `${trains.length} train${trains.length === 1 ? "" : "s"} available`}
        </p>
      </div>

      {error ? (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>Could not load trains right now.</p>
        </div>
      ) : null}

      {!error && trains.length === 0 ? (
        <div className="mt-4 flex flex-col items-center border border-dashed border-navy/25 bg-white px-6 py-12 text-center">
          <span className="grid size-11 place-items-center bg-cream text-navy">
            <SearchX className="size-5" aria-hidden="true" />
          </span>
          <p className="mt-4 font-heading text-lg font-semibold text-navy">
            No trains match this search.
          </p>
          <p className="mt-1 max-w-sm text-sm leading-6 text-navy/65">
            Try a shorter station name, or leave one station empty to see every
            train on that route.
          </p>
        </div>
      ) : null}

      {!error && trains.length > 0 ? (
        <>
          <ul className="mt-4 divide-y divide-navy/10 border border-navy/10 bg-white">
            {trains.map((train) => {
              const selected = train.id === selectedId
              const seatsLeft = Math.max(
                0,
                train.capacity - train.confirmedCount
              )

              return (
                <li key={train.id}>
                  <label className="block cursor-pointer">
                    <input
                      type="radio"
                      name="selected-train"
                      value={train.id}
                      checked={selected}
                      onChange={() => setSelectedId(train.id)}
                      aria-label={`Select ${train.name}`}
                      className="peer sr-only"
                    />
                    <div
                      className={cn(
                        "grid gap-4 px-5 py-4 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center",
                        selected ? "bg-cloud" : "bg-white hover:bg-cream/60"
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "grid size-5 place-items-center rounded-full border-2",
                          selected ? "border-navy" : "border-navy/30"
                        )}
                      >
                        {selected ? (
                          <span className="size-2 rounded-full bg-blue" />
                        ) : null}
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-heading text-base font-semibold text-navy">
                            {train.name}
                          </p>
                          <Badge
                            variant="outline"
                            className="border-navy/20 bg-white px-1.5 text-[0.65rem] tracking-[0.1em] text-navy/70 uppercase"
                          >
                            {train.number}
                          </Badge>
                        </div>
                        <p className="mt-1 truncate text-sm text-navy/70">
                          {train.origin} → {train.destination}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 sm:justify-end">
                        <div className="sm:text-right">
                          <p className="font-heading text-lg font-semibold text-navy">
                            {train.departureTime}–{train.arrivalTime}
                          </p>
                          <p className="text-xs text-navy/60">
                            {train.timezone}
                          </p>
                        </div>
                        <div className="sm:text-right">
                          <p className="font-heading text-lg font-semibold text-navy">
                            {formatFare(train.fareMinor, train.currency)}
                          </p>
                          <p className="text-xs text-navy/60">
                            {seatsLeft} seats left
                          </p>
                        </div>
                      </div>
                    </div>
                  </label>
                </li>
              )
            })}
          </ul>

          <p className="mt-3 text-xs text-navy/60">
            Seat counts are advisory until a booking is confirmed.
          </p>
        </>
      ) : null}

      {selectedTrain ? (
        <p
          role="status"
          className="mt-4 border-l-2 border-lime bg-white px-4 py-3 text-sm text-navy"
        >
          Selected{" "}
          <span className="font-semibold">
            {selectedTrain.name} ({selectedTrain.number})
          </span>{" "}
          from {selectedTrain.origin} to {selectedTrain.destination}, leaving at{" "}
          {selectedTrain.departureTime}.
        </p>
      ) : null}
    </section>
  )
}
