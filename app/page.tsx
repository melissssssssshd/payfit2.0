import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2, Clock, TrendingUp, Star } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 px-4 py-3 text-center text-sm text-white">
        <span className="font-medium">Offre jusqu'au 31 décembre</span>
        {" • "}
        <Link href="/onboarding" className="underline hover:no-underline">
          Moins de 10 salariés ? Votre 1er mois offert sans engagement
        </Link>
      </div>

      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600">
              <span className="text-lg font-bold text-white">P</span>
            </div>
            <span className="text-xl font-semibold text-gray-900">PayFit</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link href="#fonctionnalites" className="text-sm font-medium text-gray-700 hover:text-emerald-600">
              Fonctionnalités
            </Link>
            <Link href="#tarifs" className="text-sm font-medium text-gray-700 hover:text-emerald-600">
              Tarifs
            </Link>
            <Link href="#clients" className="text-sm font-medium text-gray-700 hover:text-emerald-600">
              Clients
            </Link>
            <Link href="#ressources" className="text-sm font-medium text-gray-700 hover:text-emerald-600">
              Ressources
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-gray-700">
                Connexion
              </Button>
            </Link>
            <Link href="/onboarding">
              <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                Essayer maintenant
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-bold leading-tight text-gray-900 lg:text-6xl">
            Fini les tracas de la paie. L'automatiser, c'est gagner en tranquillité.
          </h1>
          <p className="mb-4 text-xl text-gray-600 lg:text-2xl">PayFit, c'est simple, fiable, rapide et automatisé.</p>
          <p className="mb-8 text-xl font-medium text-gray-900">Et surtout, vous gardez le contrôle.</p>

          {/* Rating */}
          <div className="mb-8 flex items-center justify-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="font-semibold text-gray-900">4.3/5</span>
            <span className="text-gray-600">parmi +20 000 entreprises</span>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/onboarding">
              <Button size="lg" className="bg-emerald-600 px-8 hover:bg-emerald-700">
                Essayez maintenant
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="lg" variant="outline" className="px-8 bg-transparent">
                Demandez une démo
              </Button>
            </Link>
          </div>
        </div>

        {/* Company Logos */}
        <div className="mt-16">
          <p className="mb-8 text-center text-sm font-medium text-gray-600">
            +20 000 entreprises comme la vôtre nous font confiance
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60 grayscale">
            {["Kaibee", "Vitaline", "Gymlib", "Pilot'in", "Liberkeys", "Heetch"].map((company) => (
              <div key={company} className="text-2xl font-bold text-gray-500">
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section className="bg-gradient-to-br from-emerald-50 to-teal-50 py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-lg lg:p-12">
            <div className="mb-4 inline-block rounded-full bg-emerald-100 px-4 py-1 text-sm font-medium text-emerald-700">
              Offre jusqu'au 31 décembre
            </div>
            <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
              Moins de 10 salariés? Votre 1er mois offert
            </h2>
            <p className="mb-6 text-lg text-gray-600">
              Gagnez du temps sur la paie et concentrez-vous sur votre activité.
            </p>
            <Link href="/onboarding">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
                En profiter dès maintenant
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="fonctionnalites" className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-5xl">
              Ce que vous allez gagner dans votre quotidien avec PayFit
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Notre mission ? Vous simplifier la paie pour vous concentrer sur ce qui compte vraiment : l'humain.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border bg-white p-8 shadow-sm">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100">
                <Clock className="h-7 w-7 text-purple-600" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-gray-900">Temps</h3>
              <p className="mb-4 text-gray-600">Automatisation des bulletins de paie et des déclarations sociales</p>
              <div className="text-3xl font-bold text-purple-600">90%</div>
              <p className="text-sm text-gray-600">de temps en moins passé sur la paie par mois</p>
            </div>

            <div className="rounded-2xl border bg-white p-8 shadow-sm">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100">
                <TrendingUp className="h-7 w-7 text-emerald-600" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-gray-900">Contrôle</h3>
              <p className="mb-4 text-gray-600">Accès à votre paie et à vos données en toute autonomie</p>
              <div className="text-3xl font-bold text-emerald-600">300€</div>
              <p className="text-sm text-gray-600">de frais de comptabilité économisés par mois</p>
            </div>

            <div className="rounded-2xl border bg-white p-8 shadow-sm">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-100">
                <CheckCircle2 className="h-7 w-7 text-yellow-600" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-gray-900">Fiabilité</h3>
              <p className="mb-4 text-gray-600">Mise à jour immédiate à chaque évolution légale et conventionnelle</p>
              <div className="text-3xl font-bold text-yellow-600">+600</div>
              <p className="text-sm text-gray-600">évolutions intégrées en moyenne par an</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Detail Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
              Paie, congés, entretiens annuels ? On s'occupe de tout !
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Un logiciel de paie, c'est bien. Mais pourquoi ne pas centraliser aussi vos processus administratifs et RH
              ?
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            <div className="flex flex-col justify-center">
              <h3 className="mb-4 text-2xl font-bold text-gray-900">Automatisation paie et déclarations sociales</h3>
              <p className="mb-6 text-lg text-gray-600">
                Absence, prime, note de frais : les variables de paie sont intégrées en temps réel sur le bulletin de
                paie.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-emerald-600" />
                  <span className="text-gray-700">Génération automatique des bulletins de paie</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-emerald-600" />
                  <span className="text-gray-700">Déclarations sociales automatisées</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-emerald-600" />
                  <span className="text-gray-700">Mise à jour légale en temps réel</span>
                </li>
              </ul>
            </div>
            <div className="flex items-center justify-center">
              <div className="w-full max-w-md rounded-2xl border-2 border-gray-200 bg-white p-8 shadow-xl">
                <img src="/payslip-interface.jpg" alt="Interface de bulletin de paie" className="w-full" />
              </div>
            </div>

            <div className="flex items-center justify-center lg:order-last">
              <div className="w-full max-w-md rounded-2xl border-2 border-gray-200 bg-white p-8 shadow-xl">
                <img src="/leave-calendar-interface.jpg" alt="Interface de gestion des congés" className="w-full" />
              </div>
            </div>
            <div className="flex flex-col justify-center lg:order-last">
              <h3 className="mb-4 text-2xl font-bold text-gray-900">Congés et absences</h3>
              <p className="mb-6 text-lg text-gray-600">
                Permettez à vos managers de valider en direct les demandes de congés. À peine acceptées, déjà impactées
                sur le bulletin de paie.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-emerald-600" />
                  <span className="text-gray-700">Validation des demandes en un clic</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-emerald-600" />
                  <span className="text-gray-700">Synchronisation automatique avec la paie</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-emerald-600" />
                  <span className="text-gray-700">Suivi des soldes de congés en temps réel</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
              Entrepreneurs, DRH, Gestionnaires de paie : voici ce qu'ils préfèrent chez PayFit
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                quote:
                  "L'outil permet un gain de temps considérable. La clôture des paies, les différents modules, le tableau de bord pour le rappel des tâches... tout est simple et fluide d'utilisation.",
                author: "Avalor",
                rating: 5,
              },
              {
                quote:
                  "Solution de paie extraordinaire, simple d'utilisation et très efficace : donc à la portée de toutes les PME ! Je recommande à 100%.",
                author: "Sopalor",
                rating: 5,
              },
              {
                quote:
                  "Idéal pour ma structure de 12 salariés, dépense comptable en moins et expérience logicielle complète. Partant de 0 en paie, j'ai acquis quelques savoirs importants grâce à PayFit.",
                author: "Mehdi",
                rating: 5,
              },
            ].map((testimonial, i) => (
              <div key={i} className="rounded-2xl border bg-white p-6 shadow-sm">
                <div className="mb-4 flex gap-1">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="mb-4 text-gray-700">{testimonial.quote}</p>
                <p className="font-semibold text-gray-900">{testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 lg:text-4xl">Questions fréquentes</h2>

          <div className="mx-auto max-w-3xl space-y-6">
            {[
              {
                q: "Ai-je besoin d'avoir des connaissances particulières dans le domaine de la paie ou des déclarations sociales pour utiliser PayFit ?",
                a: "Aucune compétence préalable en paie n'est requise ! C'est justement l'un des principaux avantages de PayFit: notre logiciel de paie est conçu pour être intuitif. En quelques clics, vous générez tous vos bulletins de paie.",
              },
              {
                q: "Combien coûte Payfit ?",
                a: "Nos tarifs s'adaptent à vos besoins spécifiques : gestion basique des fiches de paie, fonctionnalités avancées. Découvrez nos offres détaillées sur notre page Nos offres pour choisir la formule adaptée à votre entreprise.",
              },
              {
                q: "Bénéficierai-je d'un accompagnement dédié à mon entreprise ?",
                a: "Nos experts paie vous accompagnent sur tous les aspects techniques. Ils connaissent votre dossier et vous proposent des solutions personnalisées pour optimiser votre gestion paie et RH.",
              },
            ].map((faq, i) => (
              <div key={i} className="rounded-xl border bg-white p-6 shadow-sm">
                <h3 className="mb-3 font-semibold text-gray-900">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-12 text-center shadow-xl">
            <div className="mb-6">
              <div className="mb-2 flex items-center justify-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 fill-white text-white" />
                  ))}
                </div>
                <span className="font-semibold text-white">4.3/5</span>
              </div>
              <p className="text-white/90">parmi +20 000 entreprises</p>
            </div>

            <h2 className="mb-4 text-3xl font-bold text-white lg:text-4xl">
              Adoptez le logiciel de paie utilisé par plus de 20 000 TPE et PME
            </h2>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/demo">
                <Button size="lg" className="bg-white px-8 text-emerald-600 hover:bg-gray-100">
                  Demandez une démo
                </Button>
              </Link>
              <Link href="/onboarding">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white px-8 text-white hover:bg-white/10 bg-transparent"
                >
                  Essayez maintenant
                </Button>
              </Link>
            </div>

            <p className="mt-4 text-sm text-white/80">Aucun engagement requis</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50">
        <div className="container mx-auto px-4 py-12 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <Link href="/" className="mb-4 flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600">
                  <span className="text-lg font-bold text-white">P</span>
                </div>
                <span className="text-xl font-semibold text-gray-900">PayFit</span>
              </Link>
              <p className="mb-4 text-sm text-gray-600">
                PayFit SAS
                <br />
                79 Rue La Boétie
                <br />
                75009 Paris
              </p>
            </div>

            <div>
              <h4 className="mb-4 font-semibold text-gray-900">Produit</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link href="#" className="hover:text-emerald-600">
                    Fonctionnalités
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-emerald-600">
                    Tarifs
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-emerald-600">
                    Intégrations
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-emerald-600">
                    Sécurité
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-semibold text-gray-900">Entreprise</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link href="#" className="hover:text-emerald-600">
                    À propos
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-emerald-600">
                    Carrières
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-emerald-600">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-emerald-600">
                    Presse
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-semibold text-gray-900">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link href="#" className="hover:text-emerald-600">
                    Centre d'aide
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-emerald-600">
                    Connexion
                  </Link>
                </li>
                <li>
                  <Link href="/demo" className="hover:text-emerald-600">
                    Contactez-nous
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-sm text-gray-600 md:flex-row">
            <p>© 2025 PayFit. Tous droits réservés.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-emerald-600">
                CGU
              </Link>
              <Link href="#" className="hover:text-emerald-600">
                Mentions légales
              </Link>
              <Link href="#" className="hover:text-emerald-600">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
