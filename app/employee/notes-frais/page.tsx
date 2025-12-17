"use client"

import { useState } from "react"
import { Plus, Upload, Calendar, Euro, FileText, Check, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const expenses = [
  {
    id: 1,
    name: "Transport",
    date: "Mercredi 18 Décembre 2024",
    amount: "45€",
    status: "approved",
    description: "Train Lyon-Paris",
  },
  {
    id: 2,
    name: "Repas client",
    date: "Mardi 17 Décembre 2024",
    amount: "78€",
    status: "pending",
    description: "Déjeuner avec le client Acme Corp",
  },
  {
    id: 3,
    name: "Fournitures bureau",
    date: "Lundi 16 Décembre 2024",
    amount: "32€",
    status: "draft",
    description: "Papeterie et matériel",
  },
]

export default function NotesfraisPage() {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#FAFCFB] p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="mb-2 text-2xl font-bold text-[#1E3A2A] md:text-3xl">Notes de frais</h1>
            <p className="text-sm text-[#5A7D6F] md:text-base">Gérez et soumettez vos notes de frais</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#7ED957] hover:bg-[#6BC847] text-[#1E3A2A]">
                <Plus className="mr-2 h-4 w-4" />
                Nouvelle note de frais
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Nouvelle note de frais</DialogTitle>
                <DialogDescription>Remplissez les informations de votre dépense</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="expense-name">Nom de la dépense*</Label>
                    <Input id="expense-name" placeholder="Ex: Train Lyon-Paris" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expense-date">Date*</Label>
                    <Input id="expense-date" type="date" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="expense-amount">Montant*</Label>
                    <Input id="expense-amount" type="number" placeholder="0.00" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expense-category">Catégorie*</Label>
                    <Input id="expense-category" placeholder="Ex: Transport" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expense-description">Description</Label>
                  <Textarea id="expense-description" placeholder="Décrivez votre dépense..." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expense-receipt">Justificatif</Label>
                  <div className="flex items-center gap-2">
                    <Button type="button" variant="outline" className="w-full bg-transparent">
                      <Upload className="mr-2 h-4 w-4" />
                      Télécharger un fichier
                    </Button>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setOpen(false)}>
                    Annuler
                  </Button>
                  <Button className="bg-[#2D5F3F] hover:bg-[#234A32] text-white" onClick={() => setOpen(false)}>
                    Enregistrer
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Summary cards */}
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <Card className="border-[#E0EDE5]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#5A7D6F]">Total en attente</p>
                  <p className="text-2xl font-bold text-[#2D5F3F]">78€</p>
                </div>
                <Clock className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-[#E0EDE5]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#5A7D6F]">Approuvé ce mois</p>
                  <p className="text-2xl font-bold text-[#7ED957]">156€</p>
                </div>
                <Check className="h-8 w-8 text-[#7ED957]" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-[#E0EDE5]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#5A7D6F]">Brouillons</p>
                  <p className="text-2xl font-bold text-[#1E3A2A]">1</p>
                </div>
                <FileText className="h-8 w-8 text-[#5A7D6F]" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Expenses list */}
        <div className="space-y-4">
          {expenses.map((expense) => (
            <Card key={expense.id} className="border-[#E0EDE5] hover:shadow-md transition-shadow">
              <CardContent className="p-4 md:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#F0F9EC]">
                      <Euro className="h-6 w-6 text-[#2D5F3F]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-[#1E3A2A]">{expense.name}</h3>
                      <p className="text-sm text-[#5A7D6F]">{expense.description}</p>
                      <div className="mt-1 flex items-center gap-2 text-sm text-[#5A7D6F]">
                        <Calendar className="h-4 w-4" />
                        <span>{expense.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 sm:flex-col sm:items-end">
                    <p className="text-xl font-bold text-[#2D5F3F]">{expense.amount}</p>
                    {expense.status === "approved" && (
                      <Badge className="bg-[#7ED957] text-[#1E3A2A] hover:bg-[#6BC847]">
                        <Check className="mr-1 h-3 w-3" />
                        Approuvée
                      </Badge>
                    )}
                    {expense.status === "pending" && (
                      <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-200">
                        <Clock className="mr-1 h-3 w-3" />
                        En attente
                      </Badge>
                    )}
                    {expense.status === "draft" && (
                      <Badge variant="outline" className="border-[#5A7D6F] text-[#5A7D6F]">
                        <FileText className="mr-1 h-3 w-3" />
                        Brouillon
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
