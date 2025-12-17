"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, UserPlus, Shield, Mail, MoreVertical } from "lucide-react"
import { useState } from "react"

export default function AdminsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const admins = [
    {
      id: 1,
      name: "Sophie Martin",
      email: "sophie.martin@payfit.com",
      role: "Super Admin",
      status: "Actif",
      lastActive: "Maintenant",
    },
    {
      id: 2,
      name: "Thomas Dubois",
      email: "thomas.dubois@payfit.com",
      role: "Admin",
      status: "Actif",
      lastActive: "Il y a 5min",
    },
    {
      id: 3,
      name: "Marie Laurent",
      email: "marie.laurent@payfit.com",
      role: "Admin",
      status: "Actif",
      lastActive: "Il y a 2h",
    },
    {
      id: 4,
      name: "Pierre Blanc",
      email: "pierre.blanc@payfit.com",
      role: "Support Admin",
      status: "Inactif",
      lastActive: "Il y a 3 jours",
    },
  ]

  return (
    <div className="p-4 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">Administrateurs</h1>
          <p className="text-gray-600 dark:text-slate-400">{admins.length} administrateurs système</p>
        </div>
        <Button className="bg-teal-600 hover:bg-teal-700 dark:bg-lime-500 dark:hover:bg-lime-600">
          <UserPlus className="h-4 w-4 mr-2" />
          Nouvel admin
        </Button>
      </div>

      <Card className="p-6">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Rechercher un administrateur..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="space-y-4">
          {admins.map((admin) => (
            <div
              key={admin.id}
              className="flex items-center justify-between p-4 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800/50"
            >
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-teal-100 dark:bg-lime-900/30 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-teal-600 dark:text-lime-400" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">{admin.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-400">
                    <Mail className="h-3 w-3" />
                    {admin.email}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right hidden md:block">
                  <Badge>{admin.role}</Badge>
                  <p className="text-xs text-gray-500 dark:text-slate-500 mt-1">{admin.lastActive}</p>
                </div>
                <Badge variant={admin.status === "Actif" ? "default" : "secondary"}>{admin.status}</Badge>
                <Button variant="ghost" size="sm">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
