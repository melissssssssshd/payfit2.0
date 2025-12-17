import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar, Clock, MoreVertical, Upload } from "lucide-react"

const absenceRequests = [
  {
    id: 1,
    initials: "AR",
    name: "Averie Russo",
    type: "Événement familial",
    startDate: "13/10/2024",
    endDate: "14/10/2024",
    duration: "2 jours",
  },
  {
    id: 2,
    initials: "LC",
    name: "Leila Coleman",
    type: "Maladie",
    startDate: "3/10/2024",
    endDate: "3/10/2024",
    duration: "1 jour",
  },
  {
    id: 3,
    initials: "LM",
    name: "Lyla Maynard",
    type: "Maladie",
    startDate: "3/10/2024",
    endDate: "6/10/2024",
    duration: "4 jours",
  },
  {
    id: 4,
    initials: "NA",
    name: "Nancy Acevedo",
    type: "Événement familial",
    startDate: "14/10/2024",
    endDate: "15/10/2024",
    duration: "2 jours",
  },
  {
    id: 5,
    initials: "TT",
    name: "Timothy Tapia",
    type: "RTT",
    startDate: "15/10/2024",
    endDate: "15/10/2024",
    duration: "1 jour",
  },
  {
    id: 6,
    initials: "MY",
    name: "Miriam Yatt",
    type: "Congé payé",
    startDate: "21/10/2024",
    endDate: "27/10/2024",
    duration: "7 jours",
  },
  {
    id: 7,
    initials: "LB",
    name: "Lane Bonilla",
    type: "Congé payé",
    startDate: "22/10/2014",
    endDate: "22/10/2014",
    duration: "1 jour",
  },
  {
    id: 8,
    initials: "JW",
    name: "Judith White",
    type: "Congé payé",
    startDate: "1/10/2024",
    endDate: "12/10/2024",
    duration: "12 jours",
  },
]

export default function AbsencesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2 text-3xl font-bold">Absences</h1>
        <p className="text-muted-foreground">Les demandes d'absences de vos collaborateurs</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Gérez-les et générez des exports</CardTitle>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Upload className="mr-2 h-4 w-4" />
                Exporter les demandes
              </Button>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="text-mint-600">
                  Refuser
                </Button>
                <Button size="sm" className="bg-mint-600 text-white hover:bg-mint-600/90">
                  Valider
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4 rounded-lg border">
            <div className="border-b bg-muted/30 px-4 py-3">
              <input
                type="text"
                placeholder="Filtrer par collaborateur"
                className="w-full border-none bg-transparent text-sm focus:outline-none"
              />
            </div>
            <div className="p-2">
              <div className="flex items-center gap-2 rounded-md bg-mint-50 px-3 py-2 text-sm font-medium">
                <Checkbox />
                <span>8 demandes sélectionnées</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {absenceRequests.map((request) => (
              <div key={request.id} className="flex items-center gap-4 rounded-lg border p-4 hover:bg-muted/30">
                <Checkbox />
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-mint-100 text-sm font-semibold text-mint-700">
                  {request.initials}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{request.name}</p>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">{request.type}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <p className="text-sm">
                    {request.startDate} → {request.endDate}
                  </p>
                </div>
                <div className="w-20 text-right">
                  <p className="text-sm font-medium">{request.duration}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
