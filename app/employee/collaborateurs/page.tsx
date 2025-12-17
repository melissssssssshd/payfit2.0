"use client"

import { Search, Mail, Phone, MapPin, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const colleagues = [
  {
    id: 1,
    name: "Émilie Lambert",
    role: "Cheffe de Projet",
    email: "emilie.lambert@company.com",
    phone: "+33 6 12 34 56 78",
    location: "Marketing",
    startDate: "28/09/2022",
    initials: "EL",
    color: "bg-blue-500",
  },
  {
    id: 2,
    name: "Lucas Fontaine",
    role: "Analyste Financier",
    email: "lucas.fontaine@company.com",
    phone: "+33 6 23 45 67 89",
    location: "Finance",
    startDate: "3/09/2022",
    initials: "LF",
    color: "bg-green-500",
  },
  {
    id: 3,
    name: "Romain Garnier",
    role: "Responsable Logistique",
    email: "romain.garnier@company.com",
    phone: "+33 6 34 56 78 90",
    location: "Opérations",
    startDate: "11/02/2021",
    initials: "RG",
    color: "bg-purple-500",
  },
  {
    id: 4,
    name: "Camille Lefevre",
    role: "Développeuse",
    email: "camille.lefevre@company.com",
    phone: "+33 6 45 67 89 01",
    location: "IT",
    startDate: "16/05/2023",
    initials: "CL",
    color: "bg-orange-500",
  },
]

export default function CollaborateursPage() {
  return (
    <div className="min-h-screen bg-[#FAFCFB] p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 md:mb-8">
          <h1 className="mb-2 text-2xl font-bold text-[#1E3A2A] md:text-3xl">Mes collaborateurs</h1>
          <p className="text-sm text-[#5A7D6F] md:text-base">25 collaborateurs actifs - 8 équipes</p>
        </div>

        {/* Search bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#5A7D6F]" />
            <Input
              type="text"
              placeholder="Rechercher un collaborateur, poste, équipe ou manager..."
              className="w-full rounded-lg border-[#E0EDE5] bg-white pl-10 focus:border-[#7ED957] focus:ring-[#7ED957]"
            />
          </div>
        </div>

        {/* Colleagues grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {colleagues.map((colleague) => (
            <Card key={colleague.id} className="border-[#E0EDE5] hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className={`${colleague.color} text-white font-semibold`}>
                      {colleague.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-base text-[#1E3A2A] truncate">{colleague.name}</CardTitle>
                    <p className="text-sm text-[#5A7D6F] truncate">{colleague.role}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-[#5A7D6F]">
                  <Mail className="h-4 w-4 flex-shrink-0" />
                  <span className="truncate">{colleague.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#5A7D6F]">
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  <span>{colleague.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#5A7D6F]">
                  <MapPin className="h-4 w-4 flex-shrink-0" />
                  <span>{colleague.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#5A7D6F]">
                  <Calendar className="h-4 w-4 flex-shrink-0" />
                  <span>Depuis le {colleague.startDate}</span>
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-2 border-[#7ED957] text-[#2D5F3F] hover:bg-[#F0F9EC] bg-transparent"
                >
                  Contacter
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
