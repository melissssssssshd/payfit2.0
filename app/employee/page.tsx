import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Euro, Calendar, FileText, Clock, Download, TrendingUp, AlertCircle, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function EmployeeDashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* KPI Cards Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Ma Situation Actuelle */}
        <Card className="shadow-sm transition-all hover:shadow-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-medium">Ma situation actuelle</CardTitle>
            <Button variant="ghost" size="sm" className="h-auto p-0 text-[#4A7C59]">
              Voir détail
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#E0EDE5]">
                  <Euro className="h-6 w-6 text-[#7ED957]" />
                </div>
                <p className="text-2xl font-bold text-[#1E3A2A]">2,625€</p>
                <p className="text-xs text-[#5A7D6F]">Net payé</p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#E0EDE5]">
                  <Calendar className="h-6 w-6 text-[#7ED957]" />
                </div>
                <p className="text-2xl font-bold text-[#1E3A2A]">12j</p>
                <p className="text-xs text-[#5A7D6F]">Congés</p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#E0EDE5]">
                  <FileText className="h-6 w-6 text-[#7ED957]" />
                </div>
                <p className="text-2xl font-bold text-[#1E3A2A]">156€</p>
                <p className="text-xs text-[#5A7D6F]">Frais</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Ma Dernière Fiche de Paie */}
        <Card className="shadow-sm transition-all hover:shadow-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-base font-medium">Février 2024</CardTitle>
              <CardDescription className="text-xs">Dernière fiche de paie</CardDescription>
            </div>
            <Button variant="ghost" size="icon">
              <Download className="h-4 w-4 text-[#5A7D6F]" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 rounded-lg bg-[#F8FBF9] p-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#5A7D6F]">Brut:</span>
                <span className="font-semibold text-[#1E3A2A]">€3,500.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#5A7D6F]">Cotisations:</span>
                <span className="font-semibold text-[#C73E1D]">-€875.00</span>
              </div>
              <div className="flex justify-between border-t border-[#E0EDE5] pt-2 text-sm">
                <span className="font-medium text-[#1E3A2A]">Net:</span>
                <span className="font-bold text-[#2D5F3F]">€2,625.00</span>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 text-xs bg-transparent">
                Voir le détail
              </Button>
              <Button size="sm" className="flex-1 bg-[#2D5F3F] text-xs hover:bg-[#4A7C59]">
                Télécharger
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Solde de Congés */}
        <Card className="shadow-sm transition-all hover:shadow-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-medium">Solde de congés 2024</CardTitle>
            <Button variant="ghost" size="sm" className="h-auto gap-1 p-0 text-[#4A7C59]">
              + Demander
            </Button>
          </CardHeader>
          <CardContent>
            <div className="mb-4 text-center">
              <p className="text-3xl font-bold text-[#1E3A2A]">12 jours</p>
              <p className="text-sm text-[#5A7D6F]">restants</p>
            </div>
            <Progress value={60} className="mb-2 h-2" />
            <p className="mb-4 text-center text-xs text-[#5A7D6F]">60% utilisés</p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <span className="text-[#5A7D6F]">•</span>
                <div className="flex-1">
                  <span className="text-[#1E3A2A]">15-20 juillet:</span>
                  <span className="text-[#5A7D6F]"> Congé payé (6j)</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#5A7D6F]">•</span>
                <div className="flex-1">
                  <span className="text-[#1E3A2A]">12-14 août:</span>
                  <span className="text-[#5A7D6F]"> RTT (3j)</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Second Row */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Mes Demandes en Cours */}
        <Card className="shadow-sm transition-all hover:shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Mes demandes en cours</CardTitle>
              <CardDescription>Suivi de vos demandes</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-[#4A7C59]" asChild>
              <Link href="/employee/demandes">Voir tout</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-[#E9B44C] bg-[#FFF8E7] p-3">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-[#E9B44C]" />
                <div>
                  <p className="font-medium text-[#1E3A2A]">Congés 15-20 juil.</p>
                  <p className="text-xs text-[#5A7D6F]">6 jours</p>
                </div>
              </div>
              <Badge className="bg-[#E9B44C] text-white">En attente</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-[#4A7C59] bg-[#F0F7F3] p-3">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-[#4A7C59]" />
                <div>
                  <p className="font-medium text-[#1E3A2A]">Notes de frais €45</p>
                  <p className="text-xs text-[#5A7D6F]">Transport</p>
                </div>
              </div>
              <Badge className="bg-[#4A7C59] text-white">Approuvée</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-[#E9B44C] bg-[#FFF8E7] p-3">
              <div className="flex items-center gap-3">
                <AlertCircle className="h-5 w-5 text-[#E9B44C]" />
                <div>
                  <p className="font-medium text-[#1E3A2A]">Acompte €500</p>
                  <p className="text-xs text-[#5A7D6F]">Avance sur salaire</p>
                </div>
              </div>
              <Badge className="bg-[#E9B44C] text-white">En attente</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Mon Temps de Travail */}
        <Card className="shadow-sm transition-all hover:shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Mon temps de travail</CardTitle>
              <CardDescription>Janvier 2025</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-[#4A7C59]" asChild>
              <Link href="/employee/temps-travail">Compléter</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-[#5A7D6F]">Semaine actuelle</span>
                <span className="text-sm font-semibold text-[#1E3A2A]">32h45min / 35h</span>
              </div>
              <Progress value={93} className="mb-1 h-2" />
              <p className="text-xs text-[#5A7D6F]">93% complété</p>
            </div>
            <div className="rounded-lg bg-[#F8FBF9] p-4">
              <p className="mb-2 text-sm font-medium text-[#1E3A2A]">Aujourd'hui: 7h30min</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="bg-white">
                  09:00-12:30
                </Badge>
                <Badge variant="outline" className="bg-white">
                  14:00-17:00
                </Badge>
              </div>
            </div>
            <Button className="w-full bg-[#2D5F3F] hover:bg-[#4A7C59]">
              <Clock className="mr-2 h-4 w-4" />
              Compléter ma feuille
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Third Row */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Documents Récents */}
        <Card className="shadow-sm transition-all hover:shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Mes documents récents</CardTitle>
              <CardDescription>Accès rapide à vos documents</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-[#4A7C59]" asChild>
              <Link href="/employee/documents">Voir tout</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { name: "Bulletin Janvier 2024.pdf", date: "2j" },
              { name: "Attestation travail.pdf", date: "15j" },
              { name: "Contrat addendum.pdf", date: "3 mois" },
            ].map((doc) => (
              <div
                key={doc.name}
                className="flex items-center justify-between rounded-lg border p-3 hover:bg-[#F8FBF9]"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-[#5A7D6F]" />
                  <div>
                    <p className="font-medium text-[#1E3A2A]">{doc.name}</p>
                    <p className="text-xs text-[#5A7D6F]">Il y a {doc.date}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <Download className="h-4 w-4 text-[#5A7D6F]" />
                </Button>
              </div>
            ))}
            <Button variant="outline" className="w-full bg-transparent">
              Télécharger tout
            </Button>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card className="shadow-sm transition-all hover:shadow-md">
          <CardHeader>
            <CardTitle>Statistiques du mois</CardTitle>
            <CardDescription>Vue d'ensemble de votre activité</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-[#E0EDE5] p-2">
                  <Clock className="h-5 w-5 text-[#4A7C59]" />
                </div>
                <div>
                  <p className="text-sm text-[#5A7D6F]">Heures travaillées</p>
                  <p className="text-lg font-bold text-[#1E3A2A]">140h 00min</p>
                </div>
              </div>
              <TrendingUp className="h-5 w-5 text-[#4A7C59]" />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-[#E0EDE5] p-2">
                  <Calendar className="h-5 w-5 text-[#4A7C59]" />
                </div>
                <div>
                  <p className="text-sm text-[#5A7D6F]">Jours de présence</p>
                  <p className="text-lg font-bold text-[#1E3A2A]">18 jours</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-[#E0EDE5] p-2">
                  <FileText className="h-5 w-5 text-[#4A7C59]" />
                </div>
                <div>
                  <p className="text-sm text-[#5A7D6F]">Notes de frais</p>
                  <p className="text-lg font-bold text-[#1E3A2A]">3 soumises</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
