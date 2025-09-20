import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-general-sans",
})

export const metadata: Metadata = {
  title: "Bloosa - Publica 10× más contenido con IA",
  description: "Crea, aprueba y programa contenido multicanal en minutos, con costos de IA bajo control.",
  keywords: ["social media", "AI", "content creation", "scheduling", "marketing"],
  authors: [{ name: "Bloosa Team" }],
  openGraph: {
    title: "Bloosa - Publica 10× más contenido con IA",
    description: "Crea, aprueba y programa contenido multicanal en minutos, con costos de IA bajo control.",
    type: "website",
    locale: "es_ES",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${inter.variable} antialiased`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
