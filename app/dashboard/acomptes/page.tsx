import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Euro, Calendar } from "lucide-react"

const advanceRequests = [
  {
    id: 1,
    name: "Sophie Martin",
    initials: "SM",
    amount: "€500",
    requestDate: "15/12/2024",
    paymentDate: "20/12/2024",
    status: "En attente",
  },
  {
    id: 2,
    name: "Alexandre Dubois",
    initials: "AD",
    amount: "€300",
    requestDate: "10/12/2024",
    paymentDate: "15/12/2024",
    status: "Approuvé",
  },
]

export default function AcomptesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Acomptes sur salaire</h1>
        <p className="text-muted-foreground">Gérez les demandes d'acomptes de vos collaborateurs</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="mb-2 flex items-center gap-2">
              <Euro className="h-5 w-5 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">En attente</p>
            <p className="text-3xl font-bold">1</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="mb-2 flex items-center gap-2">
              <Euro className="h-5 w-5 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">Montant total</p>
            <p className="text-3xl font-bold">€800</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="mb-2 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">Ce mois-ci</p>
            <p className="text-3xl font-bold">2</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Demandes d'acomptes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {advanceRequests.map((request) => (
              <div key={request.id} className="flex items-center justify-between rounded-lg border p-4">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary">{request.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{request.name}</p>
                    <p className="text-sm text-muted-foreground">Demandé le {request.requestDate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-semibold">{request.amount}</p>
                    <p className="text-sm text-muted-foreground">Paiement: {request.paymentDate}</p>
                  </div>
                  <Badge variant={request.status === "En attente" ? "secondary" : "default"}>{request.status}</Badge>
                  {request.status === "En attente" && (
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Refuser
                      </Button>
                      <Button size="sm">Approuver</Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
