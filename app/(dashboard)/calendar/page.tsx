"use client"

import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarDays, Clock, Instagram, Facebook, Twitter, Linkedin, Plus, Filter, Download } from "lucide-react"

// Mock data for scheduled posts
const scheduledPosts = [
  {
    id: 1,
    title: "Lanzamiento de producto Q1",
    platform: "instagram",
    date: new Date(2024, 2, 15),
    time: "10:00",
    status: "programado",
    content: "¡Estamos emocionados de presentar nuestro nuevo producto! 🚀",
  },
  {
    id: 2,
    title: "Tips de marketing digital",
    platform: "linkedin",
    date: new Date(2024, 2, 15),
    time: "14:30",
    status: "programado",
    content: "5 estrategias efectivas para aumentar tu engagement...",
  },
  {
    id: 3,
    title: "Behind the scenes",
    platform: "facebook",
    date: new Date(2024, 2, 16),
    time: "09:15",
    status: "borrador",
    content: "Un vistazo detrás de cámaras de nuestro equipo trabajando...",
  },
]

const platformIcons = {
  instagram: Instagram,
  facebook: Facebook,
  twitter: Twitter,
  linkedin: Linkedin,
}

const platformColors = {
  instagram: "bg-gradient-to-r from-purple-500 to-pink-500",
  facebook: "bg-blue-600",
  twitter: "bg-sky-500",
  linkedin: "bg-blue-700",
}

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [view, setView] = useState<"month" | "week" | "day">("month")

  const getPostsForDate = (date: Date) => {
    return scheduledPosts.filter((post) => post.date.toDateString() === date.toDateString())
  }

  const selectedDatePosts = selectedDate ? getPostsForDate(selectedDate) : []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Calendario</h1>
          <p className="text-gray-600 mt-1">Gestiona y visualiza tus publicaciones programadas</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filtrar
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Nueva publicación
          </Button>
        </div>
      </div>

      {/* View Tabs */}
      <Tabs value={view} onValueChange={(v) => setView(v as any)} className="w-full">
        <TabsList>
          <TabsTrigger value="month">Mes</TabsTrigger>
          <TabsTrigger value="week">Semana</TabsTrigger>
          <TabsTrigger value="day">Día</TabsTrigger>
        </TabsList>

        <TabsContent value="month" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Calendar */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarDays className="h-5 w-5" />
                  Calendario de publicaciones
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                  modifiers={{
                    hasPost: scheduledPosts.map((post) => post.date),
                  }}
                  modifiersStyles={{
                    hasPost: {
                      backgroundColor: "var(--primary)",
                      color: "white",
                      fontWeight: "bold",
                    },
                  }}
                />
              </CardContent>
            </Card>

            {/* Selected Date Posts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  {selectedDate
                    ? selectedDate.toLocaleDateString("es-ES", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "Selecciona una fecha"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedDatePosts.length > 0 ? (
                  selectedDatePosts.map((post) => {
                    const PlatformIcon = platformIcons[post.platform as keyof typeof platformIcons]
                    return (
                      <div key={post.id} className="p-3 border rounded-lg space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div
                              className={`p-1 rounded ${platformColors[post.platform as keyof typeof platformColors]}`}
                            >
                              <PlatformIcon className="h-3 w-3 text-white" />
                            </div>
                            <span className="text-sm font-medium">{post.time}</span>
                          </div>
                          <Badge variant={post.status === "programado" ? "default" : "secondary"}>{post.status}</Badge>
                        </div>
                        <h4 className="font-medium text-sm">{post.title}</h4>
                        <p className="text-xs text-gray-600 line-clamp-2">{post.content}</p>
                      </div>
                    )
                  })
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <CalendarDays className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>No hay publicaciones programadas para esta fecha</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="week" className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="text-center py-12 text-gray-500">
                <CalendarDays className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium mb-2">Vista semanal</h3>
                <p>La vista semanal estará disponible próximamente</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="day" className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="text-center py-12 text-gray-500">
                <Clock className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium mb-2">Vista diaria</h3>
                <p>La vista diaria estará disponible próximamente</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Publicaciones hoy</p>
                <p className="text-2xl font-bold">3</p>
              </div>
              <CalendarDays className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Esta semana</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <Clock className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Borradores</p>
                <p className="text-2xl font-bold">5</p>
              </div>
              <div className="h-8 w-8 rounded-full bg-yellow-100 flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-yellow-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Programadas</p>
                <p className="text-2xl font-bold">18</p>
              </div>
              <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
