import type { ReactNode } from "react"
import { EmployeeSidebar } from "@/components/employee/employee-sidebar"
import { EmployeeHeader } from "@/components/employee/employee-header"
import { Chatbot } from "@/components/chatbot"

export default function EmployeeLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <EmployeeSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <EmployeeHeader />
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-mint-50 via-background to-sage-50 p-4 lg:p-6">
          {children}
        </main>
      </div>
      <Chatbot />
    </div>
  )
}
