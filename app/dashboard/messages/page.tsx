"use client"

import { cn } from "@/lib/utils"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Send, Paperclip, MoreVertical, Phone, Video } from "lucide-react"

const conversations = [
  {
    id: 1,
    name: "Sylvie Lessage",
    role: "Responsable RH",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: "Votre demande de congé a été approuvée",
    time: "Il y a 2h",
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: "Lucas Fontaine",
    role: "Analyste Financier",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: "Merci pour l'information",
    time: "Hier",
    unread: 0,
    online: false,
  },
  {
    id: 3,
    name: "Émilie Lambert",
    role: "Cheffe de Projet",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: "Je suis disponible pour discuter",
    time: "Il y a 3 jours",
    unread: 1,
    online: true,
  },
]

const messages = [
  {
    id: 1,
    sender: "Sylvie Lessage",
    content: "Bonjour Emma, j'ai bien reçu votre demande de congé pour le mois prochain.",
    time: "10:23",
    isOwn: false,
  },
  {
    id: 2,
    sender: "Emma Durand",
    content: "Bonjour Sylvie, merci de votre retour rapide. Avez-vous eu le temps de l'examiner ?",
    time: "10:25",
    isOwn: true,
  },
  {
    id: 3,
    sender: "Sylvie Lessage",
    content: "Oui, tout est en ordre. Votre demande de congé du 15 au 22 janvier a été approuvée.",
    time: "14:15",
    isOwn: false,
  },
  {
    id: 4,
    sender: "Emma Durand",
    content: "Parfait, merci beaucoup !",
    time: "14:16",
    isOwn: true,
  },
]

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0])
  const [messageInput, setMessageInput] = useState("")

  return (
    <div className="flex h-[calc(100vh-5rem)] gap-4">
      {/* Conversations List */}
      <Card className="w-80 flex-shrink-0">
        <CardHeader>
          <CardTitle className="text-lg">Messagerie</CardTitle>
          <div className="relative mt-3">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Rechercher une conversation..." className="pl-9" />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="space-y-1">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConversation(conv)}
                className={cn(
                  "w-full px-4 py-3 text-left transition-colors hover:bg-muted/50",
                  selectedConversation.id === conv.id && "bg-mint-50 border-l-4 border-primary",
                )}
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={conv.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {conv.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    {conv.online && (
                      <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card bg-green-500" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-sm">{conv.name}</p>
                        <p className="text-xs text-muted-foreground">{conv.role}</p>
                      </div>
                      {conv.unread > 0 && (
                        <Badge className="h-5 min-w-5 bg-primary px-1.5 text-xs">{conv.unread}</Badge>
                      )}
                    </div>
                    <p className="truncate text-xs text-muted-foreground">{conv.lastMessage}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{conv.time}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Chat Area */}
      <Card className="flex flex-1 flex-col">
        {/* Chat Header */}
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={selectedConversation.avatar || "/placeholder.svg"} />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {selectedConversation.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold">{selectedConversation.name}</h3>
                <p className="text-xs text-muted-foreground">{selectedConversation.role}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon">
                <Phone className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Video className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Messages */}
        <CardContent className="flex-1 overflow-y-auto p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={cn("flex gap-3", message.isOwn && "flex-row-reverse")}>
                {!message.isOwn && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={selectedConversation.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-primary text-xs text-primary-foreground">
                      {selectedConversation.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                )}
                <div className={cn("flex flex-col gap-1", message.isOwn && "items-end")}>
                  <div
                    className={cn(
                      "rounded-2xl px-4 py-2 max-w-md",
                      message.isOwn ? "bg-primary text-primary-foreground" : "bg-muted",
                    )}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{message.time}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>

        {/* Message Input */}
        <div className="border-t p-4">
          <div className="flex items-end gap-2">
            <Button variant="ghost" size="icon" className="shrink-0">
              <Paperclip className="h-4 w-4" />
            </Button>
            <div className="flex-1">
              <Input
                placeholder="Écrivez votre message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                className="min-h-[44px]"
                onKeyPress={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    // Handle send message
                    setMessageInput("")
                  }
                }}
              />
            </div>
            <Button size="icon" className="shrink-0">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
