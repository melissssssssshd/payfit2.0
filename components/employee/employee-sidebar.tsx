"use client"

import { cn } from "@/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Euro,
  Target,
  FolderOpen,
  Building2,
  Settings,
  MessageSquare,
  Menu,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const navigation = [
  { name: "Tableau de bord", href: "/employee", icon: LayoutDashboard },
  { name: "Mes collaborateurs", href: "/employee/collaborateurs", icon: Users },
  { name: "Absences et temps de travail", href: "/employee/temps-travail", icon: Calendar },
  { name: "Notes de frais", href: "/employee/notes-frais", icon: FileText },
  { name: "Mes bulletins de paie", href: "/employee/paie", icon: Euro },
  { name: "1:1 et entretiens", href: "/employee/entretiens", icon: Target },
  { name: "Documents", href: "/employee/documents", icon: FolderOpen },
  { name: "Mon établissement", href: "/employee/etablissement", icon: Building2 },
  { name: "Messagerie", href: "/employee/messages", icon: MessageSquare },
  { name: "Paramètres", href: "/employee/parametres", icon: Settings },
]

export function EmployeeSidebar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed left-4 top-4 z-50 lg:hidden"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-60 bg-[#F8FBF9] transition-transform duration-300 lg:static lg:translate-x-0",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center px-6 lg:px-4">
            <Link href="/employee" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2D5F3F]">
                <span className="text-sm font-bold text-white">P</span>
              </div>
              <span className="text-xl font-semibold text-[#1E3A2A]">PayFit</span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                    isActive
                      ? "border-l-4 border-[#2D5F3F] bg-white text-[#1E3A2A] shadow-sm"
                      : "text-[#5A7D6F] hover:bg-white/60 hover:text-[#1E3A2A]",
                  )}
                >
                  <item.icon
                    className={cn(
                      "h-5 w-5 flex-shrink-0 transition-colors",
                      isActive ? "text-[#7ED957]" : "text-[#5A7D6F] group-hover:text-[#7ED957]",
                    )}
                  />
                  <span className="truncate">{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* User info */}
          <div className="border-t border-[#E0EDE5] p-4">
            <Link href="/employee/profile" className="flex items-center gap-3 rounded-lg p-2 hover:bg-white/60">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#7ED957] text-sm font-semibold text-white">
                CD
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="truncate text-sm font-medium text-[#1E3A2A]">Catherine Dupont</p>
                <p className="truncate text-xs text-[#5A7D6F]">Employée</p>
              </div>
            </Link>
          </div>
        </div>
      </aside>
    </>
  )
}
