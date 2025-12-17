"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle2, Users, FileText, Briefcase } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    payrollMethod: "",
    employeeCount: "",
    siret: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    sector: "",
    location: "",
  })

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    } else {
      router.push("/dashboard")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-mint-50 via-background to-sage-50">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-primary-foreground">P</span>
            </div>
            <span className="text-xl font-semibold">PayFit</span>
          </div>
          <div className="ml-auto">
            <p className="text-sm text-muted-foreground">
              Avec notre offre d'essai,{" "}
              <span className="font-medium text-primary">bénéficiez du PREMIER MOIS OFFERT</span> sans engagement
            </p>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="border-b bg-card/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-center gap-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                    step >= s ? "border-primary bg-primary text-primary-foreground" : "border-muted bg-background"
                  }`}
                >
                  {step > s ? <CheckCircle2 className="h-5 w-5" /> : <span className="text-sm font-medium">{s}</span>}
                </div>
                {s < 3 && <div className={`h-0.5 w-12 ${step > s ? "bg-primary" : "bg-muted"}`} />}
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-sm text-muted-foreground">Vos informations</p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-3xl">
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h1 className="mb-2 text-3xl font-bold">Comment gérez-vous actuellement la paie ?</h1>
                <p className="text-muted-foreground">
                  Novice du non, vous bénéficiez chez nous d'un accompagnement sur mesure.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <Card
                  className={`cursor-pointer transition-all hover:border-primary hover:shadow-md ${
                    formData.payrollMethod === "no-payslips" ? "border-primary bg-mint-50" : ""
                  }`}
                  onClick={() => setFormData({ ...formData, payrollMethod: "no-payslips" })}
                >
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div className="mb-4 rounded-lg bg-mint-100 p-3">
                      <FileText className="h-8 w-8 text-primary" />
                    </div>
                    <p className="text-sm font-medium">Mon entreprise n'a pas encore émis de bulletins de paie</p>
                  </CardContent>
                </Card>

                <Card
                  className={`cursor-pointer transition-all hover:border-primary hover:shadow-md ${
                    formData.payrollMethod === "accountant" ? "border-primary bg-mint-50" : ""
                  }`}
                  onClick={() => setFormData({ ...formData, payrollMethod: "accountant" })}
                >
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div className="mb-4 rounded-lg bg-sage-100 p-3">
                      <Briefcase className="h-8 w-8 text-sage-600" />
                    </div>
                    <p className="text-sm font-medium">J'ai un expert comptable qui s'occupe de ma paie</p>
                  </CardContent>
                </Card>

                <Card
                  className={`cursor-pointer transition-all hover:border-primary hover:shadow-md ${
                    formData.payrollMethod === "software" ? "border-primary bg-mint-50" : ""
                  }`}
                  onClick={() => setFormData({ ...formData, payrollMethod: "software" })}
                >
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div className="mb-4 rounded-lg bg-forest-100 p-3">
                      <svg className="h-8 w-8 text-forest-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                        />
                      </svg>
                    </div>
                    <p className="text-sm font-medium">J'utilise un logiciel de paie ou un service en ligne</p>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-mint-200 bg-mint-50">
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="rounded-lg bg-mint-100 p-2">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="mb-2 font-medium">C'est votre toute première paie ?</p>
                    <p className="mb-3 text-sm text-muted-foreground">
                      Si votre entreprise n'a pas encore émis de bulletins de paie, profitez de notre offre "Starter"
                      pour vous lancer.
                    </p>
                    <Link href="#" className="text-sm font-medium text-primary hover:underline">
                      Découvrir l'offre →
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h1 className="mb-2 text-3xl font-bold">Combien de collaborateurs employez-vous ?</h1>
                <p className="text-muted-foreground">
                  Start-up, petite ou moyenne entreprise, nous sommes là pour vous épauler.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-5">
                {[
                  { value: "0-3", label: "0 - 3", icon: "👤" },
                  { value: "4-9", label: "4 - 9", icon: "👥" },
                  { value: "10-24", label: "10 - 24", icon: "👥👥" },
                  { value: "25-99", label: "25 - 99", icon: "🏢" },
                  { value: "100+", label: "100+", icon: "🏛️" },
                ].map((option) => (
                  <Card
                    key={option.value}
                    className={`cursor-pointer transition-all hover:border-primary hover:shadow-md ${
                      formData.employeeCount === option.value ? "border-primary bg-mint-50" : ""
                    }`}
                    onClick={() => setFormData({ ...formData, employeeCount: option.value })}
                  >
                    <CardContent className="flex flex-col items-center p-6 text-center">
                      <div className="mb-3 text-4xl">{option.icon}</div>
                      <p className="font-medium">{option.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardContent className="p-6">
                    <div className="mb-3 flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      <p className="font-medium">Vous êtes déjà client ?</p>
                    </div>
                    <p className="mb-4 text-sm text-muted-foreground">
                      Si votre entreprise utilise déjà PayFit et vous souhaitez accéder à votre espace, c'est par ici.
                    </p>
                    <Button variant="outline" className="w-full bg-transparent">
                      Se connecter
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="mb-3 flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-sage-600" />
                      <p className="font-medium">Vous êtes dirigeant ?</p>
                    </div>
                    <p className="mb-4 text-sm text-muted-foreground">
                      PayFit vous permet de vous rémunérer vous-même, que vous soyez assimilé salarié ou mandataire
                      social.
                    </p>
                    <Button variant="outline" className="w-full bg-transparent">
                      En savoir plus
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-forest-200 bg-forest-50">
                <CardContent className="p-6">
                  <h3 className="mb-3 font-semibold">Pas besoin de comprendre la paie pour la clôturer sans erreur.</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-forest-600" />
                      <span>Générez vos fiches de paie automatiquement en ligne</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-forest-600" />
                      <span>Optez pour une solution SIRH intégrée à la paie</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-forest-600" />
                      <span>Bénéficiez d'un support client réactif et expert en paie</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h1 className="mb-2 text-3xl font-bold">Commençons par une démo personnalisée</h1>
                <p className="text-muted-foreground">
                  Merci de votre intérêt ! Nous proposons un accompagnement sur-mesure aux entreprises de plus de 10
                  collaborateurs. Nous vous invitons à remplir ces informations afin de pouvoir vous rappeler.
                </p>
              </div>

              <Card>
                <CardContent className="space-y-4 p-6">
                  <div>
                    <Label htmlFor="siret">Nom ou SIRET de votre entreprise</Label>
                    <Input
                      id="siret"
                      placeholder="CRE de la gare - 854638900023"
                      value={formData.siret}
                      onChange={(e) => setFormData({ ...formData, siret: e.target.value })}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label htmlFor="firstName">Prénom</Label>
                      <Input
                        id="firstName"
                        placeholder="Camille"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Nom</Label>
                      <Input
                        id="lastName"
                        placeholder="Dupont"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label htmlFor="email">E-mail professionnel</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="nom@entreprise.fr"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Téléphone</Label>
                      <Input
                        id="phone"
                        placeholder="06 XX XX XX XX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label htmlFor="sector">Secteur d'activité</Label>
                      <Select
                        value={formData.sector}
                        onValueChange={(value) => setFormData({ ...formData, sector: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tech">Technologie</SelectItem>
                          <SelectItem value="retail">Commerce</SelectItem>
                          <SelectItem value="services">Services</SelectItem>
                          <SelectItem value="industry">Industrie</SelectItem>
                          <SelectItem value="other">Autre</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="location">Situation géographique</Label>
                      <Select
                        value={formData.location}
                        onValueChange={(value) => setFormData({ ...formData, location: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="paris">Île-de-France</SelectItem>
                          <SelectItem value="lyon">Auvergne-Rhône-Alpes</SelectItem>
                          <SelectItem value="marseille">Provence-Alpes-Côte d'Azur</SelectItem>
                          <SelectItem value="other">Autre région</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <input type="checkbox" id="consent" className="mt-1" />
                    <Label htmlFor="consent" className="text-xs text-muted-foreground">
                      J'accepte que mes données personnelles soient utilisées par PayFit SAS et ses filiales à des fins
                      de prospection commerciale conformément à la politique de confidentialité de PayFit
                    </Label>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-sage-200 bg-sage-50">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <img src="/placeholder.svg?height=80&width=120" alt="Client testimonial" className="rounded-lg" />
                    <div>
                      <p className="mb-2 text-sm font-medium">Maison de joaillerie - 50 employés</p>
                      <p className="mb-3 text-sm italic">
                        "On considère PayFit comme un véritable outil de pilotage pour nous accompagner dans le
                        développement de la société."
                      </p>
                      <Button variant="link" className="h-auto p-0 text-primary">
                        Lire le témoignage →
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          <div className="mt-8 flex justify-between">
            <Button variant="outline" onClick={() => setStep(step - 1)} disabled={step === 1}>
              Retour
            </Button>
            <Button onClick={handleNext} disabled={step === 1 && !formData.payrollMethod}>
              {step === 3 ? "Envoyer la demande" : "Suivant"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
