import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Calendar } from "lucide-react"

export default function CloturerPaiePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Clôturer la paie</h1>
        <p className="text-muted-foreground">Paie du mois de décembre 2024</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Paramétrer votre clôture</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start bg-transparent" variant="outline" size="lg">
              <Calendar className="mr-2 h-5 w-5" />
              Paramétrer votre clôture
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline" size="lg">
              <CheckCircle className="mr-2 h-5 w-5" />
              Clôturer votre paie
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tâches du mois restantes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg bg-mint-50 p-4 text-center">
              <CheckCircle className="mx-auto mb-2 h-12 w-12 text-mint-600" />
              <p className="font-medium text-mint-900">Aucune tâche requise</p>
              <p className="mt-1 text-sm text-mint-700">Toutes les tâches ont été complétées</p>
              <Link href="/dashboard/paie" className="mt-3 inline-block text-sm text-primary hover:underline">
                Voir →
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Tâches recommandées</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg bg-mint-50 p-4 text-center">
            <CheckCircle className="mx-auto mb-2 h-12 w-12 text-mint-600" />
            <p className="font-medium text-mint-900">Aucune tâche recommandée</p>
            <p className="mt-1 text-sm text-mint-700">Tout est à jour</p>
            <Link href="/dashboard/paie" className="mt-3 inline-block text-sm text-primary hover:underline">
              Voir →
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
