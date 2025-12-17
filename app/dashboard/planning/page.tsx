import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Plus } from "lucide-react"

export default function PlanningPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Planning</h1>
          <p className="text-muted-foreground">Gérez les plannings de vos équipes</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nouveau planning
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Plannings de l'équipe</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Calendar className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <p className="mb-4 text-muted-foreground">Aucun planning créé</p>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Créer votre premier planning
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
