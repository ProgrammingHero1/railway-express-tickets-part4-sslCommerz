import type { Metadata } from "next"

import { Navbar } from "@/components/site/navbar"

export const metadata: Metadata = {
  title: "Search trains",
}

export default function SearchPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-[calc(100vh-4.5rem)]" />
    </>
  )
}
