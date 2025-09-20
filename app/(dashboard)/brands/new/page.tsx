"use client"

import type React from "react"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Upload, X } from "lucide-react"
import { useRouter } from "next/navigation"

const brandSchema = z.object({
  name: z.string().min(1, "El nombre es requerido"),
  description: z.string().min(1, "La descripción es requerida"),
  logo: z.any().optional(),
})

type BrandForm = z.infer<typeof brandSchema>

export default function NewBrandPage() {
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const { toast } = useToast()
  const router = useRouter()

  const form = useForm<BrandForm>({
    resolver: zodResolver(brandSchema),
  })

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setLogoPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
      form.setValue("logo", file)
    }
  }

  const removeLogo = () => {
    setLogoPreview(null)
    form.setValue("logo", undefined)
  }

  const onSubmit = async (data: BrandForm) => {
    try {
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Marca creada exitosamente",
        description: `La marca "${data.name}" ha sido creada correctamente.`,
      })

      router.push("/brands")
    } catch (error) {
      toast({
        title: "Error",
        description: "Hubo un problema al crear la marca.",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-h1 font-semibold text-brand-fg mb-2">Nueva Marca</h1>
        <p className="text-brand-fg-2">Crea una nueva marca para organizar tu contenido</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Información de la Marca</CardTitle>
          <CardDescription>Completa los datos básicos de tu marca</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-brand-fg">
                Nombre <span className="text-brand-danger">*</span>
              </label>
              <Input
                {...form.register("name")}
                placeholder="Nombre de la marca"
                className={form.formState.errors.name ? "border-brand-danger" : ""}
              />
              {form.formState.errors.name && (
                <p className="text-sm text-brand-danger">{form.formState.errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-brand-fg">
                Descripción <span className="text-brand-danger">*</span>
              </label>
              <Textarea
                {...form.register("description")}
                placeholder="Describe brevemente tu marca y su propósito"
                className={form.formState.errors.description ? "border-brand-danger" : ""}
              />
              {form.formState.errors.description && (
                <p className="text-sm text-brand-danger">{form.formState.errors.description.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-brand-fg">Logo (opcional)</label>
              {logoPreview ? (
                <div className="relative inline-block">
                  <img
                    src={logoPreview || "/placeholder.svg"}
                    alt="Logo preview"
                    className="w-24 h-24 rounded-lg border border-brand-border object-cover"
                  />
                  <button
                    type="button"
                    onClick={removeLogo}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-brand-danger text-white rounded-full flex items-center justify-center hover:bg-brand-danger/90"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <div className="border-2 border-dashed border-brand-border rounded-lg p-8 text-center">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-brand-fg-2" />
                  <p className="text-sm text-brand-fg-2 mb-2">
                    Arrastra y suelta tu logo aquí, o{" "}
                    <label className="text-brand-primary hover:underline cursor-pointer">
                      selecciona un archivo
                      <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                    </label>
                  </p>
                  <p className="text-xs text-brand-fg-2">PNG, JPG o SVG hasta 2MB</p>
                </div>
              )}
            </div>

            <div className="flex space-x-4">
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancelar
              </Button>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Creando..." : "Crear Marca"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
