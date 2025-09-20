"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Flag as Flask,
  Wand2,
  Hash,
  Palette,
  Type,
  ImageIcon,
  Sparkles,
  Copy,
  RefreshCw,
  Target,
  TrendingUp,
} from "lucide-react"

const labTools = [
  {
    id: "hashtag-generator",
    name: "Generador de Hashtags",
    description: "Genera hashtags relevantes y trending para maximizar el alcance",
    icon: Hash,
    color: "from-blue-500 to-cyan-500",
    status: "stable",
  },
  {
    id: "caption-optimizer",
    name: "Optimizador de Captions",
    description: "Mejora tus textos para aumentar el engagement",
    icon: Type,
    color: "from-green-500 to-emerald-500",
    status: "beta",
  },
  {
    id: "trend-analyzer",
    name: "Analizador de Tendencias",
    description: "Identifica tendencias emergentes en tu nicho",
    icon: TrendingUp,
    color: "from-purple-500 to-violet-500",
    status: "experimental",
  },
  {
    id: "color-palette",
    name: "Paleta de Colores IA",
    description: "Genera paletas de colores basadas en tu marca",
    icon: Palette,
    color: "from-pink-500 to-rose-500",
    status: "stable",
  },
  {
    id: "content-ideas",
    name: "Ideas de Contenido",
    description: "Genera ideas creativas para tus próximas publicaciones",
    icon: Sparkles,
    color: "from-orange-500 to-amber-500",
    status: "beta",
  },
  {
    id: "competitor-analysis",
    name: "Análisis de Competencia",
    description: "Analiza las estrategias de tus competidores",
    icon: Target,
    color: "from-red-500 to-pink-500",
    status: "experimental",
  },
]

const statusColors = {
  stable: "bg-green-100 text-green-700",
  beta: "bg-yellow-100 text-yellow-700",
  experimental: "bg-red-100 text-red-700",
}

