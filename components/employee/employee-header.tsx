"use client"

import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NotificationsPanel } from "@/components/notifications-panel"

export function EmployeeHeader() {
  const today = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <header className="sticky top-0 z-30 h-16 border-b bg-white shadow-sm">
      <div className="flex h-full items-center justify-between px-4 lg:px-6">
        {/* Left section */}
        <div className="flex items-center gap-4 pl-12 lg:pl-0">
          <div>
            <h1 className="text-lg font-medium text-[#1E3A2A] lg:text-xl">Bonjour Catherine</h1>
            <p className="hidden text-sm text-[#5A7D6F] md:block">Nous sommes le {today}</p>
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-2 lg:gap-3">
          {/* Search - hidden on mobile */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A7D6F]" />
            <Input type="search" placeholder="Rechercher..." className="w-64 bg-[#F8FBF9] pl-10" />
          </div>

          {/* Notifications */}
          <NotificationsPanel />

          {/* Profile */}
          <Button variant="ghost" className="hidden gap-2 lg:flex">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#7ED957] text-sm font-semibold text-white">
              CD
            </div>
            <span className="text-sm font-medium text-[#1E3A2A]">Catherine D.</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
