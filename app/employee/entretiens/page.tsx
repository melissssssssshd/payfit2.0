"use client"

import { Calendar, Clock, User, Plus, MessageSquare, Target } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const meetings = [
  {
    id: 1,
    title: "Emma / Catherine - 1:1",
    date: "15/03/2022",
    time: "14:00 - 15:00",
    status: "scheduled",
    manager: "Emma D.",
    initials: "ED",
    type: "1:1",
  },
  {
    id: 2,
    title: "Entretien annuel S1 2022",
    date: "10/03/2022",
    time: "10:00 - 11:30",
    status: "completed",
    manager: "Emma D.",
    initials: "ED",
    type: "annual",
  },
]

const campaigns = [
  {
    id: 1,
    title: "S1 2022 - entretien annuel",
    date: "10/03/2022",
    status: "completed",
    description: "Entretien annuel de performance",
  },
]

export default function EntretiensPage() {
  return (
    <div className="min-h-screen bg-[#FAFCFB] p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="mb-2 text-2xl font-bold text-[#1E3A2A] md:text-3xl">1:1 et entretiens</h1>
            <p className="text-sm text-[#5A7D6F] md:text-base">Gérez vos entretiens et réunions 1:1</p>
          </div>
          <Button className="bg-[#7ED957] hover:bg-[#6BC847] text-[#1E3A2A]">
            <Plus className="mr-2 h-4 w-4" />
            Planifier un 1:1
          </Button>
        </div>

        {/* Upcoming meetings */}
        <section className="mb-8">
          <h2 className="mb-4 text-xl font-semibold text-[#1E3A2A]">À remplir</h2>
          <div className="space-y-4">
            {meetings
              .filter((m) => m.status === "scheduled")
              .map((meeting) => (
                <Card key={meeting.id} className="border-[#E0EDE5] hover:shadow-md transition-shadow">
                  <CardContent className="p-4 md:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12 flex-shrink-0">
                          <AvatarFallback className="bg-[#7ED957] text-white font-semibold">
                            {meeting.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-[#1E3A2A]">{meeting.title}</h3>
                          <div className="mt-2 flex flex-wrap gap-4 text-sm text-[#5A7D6F]">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>{meeting.date}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>{meeting.time}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              <span>{meeting.manager}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                        <Badge className="bg-blue-100 text-blue-700">
                          {meeting.type === "1:1" ? "Réunion 1:1" : "Entretien annuel"}
                        </Badge>
                        <Button className="bg-[#2D5F3F] hover:bg-[#234A32] text-white">
                          <MessageSquare className="mr-2 h-4 w-4" />
                          Remplir
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </section>

        {/* Past meetings */}
        <section className="mb-8">
          <h2 className="mb-4 text-xl font-semibold text-[#1E3A2A]">Réunions 1:1</h2>
          <div className="space-y-4">
            {meetings
              .filter((m) => m.status === "completed")
              .map((meeting) => (
                <Card key={meeting.id} className="border-[#E0EDE5]">
                  <CardContent className="p-4 md:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12 flex-shrink-0">
                          <AvatarFallback className="bg-[#2D5F3F] text-white font-semibold">
                            {meeting.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-[#1E3A2A]">{meeting.title}</h3>
                          <div className="mt-2 flex flex-wrap gap-4 text-sm text-[#5A7D6F]">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>{meeting.date}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>{meeting.time}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-[#7ED957] text-[#1E3A2A]">Complété</Badge>
                        <Button variant="outline" className="border-[#2D5F3F] text-[#2D5F3F] bg-transparent">
                          Voir
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </section>

        {/* Campaigns */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-[#1E3A2A]">Campagnes d'entretiens</h2>
          <div className="space-y-4">
            {campaigns.map((campaign) => (
              <Card key={campaign.id} className="border-[#E0EDE5]">
                <CardContent className="p-4 md:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#F0F9EC]">
                        <Target className="h-6 w-6 text-[#2D5F3F]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#1E3A2A]">{campaign.title}</h3>
                        <p className="text-sm text-[#5A7D6F]">{campaign.description}</p>
                        <div className="mt-2 flex items-center gap-1 text-sm text-[#5A7D6F]">
                          <Calendar className="h-4 w-4" />
                          <span>{campaign.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-[#7ED957] text-[#1E3A2A]">Complété</Badge>
                      <Button variant="outline" className="border-[#2D5F3F] text-[#2D5F3F] bg-transparent">
                        Voir les résultats
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
