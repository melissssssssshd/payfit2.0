import type React from "react"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminHeader } from "@/components/admin/admin-header"
import { ThemeProvider } from "@/components/theme-provider"
import { AdminChatbot } from "@/components/admin/admin-chatbot"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors">
        <AdminHeader />
        <div className="flex">
          <AdminSidebar />
          <main className="flex-1 lg:ml-[280px] mt-16">
            <div className="p-4 md:p-6 lg:p-8">{children}</div>
          </main>
        </div>
        <AdminChatbot />
      </div>
    </ThemeProvider>
  )
}
