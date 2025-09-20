"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  User,
  Bell,
  Shield,
  CreditCard,
  Key,
  Smartphone,
  Globe,
  Moon,
  Sun,
  Monitor,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Plus,
  Trash2,
  Edit,
  CheckCircle,
  AlertCircle,
} from "lucide-react"

const socialPlatforms = [
  { id: "instagram", name: "Instagram", icon: Instagram, color: "from-purple-500 to-pink-500", connected: true },
  { id: "facebook", name: "Facebook", icon: Facebook, color: "from-blue-600 to-blue-700", connected: true },
  { id: "twitter", name: "Twitter", icon: Twitter, color: "from-sky-500 to-blue-500", connected: false },
  { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "from-blue-700 to-blue-800", connected: true },
  { id: "youtube", name: "YouTube", icon: Youtube, color: "from-red-500 to-red-600", connected: false },
]

const apiKeys = [
  { id: "openai", name: "OpenAI", description: "Para generación de contenido con GPT", status: "active" },
  { id: "gemini", name: "Google Gemini", description: "Modelo alternativo de IA", status: "inactive" },
  { id: "claude", name: "Anthropic Claude", description: "Para análisis avanzado de contenido", status: "inactive" },
]

export default function SettingsPage() {
  const [theme, setTheme] = useState("system")
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    marketing: true,
    updates: true,
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Configuración</h1>
        <p className="text-gray-600 mt-1">Gestiona tu cuenta, preferencias y integraciones</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="profile">Perfil</TabsTrigger>
          <TabsTrigger value="integrations">Integraciones</TabsTrigger>
          <TabsTrigger value="api">API Keys</TabsTrigger>
          <TabsTrigger value="notifications">Notificaciones</TabsTrigger>
          <TabsTrigger value="billing">Facturación</TabsTrigger>
          <TabsTrigger value="security">Seguridad</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Información personal
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  JD
                </div>
                <div className="space-y-2">
                  <Button variant="outline" size="sm">
                    Cambiar foto
                  </Button>
                  <p className="text-sm text-gray-500">JPG, PNG o GIF. Máximo 2MB.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Nombre</Label>
                  <Input id="firstName" defaultValue="Juan" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Apellido</Label>
                  <Input id="lastName" defaultValue="Pérez" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="juan@ejemplo.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input id="phone" defaultValue="+34 600 123 456" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Empresa</Label>
                  <Input id="company" defaultValue="Mi Empresa SL" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Sitio web</Label>
                  <Input id="website" defaultValue="https://miempresa.com" />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-lg font-medium">Preferencias</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Tema de la aplicación</Label>
                      <p className="text-sm text-gray-500">Elige cómo quieres ver Bloosa</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant={theme === "light" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTheme("light")}
                      >
                        <Sun className="h-4 w-4 mr-1" />
                        Claro
                      </Button>
                      <Button
                        variant={theme === "dark" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTheme("dark")}
                      >
                        <Moon className="h-4 w-4 mr-1" />
                        Oscuro
                      </Button>
                      <Button
                        variant={theme === "system" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTheme("system")}
                      >
                        <Monitor className="h-4 w-4 mr-1" />
                        Sistema
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Idioma</Label>
                      <p className="text-sm text-gray-500">Idioma de la interfaz</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4" />
                      <span className="text-sm">Español</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Zona horaria</Label>
                      <p className="text-sm text-gray-500">Para programar publicaciones</p>
                    </div>
                    <span className="text-sm">Europe/Madrid (GMT+1)</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button>Guardar cambios</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="h-5 w-5" />
                Redes sociales conectadas
              </CardTitle>
              <p className="text-sm text-gray-600">Conecta tus cuentas para publicar directamente desde Bloosa</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {socialPlatforms.map((platform) => {
                const Icon = platform.icon
                return (
                  <div key={platform.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${platform.color}`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-medium">{platform.name}</h4>
                        <p className="text-sm text-gray-500">
                          {platform.connected ? "Conectado como @usuario" : "No conectado"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {platform.connected ? (
                        <>
                          <Badge variant="secondary" className="bg-green-100 text-green-700">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Conectado
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4 mr-1" />
                            Configurar
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-4 w-4 mr-1" />
                            Desconectar
                          </Button>
                        </>
                      ) : (
                        <Button size="sm">
                          <Plus className="h-4 w-4 mr-1" />
                          Conectar
                        </Button>
                      )}
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="h-5 w-5" />
                Claves de API
              </CardTitle>
              <p className="text-sm text-gray-600">Configura las claves de API para los servicios de IA</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {apiKeys.map((api) => (
                <div key={api.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-gray-100">
                      <Key className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">{api.name}</h4>
                      <p className="text-sm text-gray-500">{api.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="secondary"
                      className={api.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}
                    >
                      {api.status === "active" ? (
                        <>
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Activa
                        </>
                      ) : (
                        <>
                          <AlertCircle className="h-3 w-3 mr-1" />
                          Inactiva
                        </>
                      )}
                    </Badge>
                    <Button variant="outline" size="sm">
                      {api.status === "active" ? "Editar" : "Configurar"}
                    </Button>
                  </div>
                </div>
              ))}

              <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
                <Key className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-500 mb-2">¿Necesitas ayuda configurando las API keys?</p>
                <Button variant="outline" size="sm">
                  Ver documentación
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Preferencias de notificaciones
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Notificaciones por email</Label>
                    <p className="text-sm text-gray-500">Recibe actualizaciones importantes por correo</p>
                  </div>
                  <Switch
                    checked={notifications.email}
                    onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, email: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Notificaciones push</Label>
                    <p className="text-sm text-gray-500">Recibe notificaciones en tiempo real</p>
                  </div>
                  <Switch
                    checked={notifications.push}
                    onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, push: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Emails de marketing</Label>
                    <p className="text-sm text-gray-500">Tips, novedades y ofertas especiales</p>
                  </div>
                  <Switch
                    checked={notifications.marketing}
                    onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, marketing: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Actualizaciones del producto</Label>
                    <p className="text-sm text-gray-500">Nuevas funciones y mejoras</p>
                  </div>
                  <Switch
                    checked={notifications.updates}
                    onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, updates: checked }))}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-lg font-medium">Notificaciones de publicaciones</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Publicación exitosa</Label>
                      <p className="text-sm text-gray-500">Cuando una publicación se publica correctamente</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Error en publicación</Label>
                      <p className="text-sm text-gray-500">Cuando hay un problema al publicar</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Recordatorio de programación</Label>
                      <p className="text-sm text-gray-500">15 minutos antes de publicar</p>
                    </div>
                    <Switch />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button>Guardar preferencias</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Plan actual
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">Plan Pro</h3>
                    <p className="text-gray-600">Perfecto para equipos pequeños</p>
                  </div>
                  <Badge className="bg-purple-100 text-purple-700">Activo</Badge>
                </div>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl font-bold">€29</span>
                  <span className="text-gray-600">/mes</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Hasta 5 cuentas sociales</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>1000 publicaciones/mes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Analytics avanzados</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Soporte prioritario</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Próxima facturación</h4>
                  <p className="text-2xl font-bold">€29.00</p>
                  <p className="text-sm text-gray-500">15 de abril, 2024</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Método de pago</h4>
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-4 w-4" />
                    <span className="text-sm">•••• •••• •••• 4242</span>
                  </div>
                  <p className="text-sm text-gray-500">Visa que termina en 4242</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline">Cambiar plan</Button>
                <Button variant="outline">Actualizar pago</Button>
                <Button variant="outline">Ver historial</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Seguridad de la cuenta
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Cambiar contraseña</h4>
                    <p className="text-sm text-gray-500">Última actualización hace 3 meses</p>
                  </div>
                  <Button variant="outline">Cambiar</Button>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Autenticación de dos factores</h4>
                    <p className="text-sm text-gray-500">Añade una capa extra de seguridad</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="bg-red-100 text-red-700">
                      Desactivada
                    </Badge>
                    <Button variant="outline">Activar</Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Sesiones activas</h4>
                    <p className="text-sm text-gray-500">Gestiona dónde has iniciado sesión</p>
                  </div>
                  <Button variant="outline">Ver sesiones</Button>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-lg font-medium text-red-600">Zona de peligro</h3>
                <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                  <h4 className="font-medium text-red-800 mb-2">Eliminar cuenta</h4>
                  <p className="text-sm text-red-600 mb-4">
                    Esta acción no se puede deshacer. Se eliminarán permanentemente todos tus datos.
                  </p>
                  <Button variant="destructive" size="sm">
                    Eliminar cuenta
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
