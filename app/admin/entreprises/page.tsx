import { Search, Filter, Plus, Eye, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function EntreprisesPage() {
  const companies = [
    {
      id: 784,
      name: "TechCorp",
      status: "Active",
      employees: 45,
      revenue: "€299",
    },
    {
      id: 783,
      name: "GreenShop",
      status: "Active",
      employees: 12,
      revenue: "€99",
    },
    {
      id: 782,
      name: "StartUpIO",
      status: "Trial",
      employees: 8,
      revenue: "€0",
    },
    {
      id: 781,
      name: "LegacyCo",
      status: "Suspendu",
      employees: 0,
      revenue: "€0",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-50">Gestion des entreprises</h1>
          <p className="text-slate-400 mt-1">Gérez toutes les entreprises de la plateforme</p>
        </div>
        <Button className="bg-lime-400 text-slate-900 hover:bg-lime-500">
          <Plus className="h-4 w-4 mr-2" />
          Nouvelle entreprise
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Rechercher..."
            className="pl-10 bg-slate-800 border-slate-700 text-slate-50 placeholder:text-slate-400"
          />
        </div>
        <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 bg-transparent">
          <Filter className="h-4 w-4 mr-2" />
          Filtres
        </Button>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-700 hover:bg-slate-700">
                <TableHead className="text-slate-300">ID</TableHead>
                <TableHead className="text-slate-300">Entreprise</TableHead>
                <TableHead className="text-slate-300">Statut</TableHead>
                <TableHead className="text-slate-300">Employés</TableHead>
                <TableHead className="text-slate-300">CA</TableHead>
                <TableHead className="text-slate-300 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {companies.map((company) => (
                <TableRow key={company.id} className="border-slate-700 hover:bg-slate-700">
                  <TableCell className="font-mono text-slate-300">{company.id}</TableCell>
                  <TableCell className="font-medium text-slate-50">{company.name}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        company.status === "Active"
                          ? "default"
                          : company.status === "Trial"
                            ? "secondary"
                            : "destructive"
                      }
                      className={
                        company.status === "Active"
                          ? "bg-green-600/20 text-green-400"
                          : company.status === "Trial"
                            ? "bg-blue-600/20 text-blue-400"
                            : "bg-red-600/20 text-red-400"
                      }
                    >
                      {company.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-slate-300">{company.employees}</TableCell>
                  <TableCell className="text-slate-300">{company.revenue}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-slate-400 hover:text-lime-400 hover:bg-slate-700"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-slate-400 hover:text-lime-400 hover:bg-slate-700"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-slate-400 hover:text-red-400 hover:bg-slate-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
