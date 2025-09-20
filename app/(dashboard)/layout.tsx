"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarItem,
  MobileSidebar,
} from "@/components/ui/sidebar"
import {
  Home,
  Calendar,
  BarChart3,
  Settings,
  PlusCircle,
  Megaphone,
  Flag as Flask,
  Building2,
  Bell,
  User,
  ChevronLeft,
  ChevronRight,
  Zap,
  Clock,
} from "lucide-react"

const navigation = [
  { name: "Panel Principal", href: "/dashboard", icon: Home },
  { name: "Marcas", href: "/brands", icon: Building2 },
  { name: "Calendario", href: "/calendar", icon: Calendar },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Anuncios", href: "/ads", icon: Megaphone },
  { name: "Labs", href: "/labs", icon: Flask },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [user] = useState({
    name: "Usuario Demo",
    email: "demo@bloosa.com",
    avatar: "/placeholder.svg?height=32&width=32",
  })

  const SidebarComponent = () => (
    <Sidebar className={`transition-all duration-300 ${sidebarCollapsed ? "w-16" : "w-64"}`}>
      <SidebarHeader className={`${sidebarCollapsed ? "px-2" : "px-4"}`}>
        <div className="flex items-center justify-between">
          <Link href="/dashboard" className={`flex items-center space-x-2 ${sidebarCollapsed ? "justify-center" : ""}`}>
            <Image src="/images/bloosa-logo.png" alt="Bloosa" width={24} height={24} className="w-6 h-6" />
            {!sidebarCollapsed && <span className="font-semibold text-brand-fg">Bloosa</span>}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden md:flex w-6 h-6"
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </Button>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <div className="space-y-1">
          {navigation.map((item) => (
            <Link key={item.name} href={item.href}>
              <SidebarItem
                icon={<item.icon className="w-4 h-4" />}
                active={pathname === item.href || pathname.startsWith(item.href + "/")}
                className={sidebarCollapsed ? "justify-center px-2" : ""}
                title={sidebarCollapsed ? item.name : undefined}
              >
                {!sidebarCollapsed && item.name}
              </SidebarItem>
            </Link>
          ))}
        </div>
      </SidebarContent>

      <SidebarFooter className={`${sidebarCollapsed ? "px-2" : "px-4"}`}>
        {!sidebarCollapsed && (
          <div className="flex items-center space-x-3 mb-4">
            <Image
              src={user.avatar || "/placeholder.svg"}
              alt={user.name}
              width={32}
              height={32}
              className="w-8 h-8 rounded-full"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-brand-fg truncate">{user.name}</p>
              <p className="text-xs text-brand-fg-2 truncate">{user.email}</p>
            </div>
          </div>
        )}
        <Link href="/settings">
          <SidebarItem
            icon={<Settings className="w-4 h-4" />}
            className={sidebarCollapsed ? "justify-center px-2" : ""}
            title={sidebarCollapsed ? "Configuración" : undefined}
          >
            {!sidebarCollapsed && "Configuración"}
          </SidebarItem>
        </Link>
      </SidebarFooter>
    </Sidebar>
  )

  return (
    <div className="flex h-screen bg-brand-bg">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex">
        <SidebarComponent />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-brand-border bg-brand-bg-2 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <MobileSidebar>
              <SidebarComponent />
            </MobileSidebar>
            <h1 className="text-lg font-semibold text-brand-fg">
              {navigation.find((item) => pathname === item.href || pathname.startsWith(item.href + "/"))?.name ||
                "Panel Principal"}
            </h1>
          </div>

          <div className="flex items-center space-x-2">
            <Link href="/posts/new">
              <Button size="sm" className="hidden sm:flex items-center space-x-2">
                <PlusCircle className="w-4 h-4" />
                <span>Crear Post</span>
              </Button>
            </Link>
            <Link href="/calendar">
              <Button variant="outline" size="sm" className="hidden sm:flex items-center space-x-2 bg-transparent">
                <Clock className="w-4 h-4" />
                <span>Programar</span>
              </Button>
            </Link>
            <Link href="/settings/ai">
              <Button variant="outline" size="sm" className="hidden sm:flex items-center space-x-2 bg-transparent">
                <Zap className="w-4 h-4" />
                <span>APIs</span>
              </Button>
            </Link>

            <div className="flex items-center space-x-2 ml-4 border-l border-brand-border pl-4">
              <Button variant="ghost" size="icon">
                <Bell className="w-4 h-4" />
              </Button>
              <Link href="/dashboard/profile">
                <Button variant="ghost" size="icon">
                  <User className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  )
}
