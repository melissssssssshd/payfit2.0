"use client"

import { Search, Filter, Download, FileText, Upload, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const documents = [
  {
    id: 1,
    name: "Contrat de travail CDI",
    category: "Contrat",
    date: "15/01/2022",
    size: "256 KB",
    type: "PDF",
  },
  {
    id: 2,
    name: "Attestation employeur",
    category: "Administratif",
    date: "10/12/2024",
    size: "128 KB",
    type: "PDF",
  },
  {
    id: 3,
    name: "Certificat de travail",
    category: "Attestation",
    date: "05/11/2024",
    size: "98 KB",
    type: "PDF",
  },
  {
    id: 4,
    name: "Mutuelle d'entreprise",
    category: "Avantages",
    date: "01/09/2024",
    size: "512 KB",
    type: "PDF",
  },
]

export default function DocumentsPage() {
  return (
    <div className="min-h-screen bg-[#FAFCFB] p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="mb-2 text-2xl font-bold text-[#1E3A2A] md:text-3xl">Documents</h1>
            <p className="text-sm text-[#5A7D6F] md:text-base">Accédez à tous vos documents administratifs</p>
          </div>
          <Button className="bg-[#7ED957] hover:bg-[#6BC847] text-[#1E3A2A]">
            <Upload className="mr-2 h-4 w-4" />
            Ajouter un document
          </Button>
        </div>

        {/* Search and filters */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#5A7D6F]" />
            <Input
              type="text"
              placeholder="Rechercher un document..."
              className="w-full rounded-lg border-[#E0EDE5] bg-white pl-10"
            />
          </div>
          <Button variant="outline" className="border-[#E0EDE5] bg-transparent">
            <Filter className="mr-2 h-4 w-4" />
            Filtrer
          </Button>
        </div>

        {/* Documents list */}
        <div className="space-y-4">
          {documents.map((doc) => (
            <Card key={doc.id} className="border-[#E0EDE5] hover:shadow-md transition-shadow">
              <CardContent className="p-4 md:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#F0F9EC]">
                      <FileText className="h-6 w-6 text-[#2D5F3F]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-[#1E3A2A]">{doc.name}</h3>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-[#5A7D6F]">
                        <Badge variant="outline" className="border-[#7ED957] text-[#2D5F3F]">
                          {doc.category}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{doc.date}</span>
                        </div>
                        <span>{doc.size}</span>
                        <Badge className="bg-red-100 text-red-700">{doc.type}</Badge>
                      </div>
                    </div>
                  </div>
                  <Button className="bg-[#2D5F3F] hover:bg-[#234A32] text-white">
                    <Download className="mr-2 h-4 w-4" />
                    <span className="hidden sm:inline">Télécharger</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
