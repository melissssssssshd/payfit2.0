"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Users,
  CheckCircle,
  CreditCard,
  Clock,
  Euro,
  Users2,
  FileText,
  FileStack,
  Database,
  ChevronDown,
  Receipt,
  MessageSquare,
  Calendar,
  TrendingUp,
  Building,
  Download,
  Menu,
  X,
  Shield,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const navigation = [
  {
    title: "Les essentiels",
    items: [
      { name: "Tableau de bord", href: "/dashboard", icon: LayoutDashboard },
      { name: "Mes collaborateurs", href: "/dashboard/collaborateurs", icon: Users },
      { name: "Demandes à valider", href: "/dashboard/demandes", icon: CheckCircle, badge: "6" },
      { name: "Absences", href: "/dashboard/absences", icon: Calendar, badge: "8" },
      { name: "Notes de frais", href: "/dashboard/notes-frais", icon: Receipt, badge: "2" },
      { name: "Acomptes sur salaire", href: "/dashboard/acomptes", icon: Euro, badge: "1" },
      { name: "Vérifier et clôturer la paie", href: "/dashboard/paie", icon: CreditCard },
      { name: "Préparer la paie", href: "/dashboard/preparer-paie", icon: FileText },
      { name: "Clôturer la paie", href: "/dashboard/cloturer-paie", icon: CheckCircle },
    ],
  },
  {
    title: "Au quotidien",
    items: [
      { name: "Absences et temps de travail", href: "/dashboard/temps-travail", icon: Clock },
      { name: "Suivi du temps", href: "/dashboard/suivi-temps", icon: Clock },
      { name: "Planning", href: "/dashboard/planning", icon: Calendar },
      { name: "Éléments de rémunération", href: "/dashboard/remuneration", icon: Euro },
      { name: "Primes", href: "/dashboard/primes", icon: TrendingUp },
      { name: "Variables", href: "/dashboard/variables", icon: Euro },
      { name: "Gestion de l'équipe", href: "/dashboard/equipe", icon: Users2 },
      { name: "Organigramme", href: "/dashboard/organigramme", icon: Users2 },
      { name: "Entretiens et objectifs", href: "/dashboard/entretiens", icon: FileText },
      { name: "Messagerie", href: "/dashboard/messages", icon: MessageSquare, badge: "3" },
      { name: "Documents", href: "/dashboard/documents", icon: FileStack },
    ],
  },
  {
    title: "Ma structure",
    items: [
      { name: "Données et exports", href: "/dashboard/donnees", icon: Database },
      { name: "Établissements et objectifs", href: "/dashboard/etablissements", icon: Building },
      { name: "Documents", href: "/dashboard/docs-structure", icon: FileStack },
      { name: "Variables", href: "/dashboard/variables-structure", icon: Euro },
      { name: "Données et exports", href: "/dashboard/exports", icon: Download },
      { name: "Contrats", href: "/dashboard/contrats", icon: FileText },
      { name: "Modes de paiement", href: "/dashboard/paiements", icon: Receipt },
    ],
  },
  {
    title: "Administration",
    items: [{ name: "Rôles et Permissions", href: "/dashboard/roles", icon: Shield }],
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="fixed left-4 top-4 z-50 lg:hidden"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 border-r bg-[#F8FBF9] transition-transform duration-300 lg:static lg:translate-x-0",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center gap-2 border-b border-[#E0EDE5] bg-white px-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2D5F3F]">
            <span className="text-sm font-bold text-white">P</span>
          </div>
          <span className="text-xl font-semibold text-[#1E3A2A]">PayFit</span>
        </div>

        <div className="flex h-[calc(100%-4rem)] flex-col overflow-y-auto">
          <div className="p-4">
            <input
              type="search"
              placeholder="Rechercher..."
              className="w-full rounded-lg border border-[#E0EDE5] bg-white px-3 py-2 text-sm text-[#1E3A2A] placeholder:text-[#5A7D6F] focus:outline-none focus:ring-2 focus:ring-[#4A7C59]"
            />
          </div>

          <nav className="flex-1 space-y-6 px-3">
            {navigation.map((section) => (
              <div key={section.title}>
                <h3 className="mb-2 px-2 text-xs font-semibold text-[#5A7D6F]">{section.title}</h3>
                <ul className="space-y-1">
                  {section.items.map((item) => {
                    const Icon = item.icon
                    const isActive = pathname === item.href
                    return (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                            isActive
                              ? "border-l-4 border-[#2D5F3F] bg-white font-medium text-[#1E3A2A] shadow-sm"
                              : "text-[#5A7D6F] hover:bg-white/60 hover:text-[#1E3A2A]",
                          )}
                        >
                          <Icon
                            className={cn("h-4 w-4 flex-shrink-0", isActive ? "text-[#7ED957]" : "text-[#5A7D6F]")}
                          />
                          <span className="flex-1 truncate">{item.name}</span>
                          {item.badge && (
                            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#C73E1D] px-1.5 text-xs font-medium text-white">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div className="border-t border-[#E0EDE5] p-4">
            <div className="rounded-lg border border-[#E0EDE5] bg-white p-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E9B44C] text-sm font-semibold text-white">
                  Ac
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="truncate text-sm font-medium text-[#1E3A2A]">Acme Studio</p>
                  <p className="truncate text-xs text-[#5A7D6F]">18 collaborators</p>
                </div>
                <ChevronDown className="h-4 w-4 flex-shrink-0 text-[#5A7D6F]" />
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
