"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Stepper } from "@/components/stepper"
import { useToast } from "@/hooks/use-toast"
import { type CompletePost, completePostSchema } from "@/lib/schemas"
import {
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Hash,
  Plus,
  X,
  Upload,
  Sparkles,
  Building2,
  ImageIcon,
  Video,
  Type,
  Copy,
} from "lucide-react"

const steps = [
  { id: "brand", title: "Seleccionar Marca", status: "current" as const },
  { id: "network", title: "Red Social", status: "upcoming" as const },
  { id: "metadata", title: "Formato", status: "upcoming" as const },
  { id: "content", title: "Contenido", status: "upcoming" as const },
  { id: "schedule", title: "Programar", status: "upcoming" as const },
]

const socialNetworks = [
  {
    id: "instagram",
    name: "Instagram",
    subtitle: "Fotos y videos creativos",
    icon: Instagram,
    color: "text-pink-500",
  },
  {
    id: "facebook",
    name: "Facebook",
    subtitle: "Conecta con tu audiencia",
    icon: Facebook,
    color: "text-blue-600",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    subtitle: "Contenido profesional",
    icon: Linkedin,
    color: "text-blue-700",
  },
  {
    id: "tiktok",
    name: "TikTok",
    subtitle: "Videos cortos virales",
    icon: Video,
    color: "text-black",
  },
  { id: "x", name: "X", subtitle: "Mensajes rápidos", icon: Hash, color: "text-black" },
  {
    id: "youtube",
    name: "YouTube",
    subtitle: "Videos de larga duración",
    icon: Youtube,
    color: "text-red-600",
  },
]

const mockBrands = [
  { id: "grub", name: "Grub" },
  { id: "tech-community", name: "Tech Community" },
  { id: "marca-personal", name: "Marca Personal" },
]

