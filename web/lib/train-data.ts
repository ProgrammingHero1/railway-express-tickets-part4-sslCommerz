import { fetchApi } from "@/lib/session"
import { normalizeTrain, type TrainListItem } from "@/lib/trains"

/**
 * Loads every train from the public list endpoint. No search filters are
 * applied — callers decide how to use the results.
 */
export async function loadAllTrains(): Promise<{
  trains: TrainListItem[]
  error: string | null
}> {
  try {
    const response = await fetchApi("/api/v1/trains")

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
