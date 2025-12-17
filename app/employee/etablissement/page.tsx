"use client"

import { Building2, MapPin, Phone, Mail, Users, Calendar, Globe } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function EtablissementPage() {
  return (
    <div className="min-h-screen bg-[#FAFCFB] p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="mb-2 text-2xl font-bold text-[#1E3A2A] md:text-3xl">Mon établissement</h1>
          <p className="text-sm text-[#5A7D6F] md:text-base">Informations sur votre entreprise</p>
        </div>

        {/* Company info */}
        <Card className="mb-6 border-[#E0EDE5]">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-[#2D5F3F]">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl text-[#1E3A2A]">Acme Studio</CardTitle>
                <p className="text-[#5A7D6F]">18 collaborateurs</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 flex-shrink-0 text-[#5A7D6F]" />
                  <div>
                    <p className="text-sm font-medium text-[#5A7D6F]">Adresse</p>
                    <p className="text-[#1E3A2A]">123 Avenue des Champs-Élysées</p>
                    <p className="text-[#1E3A2A]">75008 Paris, France</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 flex-shrink-0 text-[#5A7D6F]" />
                  <div>
                    <p className="text-sm font-medium text-[#5A7D6F]">Téléphone</p>
                    <p className="text-[#1E3A2A]">+33 1 23 45 67 89</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-5 w-5 flex-shrink-0 text-[#5A7D6F]" />
                  <div>
                    <p className="text-sm font-medium text-[#5A7D6F]">Email</p>
                    <p className="text-[#1E3A2A]">contact@acmestudio.com</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Globe className="mt-1 h-5 w-5 flex-shrink-0 text-[#5A7D6F]" />
                  <div>
                    <p className="text-sm font-medium text-[#5A7D6F]">Site web</p>
                    <p className="text-[#1E3A2A]">www.acmestudio.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="mt-1 h-5 w-5 flex-shrink-0 text-[#5A7D6F]" />
                  <div>
                    <p className="text-sm font-medium text-[#5A7D6F]">Effectif</p>
                    <p className="text-[#1E3A2A]">18 collaborateurs</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="mt-1 h-5 w-5 flex-shrink-0 text-[#5A7D6F]" />
                  <div>
                    <p className="text-sm font-medium text-[#5A7D6F]">Date de création</p>
                    <p className="text-[#1E3A2A]">15 janvier 2020</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional info */}
        <div className="grid gap-6 sm:grid-cols-2">
          <Card className="border-[#E0EDE5]">
            <CardHeader>
              <CardTitle className="text-lg text-[#1E3A2A]">Informations légales</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-[#5A7D6F]">SIRET</p>
                <p className="font-semibold text-[#1E3A2A]">123 456 789 00012</p>
              </div>
              <div>
                <p className="text-sm text-[#5A7D6F]">Code APE</p>
                <p className="font-semibold text-[#1E3A2A]">6201Z</p>
              </div>
              <div>
                <p className="text-sm text-[#5A7D6F]">Forme juridique</p>
                <p className="font-semibold text-[#1E3A2A]">SAS</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[#E0EDE5]">
            <CardHeader>
              <CardTitle className="text-lg text-[#1E3A2A]">Contact RH</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-[#5A7D6F]">Responsable RH</p>
                <p className="font-semibold text-[#1E3A2A]">Emma Dupont</p>
              </div>
              <div>
                <p className="text-sm text-[#5A7D6F]">Email</p>
                <p className="font-semibold text-[#1E3A2A]">emma.dupont@acmestudio.com</p>
              </div>
              <div>
                <p className="text-sm text-[#5A7D6F]">Téléphone</p>
                <p className="font-semibold text-[#1E3A2A]">+33 6 12 34 56 78</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
