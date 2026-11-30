"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

type FieldErrors = {
  name?: string
  email?: string
  password?: string
  confirmPassword?: string
}

const inputClasses =
  "mt-2 h-12 w-full border border-navy/20 bg-cloud px-3.5 text-base text-navy outline-none transition-colors placeholder:text-navy/65 focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/15"

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string
  label: string
  hint?: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-navy">
          {label}
        </label>
        {hint ? (
          <span id={`${id}-hint`} className="text-xs text-navy/65">
            {hint}
          </span>
        ) : null}
      </div>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  )
}

function signUpErrorMessage(code: string | undefined, fallback: string) {
  switch (code) {
    case "USER_ALREADY_EXISTS":
      return "An account already exists for this email. Sign in instead."
    case "INVALID_EMAIL":
      return "Enter a valid email address."
    case "PASSWORD_TOO_SHORT":
      return "Use a password with at least 8 characters."
    default:
      return fallback
  }
}

export function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const [createdEmail, setCreatedEmail] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)

    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "")
      .trim()
      .toLowerCase()
    const password = String(data.get("password") ?? "")
    const confirmPassword = String(data.get("confirmPassword") ?? "")

    const errors: FieldErrors = {}
    if (name.length < 2) {
      errors.name = "Enter your full name."
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Enter a valid email address."
    }
    if (password.length < 8) {
      errors.password = "Use at least 8 characters."
    }
    if (password !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match."
    }

    setFieldErrors(errors)
    const firstInvalid = Object.keys(errors)[0]
    if (firstInvalid) {
      form.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    setPending(true)
    try {
      // Role is intentionally omitted: Better Auth assigns PASSENGER server-side.
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
      })

      if (error) {
        setFormError(
          signUpErrorMessage(
            error.code,
            error.message ?? "We could not create your account. Please try again."
          )
        )
        return
      }

      form.reset()
      setCreatedEmail(email)
    } catch {
      setFormError(
        "We could not create your account right now. Please try again."
      )
    } finally {
      setPending(false)
    }
  }

  if (createdEmail) {
    return (
      <div>
        <span className="grid size-12 place-items-center bg-lime text-navy">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </span>
        <h2
          id="signup-heading"
          className="mt-6 font-heading text-3xl font-semibold tracking-[-0.03em]"
        >
          You are on board.
        </h2>
        <p className="mt-3 text-sm leading-6 text-navy/65">
          Your passenger account is ready for{" "}
          <span className="font-medium text-navy">{createdEmail}</span>. You can
          book seats whenever you find the right train.
        </p>

        <div className="mt-8 border-t border-navy/10 pt-6">
          <Link
            href="/"
            className="flex h-12 w-full items-center justify-center gap-2 bg-blue px-6 text-sm font-semibold text-white transition-colors hover:bg-blue/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
          >
            Start exploring trains
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <p className="mt-4 text-center text-xs text-navy/65">
            Your account stays signed in on this device.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <h2
        id="signup-heading"
        className="font-heading text-[clamp(2rem,3vw,2.6rem)] leading-[1.05] font-semibold tracking-[-0.04em]"
      >
        Create your passenger account
      </h2>
      <p className="mt-3 max-w-sm text-sm leading-6 text-navy/65">
        New accounts start with passenger access. You can book as soon as you
        are signed in.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
        {formError ? (
          <div
            role="alert"
            className="flex gap-3 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <p>{formError}</p>
          </div>
        ) : null}

        <Field id="name" label="Full name" error={fieldErrors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            placeholder="As it should appear on your account"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "name-error" : undefined}
            className={cn(
              inputClasses,
              fieldErrors.name &&
                "border-red-400 focus:border-red-500 focus:ring-red-500/10"
            )}
          />
        </Field>

        <Field id="email" label="Email address" error={fieldErrors.email}>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={254}
            placeholder="you@example.com"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            className={cn(
              inputClasses,
              fieldErrors.email &&
                "border-red-400 focus:border-red-500 focus:ring-red-500/10"
            )}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            id="password"
            label="Password"
            hint="8 characters or more"
            error={fieldErrors.password}
          >
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                placeholder="Create a password"
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={
                  fieldErrors.password ? "password-error" : "password-hint"
                }
                className={cn(
                  inputClasses,
                  "pr-11",
                  fieldErrors.password &&
                    "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                )}
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute top-1/2 right-1.5 grid size-9 -translate-y-1/2 place-items-center text-navy/65 transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
              >
                {showPassword ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </Field>

          <Field
            id="confirmPassword"
            label="Confirm password"
            error={fieldErrors.confirmPassword}
          >
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              minLength={8}
              maxLength={128}
              placeholder="Repeat your password"
              aria-invalid={Boolean(fieldErrors.confirmPassword)}
              aria-describedby={
                fieldErrors.confirmPassword
                  ? "confirmPassword-error"
                  : undefined
              }
              className={cn(
                inputClasses,
                fieldErrors.confirmPassword &&
                  "border-red-400 focus:border-red-500 focus:ring-red-500/10"
              )}
            />
          </Field>
        </div>

        <Button
          type="submit"
          disabled={pending}
          className="h-12 w-full rounded-[2px] bg-blue px-6 text-sm font-semibold text-white hover:bg-blue/90 focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : null}
          {pending ? "Creating account..." : "Create passenger account"}
          {pending ? null : (
            <ArrowRight className="size-4" aria-hidden="true" />
          )}
        </Button>
      </form>

      <p className="mt-6 border-t border-navy/10 pt-5 text-center text-sm text-navy/65">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-blue underline-offset-4 hover:underline focus-visible:rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
        >
          Sign in
        </Link>
      </p>
    </div>
  )
}
