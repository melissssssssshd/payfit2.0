"use client"

import { useState } from "react"
import { Bell, X, Check, Clock, AlertCircle, UserCheck, FileText, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Notification {
  id: string
  type: "info" | "warning" | "success" | "error"
  title: string
  message: string
  time: string
  read: boolean
  icon: "check" | "clock" | "alert" | "user" | "file" | "calendar"
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "warning",
    title: "Demande en attente",
    message: "Emma Lambert a demandé un congé payé du 15 au 20 juillet",
    time: "Il y a 2h",
    read: false,
    icon: "clock",
  },
  {
    id: "2",
    type: "success",
    title: "Note de frais approuvée",
    message: "Votre note de frais de 156€ a été approuvée",
    time: "Il y a 5h",
    read: false,
    icon: "check",
  },
  {
    id: "3",
    type: "info",
    title: "Bulletin de paie disponible",
    message: "Votre bulletin de février 2024 est disponible",
    time: "Il y a 1j",
    read: true,
    icon: "file",
  },
  {
    id: "4",
    type: "warning",
    title: "Entretien annuel",
    message: "N'oubliez pas votre entretien avec Thomas demain à 14h",
    time: "Il y a 1j",
    read: true,
    icon: "calendar",
  },
]

const iconMap = {
  check: Check,
  clock: Clock,
  alert: AlertCircle,
  user: UserCheck,
  file: FileText,
  calendar: Calendar,
}

export function NotificationsPanel() {
  const [isOpen, setIsOpen] = useState(false)
  const [notifications, setNotifications] = useState(mockNotifications)

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  return (
    <div className="relative">
      <Button variant="ghost" size="icon" className="relative" onClick={() => setIsOpen(!isOpen)}>
        <Bell className="h-5 w-5 text-[#5A7D6F]" />
        {unreadCount > 0 && (
          <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full bg-[#C73E1D] p-0 text-xs">
            {unreadCount}
          </Badge>
        )}
      </Button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-12 z-50 w-96 rounded-lg border border-[#E0EDE5] bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E0EDE5] p-4">
              <div>
                <h3 className="text-lg font-semibold text-[#1E3A2A]">Notifications</h3>
                <p className="text-sm text-[#5A7D6F]">{unreadCount} non lues</p>
              </div>
              {unreadCount > 0 && (
                <Button variant="ghost" size="sm" onClick={markAllAsRead} className="text-[#2D5F3F]">
                  Tout marquer comme lu
                </Button>
              )}
            </div>

            <div className="max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-8 text-center">
                  <Bell className="mb-3 h-12 w-12 text-[#E0EDE5]" />
                  <p className="text-sm font-medium text-[#5A7D6F]">Aucune notification</p>
                </div>
              ) : (
                <div className="divide-y divide-[#E0EDE5]">
                  {notifications.map((notification) => {
                    const Icon = iconMap[notification.icon]
                    return (
                      <div
                        key={notification.id}
                        className={cn(
                          "group relative p-4 transition-colors hover:bg-[#F8FBF9]",
                          !notification.read && "bg-[#F8FBF9]",
                        )}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={cn(
                              "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full",
                              notification.type === "success" && "bg-[#4A7C59]/10 text-[#4A7C59]",
                              notification.type === "warning" && "bg-[#E9B44C]/10 text-[#E9B44C]",
                              notification.type === "error" && "bg-[#C73E1D]/10 text-[#C73E1D]",
                              notification.type === "info" && "bg-[#60A5FA]/10 text-[#60A5FA]",
                            )}
                          >
                            <Icon className="h-5 w-5" />
                          </div>

                          <div className="flex-1">
                            <div className="mb-1 flex items-start justify-between">
                              <h4 className="text-sm font-medium text-[#1E3A2A]">{notification.title}</h4>
                              {!notification.read && (
                                <div className="ml-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#2D5F3F]" />
                              )}
                            </div>
                            <p className="mb-2 text-sm text-[#5A7D6F]">{notification.message}</p>
                            <p className="text-xs text-[#8AA397]">{notification.time}</p>
                          </div>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 opacity-0 group-hover:opacity-100"
                            onClick={(e) => {
                              e.stopPropagation()
                              deleteNotification(notification.id)
                            }}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            <div className="border-t border-[#E0EDE5] p-3 text-center">
              <Button variant="ghost" size="sm" className="w-full text-[#2D5F3F]">
                Voir toutes les notifications
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
