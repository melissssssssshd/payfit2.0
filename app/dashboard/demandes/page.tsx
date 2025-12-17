import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, FileText, CreditCard } from "lucide-react"
import Link from "next/link"

export default function DemandesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2 text-3xl font-bold">Demandes à valider</h1>
        <p className="text-muted-foreground">Gérez toutes les demandes en attente de vos collaborateurs</p>
      </div>

      <Tabs defaultValue="absences" className="space-y-6">
        <TabsList>
          <TabsTrigger value="absences" className="gap-2">
            <Calendar className="h-4 w-4" />
            Absences (8)
          </TabsTrigger>
          <TabsTrigger value="notes-frais" className="gap-2">
            <FileText className="h-4 w-4" />
            Notes de frais (2)
          </TabsTrigger>
          <TabsTrigger value="acomptes" className="gap-2">
            <CreditCard className="h-4 w-4" />
            Acomptes sur salaire (0)
          </TabsTrigger>
        </TabsList>

        <TabsContent value="absences" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Absences</CardTitle>
              <CardDescription>8 demandes en attente de validation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  {
                    name: "Averie Russo",
                    type: "Événement familial",
                    dates: "13/10/2024 → 14/10/2024",
                    duration: "2 jours",
                  },
                  {
                    name: "Leila Coleman",
                    type: "Maladie",
                    dates: "3/10/2024 → 3/10/2024",
                    duration: "1 jour",
                  },
                  {
                    name: "Lyla Maynard",
                    type: "Maladie",
                    dates: "3/10/2024 → 6/10/2024",
                    duration: "4 jours",
                  },
                ].map((absence, idx) => (
                  <div key={idx} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-mint-100 text-sm font-semibold text-mint-700">
                        {absence.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="font-medium">{absence.name}</p>
                        <p className="text-sm text-muted-foreground">{absence.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm">{absence.dates}</p>
                        <p className="text-sm font-medium">{absence.duration}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Refuser
                        </Button>
                        <Button size="sm" className="bg-mint-600 text-white hover:bg-mint-600/90">
                          Valider
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-center">
                <Link href="/dashboard/absences" className="text-sm text-mint-600 hover:underline">
                  Voir toutes les demandes d'absences
                </Link>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notes-frais" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notes de frais</CardTitle>
              <CardDescription>2 demandes en attente de validation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  {
                    name: "Transport",
                    description: "Train Lyon-Paris",
                    date: "18/12/2024",
                    amount: "51,75 €",
                  },
                  {
                    name: "Restauration",
                    description: "Déjeuner client",
                    date: "17/12/2024",
                    amount: "68,50 €",
                  },
                ].map((expense, idx) => (
                  <div key={idx} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100">
                        <FileText className="h-5 w-5 text-amber-600" />
                      </div>
                      <div>
                        <p className="font-medium">{expense.name}</p>
                        <p className="text-sm text-muted-foreground">{expense.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm">{expense.date}</p>
                        <p className="text-lg font-bold">{expense.amount}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Refuser
                        </Button>
                        <Button size="sm" className="bg-mint-600 text-white hover:bg-mint-600/90">
                          Valider
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-center">
                <Link href="/dashboard/notes-frais" className="text-sm text-mint-600 hover:underline">
                  Voir toutes les notes de frais
                </Link>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="acomptes">
          <Card>
            <CardHeader>
              <CardTitle>Acomptes sur salaire</CardTitle>
              <CardDescription>Aucune demande en attente</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg bg-muted/30 p-8 text-center">
                <CreditCard className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                <p className="text-muted-foreground">Aucune demande d'acompte en attente de validation</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
