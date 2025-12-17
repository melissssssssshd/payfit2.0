import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, Plus } from "lucide-react"

export default function PrimesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Primes</h1>
          <p className="text-muted-foreground">Gérez les primes de vos collaborateurs</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nouvelle prime
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total ce mois</p>
            <p className="text-3xl font-bold">€3,500</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Nombre de primes</p>
            <p className="text-3xl font-bold">8</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Moyenne par prime</p>
            <p className="text-3xl font-bold">€437.50</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Primes récentes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <TrendingUp className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <p className="text-muted-foreground">Aucune prime enregistrée ce mois-ci</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
