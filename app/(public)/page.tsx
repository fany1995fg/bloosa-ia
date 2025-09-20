import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, MessageSquare, Calendar, BarChart3 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-fg">
      {/* Header */}
      <header className="border-b border-brand-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Image src="/brand/mark.svg" alt="Bloosa" width={32} height={32} className="w-8 h-8" />
              <span className="text-xl font-semibold text-brand-fg">Bloosa</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/auth/sign-in">
                <Button variant="ghost">Iniciar Sesión</Button>
              </Link>
              <Link href="/auth/sign-up">
                <Button>Comenzar Gratis</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-display font-display font-bold text-brand-fg mb-6 text-balance">
            Publica 10× más contenido con IA, sin aumentar tu equipo
          </h1>
          <p className="text-xl text-brand-fg-2 mb-8 text-pretty max-w-2xl mx-auto">
            Crea, aprueba y programa contenido multicanal en minutos, con costos de IA bajo control.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/sign-up">
              <Button size="lg" className="w-full sm:w-auto">
                Comenzar Gratis
              </Button>
            </Link>
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              Ver Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 bg-brand-bg-2">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-h2 font-semibold text-brand-fg mb-4">
              Todo lo que necesitas para escalar tu contenido
            </h2>
            <p className="text-lg text-brand-fg-2">Herramientas inteligentes que se adaptan a tu flujo de trabajo</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <MessageSquare className="w-8 h-8 text-brand-primary mb-2" />
                <CardTitle>Asistente tipo chat</CardTitle>
                <CardDescription>
                  Crea contenido conversando con IA. Genera posts, hashtags y estrategias en segundos.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Calendar className="w-8 h-8 text-brand-primary mb-2" />
                <CardTitle>Calendario con steppers</CardTitle>
                <CardDescription>
                  Programa y visualiza todo tu contenido. Workflow guiado paso a paso para cada publicación.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <BarChart3 className="w-8 h-8 text-brand-primary mb-2" />
                <CardTitle>Analytics HAPPY</CardTitle>
                <CardDescription>
                  Métricas que importan: tiempo ahorrado, costos de IA y impacto real en tu negocio.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-h2 font-semibold text-brand-fg mb-4">¿Por qué elegir Bloosa?</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-brand-success mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-brand-fg mb-1">Control total de costos</h3>
                  <p className="text-brand-fg-2">
                    Límites de tokens, contadores en tiempo real y presupuestos por proyecto.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-brand-success mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-brand-fg mb-1">Múltiples redes sociales</h3>
                  <p className="text-brand-fg-2">
                    Instagram, Facebook, LinkedIn, TikTok, X y YouTube desde una sola plataforma.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-brand-success mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-brand-fg mb-1">Templates de marca</h3>
                  <p className="text-brand-fg-2">Mantén consistencia visual y de tono en todas tus publicaciones.</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-brand-success mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-brand-fg mb-1">Integraciones poderosas</h3>
                  <p className="text-brand-fg-2">Conecta con Canva, CapCut, n8n y más herramientas de tu stack.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-brand-success mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-brand-fg mb-1">Colaboración en equipo</h3>
                  <p className="text-brand-fg-2">
                    Flujos de aprobación, comentarios y roles para equipos de marketing.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-brand-success mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-brand-fg mb-1">Seguridad empresarial</h3>
                  <p className="text-brand-fg-2">Logs sin PII, secretos enmascarados y cumplimiento de estándares.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-16 px-6 bg-brand-bg-2">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-h2 font-semibold text-brand-fg mb-4">Planes que crecen contigo</h2>
            <p className="text-lg text-brand-fg-2">Desde startups hasta empresas, tenemos el plan perfecto</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Starter</CardTitle>
                <CardDescription>Perfecto para emprendedores</CardDescription>
                <div className="text-h3 font-bold text-brand-fg mt-4">
                  $29<span className="text-base font-normal text-brand-fg-2">/mes</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-brand-fg-2">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-brand-success mr-2" />
                    50k tokens IA/mes
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-brand-success mr-2" />3 marcas
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-brand-success mr-2" />
                    Todas las redes
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-brand-success mr-2" />
                    Analytics básicos
                  </li>
                </ul>
                <Button className="w-full mt-6">Probar</Button>
              </CardContent>
            </Card>

            <Card className="border-brand-primary">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Pro</CardTitle>
                  <span className="bg-brand-primary text-white px-2 py-1 rounded text-xs">Popular</span>
                </div>
                <CardDescription>Para equipos en crecimiento</CardDescription>
                <div className="text-h3 font-bold text-brand-fg mt-4">
                  $99<span className="text-base font-normal text-brand-fg-2">/mes</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-brand-fg-2">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-brand-success mr-2" />
                    200k tokens IA/mes
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-brand-success mr-2" />
                    10 marcas
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-brand-success mr-2" />
                    Generador de anuncios
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-brand-success mr-2" />
                    Analytics avanzados
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-brand-success mr-2" />
                    Colaboración en equipo
                  </li>
                </ul>
                <Button className="w-full mt-6">Probar</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Enterprise</CardTitle>
                <CardDescription>Para grandes organizaciones</CardDescription>
                <div className="text-h3 font-bold text-brand-fg mt-4">Personalizado</div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-brand-fg-2">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-brand-success mr-2" />
                    Tokens ilimitados
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-brand-success mr-2" />
                    Marcas ilimitadas
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-brand-success mr-2" />
                    SSO y seguridad
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-brand-success mr-2" />
                    Soporte dedicado
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-brand-success mr-2" />
                    Integraciones custom
                  </li>
                </ul>
                <Button variant="outline" className="w-full mt-6 bg-transparent">
                  Contactar Ventas
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-h2 font-semibold text-brand-fg mb-4">¿Listo para 10× tu contenido?</h2>
          <p className="text-lg text-brand-fg-2 mb-8">Únete a cientos de marcas que ya están escalando con Bloosa</p>
          <Link href="/auth/sign-up">
            <Button size="lg">Comenzar Gratis - 50k Tokens Incluidos</Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-brand-border py-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Image src="/brand/mark.svg" alt="Bloosa" width={24} height={24} className="w-6 h-6" />
                <span className="font-semibold text-brand-fg">Bloosa</span>
              </div>
              <p className="text-sm text-brand-fg-2">Publica 10× más contenido con IA, sin aumentar tu equipo.</p>
            </div>

            <div>
              <h3 className="font-semibold text-brand-fg mb-3">Producto</h3>
              <ul className="space-y-2 text-sm text-brand-fg-2">
                <li>
                  <Link href="#" className="hover:text-brand-fg">
                    Características
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-brand-fg">
                    Precios
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-brand-fg">
                    Integraciones
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-brand-fg">
                    API
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-brand-fg mb-3">Empresa</h3>
              <ul className="space-y-2 text-sm text-brand-fg-2">
                <li>
                  <Link href="#" className="hover:text-brand-fg">
                    Sobre nosotros
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-brand-fg">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-brand-fg">
                    Carreras
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-brand-fg">
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-brand-fg mb-3">Soporte</h3>
              <ul className="space-y-2 text-sm text-brand-fg-2">
                <li>
                  <Link href="#" className="hover:text-brand-fg">
                    Centro de ayuda
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-brand-fg">
                    Documentación
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-brand-fg">
                    Estado del servicio
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-brand-fg">
                    Términos
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-brand-border mt-8 pt-8 text-center text-sm text-brand-fg-2">
            <p>&copy; 2024 Bloosa. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
