import { fetchApi } from "@/lib/session"
import type { TrainSearchCriteria } from "@/lib/train-search"
import { normalizeTrain, type TrainListItem } from "@/lib/trains"

type TrainFilter = Pick<TrainSearchCriteria, "origin" | "destination">

/**
 * Loads trains from the public list endpoint. Without a filter it returns the
 * whole catalog; with one, the API matches the submitted route.
 */
export async function loadTrains(filter?: TrainFilter): Promise<{
  trains: TrainListItem[]
  error: string | null
}> {
  try {
    const query = filter
      ? `?${new URLSearchParams({
          origin: filter.origin,
          destination: filter.destination,
        })}`
      : ""
    const response = await fetchApi(`/api/v1/trains${query}`)

    if (!response.ok) {
      return {
        trains: [],
        error: "Could not load trains from the API. Try refreshing.",
      }
    }

    const body = await response.json().catch(() => null)
    const trains: TrainListItem[] = Array.isArray(body?.data)
      ? body.data
          .map(normalizeTrain)
          .filter(
            (train: TrainListItem | null): train is TrainListItem =>
              train !== null
          )
      : []

    return { trains, error: null }
  } catch {
    return {
      trains: [],
      error:
        "Could not reach the API. Check that it is running, then try again.",
    }
  }
}
