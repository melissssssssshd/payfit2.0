"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Clock, Download, CalendarIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const timeEntries = [
  {
    day: "Lundi",
    date: "7 février",
    morning: { start: "09:00", end: "13:00" },
    afternoon: { start: "14:00", end: "17:00" },
    total: "07h 00m",
    status: "validated",
  },
  {
    day: "Mardi",
    date: "8 février",
    morning: { start: "08:00", end: "" },
    afternoon: { start: "", end: "" },
    total: "0h 00m",
    status: "draft",
  },
  {
    day: "Mercredi",
    date: "9 février",
    morning: { start: "", end: "" },
    afternoon: { start: "", end: "" },
    total: "0h 00m",
    status: "leave",
  },
  {
    day: "Jeudi",
    date: "10 février",
    morning: { start: "09:00", end: "13:00" },
    afternoon: { start: "14:00", end: "18:00" },
    total: "08h 00m",
    status: "pending",
  },
  {
    day: "Vendredi",
    date: "11 février",
    morning: { start: "09:00", end: "12:00" },
    afternoon: { start: "13:00", end: "17:00" },
    total: "07h 00m",
    status: "validated",
  },
]

export default function TempsTravailPage() {
  const [currentMonth, setCurrentMonth] = useState("Février 2022")

  return (
    <div className="min-h-screen bg-[#FAFCFB] p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="mb-2 text-2xl font-bold text-[#1E3A2A] md:text-3xl">Temps de travail</h1>
            <div className="flex items-center gap-2 text-[#5A7D6F]">
              <Clock className="h-5 w-5" />
              <span className="text-lg font-semibold text-[#2D5F3F]">12h 49m</span>
            </div>
          </div>
          <Button className="bg-[#2D5F3F] hover:bg-[#234A32] text-white">
            <Download className="mr-2 h-4 w-4" />
            Exporter
          </Button>
        </div>

        {/* Month selector */}
        <Card className="mb-6 border-[#E0EDE5]">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Button variant="ghost" size="icon" onClick={() => setCurrentMonth("Janvier 2022")}>
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5 text-[#5A7D6F]" />
                <CardTitle className="text-lg text-[#1E3A2A]">{currentMonth}</CardTitle>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setCurrentMonth("Mars 2022")}>
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </CardHeader>
        </Card>

        {/* Time entries */}
        <div className="space-y-4">
          {timeEntries.map((entry, index) => (
            <Card
              key={index}
              className={`border-[#E0EDE5] ${entry.status === "draft" ? "border-l-4 border-l-blue-500" : entry.status === "leave" ? "bg-[#F0F9EC]" : ""}`}
            >
              <CardContent className="p-4 md:p-6">
                <div className="grid gap-4 md:grid-cols-[200px_1fr_150px_120px] md:items-center">
                  {/* Day and date */}
                  <div>
                    <p className="font-semibold text-[#1E3A2A]">{entry.day}</p>
                    <p className="text-sm text-[#5A7D6F]">{entry.date}</p>
                  </div>

                  {/* Time inputs */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs text-[#5A7D6F]">Matin</label>
                      <div className="flex items-center gap-2">
                        <Input
                          type="time"
                          value={entry.morning.start}
                          placeholder="De 09:00"
                          disabled={entry.status === "leave" || entry.status === "validated"}
                          className="text-sm disabled:opacity-60"
                        />
                        <span className="text-[#5A7D6F]">À</span>
                        <Input
                          type="time"
                          value={entry.morning.end}
                          placeholder="13:00"
                          disabled={entry.status === "leave" || entry.status === "validated"}
                          className="text-sm disabled:opacity-60"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs text-[#5A7D6F]">Après-midi</label>
                      <div className="flex items-center gap-2">
                        <Input
                          type="time"
                          value={entry.afternoon.start}
                          placeholder="De 14:00"
                          disabled={entry.status === "leave" || entry.status === "validated"}
                          className="text-sm disabled:opacity-60"
                        />
                        <span className="text-[#5A7D6F]">À</span>
                        <Input
                          type="time"
                          value={entry.afternoon.end}
                          placeholder="17:00"
                          disabled={entry.status === "leave" || entry.status === "validated"}
                          className="text-sm disabled:opacity-60"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="text-center md:text-left">
                    <p className="text-xs text-[#5A7D6F] mb-1">Total</p>
                    <p className="text-lg font-semibold text-[#1E3A2A]">{entry.total}</p>
                  </div>

                  {/* Status */}
                  <div>
                    {entry.status === "validated" && (
                      <Badge className="bg-[#7ED957] text-[#1E3A2A] hover:bg-[#6BC847]">Validé</Badge>
                    )}
                    {entry.status === "pending" && (
                      <Badge variant="outline" className="border-orange-400 text-orange-600">
                        En attente
                      </Badge>
                    )}
                    {entry.status === "leave" && <Badge className="bg-[#2D5F3F] text-white">Congé payé</Badge>}
                    {entry.status === "draft" && (
                      <Badge variant="outline" className="border-[#7ED957] text-[#2D5F3F]">
                        Brouillon
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Summary */}
        <Card className="mt-6 border-[#E0EDE5] bg-[#F0F9EC]">
          <CardContent className="p-4 md:p-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-sm text-[#5A7D6F]">Heures travaillées</p>
                <p className="text-2xl font-bold text-[#2D5F3F]">32h 45m</p>
              </div>
              <div>
                <p className="text-sm text-[#5A7D6F]">Heures attendues</p>
                <p className="text-2xl font-bold text-[#1E3A2A]">35h 00m</p>
              </div>
              <div>
                <p className="text-sm text-[#5A7D6F]">Complété</p>
                <p className="text-2xl font-bold text-[#7ED957]">93%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
