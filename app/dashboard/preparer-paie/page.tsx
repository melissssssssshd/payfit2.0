import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"

const preparationSteps = [
  {
    id: 1,
    title: "Les collaborateurs à ajouter, supprimer ou qui terminent leur période d'essai",
    status: "completed",
    description: "Aucune action requise",
  },
  {
    id: 2,
    title: "Le mode de notification de la disponibilité des bulletins aux collaborateurs",
    status: "pending",
    description: "Configurez comment vos collaborateurs seront notifiés",
  },
  {
    id: 3,
    title: "Les collaborateurs prévus dans le SEPA et la date de versement dans le SEPA",
    status: "pending",
    description: "Vérifiez les informations bancaires",
  },
  {
    id: 4,
    title: "Les bulletins de paie",
    status: "pending",
    description: "Générez et vérifiez tous les bulletins",
  },
  {
    id: 5,
    title: "La masse salariale (comparée à celle du mois précédent)",
    status: "pending",
    description: "Comparez avec le mois précédent",
  },
]

export default function PreparerPaiePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Préparer la paie</h1>
        <p className="text-muted-foreground">
          Ces étapes sont présentées à titre indicatif, pour vous assurer de n'avoir rien oublié avant de clôturer votre
          paie.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Avant de clôturer votre paie, avez-vous vérifié...</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {preparationSteps.map((step) => (
            <div key={step.id} className="flex items-start gap-4 rounded-lg border p-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                {step.status === "completed" ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <Clock className="h-5 w-5 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="mb-1 font-medium">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
              <Button variant="ghost" size="sm">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="outline" size="lg">
          Enregistrer
        </Button>
        <Link href="/dashboard/cloturer-paie">
          <Button size="lg" className="bg-forest-600 hover:bg-forest-700">
            Continuer vers la clôture
          </Button>
        </Link>
      </div>
    </div>
  )
}
