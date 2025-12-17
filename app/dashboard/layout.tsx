"use client"

import type { ReactNode } from "react"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { DashboardHeader } from "@/components/dashboard/header"
import { Chatbot } from "@/components/chatbot"

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <DashboardSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <DashboardHeader />
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-mint-50 via-background to-sage-50 p-4 lg:p-6">
          {children}
        </main>
      </div>
      <Chatbot />
    </div>
  )
}
