import { Activity, Cpu, HardDrive, Network, AlertCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function PerformancePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-50">Performance Système</h1>
        <p className="text-slate-400 mt-1">Métriques en temps réel</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Activity className="h-4 w-4 text-lime-400" />
              Requêtes/seconde
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-50">1,247</div>
            <p className="text-xs text-slate-400 mt-1">Latence: 45ms</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Cpu className="h-4 w-4 text-blue-400" />
              CPU Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-50">60%</div>
            <div className="mt-2 w-full bg-slate-700 rounded-full h-2">
              <div className="bg-blue-400 h-2 rounded-full" style={{ width: "60%" }} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <HardDrive className="h-4 w-4 text-purple-400" />
              RAM Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-50">80%</div>
            <p className="text-xs text-slate-400 mt-1">16GB / 20GB</p>
            <div className="mt-2 w-full bg-slate-700 rounded-full h-2">
              <div className="bg-purple-400 h-2 rounded-full" style={{ width: "80%" }} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Network className="h-4 w-4 text-green-400" />
              Bande passante
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm font-medium text-slate-50">↑45Mbps ↓892Mbps</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-slate-50 flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-red-500" />
            Alertes actives
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              {
                title: "High CPU (Node-3)",
                description: "85% > 30min",
                severity: "critical",
              },
              {
                title: "Slow query detected",
                description: "2.3s",
                severity: "warning",
              },
              {
                title: "Memory threshold",
                description: "80%",
                severity: "warning",
              },
            ].map((alert, i) => (
              <div key={i} className="flex items-start justify-between p-3 bg-slate-700 rounded-lg">
                <div>
                  <h4 className="text-sm font-medium text-slate-50">{alert.title}</h4>
                  <p className="text-xs text-slate-400 mt-1">{alert.description}</p>
                </div>
                <Badge
                  variant={alert.severity === "critical" ? "destructive" : "secondary"}
                  className={
                    alert.severity === "critical" ? "bg-red-600/20 text-red-400" : "bg-orange-600/20 text-orange-400"
                  }
                >
                  {alert.severity}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
