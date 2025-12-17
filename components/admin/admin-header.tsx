"use client"

import { Bell, Settings, User, Menu, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { useTheme } from "next-themes"

export function AdminHeader() {
  const [notificationCount] = useState(5)
  const { theme, setTheme } = useTheme()

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700 z-50 transition-colors">
      <div className="flex items-center justify-between h-full px-4 md:px-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-gray-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-lime-400 hover:bg-gray-100 dark:hover:bg-slate-800"
          >
            <Menu className="h-5 w-5" />
          </Button>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-teal-600 dark:bg-lime-400 flex items-center justify-center">
              <span className="text-white dark:text-slate-900 font-bold text-sm">P</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-teal-600 dark:text-lime-400 text-lg font-bold">PayFit Admin</h1>
              <p className="text-gray-500 dark:text-slate-400 text-xs">Espace Administrateur</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="text-gray-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-lime-400 hover:bg-gray-100 dark:hover:bg-slate-800"
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="relative text-gray-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-lime-400 hover:bg-gray-100 dark:hover:bg-slate-800"
          >
            <Bell className="h-5 w-5" />
            {notificationCount > 0 && (
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-600 text-white text-xs">
                {notificationCount}
              </Badge>
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="text-gray-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-lime-400 hover:bg-gray-100 dark:hover:bg-slate-800"
          >
            <Settings className="h-5 w-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="text-gray-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-lime-400 hover:bg-gray-100 dark:hover:bg-slate-800"
          >
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
