"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Eye, EyeOff, Save, AlertCircle } from "lucide-react"

export default function AISettingsPage() {
  const [showOpenAIKey, setShowOpenAIKey] = useState(false)
  const [showGeminiKey, setShowGeminiKey] = useState(false)
  const { toast } = useToast()

  const [settings, setSettings] = useState({
    openaiApiKey: "",
    geminiApiKey: "",
    defaultProvider: "openai",
    maxTokens: 2000,
    temperature: 0.7,
    autoSave: true,
    costAlerts: true,
    monthlyLimit: 100,
  })

  const handleSave = () => {
    toast({
      title: "Configuración guardada",
      description: "Tus ajustes de IA han sido actualizados correctamente.",
    })
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-fg">Configuración de IA</h1>
        <p className="text-brand-fg-2">Configura tus proveedores de IA y ajustes de generación</p>
      </div>

      {/* API Keys */}
      <Card>
        <CardHeader>
          <CardTitle>Claves de API</CardTitle>
          <CardDescription>Conecta tus cuentas de proveedores de IA para generar contenido</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="openai-key">OpenAI API Key</Label>
            <div className="flex space-x-2">
              <div className="relative flex-1">
                <Input
                  id="openai-key"
                  type={showOpenAIKey ? "text" : "password"}
                  placeholder="sk-..."
                  value={settings.openaiApiKey}
                  onChange={(e) => setSettings({ ...settings, openaiApiKey: e.target.value })}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7"
                  onClick={() => setShowOpenAIKey(!showOpenAIKey)}
                >
                  {showOpenAIKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
              <Badge variant={settings.openaiApiKey ? "default" : "secondary"}>
                {settings.openaiApiKey ? "Conectado" : "No conectado"}
              </Badge>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="gemini-key">Google Gemini API Key</Label>
            <div className="flex space-x-2">
              <div className="relative flex-1">
                <Input
                  id="gemini-key"
                  type={showGeminiKey ? "text" : "password"}
                  placeholder="AIza..."
                  value={settings.geminiApiKey}
                  onChange={(e) => setSettings({ ...settings, geminiApiKey: e.target.value })}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7"
                  onClick={() => setShowGeminiKey(!showGeminiKey)}
                >
                  {showGeminiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
              <Badge variant={settings.geminiApiKey ? "default" : "secondary"}>
                {settings.geminiApiKey ? "Conectado" : "No conectado"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Generation Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Configuración de Generación</CardTitle>
          <CardDescription>Ajusta cómo se genera el contenido con IA</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="default-provider">Proveedor por Defecto</Label>
            <Select
              value={settings.defaultProvider}
              onValueChange={(value) => setSettings({ ...settings, defaultProvider: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="openai">OpenAI (GPT-4)</SelectItem>
                <SelectItem value="gemini">Google Gemini</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="max-tokens">Máximo de Tokens</Label>
            <Input
              id="max-tokens"
              type="number"
              min="100"
              max="4000"
              value={settings.maxTokens}
              onChange={(e) => setSettings({ ...settings, maxTokens: Number.parseInt(e.target.value) })}
            />
            <p className="text-xs text-brand-fg-2">Controla la longitud máxima del contenido generado</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="temperature">Creatividad (Temperature)</Label>
            <Input
              id="temperature"
              type="number"
              min="0"
              max="1"
              step="0.1"
              value={settings.temperature}
              onChange={(e) => setSettings({ ...settings, temperature: Number.parseFloat(e.target.value) })}
            />
            <p className="text-xs text-brand-fg-2">0 = Más conservador, 1 = Más creativo</p>
          </div>
        </CardContent>
      </Card>

      {/* Cost Management */}
      <Card>
        <CardHeader>
          <CardTitle>Control de Costos</CardTitle>
          <CardDescription>Gestiona tus gastos en IA y establece límites</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Alertas de Costo</Label>
              <p className="text-xs text-brand-fg-2">Recibe notificaciones cuando te acerques a tu límite</p>
            </div>
            <Switch
              checked={settings.costAlerts}
              onCheckedChange={(checked) => setSettings({ ...settings, costAlerts: checked })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="monthly-limit">Límite Mensual (USD)</Label>
            <Input
              id="monthly-limit"
              type="number"
              min="10"
              max="1000"
              value={settings.monthlyLimit}
              onChange={(e) => setSettings({ ...settings, monthlyLimit: Number.parseInt(e.target.value) })}
            />
          </div>

          <div className="flex items-center space-x-2 p-3 bg-brand-warning/10 rounded-lg">
            <AlertCircle className="h-4 w-4 text-brand-warning" />
            <p className="text-xs text-brand-fg-2">Gasto actual este mes: $15.75 / ${settings.monthlyLimit}</p>
          </div>
        </CardContent>
      </Card>

      {/* Auto-save */}
      <Card>
        <CardHeader>
          <CardTitle>Preferencias</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Guardado Automático</Label>
              <p className="text-xs text-brand-fg-2">Guarda automáticamente el contenido generado</p>
            </div>
            <Switch
              checked={settings.autoSave}
              onCheckedChange={(checked) => setSettings({ ...settings, autoSave: checked })}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} className="flex items-center space-x-2">
          <Save className="h-4 w-4" />
          <span>Guardar Configuración</span>
        </Button>
      </div>
    </div>
  )
}