export default function LabsPage() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null)
  const [inputText, setInputText] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<any>(null)

  const handleGenerate = async () => {
    setIsGenerating(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock results based on selected tool
    if (selectedTool === "hashtag-generator") {
      setResults({
        hashtags: [
          "#marketing",
          "#digitalmarketing",
          "#socialmedia",
          "#contentcreator",
          "#entrepreneur",
          "#business",
          "#startup",
          "#innovation",
          "#growth",
          "#strategy",
          "#branding",
          "#success",
          "#motivation",
          "#leadership",
        ],
      })
    } else if (selectedTool === "caption-optimizer") {
      setResults({
        optimized:
          "🚀 ¿Sabías que el 73% de las empresas que usan marketing digital ven un ROI positivo? \n\nEn nuestro último proyecto, ayudamos a una startup a aumentar sus conversiones en un 150% en solo 3 meses. \n\n✨ Los secretos:\n• Segmentación precisa de audiencia\n• Contenido de valor constante\n• Análisis de datos en tiempo real\n\n¿Quieres conocer más estrategias que realmente funcionan? 👇\n\n#MarketingDigital #Emprendimiento #Resultados",
        improvements: [
          "Agregado hook emocional al inicio",
          "Incluidas estadísticas para credibilidad",
          "Añadidos emojis para mayor engagement",
          "Estructurado con bullets para mejor lectura",
          "Incluido call-to-action claro",
        ],
      })
    }

    setIsGenerating(false)
  }

  const selectedToolData = labTools.find((tool) => tool.id === selectedTool)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Bloosa Labs</h1>
          <p className="text-gray-600 mt-1">Herramientas experimentales y funciones avanzadas de IA</p>
        </div>
        <Badge variant="secondary" className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700">
          <Flask className="h-4 w-4 mr-1" />
          Experimental
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tools Grid */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-lg font-semibold">Herramientas disponibles</h2>
          <div className="space-y-3">
            {labTools.map((tool) => {
              const Icon = tool.icon
              return (
                <Card
                  key={tool.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedTool === tool.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedTool(tool.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${tool.color}`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-sm">{tool.name}</h3>
                          <Badge variant="secondary" className={`text-xs ${statusColors[tool.status]}`}>
                            {tool.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-600 line-clamp-2">{tool.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Tool Interface */}
        <div className="lg:col-span-2">
          {selectedTool ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  {selectedToolData && (
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${selectedToolData.color}`}>
                      <selectedToolData.icon className="h-5 w-5 text-white" />
                    </div>
                  )}
                  {selectedToolData?.name}
                  <Badge variant="secondary" className={`${statusColors[selectedToolData?.status || "stable"]}`}>
                    {selectedToolData?.status}
                  </Badge>
                </CardTitle>
                <p className="text-sm text-gray-600">{selectedToolData?.description}</p>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Input Section */}
                <div className="space-y-4">
                  {selectedTool === "hashtag-generator" && (
                    <div className="space-y-3">
                      <label className="text-sm font-medium">Describe tu contenido o nicho</label>
                      <Textarea
                        placeholder="Ej: Marketing digital para pequeñas empresas, consejos de productividad, recetas saludables..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        rows={3}
                      />
                    </div>
                  )}

                  {selectedTool === "caption-optimizer" && (
                    <div className="space-y-3">
                      <label className="text-sm font-medium">Texto a optimizar</label>
                      <Textarea
                        placeholder="Pega aquí el texto que quieres optimizar para mayor engagement..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        rows={4}
                      />
                    </div>
                  )}

                  {(selectedTool === "trend-analyzer" ||
                    selectedTool === "content-ideas" ||
                    selectedTool === "competitor-analysis") && (
                    <div className="space-y-3">
                      <label className="text-sm font-medium">Nicho o industria</label>
                      <Input
                        placeholder="Ej: Fitness, Tecnología, Gastronomía, Moda..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                      />
                    </div>
                  )}

                  {selectedTool === "color-palette" && (
                    <div className="space-y-3">
                      <label className="text-sm font-medium">Describe tu marca o estilo</label>
                      <Textarea
                        placeholder="Ej: Marca minimalista y moderna, colores cálidos y acogedores, estilo profesional y confiable..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        rows={3}
                      />
                    </div>
                  )}

                  <Button
                    onClick={handleGenerate}
                    disabled={isGenerating || !inputText.trim()}
                    className="w-full"
                    size="lg"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Generando...
                      </>
                    ) : (
                      <>
                        <Wand2 className="h-4 w-4 mr-2" />
                        Generar con IA
                      </>
                    )}
                  </Button>
                </div>

                {/* Results Section */}
                {results && (
                  <div className="space-y-4 pt-4 border-t">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium">Resultados</h3>
                      <Button variant="outline" size="sm">
                        <Copy className="h-4 w-4 mr-1" />
                        Copiar todo
                      </Button>
                    </div>

                    {selectedTool === "hashtag-generator" && results.hashtags && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {results.hashtags.map((hashtag: string, index: number) => (
                            <Badge
                              key={index}
                              variant="outline"
                              className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                            >
                              {hashtag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedTool === "caption-optimizer" && results.optimized && (
                      <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <h4 className="font-medium mb-2">Texto optimizado:</h4>
                          <p className="text-sm whitespace-pre-line">{results.optimized}</p>
                        </div>

                        {results.improvements && (
                          <div>
                            <h4 className="font-medium mb-2">Mejoras aplicadas:</h4>
                            <ul className="space-y-1">
                              {results.improvements.map((improvement: string, index: number) => (
                                <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                                  {improvement}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                    {selectedTool === "image-generator" && results.image && (
                      <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <h4 className="font-medium mb-2">Imagen generada:</h4>
                          <ImageIcon className="h-10 w-10 text-gray-600" />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Coming Soon for other tools */}
                {selectedTool &&
                  !results &&
                  !isGenerating &&
                  !["hashtag-generator", "caption-optimizer", "image-generator"].includes(selectedTool) && (
                    <div className="text-center py-8 text-gray-500">
                      <Flask className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Esta herramienta estará disponible próximamente</p>
                    </div>
                  )}
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-12">
                <div className="text-center text-gray-500">
                  <Flask className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-medium mb-2">Selecciona una herramienta</h3>
                  <p>Elige una herramienta de la izquierda para comenzar a experimentar</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
