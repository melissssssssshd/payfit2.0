import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Receipt, ImageIcon } from "lucide-react"

const expenseReports = [
  {
    id: 1,
    category: "Transport",
    name: "Train Lyon-Paris",
    date: "Mercredi 18 Décembre 2024",
    amount: "51,75 €",
    hasReceipt: true,
  },
  {
    id: 2,
    category: "Restauration",
    name: "Déjeuner client",
    date: "Mardi 17 Décembre 2024",
    amount: "68,50 €",
    hasReceipt: true,
  },
]

export default function NoteFraisPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2 text-3xl font-bold">Notes de frais</h1>
        <p className="text-muted-foreground">Gérez et validez les notes de frais de vos collaborateurs</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {expenseReports.map((expense) => (
          <Card key={expense.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100">
                    <Receipt className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{expense.category}</CardTitle>
                    <CardDescription>{expense.date}</CardDescription>
                  </div>
                </div>
                <p className="text-2xl font-bold">{expense.amount}</p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="rounded-lg border p-4">
                  <h4 className="mb-2 font-semibold">Informations générales</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Nom de la dépense</span>
                      <span className="font-medium">{expense.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Type de dépense</span>
                      <div className="flex items-center gap-2">
                        <Receipt className="h-4 w-4 text-amber-600" />
                        <span className="font-medium">{expense.category}</span>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date de la dépense</span>
                      <span className="font-medium">18/12/2024</span>
                    </div>
                  </div>
                </div>

                {expense.hasReceipt && (
                  <div className="rounded-lg border p-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ImageIcon className="h-4 w-4" />
                      <span>Justificatif ajouté</span>
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    Refuser
                  </Button>
                  <Button className="flex-1 bg-mint-600 text-white hover:bg-mint-600/90">Valider</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
