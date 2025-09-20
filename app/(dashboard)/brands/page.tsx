"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, Plus, MoreHorizontal, Edit, Trash2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function BrandsPage() {
  const [brands] = useState([
    {
      id: "grub",
      name: "Grub",
      description: "Plataforma de delivery de comida",
      logo: "/placeholder.svg?height=64&width=64",
      postsCount: 24,
      status: "active",
      createdAt: "2024-01-15",
    },
    {
      id: "tech-community",
      name: "Tech Community",
      description: "Comunidad de desarrolladores y tecnología",
      logo: "/placeholder.svg?height=64&width=64",
      postsCount: 18,
      status: "active",
      createdAt: "2024-02-01",
    },
    {
      id: "marca-personal",
      name: "Marca Personal",
      description: "Contenido profesional y personal branding",
      logo: "/placeholder.svg?height=64&width=64",
      postsCount: 12,
      status: "active",
      createdAt: "2024-02-15",
    },
  ])

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-h1 font-semibold text-brand-fg mb-2">Marcas</h1>
          <p className="text-brand-fg-2">Gestiona las marcas para las que creas contenido</p>
        </div>
        <Link href="/brands/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Nueva Marca
          </Button>
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {brands.map((brand) => (
          <Card key={brand.id} className="hover:bg-brand-bg transition-colors">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Image
                    src={brand.logo || "/placeholder.svg"}
                    alt={brand.name}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-lg border border-brand-border"
                  />
                  <div>
                    <CardTitle className="text-lg">{brand.name}</CardTitle>
                    <Badge variant="secondary" className="text-xs">
                      {brand.status === "active" ? "Activa" : "Inactiva"}
                    </Badge>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">{brand.description}</CardDescription>
              <div className="flex items-center justify-between text-sm text-brand-fg-2">
                <span>{brand.postsCount} posts creados</span>
                <span>Creada {new Date(brand.createdAt).toLocaleDateString("es-ES")}</span>
              </div>
              <div className="flex space-x-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  <Edit className="w-3 h-3 mr-1" />
                  Editar
                </Button>
                <Button variant="outline" size="sm">
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Add New Brand Card */}
        <Link href="/brands/new">
          <Card className="border-dashed border-2 hover:bg-brand-bg transition-colors cursor-pointer">
            <CardContent className="flex flex-col items-center justify-center h-full py-12">
              <Building2 className="w-12 h-12 text-brand-fg-2 mb-4" />
              <h3 className="font-medium text-brand-fg mb-2">Crear Nueva Marca</h3>
              <p className="text-sm text-brand-fg-2 text-center">Agrega una nueva marca para organizar tu contenido</p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  )
}
