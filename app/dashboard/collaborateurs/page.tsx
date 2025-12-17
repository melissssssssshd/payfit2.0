import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, SlidersHorizontal, ChevronDown } from "lucide-react"
import Link from "next/link"

const employees = [
  {
    id: 1,
    name: "Sylvie Lessage",
    initials: "SL",
    position: "Responsable RH",
    manager: "Isabelle Martin",
    team: "RH",
    startDate: "06/01/2025",
  },
  {
    id: 2,
    name: "Émilie Lambert",
    initials: "EL",
    position: "Cheffe de Projet",
    manager: "Sarah Dupont",
    team: "Marketing",
    startDate: "28/09/2022",
  },
  {
    id: 3,
    name: "Lucas Fontaine",
    initials: "LF",
    position: "Analyste Financier",
    manager: "Émilie Lambert",
    team: "",
    startDate: "3/09/2022",
  },
  {
    id: 4,
    name: "Romain Garnier",
    initials: "RG",
    position: "Responsable Logist",
    manager: "",
    team: "",
    startDate: "11/02/2021",
  },
  {
    id: 5,
    name: "Camille Lefevre",
    initials: "CL",
    position: "Développeur",
    manager: "",
    team: "",
    startDate: "16/05/2023",
  },
  {
    id: 6,
    name: "Thibault Martin",
    initials: "TM",
    position: "Designer UX/UI",
    manager: "",
    team: "",
    startDate: "17/04/2024",
  },
  {
    id: 7,
    name: "Sajeda Nasiha",
    initials: "SN",
    position: "Développeur",
    manager: "",
    team: "",
    startDate: "17/04/2024",
  },
  {
    id: 8,
    name: "Nicole Cloutier",
    initials: "NC",
    position: "Designer UX/UI",
    manager: "",
    team: "",
    startDate: "27/04/2024",
  },
  {
    id: 9,
    name: "Christophe Dodier",
    initials: "CD",
    position: "Cheffe de Projet",
    manager: "Julien Caron",
    team: "Produit",
    startDate: "27/04/2024",
  },
]

export default function CollaborateursPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2 text-3xl font-bold">Mes collaborateurs</h1>
          <p className="text-muted-foreground">25 collaborateurs actifs · 8 équipes</p>
        </div>
        <Button className="bg-mint-600 text-white hover:bg-mint-600/90">Ajouter un collaborateur</Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search for an employee, job title, team or manager"
                className="w-full rounded-lg border bg-background py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                Employees
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" size="sm">
                <SlidersHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-sm text-muted-foreground">
                  <th className="pb-3 text-left font-medium">
                    <div className="flex items-center gap-2">
                      Nom
                      <ChevronDown className="h-4 w-4" />
                    </div>
                  </th>
                  <th className="pb-3 text-left font-medium">
                    <div className="flex items-center gap-2">
                      Poste
                      <ChevronDown className="h-4 w-4" />
                    </div>
                  </th>
                  <th className="pb-3 text-left font-medium">
                    <div className="flex items-center gap-2">
                      Manager
                      <ChevronDown className="h-4 w-4" />
                    </div>
                  </th>
                  <th className="pb-3 text-left font-medium">
                    <div className="flex items-center gap-2">
                      Équipe
                      <ChevronDown className="h-4 w-4" />
                    </div>
                  </th>
                  <th className="pb-3 text-left font-medium">
                    <div className="flex items-center gap-2">
                      Date de début
                      <ChevronDown className="h-4 w-4" />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id} className="border-b hover:bg-muted/30">
                    <td className="py-4">
                      <Link href={`/dashboard/collaborateurs/${employee.id}`} className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-mint-100 text-mint-700">{employee.initials}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium hover:underline">{employee.name}</span>
                      </Link>
                    </td>
                    <td className="py-4 text-sm">{employee.position}</td>
                    <td className="py-4">
                      {employee.manager ? (
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-sage-100 text-sage-700 text-xs">
                              {employee.manager
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{employee.manager}</span>
                        </div>
                      ) : (
                        <span className="text-sm text-muted-foreground">-</span>
                      )}
                    </td>
                    <td className="py-4 text-sm">{employee.team || "-"}</td>
                    <td className="py-4 text-sm">{employee.startDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarFallback className="bg-mint-100 text-mint-700">EL</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">Émilie Lambert</p>
                <p className="text-sm text-muted-foreground">Cheffe de Projet</p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <p className="text-sm font-medium">Contact</p>
              <p className="text-sm text-mint-600">emilie.l@acme.co</p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border p-4">
              <p className="mb-1 text-sm text-muted-foreground">Équipe</p>
              <p className="font-semibold">Marketing</p>
            </div>
            <div className="rounded-lg border p-4">
              <p className="mb-1 text-sm text-muted-foreground">Salaire mensuelle</p>
              <p className="font-semibold">2 232 €</p>
            </div>
            <div className="rounded-lg border p-4">
              <p className="mb-1 text-sm text-muted-foreground">Type de contrat</p>
              <p className="font-semibold">CDI</p>
            </div>
            <div className="rounded-lg border p-4">
              <p className="mb-1 text-sm text-muted-foreground">Solde d'absence</p>
              <p className="font-semibold">12 jours restant</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
