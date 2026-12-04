"use client"

import { useState } from "react"
import { ArrowRight, CreditCard } from "lucide-react"

import { Button } from "@/components/ui/button"

export function PayNowButton({ disabled = false }: { disabled?: boolean }) {
  const [message, setMessage] = useState<string | null>(null)

  return (
    <div className="mt-6">
      <Button
        type="button"
        disabled={disabled}
        onClick={() =>
          setMessage(
            "Online payment is not connected yet. Your booking is saved as pending payment."
          )
        }
        className="h-12 w-full rounded-[2px] bg-blue px-7 text-sm font-semibold text-white hover:bg-blue/90 focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60"
      >
        <CreditCard className="size-4" aria-hidden="true" />
        Pay now
        <ArrowRight className="size-4" aria-hidden="true" />
      </Button>

      {message ? (
        <p
          role="status"
          aria-live="polite"
          className="mt-3 border border-amber-300 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-900"
        >
          {message}
        </p>
      ) : null}
    </div>
  )
}
