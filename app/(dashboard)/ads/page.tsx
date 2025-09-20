"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Zap, Target, Palette, ImageIcon, Sparkles, Download, Copy, RefreshCw, Settings } from "lucide-react"

const adFormats = [
  { id: "story", name: "Historia", size: "1080x1920", icon: "📱" },
  { id: "feed", name: "Feed cuadrado", size: "1080x1080", icon: "⬜" },
  { id: "carousel", name: "Carrusel", size: "1080x1080", icon: "🎠" },
  { id: "video", name: "Video", size: "1080x1920", icon: "🎥" },
]

const adObjectives = [
  { id: "awareness", name: "Reconocimiento de marca", description: "Aumentar la visibilidad de tu marca" },
  { id: "traffic", name: "Tráfico web", description: "Dirigir visitantes a tu sitio web" },
  { id: "engagement", name: "Interacción", description: "Generar likes, comentarios y shares" },
  { id: "conversions", name: "Conversiones", description: "Impulsar ventas o registros" },
]

const generatedAds = [
  {
    id: 1,
    title: "Promoción Primavera 2024",
    format: "feed",
    objective: "conversions",
    copy: "🌸 ¡Descubre nuestra nueva colección de primavera! Diseños únicos que reflejan tu personalidad. Envío gratis en compras superiores a $50. ¡Compra ahora!",
    cta: "Comprar ahora",
    colors: ["#FF6B6B", "#4ECDC4", "#45B7D1"],
    performance: { ctr: 3.2, cpm: 1.8, conversions: 24 },
  },
  {
    id: 2,
    title: "Webinar Marketing Digital",
    format: "story",
    objective: "traffic",
    copy: "📚 Aprende las estrategias más efectivas de marketing digital en nuestro webinar gratuito. Expertos de la industria compartirán sus secretos.",
    cta: "Registrarse gratis",
    colors: ["#6C5CE7", "#A29BFE", "#74B9FF"],
    performance: { ctr: 4.1, cpm: 2.1, conversions: 89 },
  },
]

export default function AdsPage() {
  const [selectedFormat, setSelectedFormat] = useState("")
  const [selectedObjective, setSelectedObjective] = useState("")
  const [productDescription, setProductDescription] = useState("")
  const [targetAudience, setTargetAudience] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerateAd = async () => {
    setIsGenerating(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 3000))
    setIsGenerating(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Generador de Anuncios</h1>
          <p className="text-gray-600 mt-1">Crea anuncios publicitarios optimizados con IA en segundos</p>
        </div>
        <Badge variant="secondary" className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700">
          <Sparkles className="h-4 w-4 mr-1" />
          Potenciado por IA
        </Badge>
      </div>

      <Tabs defaultValue="generator" className="space-y-6">
        <TabsList>
          <TabsTrigger value="generator">Generador</TabsTrigger>
          <TabsTrigger value="library">Biblioteca</TabsTrigger>
          <TabsTrigger value="performance">Rendimiento</TabsTrigger>
        </TabsList>

        <TabsContent value="generator" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Generator Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Configuración del anuncio
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Format Selection */}
                <div className="space-y-3">
                  <label className="text-sm font-medium">Formato del anuncio</label>
                  <div className="grid grid-cols-2 gap-3">
                    {adFormats.map((format) => (
                      <div
                        key={format.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                          selectedFormat === format.id
                            ? "border-primary bg-primary/5"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                        onClick={() => setSelectedFormat(format.id)}
                      >
                        <div className="text-center">
                          <div className="text-2xl mb-1">{format.icon}</div>
                          <div className="font-medium text-sm">{format.name}</div>
                          <div className="text-xs text-gray-500">{format.size}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Objective Selection */}
                <div className="space-y-3">
                  <label className="text-sm font-medium">Objetivo de la campaña</label>
                  <Select value={selectedObjective} onValueChange={setSelectedObjective}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un objetivo" />
                    </SelectTrigger>
                    <SelectContent>
                      {adObjectives.map((objective) => (
                        <SelectItem key={objective.id} value={objective.id}>
                          <div>
                            <div className="font-medium">{objective.name}</div>
                            <div className="text-xs text-gray-500">{objective.description}</div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Product Description */}
                <div className="space-y-3">
                  <label className="text-sm font-medium">Descripción del producto/servicio</label>
                  <Textarea
                    placeholder="Describe tu producto o servicio, sus beneficios principales y lo que lo hace único..."
                    value={productDescription}
                    onChange={(e) => setProductDescription(e.target.value)}
                    rows={4}
                  />
                </div>

                {/* Target Audience */}
                <div className="space-y-3">
                  <label className="text-sm font-medium">Audiencia objetivo</label>
                  <Input
                    placeholder="Ej: Mujeres 25-40 años interesadas en moda sostenible"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                  />
                </div>

                {/* Generate Button */}
                <Button
                  onClick={handleGenerateAd}
                  disabled={isGenerating || !selectedFormat || !selectedObjective || !productDescription}
                  className="w-full"
                  size="lg"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Generando anuncio...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generar anuncio con IA
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5" />
                  Vista previa
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedFormat ? (
                  <div className="space-y-4">
                    <div className="aspect-square bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <ImageIcon className="h-16 w-16 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Vista previa del anuncio</p>
                        <p className="text-xs">Se generará después de completar el formulario</p>
                      </div>
                    </div>

                    {isGenerating && (
                      <div className="space-y-3">
                        <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
                        <div className="h-8 bg-gray-200 rounded animate-pulse w-1/2"></div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <Target className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Selecciona un formato para ver la vista previa</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="library" className="space-y-6">
          {/* Generated Ads Library */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {generatedAds.map((ad) => (
              <Card key={ad.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{ad.title}</CardTitle>
                    <div className="flex gap-2">
                      <Badge variant="outline">{adFormats.find((f) => f.id === ad.format)?.name}</Badge>
                      <Badge variant="secondary">{adObjectives.find((o) => o.id === ad.objective)?.name}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Ad Preview */}
                  <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="text-sm text-gray-700 mb-2">{ad.copy}</div>
                      <Button size="sm" variant="default">
                        {ad.cta}
                      </Button>
                    </div>
                  </div>

                  {/* Color Palette */}
                  <div className="flex items-center gap-2">
                    <Palette className="h-4 w-4 text-gray-500" />
                    <div className="flex gap-1">
                      {ad.colors.map((color, index) => (
                        <div
                          key={index}
                          className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="grid grid-cols-3 gap-4 pt-2 border-t">
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-600">{ad.performance.ctr}%</div>
                      <div className="text-xs text-gray-500">CTR</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">${ad.performance.cpm}</div>
                      <div className="text-xs text-gray-500">CPM</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">{ad.performance.conversions}</div>
                      <div className="text-xs text-gray-500">Conversiones</div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Copy className="h-4 w-4 mr-1" />
                      Duplicar
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Download className="h-4 w-4 mr-1" />
                      Descargar
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Settings className="h-4 w-4 mr-1" />
                      Editar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Rendimiento de anuncios
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-gray-500">
                <Target className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium mb-2">Análisis de rendimiento</h3>
                <p>Los datos de rendimiento estarán disponibles próximamente</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
