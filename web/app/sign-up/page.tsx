import type { Metadata } from "next"

import { AuthShell } from "@/components/auth/auth-shell"
import { SignUpForm } from "@/components/auth/sign-up-form"

export const metadata: Metadata = {
  title: "Create a passenger account — Railway Express",
  description:
    "Create a Railway Express account to book train tickets across Bangladesh and keep your booking history in one place.",
}

export default function SignUpPage() {
  return (
    <AuthShell
      title="One account, every platform."
      description="Create a passenger account to book seats and keep your booking history together. Searching trains stays open to everyone."
    >
      <SignUpForm />
    </AuthShell>
  )
}
