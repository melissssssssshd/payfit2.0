import { Shield, Users, Check, X } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function RolesPage() {
  const roles = [
    {
      name: "Super Administrateur",
      users: 3,
      color: "text-red-400 bg-red-600/20",
      permissions: {
        entreprises: true,
        utilisateurs: true,
        supervision: true,
        facturation: true,
        configuration: true,
        support: true,
      },
    },
    {
      name: "Administrateur Système",
      users: 12,
      color: "text-orange-400 bg-orange-600/20",
      permissions: {
        entreprises: true,
        utilisateurs: true,
        supervision: true,
        facturation: true,
        configuration: false,
        support: true,
      },
    },
    {
      name: "Administrateur Entreprise",
      users: 347,
      color: "text-blue-400 bg-blue-600/20",
      permissions: {
        entreprises: false,
        utilisateurs: true,
        supervision: false,
        facturation: false,
        configuration: false,
        support: false,
      },
    },
    {
      name: "Gestionnaire RH",
      users: 892,
      color: "text-green-400 bg-green-600/20",
      permissions: {
        entreprises: false,
        utilisateurs: false,
        supervision: false,
        facturation: false,
        configuration: false,
        support: false,
      },
    },
  ]

  const modules = [
    "Gestion Entreprises",
    "Gestion Utilisateurs",
    "Supervision Système",
    "Facturation",
    "Configuration",
    "Support",
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-50">Rôles & Permissions</h1>
          <p className="text-slate-400 mt-1">Gérez les rôles et les autorisations d'accès</p>
        </div>
        <Button className="bg-lime-400 text-slate-900 hover:bg-lime-500">
          <Shield className="h-4 w-4 mr-2" />
          Nouveau rôle
        </Button>
      </div>

      {/* Roles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {roles.map((role) => (
          <Card key={role.name} className="bg-slate-800 border-slate-700">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-slate-50 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-lime-400" />
                    {role.name}
                  </CardTitle>
                  <div className="flex items-center gap-2 mt-2">
                    <Users className="h-4 w-4 text-slate-400" />
                    <span className="text-sm text-slate-400">{role.users} utilisateurs</span>
                  </div>
                </div>
                <Badge className={role.color}>{role.name.split(" ")[0]}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-slate-300">Permissions:</h4>
                <div className="space-y-2">
                  {Object.entries(role.permissions).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-sm text-slate-400 capitalize">{key}</span>
                      {value ? <Check className="h-4 w-4 text-green-500" /> : <X className="h-4 w-4 text-slate-600" />}
                    </div>
                  ))}
                </div>
              </div>
              <Button
                variant="outline"
                className="w-full mt-4 border-slate-700 text-slate-300 hover:bg-slate-700 bg-transparent"
              >
                Modifier les permissions
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Permissions Matrix */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-slate-50">Matrice des Permissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-300">Module</th>
                  {roles.map((role) => (
                    <th key={role.name} className="text-center py-3 px-4 text-sm font-medium text-slate-300">
                      {role.name.split(" ")[0]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {modules.map((module, idx) => (
                  <tr key={module} className="border-b border-slate-700">
                    <td className="py-3 px-4 text-sm text-slate-300">{module}</td>
                    {roles.map((role) => {
                      const permissionKey = Object.keys(role.permissions)[idx] as keyof typeof role.permissions
                      const hasPermission = role.permissions[permissionKey]
                      return (
                        <td key={role.name} className="text-center py-3 px-4">
                          {hasPermission ? (
                            <Check className="h-5 w-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-slate-600 mx-auto" />
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
