"use client"

import { useState } from "react"
import { ChatAssistant } from "@/components/chat-assistant"
import { TrendingUp, Calendar, Clock, Zap, Activity, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function DashboardPage() {
  const [stats] = useState({
    postsCreated: 24,
    postsScheduled: 8,
    tokensUsed: 12500,
    tokensLimit: 50000,
    timesSaved: 18,
  })

  return (
    <div className="flex h-full">
      <div className="flex-1 flex flex-col">
        {/* Welcome Header */}
        <div className="p-6 border-b border-brand-border bg-brand-bg-2">
          <h1 className="text-2xl font-semibold text-brand-fg mb-2">¿Qué quieres crear hoy?</h1>
          <p className="text-brand-fg-2">Usa el asistente IA para generar contenido increíble o revisa tu progreso</p>
        </div>

        {/* Chat Interface - Main Focus */}
        <div className="flex-1 p-6">
          <ChatAssistant />
        </div>
      </div>

      <div className="w-80 border-l border-brand-border bg-brand-bg-2 flex flex-col">
        {/* Quick Stats */}
        <div className="p-4 border-b border-brand-border">
          <h3 className="text-sm font-medium text-brand-fg mb-3">Resumen Rápido</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-brand-bg rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-brand-fg-2">Posts Creados</span>
                <TrendingUp className="w-3 h-3 text-brand-success" />
              </div>
              <div className="text-lg font-semibold text-brand-fg">{stats.postsCreated}</div>
              <div className="text-xs text-brand-success">+12% este mes</div>
            </div>

            <div className="bg-brand-bg rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-brand-fg-2">Programados</span>
                <Calendar className="w-3 h-3 text-brand-info" />
              </div>
              <div className="text-lg font-semibold text-brand-fg">{stats.postsScheduled}</div>
              <div className="text-xs text-brand-fg-2">próximos 7 días</div>
            </div>
          </div>

          <div className="mt-3 bg-brand-bg rounded-lg p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-brand-fg-2">Tokens IA</span>
              <Zap className="w-3 h-3 text-brand-primary" />
            </div>
            <div className="text-sm font-semibold text-brand-fg">
              {stats.tokensUsed.toLocaleString()}
              <span className="text-xs font-normal text-brand-fg-2">/{stats.tokensLimit.toLocaleString()}</span>
            </div>
            <div className="w-full bg-brand-border rounded-full h-1.5 mt-2">
              <div
                className="bg-brand-primary h-1.5 rounded-full"
                style={{ width: `${(stats.tokensUsed / stats.tokensLimit) * 100}%` }}
              />
            </div>
          </div>

          <div className="mt-3 bg-brand-bg rounded-lg p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-brand-fg-2">Tiempo Ahorrado</span>
              <Clock className="w-3 h-3 text-brand-secondary" />
            </div>
            <div className="text-lg font-semibold text-brand-fg">{stats.timesSaved}h</div>
            <div className="text-xs text-brand-secondary">este mes</div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="flex-1 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-brand-fg">Actividad Reciente</h3>
            <Link href="/analytics">
              <Button variant="ghost" size="sm" className="text-xs">
                Ver todo <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-2 rounded-lg hover:bg-brand-bg transition-colors">
              <div className="w-2 h-2 bg-brand-success rounded-full mt-2" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-brand-fg">Post publicado en Instagram</p>
                <p className="text-xs text-brand-fg-2">Hace 2 horas</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-2 rounded-lg hover:bg-brand-bg transition-colors">
              <div className="w-2 h-2 bg-brand-info rounded-full mt-2" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-brand-fg">Post programado para LinkedIn</p>
                <p className="text-xs text-brand-fg-2">Hace 4 horas</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-2 rounded-lg hover:bg-brand-bg transition-colors">
              <div className="w-2 h-2 bg-brand-warning rounded-full mt-2" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-brand-fg">Contenido generado con IA</p>
                <p className="text-xs text-brand-fg-2">Hace 6 horas</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-2 rounded-lg hover:bg-brand-bg transition-colors">
              <div className="w-2 h-2 bg-brand-primary rounded-full mt-2" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-brand-fg">Nueva marca configurada</p>
                <p className="text-xs text-brand-fg-2">Ayer</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-2 rounded-lg hover:bg-brand-bg transition-colors">
              <div className="w-2 h-2 bg-brand-secondary rounded-full mt-2" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-brand-fg">API de OpenAI conectada</p>
                <p className="text-xs text-brand-fg-2">Hace 2 días</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions Footer */}
        <div className="p-4 border-t border-brand-border">
          <Link href="/analytics">
            <Button variant="outline" size="sm" className="w-full justify-between bg-transparent">
              <span>Ver Analytics Completo</span>
              <Activity className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
