"use client"

import { Send, Search, MoreVertical } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

const conversations = [
  {
    id: 1,
    name: "Emma Dupont",
    role: "RH",
    lastMessage: "Bonjour Catherine, votre demande de congé a été approuvée",
    time: "10:30",
    unread: 2,
    online: true,
    initials: "ED",
  },
  {
    id: 2,
    name: "Lucas Fontaine",
    role: "Finance",
    lastMessage: "Merci pour les documents",
    time: "Hier",
    unread: 0,
    online: false,
    initials: "LF",
  },
  {
    id: 3,
    name: "Romain Garnier",
    role: "Logistique",
    lastMessage: "À demain pour la réunion",
    time: "Lun",
    unread: 0,
    online: true,
    initials: "RG",
  },
]

const messages = [
  {
    id: 1,
    sender: "Emma Dupont",
    content: "Bonjour Catherine, j'ai bien reçu votre demande de congé",
    time: "10:25",
    isMe: false,
  },
  {
    id: 2,
    sender: "Moi",
    content: "Merci Emma, pouvez-vous me confirmer les dates ?",
    time: "10:27",
    isMe: true,
  },
  {
    id: 3,
    sender: "Emma Dupont",
    content: "Bien sûr ! Votre demande pour le 15-20 juillet a été approuvée. Bonnes vacances !",
    time: "10:30",
    isMe: false,
  },
]

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0])

  return (
    <div className="h-[calc(100vh-4rem)] bg-[#FAFCFB] p-4 md:p-6 lg:p-8">
      <div className="mx-auto flex h-full max-w-7xl gap-4 overflow-hidden">
        {/* Conversations list */}
        <Card className="w-full border-[#E0EDE5] md:w-80 lg:w-96">
          <CardContent className="flex h-full flex-col p-4">
            <div className="mb-4">
              <h2 className="mb-3 text-xl font-bold text-[#1E3A2A]">Messagerie</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A7D6F]" />
                <Input
                  type="text"
                  placeholder="Rechercher..."
                  className="w-full rounded-lg border-[#E0EDE5] bg-white pl-9 text-sm"
                />
              </div>
            </div>

            <div className="flex-1 space-y-2 overflow-y-auto">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv)}
                  className={`w-full rounded-lg p-3 text-left transition-colors hover:bg-[#F0F9EC] ${
                    selectedConversation.id === conv.id ? "bg-[#F0F9EC]" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-[#7ED957] text-sm font-semibold text-white">
                          {conv.initials}
                        </AvatarFallback>
                      </Avatar>
                      {conv.online && (
                        <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate font-semibold text-[#1E3A2A]">{conv.name}</p>
                        <span className="flex-shrink-0 text-xs text-[#5A7D6F]">{conv.time}</span>
                      </div>
                      <p className="text-xs text-[#5A7D6F]">{conv.role}</p>
                      <p className="truncate text-sm text-[#5A7D6F]">{conv.lastMessage}</p>
                    </div>
                    {conv.unread > 0 && (
                      <Badge className="h-5 min-w-[20px] bg-[#7ED957] px-1.5 text-xs text-[#1E3A2A]">
                        {conv.unread}
                      </Badge>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Messages */}
        <Card className="hidden flex-1 border-[#E0EDE5] md:flex md:flex-col">
          <CardContent className="flex h-full flex-col p-0">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E0EDE5] p-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-[#7ED957] text-sm font-semibold text-white">
                      {selectedConversation.initials}
                    </AvatarFallback>
                  </Avatar>
                  {selectedConversation.online && (
                    <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-[#1E3A2A]">{selectedConversation.name}</p>
                  <p className="text-sm text-[#5A7D6F]">{selectedConversation.role}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-5 w-5" />
              </Button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.isMe ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[70%] rounded-lg p-3 ${
                      message.isMe ? "bg-[#2D5F3F] text-white" : "bg-[#F0F9EC] text-[#1E3A2A]"
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <p className={`mt-1 text-xs ${message.isMe ? "text-white/70" : "text-[#5A7D6F]"}`}>
                      {message.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="border-t border-[#E0EDE5] p-4">
              <div className="flex gap-2">
                <Textarea
                  placeholder="Écrivez votre message..."
                  className="min-h-[60px] resize-none border-[#E0EDE5]"
                />
                <Button className="bg-[#2D5F3F] hover:bg-[#234A32] text-white">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
