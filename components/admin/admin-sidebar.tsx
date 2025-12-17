"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Building2,
  Users,
  Activity,
  CreditCard,
  Settings,
  AlertTriangle,
  ChevronDown,
  ChevronRight,
  Bell,
  FileText,
  Database,
  Shield,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { Button } from "@/components/ui/button"

const menuItems = [
  {
    title: "Tableau de bord",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Gestion des entreprises",
    icon: Building2,
    children: [
      { title: "Toutes les entreprises", href: "/admin/entreprises" },
      { title: "Créer une entreprise", href: "/admin/entreprises/nouveau" },
      { title: "Imports massifs", href: "/admin/entreprises/import" },
      { title: "Statistiques", href: "/admin/entreprises/stats" },
    ],
  },
  {
    title: "Gestion des utilisateurs",
    icon: Users,
    children: [
      { title: "Tous les utilisateurs", href: "/admin/utilisateurs" },
      { title: "Administrateurs", href: "/admin/utilisateurs/admins" },
      { title: "Gestionnaires RH", href: "/admin/utilisateurs/rh" },
      { title: "Employés", href: "/admin/utilisateurs/employes" },
      { title: "Rôles & Permissions", href: "/admin/utilisateurs/roles" },
    ],
  },
  {
    title: "Supervision",
    icon: Activity,
    children: [
      { title: "Activité système", href: "/admin/supervision/activite" },
      { title: "Performance", href: "/admin/supervision/performance" },
      { title: "Logs d'audit", href: "/admin/supervision/logs" },
      { title: "Métriques", href: "/admin/supervision/metriques" },
    ],
  },
  {
    title: "Facturation",
    icon: CreditCard,
    children: [
      { title: "Plans tarifaires", href: "/admin/facturation/plans" },
      { title: "Factures", href: "/admin/facturation/factures" },
      { title: "Paiements", href: "/admin/facturation/paiements" },
      { title: "Statistiques", href: "/admin/facturation/stats" },
    ],
  },
  {
    title: "Notifications",
    href: "/admin/notifications",
    icon: Bell,
  },
  {
    title: "Rapports",
    icon: FileText,
    children: [
      { title: "Rapports utilisateurs", href: "/admin/rapports/utilisateurs" },
      { title: "Rapports financiers", href: "/admin/rapports/financiers" },
      { title: "Rapports d'activité", href: "/admin/rapports/activite" },
    ],
  },
  {
    title: "Base de données",
    icon: Database,
    children: [
      { title: "Sauvegardes", href: "/admin/database/sauvegardes" },
      { title: "Migrations", href: "/admin/database/migrations" },
      { title: "Optimisation", href: "/admin/database/optimisation" },
    ],
  },
  {
    title: "Sécurité",
    icon: Shield,
    children: [
      { title: "Logs de sécurité", href: "/admin/securite/logs" },
      { title: "Tentatives d'accès", href: "/admin/securite/acces" },
      { title: "Certificats SSL", href: "/admin/securite/ssl" },
    ],
  },
  {
    title: "Configuration",
    icon: Settings,
    children: [
      { title: "Paramètres globaux", href: "/admin/config/parametres" },
      { title: "Intégrations", href: "/admin/config/integrations" },
      { title: "Variables d'environnement", href: "/admin/config/env" },
      { title: "API Keys", href: "/admin/config/api-keys" },
    ],
  },
  {
    title: "Support",
    icon: AlertTriangle,
    children: [
      { title: "Tickets support", href: "/admin/support/tickets" },
      { title: "Alertes système", href: "/admin/support/alertes" },
      { title: "Maintenance", href: "/admin/support/maintenance" },
      { title: "Documentation", href: "/admin/support/docs" },
    ],
  },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const [expandedItems, setExpandedItems] = useState<string[]>([])

  const toggleItem = (title: string) => {
    setExpandedItems((prev) => (prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]))
  }

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-[280px] bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-700 overflow-y-auto hidden lg:block transition-colors">
      <nav className="p-4 space-y-1">
        {menuItems.map((item) => (
          <div key={item.title}>
            {item.children ? (
              <div>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start text-gray-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-lime-400 hover:bg-gray-100 dark:hover:bg-slate-800",
                    "font-medium",
                  )}
                  onClick={() => toggleItem(item.title)}
                >
                  <item.icon className="h-5 w-5 mr-3" />
                  <span className="flex-1 text-left">{item.title}</span>
                  {expandedItems.includes(item.title) ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </Button>
                {expandedItems.includes(item.title) && (
                  <div className="ml-8 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <Link key={child.href} href={child.href}>
                        <Button
                          variant="ghost"
                          className={cn(
                            "w-full justify-start text-sm text-gray-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-lime-400 hover:bg-gray-100 dark:hover:bg-slate-800",
                            pathname === child.href && "bg-teal-50 dark:bg-slate-800 text-teal-600 dark:text-lime-400",
                          )}
                        >
                          {child.title}
                        </Button>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link href={item.href!}>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start text-gray-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-lime-400 hover:bg-gray-100 dark:hover:bg-slate-800",
                    pathname === item.href && "bg-teal-50 dark:bg-slate-800 text-teal-600 dark:text-lime-400",
                    "font-medium",
                  )}
                >
                  <item.icon className="h-5 w-5 mr-3" />
                  {item.title}
                </Button>
              </Link>
            )}
          </div>
        ))}
      </nav>
    </aside>
  )
}
