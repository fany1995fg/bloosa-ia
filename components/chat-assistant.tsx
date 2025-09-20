"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Send, Bot, User, Sparkles, Copy } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  metadata?: {
    tokens_used?: number
    cost_estimate?: number
    provider?: string
  }
}

interface GeneratedContent {
  title: string
  body: string
  hashtags: string[]
  metadata: {
    objetivo: string
    campaña: string
    audiencia: string
    cta: string
    links: string[]
  }
}

export function ChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "¡Hola! Soy tu asistente de contenido con IA. ¿Qué quieres lograr hoy?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [provider, setProvider] = useState<"openai" | "gemini">("gemini")
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { toast } = useToast()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      // Mock AI response with streaming simulation
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Check if it's a content generation request
      const isContentRequest =
        input.toLowerCase().includes("crear") ||
        input.toLowerCase().includes("generar") ||
        input.toLowerCase().includes("post")

      if (isContentRequest) {
        // Generate structured content
        const content: GeneratedContent = {
          title: "Investigación profunda sobre el tema",
          body: "Descubre las últimas tendencias y datos que están transformando la industria. Nuestro análisis revela insights clave que todo profesional debe conocer para mantenerse competitivo en el mercado actual.",
          hashtags: ["#investigacion", "#datos", "#tendencias"],
          metadata: {
            objetivo: "Generar engagement y posicionamiento como thought leader",
            campaña: "Contenido educativo Q4",
            audiencia: "Profesionales de marketing y empresarios",
            cta: "Descarga nuestro reporte completo",
            links: ["https://ejemplo.com/reporte"],
          },
        }

        setGeneratedContent(content)

        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: `He generado contenido para tu post. Aquí tienes una propuesta basada en tu solicitud:

**Título:** ${content.title}

**Contenido:** ${content.body}

**Hashtags:** ${content.hashtags.join(" ")}

**Objetivo:** ${content.metadata.objetivo}

¿Te gustaría que ajuste algo o prefieres usar este contenido en tu post?`,
          timestamp: new Date(),
          metadata: {
            tokens_used: 1250,
            cost_estimate: 0.025,
            provider: provider,
          },
        }

        setMessages((prev) => [...prev, assistantMessage])
      } else {
        // Regular chat response
        const responses = [
          "Perfecto, puedo ayudarte con eso. ¿Podrías darme más detalles sobre tu marca y el tipo de contenido que buscas?",
          "Excelente idea. Para crear el mejor contenido, necesito conocer tu audiencia objetivo y el tono que prefieres usar.",
          "¡Me encanta! Vamos a crear algo increíble. ¿Qué red social tienes en mente y cuál es tu objetivo principal?",
          "Genial, trabajemos juntos en esto. ¿Hay alguna campaña específica o mensaje clave que quieras transmitir?",
        ]

        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: responses[Math.floor(Math.random() * responses.length)],
          timestamp: new Date(),
          metadata: {
            tokens_used: 180,
            cost_estimate: 0.004,
            provider: provider,
          },
        }

        setMessages((prev) => [...prev, assistantMessage])
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Hubo un problema al procesar tu mensaje. Intenta nuevamente.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleQuickAction = (action: string) => {
    setInput(action)
  }

  const handleUseContent = () => {
    if (generatedContent) {
      toast({
        title: "Contenido copiado",
        description: "El contenido se ha preparado para usar en tu nuevo post.",
      })
      // In a real app, this would navigate to the post creation wizard
      // with the generated content pre-filled
    }
  }

  const handleCopyContent = () => {
    if (generatedContent) {
      const text = `${generatedContent.title}\n\n${generatedContent.body}\n\n${generatedContent.hashtags.join(" ")}`
      navigator.clipboard.writeText(text)
      toast({
        title: "Copiado",
        description: "Contenido copiado al portapapeles.",
      })
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-brand-border">
        <div className="flex items-center space-x-2">
          <Bot className="w-5 h-5 text-brand-primary" />
          <h2 className="font-semibold text-brand-fg">Asistente IA</h2>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="text-xs">
            {provider === "openai" ? "OpenAI" : "Gemini"}
          </Badge>
          <select
            value={provider}
            onChange={(e) => setProvider(e.target.value as "openai" | "gemini")}
            className="text-xs bg-brand-bg-2 border border-brand-border rounded px-2 py-1 text-brand-fg"
          >
            <option value="gemini">Gemini</option>
            <option value="openai">OpenAI</option>
          </select>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-4 border-b border-brand-border">
        <p className="text-sm text-brand-fg-2 mb-3">Acciones rápidas:</p>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleQuickAction("Crear post para Instagram sobre tendencias de marketing")}
          >
            Crear post
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleQuickAction("Programar publicación para mañana a las 09:00")}
          >
            Programar publicación
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleQuickAction("Configurar APIs de redes sociales")}>
            Configurar APIs
          </Button>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`flex max-w-[80%] ${message.role === "user" ? "flex-row-reverse" : "flex-row"} gap-3`}>
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    message.role === "user" ? "bg-brand-primary" : "bg-brand-secondary"
                  }`}
                >
                  {message.role === "user" ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                <div className="flex flex-col">
                  <div
                    className={`rounded-lg px-4 py-2 ${
                      message.role === "user"
                        ? "bg-brand-primary text-white"
                        : "bg-brand-bg-2 text-brand-fg border border-brand-border"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                  {message.metadata && (
                    <div className="flex items-center gap-2 mt-1 text-xs text-brand-fg-2">
                      <span>{message.metadata.tokens_used} tokens</span>
                      <span>•</span>
                      <span>${message.metadata.cost_estimate?.toFixed(3)}</span>
                      <span>•</span>
                      <span>{message.metadata.provider}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-secondary flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-brand-bg-2 border border-brand-border rounded-lg px-4 py-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-brand-fg-2 rounded-full animate-bounce" />
                    <div
                      className="w-2 h-2 bg-brand-fg-2 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    />
                    <div
                      className="w-2 h-2 bg-brand-fg-2 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Generated Content Display */}
      {generatedContent && (
        <div className="p-4 border-t border-brand-border">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-brand-primary" />
                Generado con {provider}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs font-medium text-brand-fg-2 mb-1">Título</p>
                <p className="text-sm text-brand-fg">{generatedContent.title}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-brand-fg-2 mb-1">Contenido</p>
                <p className="text-sm text-brand-fg">{generatedContent.body}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-brand-fg-2 mb-1">Hashtags</p>
                <p className="text-sm text-brand-primary">{generatedContent.hashtags.join(" ")}</p>
              </div>
              <div className="flex gap-2 pt-2">
                <Button size="sm" onClick={handleUseContent}>
                  Usar en mi post
                </Button>
                <Button variant="outline" size="sm" onClick={handleCopyContent}>
                  <Copy className="w-3 h-3 mr-1" />
                  Copiar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-brand-border">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe tu mensaje o usa comandos como /crear-post, /programar..."
            disabled={isLoading}
            className="flex-1"
          />
          <Button type="submit" disabled={isLoading || !input.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </form>
        <p className="text-xs text-brand-fg-2 mt-2">
          Comandos: /crear-post, /analizar-tendencias, /programar, /configurar-apis
        </p>
      </div>
    </div>
  )
}
