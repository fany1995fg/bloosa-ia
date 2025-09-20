import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { prompt, provider = "gemini", model, temperature = 0.7 } = await request.json()

    // Mock AI generation with streaming simulation
    const mockContent = {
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

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return NextResponse.json({
      content: mockContent,
      metadata: {
        provider,
        model: model || (provider === "openai" ? "gpt-4" : "gemini-pro"),
        tokens_used: Math.floor(Math.random() * 1000) + 500,
        cost_estimate: Math.random() * 0.05 + 0.01,
        processing_time: Math.random() * 2 + 1,
      },
    })
  } catch (error) {
    console.error("AI Generation Error:", error)
    return NextResponse.json({ error: "Error generating content" }, { status: 500 })
  }
}
