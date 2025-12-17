import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock } from "lucide-react"

export default function SuiviTempsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Suivi du temps</h1>
        <p className="text-muted-foreground">Consultez et validez les feuilles de temps des collaborateurs</p>
      </div>

      <div className="flex items-center justify-between rounded-lg border p-4">
        <div className="flex items-center gap-4">
          <Calendar className="h-5 w-5 text-muted-foreground" />
          <div>
            <p className="font-medium">Janvier 2025</p>
            <p className="text-sm text-muted-foreground">Feuilles de temps mensuelles</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Mois précédent</Button>
          <Button>Mois suivant</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Temps de travail à valider</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Clock className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <p className="text-muted-foreground">Aucune feuille de temps en attente</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
