import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, AlertCircle, ArrowRight, CreditCard } from "lucide-react"
import Link from "next/link"

export default function PaiePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2 text-3xl font-bold">Clôturer la paie</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Paie du mois de décembre 2024</CardTitle>
          <div className="flex items-center gap-2 rounded-lg bg-amber-50 p-4">
            <AlertCircle className="h-5 w-5 text-amber-600" />
            <div>
              <p className="font-semibold">En attente de validation</p>
              <p className="text-sm text-muted-foreground">
                Sans validation de votre part, nous nous chargerons de clôturer votre paie automatiquement le lundi 6
                janvier 2025.
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="mb-4 text-lg font-semibold">Tâches du mois restantes</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-center gap-3 rounded-lg border p-4">
                  <CheckCircle className="h-5 w-5 text-mint-600" />
                  <div className="flex-1">
                    <p className="font-medium">Aucune tâche requise</p>
                  </div>
                  <Link href="#" className="text-sm text-mint-600 hover:underline">
                    Voir
                  </Link>
                </div>
                <div className="flex items-center gap-3 rounded-lg border p-4">
                  <CheckCircle className="h-5 w-5 text-mint-600" />
                  <div className="flex-1">
                    <p className="font-medium">Aucune tâche recommandée</p>
                  </div>
                  <Link href="#" className="text-sm text-mint-600 hover:underline">
                    Voir
                  </Link>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="mb-4 text-lg font-semibold">Avant de clôturer votre paie, avez-vous vérifié...</h3>
              <div className="space-y-3">
                <Link href="#" className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/30">
                  <p className="text-sm">
                    Les collaborateurs à ajouter, supprimer ou qui terminent leur période d'essai
                  </p>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </Link>
                <Link href="#" className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/30">
                  <p className="text-sm">
                    Le mode de notification de la disponibilité des bulletins aux collaborateurs
                  </p>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </Link>
                <Link href="#" className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/30">
                  <p className="text-sm">Les collaborateurs prévus dans le SEPA et la date de versement dans le SEPA</p>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </Link>
                <Link href="#" className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/30">
                  <p className="text-sm">Les bulletins de paie</p>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </Link>
                <Link href="#" className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/30">
                  <p className="text-sm">La masse salariale (comparée à celle du mois précédent)</p>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </Link>
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t pt-6">
              <Button variant="outline">Paramétrer votre clôture</Button>
              <Button className="bg-mint-600 text-white hover:bg-mint-600/90">
                <CheckCircle className="mr-2 h-5 w-5" />
                Clôturer votre paie
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-mint-500 to-forest-600 text-white">
        <CardContent className="flex items-center justify-between p-6">
          <div>
            <h3 className="mb-2 text-xl font-bold">Mission accomplie Romain, votre paie a bien été clôturée !</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <p>La paie a été clôturée le 27 décembre 2024 à 10:23</p>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <p>Les bulletins de paie, la DSN et les documents comptables ont été générés</p>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <p>Votre compte est passé en janvier 2025</p>
              </div>
            </div>
          </div>
          <div className="text-6xl">🎉</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Automatisez le virement des salaires en quelques clics</CardTitle>
          <CardDescription>
            Grâce à nos intégrations bancaires, automatisez le paiement de vos salaires chaque mois en toute sécurité.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="rounded-lg border p-3">
              <CreditCard className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <p className="font-medium">Qonto</p>
              <p className="text-sm text-muted-foreground">Connectez votre compte bancaire</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Connecter</Button>
              <Button variant="ghost">Ne plus afficher</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
