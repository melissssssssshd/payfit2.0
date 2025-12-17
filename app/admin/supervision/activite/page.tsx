"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, User, LogIn, LogOut, Settings, FileText } from "lucide-react"

export default function ActivitePage() {
  const activities = [
    { id: 1, user: "Sophie Martin", action: "Connexion réussie", icon: LogIn, time: "Il y a 2 min", type: "success" },
    {
      id: 2,
      user: "Thomas Dubois",
      action: "Modification paramètres",
      icon: Settings,
      time: "Il y a 5 min",
      type: "info",
    },
    { id: 3, user: "Marie Laurent", action: "Export données", icon: FileText, time: "Il y a 12 min", type: "info" },
    {
      id: 4,
      user: "Pierre Blanc",
      action: "Tentative connexion échouée",
      icon: LogIn,
      time: "Il y a 18 min",
      type: "error",
    },
    { id: 5, user: "Julie Bernard", action: "Déconnexion", icon: LogOut, time: "Il y a 23 min", type: "info" },
  ]

  return (
    <div className="p-4 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">Activité système</h1>
        <p className="text-gray-600 dark:text-slate-400">Suivi en temps réel des actions utilisateurs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="p-6">
          <Activity className="h-8 w-8 text-teal-600 dark:text-lime-500 mb-4" />
          <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">Actions (24h)</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">12,543</p>
        </Card>
        <Card className="p-6">
          <User className="h-8 w-8 text-blue-600 dark:text-blue-400 mb-4" />
          <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">Utilisateurs actifs</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">3,892</p>
        </Card>
        <Card className="p-6">
          <LogIn className="h-8 w-8 text-green-600 dark:text-green-400 mb-4" />
          <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">Connexions</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">8,421</p>
        </Card>
        <Card className="p-6">
          <Settings className="h-8 w-8 text-purple-600 dark:text-purple-400 mb-4" />
          <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">Modifications</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">1,234</p>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Activités récentes</h2>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between p-4 border border-gray-200 dark:border-slate-700 rounded-lg"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center ${
                    activity.type === "success"
                      ? "bg-green-100 dark:bg-green-900/30"
                      : activity.type === "error"
                        ? "bg-red-100 dark:bg-red-900/30"
                        : "bg-blue-100 dark:bg-blue-900/30"
                  }`}
                >
                  <activity.icon
                    className={`h-5 w-5 ${
                      activity.type === "success"
                        ? "text-green-600 dark:text-green-400"
                        : activity.type === "error"
                          ? "text-red-600 dark:text-red-400"
                          : "text-blue-600 dark:text-blue-400"
                    }`}
                  />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">{activity.user}</h3>
                  <p className="text-sm text-gray-600 dark:text-slate-400">{activity.action}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 dark:text-slate-500">{activity.time}</p>
                <Badge
                  variant={
                    activity.type === "success" ? "default" : activity.type === "error" ? "destructive" : "secondary"
                  }
                  className="mt-1"
                >
                  {activity.type}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
