import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Euro, Plus } from "lucide-react"

export default function VariablesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Variables</h1>
          <p className="text-muted-foreground">Gérez les éléments variables de rémunération</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nouvelle variable
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Éléments variables</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Euro className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <p className="text-muted-foreground">Aucun élément variable configuré</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