export default function NewPostPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<Partial<CompletePost>>({})
  const [hashtags, setHashtags] = useState<string[]>([])
  const [newHashtag, setNewHashtag] = useState("")
  const [generatedContent, setGeneratedContent] = useState<any>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const { toast } = useToast()

  const form = useForm<CompletePost>({
    resolver: zodResolver(completePostSchema),
    defaultValues: formData,
  })

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const addHashtag = () => {
    if (newHashtag.trim() && hashtags.length < 8) {
      const tag = newHashtag.startsWith("#") ? newHashtag : `#${newHashtag}`
      setHashtags([...hashtags, tag])
      setNewHashtag("")
    }
  }

  const removeHashtag = (index: number) => {
    setHashtags(hashtags.filter((_, i) => i !== index))
  }

  const generateWithAI = async () => {
    setIsGenerating(true)
    try {
      // Mock AI generation
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const content = {
        title: "Investigación profunda sobre el tema",
        body: "Descubre las últimas tendencias y datos que están transformando la industria. Nuestro análisis revela insights clave que todo profesional debe conocer para mantenerse competitivo en el mercado actual.",
        hashtags: ["#investigacion", "#datos", "#tendencias"],
        provider: formData.aiProvider || "gemini",
      }

      setGeneratedContent(content)
      toast({
        title: "Contenido generado",
        description: "El contenido ha sido generado exitosamente con IA.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Hubo un problema al generar el contenido.",
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const useGeneratedContent = () => {
    if (generatedContent) {
      form.setValue("title", generatedContent.title)
      form.setValue("content", generatedContent.body)
      setHashtags(generatedContent.hashtags)
      setGeneratedContent(null)
    }
  }

  const handleSubmit = async (data: CompletePost) => {
    try {
      // Mock submission
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Post creado exitosamente",
        description: data.schedulePost
          ? "Tu post ha sido programado correctamente."
          : "Tu post ha sido guardado como borrador.",
      })

      // Reset form or redirect
    } catch (error) {
      toast({
        title: "Error",
        description: "Hubo un problema al crear el post.",
        variant: "destructive",
      })
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <Card>
            <CardHeader>
              <CardTitle>Seleccionar Marca</CardTitle>
              <CardDescription>Elige la marca para la que crearás el contenido</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-brand-fg">
                  Marca <span className="text-brand-danger">*</span>
                </label>
                <Select value={formData.brand} onValueChange={(value) => setFormData({ ...formData, brand: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona una marca" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockBrands.map((brand) => (
                      <SelectItem key={brand.id} value={brand.id}>
                        <div className="flex items-center space-x-2">
                          <Building2 className="w-4 h-4" />
                          <span>{brand.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        )

      case 1:
        return (
          <Card>
            <CardHeader>
              <CardTitle>Seleccionar Red Social</CardTitle>
              <CardDescription>Selecciona la red social donde publicarás</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {socialNetworks.map((network) => (
                  <div
                    key={network.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-all hover:bg-brand-bg ${
                      formData.network === network.id
                        ? "border-brand-primary bg-brand-primary/10"
                        : "border-brand-border"
                    }`}
                    onClick={() => setFormData({ ...formData, network: network.id as any })}
                  >
                    <div className="flex items-center space-x-3">
                      <network.icon className={`w-6 h-6 ${network.color}`} />
                      <div>
                        <h3 className="font-medium text-brand-fg">{network.name}</h3>
                        <p className="text-sm text-brand-fg-2">{network.subtitle}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )

      case 2:
        return (
          <Card>
            <CardHeader>
              <CardTitle>Formato y Metadatos</CardTitle>
              <CardDescription>Elige el tipo de contenido y sus metadatos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-brand-fg">
                  Formato <span className="text-brand-danger">*</span>
                </label>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { id: "text", name: "Texto", icon: Type },
                    { id: "image", name: "Imagen", icon: ImageIcon },
                    { id: "video", name: "Video", icon: Video },
                  ].map((format) => (
                    <div
                      key={format.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-all text-center ${
                        formData.format === format.id
                          ? "border-brand-primary bg-brand-primary/10"
                          : "border-brand-border hover:bg-brand-bg"
                      }`}
                      onClick={() => setFormData({ ...formData, format: format.id as any })}
                    >
                      <format.icon className="w-6 h-6 mx-auto mb-2 text-brand-fg" />
                      <p className="text-sm font-medium text-brand-fg">{format.name}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-fg">Tipo de Contenido</label>
                  <Input
                    placeholder="Ej. Post educativo, promocional..."
                    value={formData.contentType || ""}
                    onChange={(e) => setFormData({ ...formData, contentType: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-fg">Objetivo</label>
                  <Input
                    placeholder="Ej. Generar engagement..."
                    value={formData.objective || ""}
                    onChange={(e) => setFormData({ ...formData, objective: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-fg">Campaña</label>
                  <Input
                    placeholder="Ej. Lanzamiento Q4..."
                    value={formData.campaign || ""}
                    onChange={(e) => setFormData({ ...formData, campaign: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-fg">Audiencia</label>
                  <Input
                    placeholder="Ej. Profesionales de marketing..."
                    value={formData.audience || ""}
                    onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-fg">CTA</label>
                  <Input
                    placeholder="Ej. Descarga nuestro reporte..."
                    value={formData.cta || ""}
                    onChange={(e) => setFormData({ ...formData, cta: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-fg">Enlace</label>
                  <Input
                    type="url"
                    placeholder="https://ejemplo.com"
                    value={formData.link || ""}
                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-brand-fg">Hashtags (separados por comas)</label>
                <Input
                  placeholder="#hashtag1, #hashtag2"
                  value={formData.hashtags || ""}
                  onChange={(e) => setFormData({ ...formData, hashtags: e.target.value })}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-fg">Fuente</label>
                  <Input
                    placeholder="Ej. Estudio interno, artículo..."
                    value={formData.source || ""}
                    onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-fg">Notas</label>
                  <Input
                    placeholder="Notas adicionales..."
                    value={formData.notes || ""}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )

      case 3:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Crea y personaliza tu contenido</CardTitle>
                <CardDescription>
                  <span className="text-brand-secondary">✨ Dale un toque único a tu marca</span> •{" "}
                  <span className="text-brand-fg-2">Completa los campos para crear contenido memorable</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-fg">
                    Título <span className="text-brand-danger">*</span>
                  </label>
                  <Input
                    placeholder="Ej. Lanzamos nuestra nueva campaña 🎉"
                    value={formData.title || ""}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-brand-fg">Hashtags (0/{hashtags.length})</label>
                    <span className="text-xs text-brand-fg-2">Máximo 8</span>
                  </div>
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Agregar hashtag"
                      value={newHashtag}
                      onChange={(e) => setNewHashtag(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addHashtag())}
                    />
                    <Button type="button" onClick={addHashtag} disabled={hashtags.length >= 8}>
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  {hashtags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {hashtags.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="flex items-center gap-1">
                          {tag}
                          <button type="button" onClick={() => removeHashtag(index)}>
                            <X className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                {(formData.format === "image" || formData.format === "video") && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-fg">Subir archivo</label>
                    <div className="border-2 border-dashed border-brand-border rounded-lg p-8 text-center">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-brand-fg-2" />
                      <p className="text-sm text-brand-fg-2">
                        Arrastra y suelta tu {formData.format === "image" ? "imagen" : "video"} aquí, o{" "}
                        <button className="text-brand-primary hover:underline">selecciona un archivo</button>
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* AI Tools */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-brand-primary" />
                  Herramientas Inteligentes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-brand-border rounded-lg">
                  <div>
                    <h3 className="font-medium text-brand-fg">IA</h3>
                    <p className="text-sm text-brand-fg-2">Genera contenido automáticamente</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Select
                      value={formData.aiProvider || "gemini"}
                      onValueChange={(value) => setFormData({ ...formData, aiProvider: value as any })}
                    >
                      <SelectTrigger className="w-24">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gemini">Gemini</SelectItem>
                        <SelectItem value="openai">OpenAI</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button onClick={generateWithAI} disabled={isGenerating}>
                      {isGenerating ? "Generando..." : "Generar con IA"}
                    </Button>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 border border-brand-border rounded-lg">
                    <h3 className="font-medium text-brand-fg mb-2">Canva</h3>
                    <p className="text-sm text-brand-fg-2 mb-3">Diseña gráficos profesionales</p>
                    <Button variant="outline" size="sm">
                      Abrir Canva
                    </Button>
                  </div>
                  <div className="p-4 border border-brand-border rounded-lg">
                    <h3 className="font-medium text-brand-fg mb-2">CapCut</h3>
                    <p className="text-sm text-brand-fg-2 mb-3">Edita videos fácilmente</p>
                    <Button variant="outline" size="sm">
                      Abrir CapCut
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Generated Content */}
            {generatedContent && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-brand-primary" />
                    Generado con {generatedContent.provider}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-brand-fg mb-1">Título</h4>
                    <p className="text-sm text-brand-fg-2">{generatedContent.title}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-brand-fg mb-1">Contenido</h4>
                    <p className="text-sm text-brand-fg-2">{generatedContent.body}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-brand-fg mb-1">Hashtags</h4>
                    <p className="text-sm text-brand-primary">{generatedContent.hashtags.join(" ")}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={useGeneratedContent}>Usar en mi post</Button>
                    <Button variant="outline">
                      <Copy className="w-4 h-4 mr-1" />
                      Copiar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Programar y Confirmar</CardTitle>
                <CardDescription>Revisa y programa tu publicación</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="schedule"
                    checked={formData.schedulePost || false}
                    onChange={(e) => setFormData({ ...formData, schedulePost: e.target.checked })}
                    className="rounded"
                  />
                  <label htmlFor="schedule" className="text-sm font-medium text-brand-fg">
                    Programar publicación (opcional)
                  </label>
                </div>

                {formData.schedulePost && (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-brand-fg">Fecha</label>
                      <Input
                        type="date"
                        value={formData.scheduledDate ? formData.scheduledDate.toISOString().split("T")[0] : ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            scheduledDate: e.target.value ? new Date(e.target.value) : undefined,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-brand-fg">Hora</label>
                      <Input
                        type="time"
                        value={formData.scheduledTime || "09:00"}
                        onChange={(e) => setFormData({ ...formData, scheduledTime: e.target.value })}
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-fg">Notas/Observaciones</label>
                  <Textarea
                    placeholder="Observaciones internas sobre el post..."
                    value={formData.notes || ""}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-fg">Plantilla usada</label>
                  <Input
                    type="url"
                    placeholder="URL de Canva/CapCut"
                    value={formData.templateUrl || ""}
                    onChange={(e) => setFormData({ ...formData, templateUrl: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Post Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Resumen del post</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <span className="text-brand-fg-2">Marca:</span>
                    <span className="text-brand-fg">
                      {mockBrands.find((b) => b.id === formData.brand)?.name || "No seleccionada"}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-brand-fg-2">Red:</span>
                    <span className="text-brand-fg">
                      {socialNetworks.find((n) => n.id === formData.network)?.name || "No seleccionada"}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-brand-fg-2">Formato:</span>
                    <span className="text-brand-fg capitalize">{formData.format || "No seleccionado"}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-brand-fg-2">Estado:</span>
                    <span className="text-brand-fg">{formData.schedulePost ? "Programado" : "Borrador IA"}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-brand-fg-2">Título:</span>
                    <span className="text-brand-fg">{formData.title || "Sin título"}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-brand-fg-2">Hashtags:</span>
                    <span className="text-brand-primary">{hashtags.join(" ") || "Sin hashtags"}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-h1 font-semibold text-brand-fg mb-2">Crear Nuevo Post</h1>
        <p className="text-brand-fg-2">Sigue los pasos para crear y programar tu contenido</p>
      </div>

      {/* Stepper */}
      <div className="mb-8">
        <Stepper steps={steps} currentStep={currentStep} />
      </div>

      {/* Step Content */}
      <div className="mb-8">{renderStepContent()}</div>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={prevStep} disabled={currentStep === 0}>
          Anterior
        </Button>

        <div className="flex space-x-2">
          {currentStep === steps.length - 1 ? (
            <>
              <Button variant="outline" onClick={() => handleSubmit({ ...formData, hashtags } as CompletePost)}>
                Guardar como Borrador
              </Button>
              <Button onClick={() => handleSubmit({ ...formData, hashtags } as CompletePost)}>
                {formData.schedulePost ? "Programar Post" : "Publicar Ahora"}
              </Button>
            </>
          ) : (
            <Button onClick={nextStep}>Siguiente</Button>
          )}
        </div>
      </div>
    </div>
  )
}
