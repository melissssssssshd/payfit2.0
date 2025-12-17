"use client"

import { Download, Eye, Calendar, Euro, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const payslips = [
  {
    month: "Février 2024",
    date: "27 décembre 2024",
    gross: "3,500.00",
    net: "2,625.00",
    deductions: "-875.00",
    status: "available",
  },
  {
    month: "Janvier 2024",
    date: "30 janvier 2024",
    gross: "3,500.00",
    net: "2,625.00",
    deductions: "-875.00",
    status: "available",
  },
  {
    month: "Décembre 2023",
    date: "28 décembre 2023",
    gross: "3,500.00",
    net: "2,625.00",
    deductions: "-875.00",
    status: "available",
  },
]

export default function PaiePage() {
  return (
    <div className="min-h-screen bg-[#FAFCFB] p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="mb-2 text-2xl font-bold text-[#1E3A2A] md:text-3xl">Mes bulletins de paie</h1>
          <p className="text-sm text-[#5A7D6F] md:text-base">Consultez et téléchargez vos bulletins de paie</p>
        </div>

        {/* Current month summary */}
        <Card className="mb-8 border-[#7ED957] border-2 bg-gradient-to-br from-[#F0F9EC] to-white">
          <CardHeader>
            <CardTitle className="text-[#1E3A2A]">Février 2024</CardTitle>
            <p className="text-sm text-[#5A7D6F]">Dernière fiche de paie</p>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="space-y-2">
                <p className="text-sm text-[#5A7D6F]">Brut</p>
                <p className="text-3xl font-bold text-[#1E3A2A]">€3,500.00</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-[#5A7D6F]">Cotisations</p>
                <p className="text-3xl font-bold text-red-600">-€875.00</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-[#5A7D6F]">Net</p>
                <p className="text-3xl font-bold text-[#2D5F3F]">€2,625.00</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="bg-[#2D5F3F] hover:bg-[#234A32] text-white">
                <Eye className="mr-2 h-4 w-4" />
                Voir le détail
              </Button>
              <Button variant="outline" className="border-[#2D5F3F] text-[#2D5F3F] hover:bg-[#F0F9EC] bg-transparent">
                <Download className="mr-2 h-4 w-4" />
                Télécharger
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <Card className="border-[#E0EDE5]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#5A7D6F]">Salaire annuel brut</p>
                  <p className="text-2xl font-bold text-[#1E3A2A]">€42,000</p>
                </div>
                <TrendingUp className="h-8 w-8 text-[#7ED957]" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-[#E0EDE5]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#5A7D6F]">Salaire mensuel moyen</p>
                  <p className="text-2xl font-bold text-[#2D5F3F]">€2,625</p>
                </div>
                <Euro className="h-8 w-8 text-[#2D5F3F]" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-[#E0EDE5]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#5A7D6F]">Bulletins disponibles</p>
                  <p className="text-2xl font-bold text-[#1E3A2A]">{payslips.length}</p>
                </div>
                <Calendar className="h-8 w-8 text-[#5A7D6F]" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payslips history */}
        <div>
          <h2 className="mb-4 text-xl font-semibold text-[#1E3A2A]">Historique</h2>
          <div className="space-y-4">
            {payslips.map((payslip, index) => (
              <Card key={index} className="border-[#E0EDE5] hover:shadow-md transition-shadow">
                <CardContent className="p-4 md:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#F0F9EC]">
                        <Calendar className="h-6 w-6 text-[#2D5F3F]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#1E3A2A]">{payslip.month}</h3>
                        <p className="text-sm text-[#5A7D6F]">Clôturé le {payslip.date}</p>
                        <div className="mt-2 flex flex-wrap gap-4 text-sm">
                          <span className="text-[#5A7D6F]">
                            Brut: <span className="font-semibold text-[#1E3A2A]">€{payslip.gross}</span>
                          </span>
                          <span className="text-[#5A7D6F]">
                            Cotisations: <span className="font-semibold text-red-600">{payslip.deductions}</span>
                          </span>
                          <span className="text-[#5A7D6F]">
                            Net: <span className="font-semibold text-[#2D5F3F]">€{payslip.net}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 sm:flex-col">
                      <Badge className="bg-[#7ED957] text-[#1E3A2A] hover:bg-[#6BC847]">Disponible</Badge>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-[#2D5F3F] text-[#2D5F3F] bg-transparent">
                          <Eye className="h-4 w-4 sm:mr-2" />
                          <span className="hidden sm:inline">Voir</span>
                        </Button>
                        <Button size="sm" className="bg-[#2D5F3F] hover:bg-[#234A32] text-white">
                          <Download className="h-4 w-4 sm:mr-2" />
                          <span className="hidden sm:inline">Télécharger</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
