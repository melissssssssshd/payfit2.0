"use client"

import { useState } from "react"
import { Shield, Users, Edit, Trash2, Plus, Search, Check, X, Lock, Eye, Settings, UserCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface Role {
  id: string
  name: string
  description: string
  color: string
  userCount: number
  permissions: {
    module: string
    read: boolean
    write: boolean
    delete: boolean
    admin: boolean
  }[]
}

const mockRoles: Role[] = [
  {
    id: "1",
    name: "Super Administrateur",
    description: "Accès complet à tous les modules et configuration système",
    color: "bg-[#C73E1D]",
    userCount: 2,
    permissions: [
      { module: "Gestion des utilisateurs", read: true, write: true, delete: true, admin: true },
      { module: "Gestion de la paie", read: true, write: true, delete: true, admin: true },
      { module: "Gestion des congés", read: true, write: true, delete: true, admin: true },
      { module: "Notes de frais", read: true, write: true, delete: true, admin: true },
      { module: "Documents", read: true, write: true, delete: true, admin: true },
      { module: "Paramètres système", read: true, write: true, delete: true, admin: true },
    ],
  },
  {
    id: "2",
    name: "Administrateur RH",
    description: "Gestion complète des employés et de la paie",
    color: "bg-[#2D5F3F]",
    userCount: 5,
    permissions: [
      { module: "Gestion des utilisateurs", read: true, write: true, delete: true, admin: false },
      { module: "Gestion de la paie", read: true, write: true, delete: false, admin: false },
      { module: "Gestion des congés", read: true, write: true, delete: false, admin: false },
      { module: "Notes de frais", read: true, write: true, delete: false, admin: false },
      { module: "Documents", read: true, write: true, delete: false, admin: false },
      { module: "Paramètres système", read: true, write: false, delete: false, admin: false },
    ],
  },
  {
    id: "3",
    name: "Gestionnaire RH",
    description: "Validation des demandes et gestion des employés",
    color: "bg-[#4A7C59]",
    userCount: 8,
    permissions: [
      { module: "Gestion des utilisateurs", read: true, write: false, delete: false, admin: false },
      { module: "Gestion de la paie", read: true, write: false, delete: false, admin: false },
      { module: "Gestion des congés", read: true, write: true, delete: false, admin: false },
      { module: "Notes de frais", read: true, write: true, delete: false, admin: false },
      { module: "Documents", read: true, write: false, delete: false, admin: false },
      { module: "Paramètres système", read: false, write: false, delete: false, admin: false },
    ],
  },
  {
    id: "4",
    name: "Employé",
    description: "Accès personnel aux données et création de demandes",
    color: "bg-[#7ED957]",
    userCount: 42,
    permissions: [
      { module: "Gestion des utilisateurs", read: false, write: false, delete: false, admin: false },
      { module: "Gestion de la paie", read: true, write: false, delete: false, admin: false },
      { module: "Gestion des congés", read: true, write: true, delete: false, admin: false },
      { module: "Notes de frais", read: true, write: true, delete: false, admin: false },
      { module: "Documents", read: true, write: false, delete: false, admin: false },
      { module: "Paramètres système", read: false, write: false, delete: false, admin: false },
    ],
  },
]

export default function RolesPage() {
  const [roles, setRoles] = useState(mockRoles)
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [showCreateModal, setShowCreateModal] = useState(false)

  const filteredRoles = roles.filter(
    (role) =>
      role.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      role.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-[#F8FBF9] p-4 lg:p-6">
      <div className="mb-6">
        <div className="mb-2 flex items-center gap-2">
          <Shield className="h-6 w-6 text-[#2D5F3F]" />
          <h1 className="text-2xl font-bold text-[#1E3A2A]">Gestion des Rôles et Permissions</h1>
        </div>
        <p className="text-sm text-[#5A7D6F]">Configurez les rôles et permissions pour votre organisation</p>
      </div>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A7D6F]" />
          <input
            type="search"
            placeholder="Rechercher un rôle..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-[#E0EDE5] bg-white py-2 pl-10 pr-4 text-sm text-[#1E3A2A] placeholder:text-[#5A7D6F] focus:outline-none focus:ring-2 focus:ring-[#4A7C59]"
          />
        </div>
        <Button onClick={() => setShowCreateModal(true)} className="bg-[#2D5F3F] text-white hover:bg-[#1E3A2A]">
          <Plus className="mr-2 h-4 w-4" />
          Nouveau rôle
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-[#1E3A2A]">Rôles disponibles</h2>
          {filteredRoles.map((role) => (
            <Card
              key={role.id}
              className={cn(
                "cursor-pointer border-2 transition-all hover:shadow-md",
                selectedRole?.id === role.id ? "border-[#2D5F3F] bg-[#F8FBF9]" : "border-transparent bg-white",
              )}
              onClick={() => setSelectedRole(role)}
            >
              <div className="p-4">
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn("flex h-10 w-10 items-center justify-center rounded-full", role.color)}>
                      <Shield className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1E3A2A]">{role.name}</h3>
                      <p className="text-sm text-[#5A7D6F]">{role.description}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Edit className="h-4 w-4 text-[#5A7D6F]" />
                    </Button>
                    {role.userCount === 0 && (
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Trash2 className="h-4 w-4 text-[#C73E1D]" />
                      </Button>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1 text-[#5A7D6F]">
                    <Users className="h-4 w-4" />
                    <span>
                      {role.userCount} utilisateur{role.userCount > 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[#5A7D6F]">
                    <Lock className="h-4 w-4" />
                    <span>
                      {role.permissions.filter((p) => p.read || p.write || p.delete || p.admin).length} permissions
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div>
          {selectedRole ? (
            <Card className="sticky top-20 bg-white">
              <div className="p-6">
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn("flex h-12 w-12 items-center justify-center rounded-full", selectedRole.color)}>
                      <Shield className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-[#1E3A2A]">{selectedRole.name}</h2>
                      <p className="text-sm text-[#5A7D6F]">{selectedRole.description}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="border-[#2D5F3F] text-[#2D5F3F] bg-transparent">
                    <Edit className="mr-2 h-4 w-4" />
                    Modifier
                  </Button>
                </div>

                <div className="mb-4 flex items-center gap-2">
                  <UserCheck className="h-5 w-5 text-[#2D5F3F]" />
                  <h3 className="font-semibold text-[#1E3A2A]">Permissions détaillées</h3>
                </div>

                <div className="space-y-4">
                  {selectedRole.permissions.map((perm, index) => (
                    <div key={index} className="rounded-lg border border-[#E0EDE5] bg-[#F8FBF9] p-4">
                      <h4 className="mb-3 font-medium text-[#1E3A2A]">{perm.module}</h4>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex items-center gap-2">
                          <div
                            className={cn(
                              "flex h-6 w-6 items-center justify-center rounded",
                              perm.read ? "bg-[#4A7C59]" : "bg-[#E0EDE5]",
                            )}
                          >
                            {perm.read ? (
                              <Check className="h-4 w-4 text-white" />
                            ) : (
                              <X className="h-4 w-4 text-[#8AA397]" />
                            )}
                          </div>
                          <span className="text-sm text-[#5A7D6F]">Lecture</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div
                            className={cn(
                              "flex h-6 w-6 items-center justify-center rounded",
                              perm.write ? "bg-[#4A7C59]" : "bg-[#E0EDE5]",
                            )}
                          >
                            {perm.write ? (
                              <Check className="h-4 w-4 text-white" />
                            ) : (
                              <X className="h-4 w-4 text-[#8AA397]" />
                            )}
                          </div>
                          <span className="text-sm text-[#5A7D6F]">Écriture</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div
                            className={cn(
                              "flex h-6 w-6 items-center justify-center rounded",
                              perm.delete ? "bg-[#4A7C59]" : "bg-[#E0EDE5]",
                            )}
                          >
                            {perm.delete ? (
                              <Check className="h-4 w-4 text-white" />
                            ) : (
                              <X className="h-4 w-4 text-[#8AA397]" />
                            )}
                          </div>
                          <span className="text-sm text-[#5A7D6F]">Suppression</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div
                            className={cn(
                              "flex h-6 w-6 items-center justify-center rounded",
                              perm.admin ? "bg-[#4A7C59]" : "bg-[#E0EDE5]",
                            )}
                          >
                            {perm.admin ? (
                              <Check className="h-4 w-4 text-white" />
                            ) : (
                              <X className="h-4 w-4 text-[#8AA397]" />
                            )}
                          </div>
                          <span className="text-sm text-[#5A7D6F]">Administration</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-lg border border-[#E9B44C] bg-[#FEF9EE] p-4">
                  <div className="flex gap-2">
                    <Settings className="h-5 w-5 flex-shrink-0 text-[#E9B44C]" />
                    <div>
                      <h4 className="mb-1 font-medium text-[#1E3A2A]">Note importante</h4>
                      <p className="text-sm text-[#5A7D6F]">
                        Les modifications de permissions affecteront immédiatement tous les utilisateurs ayant ce rôle.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="bg-white">
              <div className="flex flex-col items-center justify-center p-12 text-center">
                <Eye className="mb-4 h-16 w-16 text-[#E0EDE5]" />
                <h3 className="mb-2 text-lg font-semibold text-[#1E3A2A]">Sélectionnez un rôle</h3>
                <p className="text-sm text-[#5A7D6F]">
                  Cliquez sur un rôle à gauche pour voir ses permissions détaillées
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
