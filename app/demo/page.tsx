"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft } from "lucide-react"

export default function DemoPage() {
  const [formData, setFormData] = useState({
    companyName: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    employees: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Demo request submitted:", formData)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="container mx-auto px-4 py-8">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour
          </Button>
        </Link>

        <div className="mx-auto max-w-2xl">
          <div className="rounded-2xl bg-white p-8 shadow-xl lg:p-12">
            <div className="mb-8">
              <h1 className="mb-4 text-3xl font-bold text-gray-900">Commençons par une démo personnalisée</h1>
              <p className="text-gray-600">
                Merci de votre intérêt ! Nous proposons un accompagnement sur-mesure aux entreprises de plus de 10
                collaborateurs. Nous vous invitons à remplir ces informations afin de pouvoir vous rappeler.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="companyName">Nom de votre entreprise ou SIRET</Label>
                <Input
                  id="companyName"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  placeholder="Ex: PayFit - 85462398300023"
                  required
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    placeholder="Camille"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="lastName">Nom</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    placeholder="Dupont"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <Label htmlFor="email">E-mail professionnel</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="nom@entreprise.fr"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="06 XX XX XX XX"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="employees">Nombre de collaborateurs</Label>
                <Input
                  id="employees"
                  value={formData.employees}
                  onChange={(e) => setFormData({ ...formData, employees: e.target.value })}
                  placeholder="Ex: 25"
                  required
                />
              </div>

              <div className="flex items-start gap-2">
                <input type="checkbox" id="terms" required className="mt-1" />
                <Label htmlFor="terms" className="text-sm text-gray-600">
                  J'accepte que mes données personnelles soient utilisées par PayFit SAS et ses filiales à des fins de
                  prospection commerciale conformément à la politique de confidentialité de PayFit
                </Label>
              </div>

              <Button type="submit" size="lg" className="w-full bg-emerald-600 hover:bg-emerald-700">
                Envoyer la demande
              </Button>
            </form>
          </div>

          {/* Client Testimonial */}
          <div className="mt-8 rounded-xl bg-white p-6 shadow-lg">
            <p className="mb-4 text-gray-700">
              "On considère PayFit comme un véritable outil de pilotage pour nous accompagner dans la gestion de la
              société."
            </p>
            <div className="flex items-center gap-4">
              <div>
                <p className="font-semibold text-gray-900">Maison de joaillerie</p>
                <p className="text-sm text-gray-600">50 employés</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
