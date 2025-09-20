import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-brand-bg">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link href="/" className="inline-flex items-center text-brand-fg-2 hover:text-brand-fg mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver al inicio
        </Link>

        <div className="prose prose-invert max-w-none">
          <h1 className="text-3xl font-bold text-brand-fg mb-8">Términos y Condiciones</h1>

          <div className="space-y-6 text-brand-fg-2">
            <section>
              <h2 className="text-xl font-semibold text-brand-fg mb-4">1. Aceptación de los Términos</h2>
              <p>
                Al acceder y utilizar Bloosa, aceptas estar sujeto a estos términos y condiciones de uso. Si no estás de
                acuerdo con alguna parte de estos términos, no debes usar nuestro servicio.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-brand-fg mb-4">2. Descripción del Servicio</h2>
              <p>
                Bloosa es una plataforma de gestión de contenido para redes sociales que utiliza inteligencia artificial
                para ayudar a crear, programar y analizar contenido multicanal.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-brand-fg mb-4">3. Uso Aceptable</h2>
              <p>Te comprometes a:</p>
              <ul className="list-disc pl-6 mt-2">
                <li>Usar el servicio solo para fines legales y autorizados</li>
                <li>No violar los derechos de propiedad intelectual de terceros</li>
                <li>No usar el servicio para crear contenido ofensivo, ilegal o dañino</li>
                <li>Mantener la confidencialidad de tus credenciales de acceso</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-brand-fg mb-4">4. Propiedad Intelectual</h2>
              <p>
                El contenido generado a través de Bloosa te pertenece. Sin embargo, nos otorgas una licencia limitada
                para procesar y almacenar tu contenido con el fin de proporcionar nuestros servicios.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-brand-fg mb-4">5. Limitación de Responsabilidad</h2>
              <p>
                Bloosa se proporciona "tal como está" sin garantías de ningún tipo. No seremos responsables por daños
                directos, indirectos, incidentales o consecuentes que resulten del uso de nuestro servicio.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-brand-fg mb-4">6. Modificaciones</h2>
              <p>
                Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios entrarán en
                vigor inmediatamente después de su publicación en esta página.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-brand-fg mb-4">7. Contacto</h2>
              <p>Si tienes preguntas sobre estos términos, puedes contactarnos en: legal@bloosa.com</p>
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
