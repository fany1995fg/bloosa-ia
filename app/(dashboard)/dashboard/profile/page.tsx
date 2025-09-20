"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { User, Key, CreditCard } from "lucide-react"

export default function ProfilePage() {
  const [user, setUser] = useState({
    name: "Usuario Demo",
    email: "demo@bloosa.com",
    plan: "Pro",
    tokensUsed: 12500,
    tokensLimit: 200000,
    billingCycle: "monthly",
  })
  const { toast } = useToast()

  const handleSaveProfile = () => {
    toast({
      title: "Perfil actualizado",
      description: "Tus cambios han sido guardados correctamente.",
    })
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-h1 font-semibold text-brand-fg mb-2">Configuración</h1>
        <p className="text-brand-fg-2">Gestiona tu cuenta y preferencias</p>
      </div>

      <Tabs defaultValue="account" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="account">Cuenta</TabsTrigger>
          <TabsTrigger value="profile">Perfil</TabsTrigger>
          <TabsTrigger value="billing">Facturación</TabsTrigger>
          <TabsTrigger value="notifications">Notificaciones</TabsTrigger>
        </TabsList>

        <TabsContent value="account" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Información de la Cuenta
              </CardTitle>
              <CardDescription>Actualiza tu información personal</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-fg">Nombre</label>
                  <Input value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-fg">Email</label>
                  <Input value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} />
                </div>
              </div>
              <Button onClick={handleSaveProfile}>Guardar Cambios</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="w-5 h-5" />
                Seguridad
              </CardTitle>
              <CardDescription>Gestiona tu contraseña y seguridad</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline">Cambiar Contraseña</Button>
              <Button variant="outline">Configurar 2FA</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Preferencias de Perfil</CardTitle>
              <CardDescription>Personaliza tu experiencia en Bloosa</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-brand-fg">Zona Horaria</label>
                <select className="w-full p-2 border border-brand-border rounded-md bg-brand-bg-2 text-brand-fg">
                  <option>America/Lima (UTC-5)</option>
                  <option>America/Mexico_City (UTC-6)</option>
                  <option>America/New_York (UTC-5)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-brand-fg">Idioma</label>
                <select className="w-full p-2 border border-brand-border rounded-md bg-brand-bg-2 text-brand-fg">
                  <option>Español</option>
                  <option>English</option>
                </select>
              </div>
              <Button onClick={handleSaveProfile}>Guardar Preferencias</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Plan Actual
              </CardTitle>
              <CardDescription>Gestiona tu suscripción y uso</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-brand-fg">Plan {user.plan}</h3>
                  <p className="text-sm text-brand-fg-2">Facturación mensual</p>
                </div>
                <Badge variant="secondary">Activo</Badge>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-brand-fg-2">Tokens utilizados</span>
                  <span className="text-brand-fg">
                    {user.tokensUsed.toLocaleString()} / {user.tokensLimit.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-brand-border rounded-full h-2">
                  <div
                    className="bg-brand-primary h-2 rounded-full"
                    style={{ width: `${(user.tokensUsed / user.tokensLimit) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline">Cambiar Plan</Button>
                <Button variant="outline">Ver Historial</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Preferencias de Notificaciones</CardTitle>
              <CardDescription>Controla qué notificaciones recibes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-brand-fg">Posts publicados</h4>
                    <p className="text-sm text-brand-fg-2">Recibe notificaciones cuando se publique contenido</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-brand-fg">Límite de tokens</h4>
                    <p className="text-sm text-brand-fg-2">Alerta cuando alcances el 80% de tu límite</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-brand-fg">Nuevas funciones</h4>
                    <p className="text-sm text-brand-fg-2">Entérate de las últimas actualizaciones</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
              </div>
              <Button onClick={handleSaveProfile}>Guardar Notificaciones</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
