"use client"

import { User, Lock, Bell, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function ParametresPage() {
  return (
    <div className="min-h-screen bg-[#FAFCFB] p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="mb-2 text-2xl font-bold text-[#1E3A2A] md:text-3xl">Paramètres</h1>
          <p className="text-sm text-[#5A7D6F] md:text-base">Gérez vos préférences et paramètres de compte</p>
        </div>

        {/* Account settings */}
        <Card className="mb-6 border-[#E0EDE5]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg text-[#1E3A2A]">
              <User className="h-5 w-5" />
              Informations du compte
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">Prénom</Label>
                <Input id="firstName" defaultValue="Catherine" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Nom</Label>
                <Input id="lastName" defaultValue="Dupont" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="catherine.dupont@acmestudio.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Téléphone</Label>
              <Input id="phone" type="tel" defaultValue="+33 6 12 34 56 78" />
            </div>
            <Button className="bg-[#2D5F3F] hover:bg-[#234A32] text-white">Enregistrer les modifications</Button>
          </CardContent>
        </Card>

        {/* Security */}
        <Card className="mb-6 border-[#E0EDE5]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg text-[#1E3A2A]">
              <Lock className="h-5 w-5" />
              Sécurité
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Mot de passe actuel</Label>
              <Input id="currentPassword" type="password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword">Nouveau mot de passe</Label>
              <Input id="newPassword" type="password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmer le mot de passe</Label>
              <Input id="confirmPassword" type="password" />
            </div>
            <Button className="bg-[#2D5F3F] hover:bg-[#234A32] text-white">Changer le mot de passe</Button>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="mb-6 border-[#E0EDE5]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg text-[#1E3A2A]">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Notifications par email</Label>
                <p className="text-sm text-[#5A7D6F]">Recevoir des notifications par email</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Alertes de paie</Label>
                <p className="text-sm text-[#5A7D6F]">Être notifié lors de la disponibilité des bulletins</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Rappels de congés</Label>
                <p className="text-sm text-[#5A7D6F]">Recevoir des rappels pour les demandes de congés</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Messages</Label>
                <p className="text-sm text-[#5A7D6F]">Être notifié des nouveaux messages</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card className="border-[#E0EDE5]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg text-[#1E3A2A]">
              <Globe className="h-5 w-5" />
              Préférences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="language">Langue</Label>
              <Input id="language" defaultValue="Français" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="timezone">Fuseau horaire</Label>
              <Input id="timezone" defaultValue="Europe/Paris (GMT+1)" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
