import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Calendar, FileText, AlertCircle, Users2, TrendingUp } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const recentRequests = [
  {
    id: 1,
    name: "Émilie Lambert",
    type: "Congé payé",
    date: "21-27 oct",
    status: "En attente",
    initials: "EL",
  },
  {
    id: 2,
    name: "Lucas Fontaine",
    type: "RTT",
    date: "15 oct",
    status: "En attente",
    initials: "LF",
  },
  {
    id: 3,
    name: "Camille Lefevre",
    type: "Note de frais",
    date: "3-6 oct",
    amount: "€127.50",
    status: "Approuvé",
    initials: "CL",
  },
  {
    id: 4,
    name: "Thibault Martin",
    type: "Maladie",
    date: "3-6 oct",
    status: "Approuvé",
    initials: "TM",
  },
]

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="mb-2 text-2xl font-bold text-[#1E3A2A] lg:text-3xl">Bonjour Marie 👋</h1>
          <p className="text-sm text-[#5A7D6F] lg:text-base">Nous sommes le mardi 17 décembre 2024</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm transition-all hover:shadow-md">
          <CardContent className="pt-6">
            <div className="mb-2 flex items-center justify-between">
              <Users2 className="h-5 w-5 text-[#5A7D6F]" />
              <Calendar className="h-5 w-5 text-[#5A7D6F]" />
            </div>
            <p className="text-sm text-[#5A7D6F]">Employés actifs</p>
            <p className="text-3xl font-bold text-[#1E3A2A]">25</p>
            <p className="mt-1 text-xs text-[#5A7D6F]">18 temps plein · 7 temps partiel</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm transition-all hover:shadow-md">
          <CardContent className="pt-6">
            <div className="mb-2 flex items-center justify-between">
              <Calendar className="h-5 w-5 text-[#5A7D6F]" />
            </div>
            <p className="text-sm text-[#5A7D6F]">Demandes en attente</p>
            <p className="text-3xl font-bold text-[#1E3A2A]">11</p>
            <p className="mt-1 text-xs text-[#5A7D6F]">8 absences · 2 notes de frais · 1 acompte</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm transition-all hover:shadow-md">
          <CardContent className="pt-6">
            <div className="mb-2 flex items-center justify-between">
              <FileText className="h-5 w-5 text-[#5A7D6F]" />
            </div>
            <p className="text-sm text-[#5A7D6F]">Notes de frais</p>
            <p className="text-3xl font-bold text-[#1E3A2A]">€2,450</p>
            <p className="mt-1 flex items-center text-xs text-[#C73E1D]">
              <TrendingUp className="mr-1 h-3 w-3" />
              12% vs mois dernier
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-sm transition-all hover:shadow-md">
          <CardContent className="pt-6">
            <div className="mb-2 flex items-center justify-between">
              <AlertCircle className="h-5 w-5 text-[#E9B44C]" />
            </div>
            <p className="text-sm text-[#5A7D6F]">Alertes</p>
            <p className="text-3xl font-bold text-[#1E3A2A]">3</p>
            <p className="mt-1 text-xs text-[#5A7D6F]">Contrats à renouveler</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Recent Requests */}
        <Card className="shadow-sm transition-all hover:shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-[#1E3A2A]">Demandes récentes</CardTitle>
            <Link href="/dashboard/demandes" className="text-sm text-[#4A7C59] hover:underline">
              Voir tout
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentRequests.map((request) => (
              <div
                key={request.id}
                className="flex items-center justify-between rounded-lg border border-[#E0EDE5] p-3 hover:bg-[#F8FBF9]"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-[#E0EDE5] text-sm font-semibold text-[#2D5F3F]">
                      {request.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-[#1E3A2A]">{request.name}</p>
                    <p className="text-sm text-[#5A7D6F]">{request.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-[#1E3A2A]">{request.date}</p>
                  {request.amount && <p className="text-sm text-[#5A7D6F]">{request.amount}</p>}
                  <Badge
                    variant={request.status === "En attente" ? "secondary" : "default"}
                    className={cn(
                      "mt-1",
                      request.status === "En attente" ? "bg-[#E9B44C] text-white" : "bg-[#4A7C59] text-white",
                    )}
                  >
                    {request.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Payroll Summary */}
        <Card className="shadow-sm transition-all hover:shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-[#1E3A2A]">Résumé de la paie - Décembre</CardTitle>
            </div>
            <Badge variant="secondary" className="bg-[#E9B44C] text-white">
              En cours
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#5A7D6F]">Masse salariale brute</p>
                <p className="text-lg font-semibold text-[#1E3A2A]">€68,450.00</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#5A7D6F]">Cotisations patronales</p>
                <p className="text-lg font-semibold text-[#1E3A2A]">€29,432.50</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#5A7D6F]">Cotisations salariales</p>
                <p className="text-lg font-semibold text-[#1E3A2A]">€15,258.76</p>
              </div>
              <div className="border-t border-[#E0EDE5] pt-3">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-[#1E3A2A]">Net à payer total</p>
                  <p className="text-2xl font-bold text-[#2D5F3F]">€53,191.25</p>
                </div>
              </div>
            </div>
            <Button className="w-full bg-[#2D5F3F] hover:bg-[#4A7C59]" size="lg">
              Préparer la clôture
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Team Distribution */}
      <Card className="shadow-sm transition-all hover:shadow-md">
        <CardHeader>
          <CardTitle className="text-[#1E3A2A]">Répartition par équipe</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-[#E0EDE5] bg-[#F8FBF9] p-4 hover:bg-white">
              <p className="mb-2 text-sm text-[#5A7D6F]">Marketing</p>
              <p className="text-2xl font-bold text-[#1E3A2A]">8</p>
              <p className="mt-1 text-xs text-[#5A7D6F]">employés</p>
            </div>
            <div className="rounded-lg border border-[#E0EDE5] bg-[#F8FBF9] p-4 hover:bg-white">
              <p className="mb-2 text-sm text-[#5A7D6F]">Développement</p>
              <p className="text-2xl font-bold text-[#1E3A2A]">12</p>
              <p className="mt-1 text-xs text-[#5A7D6F]">employés</p>
            </div>
            <div className="rounded-lg border border-[#E0EDE5] bg-[#F8FBF9] p-4 hover:bg-white">
              <p className="mb-2 text-sm text-[#5A7D6F]">Ventes</p>
              <p className="text-2xl font-bold text-[#1E3A2A]">3</p>
              <p className="mt-1 text-xs text-[#5A7D6F]">employés</p>
            </div>
            <div className="rounded-lg border border-[#E0EDE5] bg-[#F8FBF9] p-4 hover:bg-white">
              <p className="mb-2 text-sm text-[#5A7D6F]">Support</p>
              <p className="text-2xl font-bold text-[#1E3A2A]">2</p>
              <p className="mt-1 text-xs text-[#5A7D6F]">employés</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
