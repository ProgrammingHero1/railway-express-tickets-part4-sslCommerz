export type TrainSearchCriteria = {
  origin: string
  destination: string
  departureDate: string
  passengers: number
}

export const DEFAULT_TRAIN_SEARCH: TrainSearchCriteria = {
  origin: "Dhaka",
  destination: "Chattogram",
  departureDate: "",
  passengers: 1,
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

/** Presents a YYYY-MM-DD value without shifting it across time zones. */
export function formatDepartureDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)

  if (!match) {
    return value
  }

  const [, year, month, day] = match
  const monthIndex = Number(month) - 1

  if (monthIndex < 0 || monthIndex > 11) {
    return value
  }

  return `${Number(day)} ${MONTHS[monthIndex]} ${year}`
}
