"use client"

import { useState, type FormEvent } from "react"
import { CheckCircle2, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Draft = {
  name: string
  number: string
  origin: string
  destination: string
  departureTime: string
  arrivalTime: string
  fare: string
}

type FieldErrors = Partial<Record<keyof Draft, string>>

const EMPTY_DRAFT: Draft = {
  name: "",
  number: "",
  origin: "",
  destination: "",
  departureTime: "",
  arrivalTime: "",
  fare: "",
}

function validate(draft: Draft): FieldErrors {
  const errors: FieldErrors = {}

  if (!draft.name.trim()) {
    errors.name = "Enter the train name."
  }
  if (!draft.number.trim()) {
    errors.number = "Enter the train number."
  }
  if (!draft.origin.trim()) {
    errors.origin = "Enter the origin station."
  }
  if (!draft.destination.trim()) {
    errors.destination = "Enter the destination station."
  }
  if (!draft.departureTime) {
    errors.departureTime = "Choose the departure time."
  }
  if (!draft.arrivalTime) {
    errors.arrivalTime = "Choose the arrival time."
  }

  const fare = Number(draft.fare)
  if (!draft.fare.trim()) {
    errors.fare = "Enter the fare in BDT."
  } else if (!Number.isFinite(fare) || fare <= 0) {
    errors.fare = "Enter a fare greater than 0."
  }

  return errors
}

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: keyof Draft
  label: string
  hint?: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-navy/70">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export function TrainForm() {
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitted, setSubmitted] = useState<Draft | null>(null)

  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((previous) => ({ ...previous, [key]: value }))
    setSubmitted(null)
    setErrors((previous) => {
      if (!previous[key]) {
        return previous
      }
      const next = { ...previous }
      delete next[key]
      return next
    })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors = validate(draft)
    setErrors(nextErrors)

    const firstInvalid = (Object.keys(nextErrors) as (keyof Draft)[])[0]
    if (firstInvalid) {
      setSubmitted(null)
      event.currentTarget
        .querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)
        ?.focus()
      return
    }

    // Intentionally no fetch yet: the POST /api/v1/trains call is wired in a
    // later step. The validated draft is only kept in component state.
    setSubmitted(draft)
  }

  function handleReset() {
    setDraft(EMPTY_DRAFT)
    setErrors({})
    setSubmitted(null)
  }

  const fareAmount = Number(draft.fare)
  const fareMinor = Number.isFinite(fareAmount)
    ? Math.round(fareAmount * 100)
    : null

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} noValidate>
        <Card>
          <CardHeader>
            <CardTitle>New train</CardTitle>
            <CardDescription>
              Enter the route, schedule, and fare. All times are Bangladesh
              time (Asia/Dhaka).
            </CardDescription>
          </CardHeader>

          <CardContent className="grid gap-5 md:grid-cols-2">
            <Field
              id="name"
              label="Train name"
              hint="For example, Dhaka Express."
              error={errors.name}
            >
              <Input
                id="name"
                name="name"
                value={draft.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder="Dhaka Express"
                autoComplete="off"
                maxLength={80}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : "name-hint"}
                className="h-10"
              />
            </Field>

            <Field
              id="number"
              label="Train number"
              hint="For example, EX-101."
              error={errors.number}
            >
              <Input
                id="number"
                name="number"
                value={draft.number}
                onChange={(event) => update("number", event.target.value)}
                placeholder="EX-101"
                autoComplete="off"
                maxLength={40}
                aria-invalid={Boolean(errors.number)}
                aria-describedby={errors.number ? "number-error" : "number-hint"}
                className="h-10"
              />
            </Field>

            <Field id="origin" label="Origin" error={errors.origin}>
              <Input
                id="origin"
                name="origin"
                value={draft.origin}
                onChange={(event) => update("origin", event.target.value)}
                placeholder="Dhaka"
                autoComplete="off"
                maxLength={80}
                aria-invalid={Boolean(errors.origin)}
                aria-describedby={errors.origin ? "origin-error" : undefined}
                className="h-10"
              />
            </Field>

            <Field id="destination" label="Destination" error={errors.destination}>
              <Input
                id="destination"
                name="destination"
                value={draft.destination}
                onChange={(event) => update("destination", event.target.value)}
                placeholder="Chattogram"
                autoComplete="off"
                maxLength={80}
                aria-invalid={Boolean(errors.destination)}
                aria-describedby={
                  errors.destination ? "destination-error" : undefined
                }
                className="h-10"
              />
            </Field>

            <Field
              id="departureTime"
              label="Departure time"
              error={errors.departureTime}
            >
              <Input
                id="departureTime"
                name="departureTime"
                type="time"
                value={draft.departureTime}
                onChange={(event) =>
                  update("departureTime", event.target.value)
                }
                aria-invalid={Boolean(errors.departureTime)}
                aria-describedby={
                  errors.departureTime ? "departureTime-error" : undefined
                }
                className="h-10"
              />
            </Field>

            <Field
              id="arrivalTime"
              label="Arrival time"
              error={errors.arrivalTime}
            >
              <Input
                id="arrivalTime"
                name="arrivalTime"
                type="time"
                value={draft.arrivalTime}
                onChange={(event) => update("arrivalTime", event.target.value)}
                aria-invalid={Boolean(errors.arrivalTime)}
                aria-describedby={
                  errors.arrivalTime ? "arrivalTime-error" : undefined
                }
                className="h-10"
              />
            </Field>

            <Field
              id="fare"
              label="Fare (BDT)"
              hint="Whole taka or decimals, for example 850 or 850.50."
              error={errors.fare}
            >
              <Input
                id="fare"
                name="fare"
                type="number"
                inputMode="decimal"
                min="0.01"
                step="0.01"
                value={draft.fare}
                onChange={(event) => update("fare", event.target.value)}
                placeholder="850"
                aria-invalid={Boolean(errors.fare)}
                aria-describedby={errors.fare ? "fare-error" : "fare-hint"}
                className="h-10"
              />
            </Field>

            <div className="space-y-1.5">
              <Label htmlFor="capacity">Capacity</Label>
              <Input
                id="capacity"
                name="capacity"
                value="100 seats"
                readOnly
                disabled
                aria-describedby="capacity-hint"
                className="h-10"
              />
              <p id="capacity-hint" className="text-xs text-navy/70">
                Fixed at 100 by the system. It is not sent with the form and
                cannot be edited.
              </p>
            </div>
          </CardContent>

          <CardFooter className="justify-between gap-3">
            <Button
              type="button"
              variant="ghost"
              onClick={handleReset}
              className="h-10 px-4"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Clear form
            </Button>
            <Button type="submit" className="h-10 bg-blue px-5 text-white">
              Create train
            </Button>
          </CardFooter>
        </Card>
      </form>

      {submitted ? (
        <div
          role="status"
          className="flex items-start gap-3 border border-lime/60 bg-lime/15 p-4 text-sm text-navy"
        >
          <CheckCircle2
            className="mt-0.5 size-5 shrink-0 text-navy"
            aria-hidden="true"
          />
          <div className="space-y-3">
            <div>
              <p className="font-semibold">Form captured — not saved yet.</p>
              <p className="mt-1 text-navy/70">
                Nothing was written to the database. This preview shows the
                values the train API will receive once saving is connected.
              </p>
            </div>

            <dl className="grid gap-x-6 gap-y-1.5 text-navy/80 sm:grid-cols-2">
              <div className="flex gap-2">
                <dt className="font-medium">Name:</dt>
                <dd>{submitted.name}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-medium">Number:</dt>
                <dd>{submitted.number}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-medium">Route:</dt>
                <dd>
                  {submitted.origin} → {submitted.destination}
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-medium">Time:</dt>
                <dd>
                  {submitted.departureTime} – {submitted.arrivalTime} (Asia/Dhaka)
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-medium">Fare:</dt>
                <dd>
                  BDT {fareAmount.toFixed(2)}
                  {fareMinor !== null ? ` (${fareMinor} minor units)` : null}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      ) : null}
    </div>
  )
}
