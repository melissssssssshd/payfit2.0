import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ChevronDown, Search, Upload, Clock } from "lucide-react"

const timesheets = [
  {
    id: 1,
    name: "Sylvie Lessage",
    initials: "SL",
    hours: "132h 25min",
    status: "Brouillon",
    statusColor: "bg-gray-100 text-gray-700",
  },
  {
    id: 2,
    name: "Martin Salvatori",
    initials: "MS",
    hours: "140h 00min",
    status: "Approuvé",
    statusColor: "bg-mint-100 text-mint-700",
  },
  {
    id: 3,
    name: "Auguste Charpentier",
    initials: "AC",
    hours: "136h 02min",
    status: "Brouillon",
    statusColor: "bg-gray-100 text-gray-700",
  },
  {
    id: 4,
    name: "Calypso Meyer",
    initials: "CM",
    hours: "128h 45min",
    status: "Approuvé",
    statusColor: "bg-mint-100 text-mint-700",
  },
  {
    id: 5,
    name: "Éléna Tavares",
    initials: "ET",
    hours: "135h 30min",
    status: "Approuvé",
    statusColor: "bg-mint-100 text-mint-700",
  },
  {
    id: 6,
    name: "Pierre Levin",
    initials: "PL",
    hours: "142h 15min",
    status: "En attente",
    statusColor: "bg-amber-100 text-amber-700",
  },
  {
    id: 7,
    name: "Rayan Boukhari",
    initials: "RB",
    hours: "122h 00min",
    status: "Brouillon",
    statusColor: "bg-gray-100 text-gray-700",
  },
]

export default function TempsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2 text-3xl font-bold">Suivi du temps de travail</h1>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Feuilles de temps mensuelles de votre équipe</CardTitle>
            <Button variant="outline" size="sm">
              <Upload className="mr-2 h-4 w-4" />
              Exporter
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Vous pouvez consulter et valider les feuilles de temps des collaborateurs.
          </p>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder="Rechercher un collaborateur"
                className="w-full rounded-lg border bg-background py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <Button variant="outline">
              Janvier 2025
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-3">
            {timesheets.map((sheet) => (
              <div key={sheet.id} className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/30">
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-mint-100 text-mint-700">{sheet.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{sheet.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Temps de travail</p>
                    <p className="font-semibold">{sheet.hours}</p>
                  </div>
                  <Badge className={sheet.statusColor}>{sheet.status}</Badge>
                  <Button variant="outline" size="sm">
                    Valider
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-mint-50">
        <CardContent className="flex items-center gap-4 p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-mint-100">
            <Clock className="h-6 w-6 text-mint-600" />
          </div>
          <div className="flex-1">
            <p className="font-medium">Auguste Charpentier</p>
            <p className="text-sm text-muted-foreground">Chef de Projet</p>
          </div>
          <div className="rounded-lg bg-white p-4 shadow-sm">
            <p className="mb-2 text-sm font-medium text-muted-foreground">136h 02min</p>
            <p className="text-xs text-muted-foreground">01 Janvier 2025 → 31 Janvier 2025</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
