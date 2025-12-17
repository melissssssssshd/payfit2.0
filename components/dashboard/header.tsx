"use client"

import { Search } from "lucide-react"
import { NotificationsPanel } from "@/components/notifications-panel"

export function DashboardHeader() {
  const today = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-4 shadow-sm lg:px-6">
      <div className="flex items-center gap-4 pl-12 lg:pl-0">
        <div>
          <h1 className="text-lg font-medium text-[#1E3A2A] lg:text-xl">Bonjour Marie</h1>
          <p className="hidden text-sm text-[#5A7D6F] md:block">Nous sommes le {today}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 lg:gap-4">
        {/* Search - hidden on mobile */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A7D6F]" />
          <input
            type="search"
            placeholder="Rechercher..."
            className="w-48 rounded-lg border border-[#E0EDE5] bg-[#F8FBF9] py-2 pl-10 pr-4 text-sm text-[#1E3A2A] placeholder:text-[#5A7D6F] focus:outline-none focus:ring-2 focus:ring-[#4A7C59] lg:w-64"
          />
        </div>

        <NotificationsPanel />

        {/* Profile - show avatar only on mobile */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#7ED957] text-sm font-semibold text-white">
            M
          </div>
          <span className="hidden text-sm font-medium text-[#1E3A2A] lg:block">Marie</span>
        </div>
      </div>
    </header>
  )
}
