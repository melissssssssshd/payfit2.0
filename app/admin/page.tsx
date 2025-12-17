import {
  Building2,
  Users,
  TrendingUp,
  Activity,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  UserPlus,
  FileText,
  Clock,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-50">Tableau de bord Admin</h1>
          <p className="text-gray-600 dark:text-slate-400 mt-1">Vue d'ensemble complète de la plateforme PayFit</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-gray-300 dark:border-slate-600 bg-transparent">
            <Clock className="h-4 w-4 mr-2" />
            Dernières 24h
          </Button>
        </div>
      </div>

      {/* KPIs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-700 dark:text-slate-300">Total Entreprises</CardTitle>
            <Building2 className="h-5 w-5 text-teal-600 dark:text-lime-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-slate-50">1,247</div>
            <p className="text-xs text-gray-600 dark:text-slate-400 mt-1 flex items-center gap-1">
              <ArrowUpRight className="h-3 w-3 text-green-600" />
              <span className="text-green-600">+12.5%</span> vs mois dernier
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-700 dark:text-slate-300">Utilisateurs Actifs</CardTitle>
            <Users className="h-5 w-5 text-teal-600 dark:text-lime-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-slate-50">15,892</div>
            <p className="text-xs text-gray-600 dark:text-slate-400 mt-1 flex items-center gap-1">
              <ArrowUpRight className="h-3 w-3 text-green-600" />
              <span className="text-green-600">+8.3%</span> ce mois
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-700 dark:text-slate-300">Chiffre d'affaires</CardTitle>
            <DollarSign className="h-5 w-5 text-teal-600 dark:text-lime-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-slate-50">€2.4M</div>
            <p className="text-xs text-gray-600 dark:text-slate-400 mt-1 flex items-center gap-1">
              <ArrowUpRight className="h-3 w-3 text-green-600" />
              <span className="text-green-600">+15.2%</span> vs mois dernier
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-700 dark:text-slate-300">Taux de Conversion</CardTitle>
            <TrendingUp className="h-5 w-5 text-teal-600 dark:text-lime-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-slate-50">12.5%</div>
            <p className="text-xs text-gray-600 dark:text-slate-400 mt-1 flex items-center gap-1">
              <ArrowDownRight className="h-3 w-3 text-red-600" />
              <span className="text-red-600">-2.1%</span> trial → payant
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-700 dark:text-slate-300">Performance Système</CardTitle>
            <Activity className="h-5 w-5 text-teal-600 dark:text-lime-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-slate-50">99.8%</div>
            <p className="text-xs text-gray-600 dark:text-slate-400 mt-1">uptime ce mois</p>
            <div className="mt-3 w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
              <div className="bg-teal-600 dark:bg-lime-400 h-2 rounded-full" style={{ width: "99.8%" }} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-700 dark:text-slate-300">Incidents Actifs</CardTitle>
            <AlertCircle className="h-5 w-5 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-slate-50">3</div>
            <p className="text-xs text-gray-600 dark:text-slate-400 mt-1 flex items-center gap-2">
              <Badge variant="destructive" className="px-1.5 py-0.5 text-xs">
                2 critiques
              </Badge>
              <Badge className="px-1.5 py-0.5 text-xs bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400">
                1 moyen
              </Badge>
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-700 dark:text-slate-300">Nouveaux Inscrits</CardTitle>
            <UserPlus className="h-5 w-5 text-teal-600 dark:text-lime-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-slate-50">+247</div>
            <p className="text-xs text-gray-600 dark:text-slate-400 mt-1">cette semaine</p>
            <div className="mt-3 flex gap-1">
              {[60, 45, 80, 50, 95, 70, 85].map((height, i) => (
                <div
                  key={i}
                  className="flex-1 bg-teal-600/20 dark:bg-lime-400/20 rounded"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & System Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-slate-50">Activité Système Récente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  time: "Il y a 2 min",
                  message: 'Nouvelle entreprise créée: "TechCorp SAS"',
                  type: "success",
                },
                {
                  time: "Il y a 8 min",
                  message: "Incident résolu: API lente (#INC-4521)",
                  type: "info",
                },
                {
                  time: "Il y a 15 min",
                  message: "Backup automatique complété (2.4GB)",
                  type: "success",
                },
                {
                  time: "Il y a 23 min",
                  message: "Facture générée: ENT-7845 (€299/mois)",
                  type: "info",
                },
                {
                  time: "Il y a 45 min",
                  message: "Alerte: Haute charge CPU (85%)",
                  type: "warning",
                },
                {
                  time: "Il y a 1h",
                  message: "Nouvel utilisateur admin: marie.dupont@example.com",
                  type: "info",
                },
              ].map((activity, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 text-sm pb-3 border-b border-gray-100 dark:border-slate-700 last:border-0"
                >
                  <div
                    className={`w-2 h-2 rounded-full mt-1.5 ${
                      activity.type === "success"
                        ? "bg-green-500"
                        : activity.type === "warning"
                          ? "bg-orange-500"
                          : "bg-blue-500"
                    }`}
                  />
                  <div className="flex-1">
                    <p className="text-gray-900 dark:text-slate-300">{activity.message}</p>
                    <p className="text-xs text-gray-500 dark:text-slate-500 mt-0.5">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button
              variant="ghost"
              className="w-full mt-4 text-teal-600 dark:text-lime-400 hover:text-teal-700 dark:hover:text-lime-300 hover:bg-teal-50 dark:hover:bg-slate-700"
            >
              Voir toute l'activité
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-slate-50">Santé du Système</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { label: "Serveurs API", value: 98, status: "optimal" },
                { label: "Base de données", value: 94, status: "optimal" },
                { label: "Stockage", value: 72, status: "good" },
                { label: "CDN", value: 99, status: "optimal" },
                { label: "Services Email", value: 88, status: "good" },
                { label: "Backup System", value: 100, status: "optimal" },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700 dark:text-slate-300 font-medium">{item.label}</span>
                    <span className="text-gray-900 dark:text-slate-50 font-bold">{item.value}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        item.status === "optimal"
                          ? "bg-green-600"
                          : item.status === "good"
                            ? "bg-teal-600 dark:bg-lime-400"
                            : "bg-orange-500"
                      }`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Companies & Usage Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-slate-50">Top Entreprises (CA)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "TechCorp International", revenue: "€12,450", employees: 245, growth: "+18%" },
                { name: "GreenEnergy Solutions", revenue: "€9,800", employees: 189, growth: "+24%" },
                { name: "Digital Services Pro", revenue: "€8,200", employees: 156, growth: "+12%" },
                { name: "Innovation Labs", revenue: "€7,500", employees: 134, growth: "+9%" },
                { name: "Smart Finance Group", revenue: "€6,900", employees: 98, growth: "+15%" },
              ].map((company, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-slate-700/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-teal-600 dark:from-lime-400 dark:to-lime-500 flex items-center justify-center text-white dark:text-slate-900 font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-slate-50">{company.name}</p>
                      <p className="text-xs text-gray-600 dark:text-slate-400">{company.employees} employés</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-slate-50">{company.revenue}</p>
                    <p className="text-xs text-green-600">{company.growth}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-slate-50">Statistiques d'Utilisation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { feature: "Bulletins de paie générés", count: "42,589", trend: "+12%" },
                { feature: "Demandes d'absence", count: "8,234", trend: "+8%" },
                { feature: "Notes de frais traitées", count: "15,672", trend: "+18%" },
                { feature: "Entretiens complétés", count: "3,421", trend: "+22%" },
                { feature: "Documents générés", count: "28,945", trend: "+14%" },
                { feature: "Messages échangés", count: "156,892", trend: "+35%" },
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-teal-600 dark:text-lime-400" />
                    <span className="text-sm text-gray-700 dark:text-slate-300">{stat.feature}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900 dark:text-slate-50">{stat.count}</span>
                    <span className="text-xs text-green-600">{stat.trend}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
