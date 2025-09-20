import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-brand-bg">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link href="/" className="inline-flex items-center text-brand-fg-2 hover:text-brand-fg mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver al inicio
        </Link>

        <div className="prose prose-invert max-w-none">
          <h1 className="text-3xl font-bold text-brand-fg mb-8">Política de Privacidad</h1>

          <div className="space-y-6 text-brand-fg-2">
            <section>
              <h2 className="text-xl font-semibold text-brand-fg mb-4">1. Información que Recopilamos</h2>
              <p>Recopilamos la siguiente información:</p>
              <ul className="list-disc pl-6 mt-2">
                <li>
                  <strong>Información de cuenta:</strong> Email, nombre, información de perfil
                </li>
                <li>
                  <strong>Contenido:</strong> Posts, imágenes y texto que creas en nuestra plataforma
                </li>
                <li>
                  <strong>Datos de uso:</strong> Cómo interactúas con nuestro servicio
                </li>
                <li>
                  <strong>Información técnica:</strong> Dirección IP, tipo de navegador, dispositivo
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-brand-fg mb-4">2. Cómo Usamos tu Información</h2>
              <p>Utilizamos tu información para:</p>
              <ul className="list-disc pl-6 mt-2">
                <li>Proporcionar y mejorar nuestros servicios</li>
                <li>Generar contenido personalizado con IA</li>
                <li>Comunicarnos contigo sobre tu cuenta</li>
                <li>Analizar el uso de la plataforma</li>
                <li>Cumplir con obligaciones legales</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-brand-fg mb-4">3. Compartir Información</h2>
              <p>No vendemos tu información personal. Podemos compartir información en casos limitados:</p>
              <ul className="list-disc pl-6 mt-2">
                <li>Con proveedores de servicios que nos ayudan a operar la plataforma</li>
                <li>Cuando sea requerido por ley</li>
                <li>Para proteger nuestros derechos o los de otros usuarios</li>
                <li>Con tu consentimiento explícito</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-brand-fg mb-4">4. Seguridad de Datos</h2>
              <p>
                Implementamos medidas de seguridad técnicas y organizativas para proteger tu información contra acceso
                no autorizado, alteración, divulgación o destrucción.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-brand-fg mb-4">5. Tus Derechos</h2>
              <p>Tienes derecho a:</p>
              <ul className="list-disc pl-6 mt-2">
                <li>Acceder a tu información personal</li>
                <li>Corregir información inexacta</li>
                <li>Solicitar la eliminación de tu información</li>
                <li>Portabilidad de datos</li>
                <li>Retirar el consentimiento en cualquier momento</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-brand-fg mb-4">6. Cookies y Tecnologías Similares</h2>
              <p>
                Utilizamos cookies y tecnologías similares para mejorar tu experiencia, analizar el uso de la plataforma
                y personalizar el contenido.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-brand-fg mb-4">7. Retención de Datos</h2>
              <p>
                Conservamos tu información personal solo durante el tiempo necesario para cumplir con los fines
                descritos en esta política o según lo requiera la ley.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-brand-fg mb-4">8. Contacto</h2>
              <p>
                Si tienes preguntas sobre esta política de privacidad o quieres ejercer tus derechos, contáctanos en:
                privacy@bloosa.com
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-brand-border">
            <p className="text-sm text-brand-fg-2">Última actualización: {new Date().toLocaleDateString("es-ES")}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
