"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface Step {
  id: string
  title: string
  description?: string
  status: "upcoming" | "current" | "completed"
}

interface StepperProps {
  steps: Step[]
  currentStep: number
  className?: string
}

export function Stepper({ steps, currentStep, className }: StepperProps) {
  return (
    <div className={cn("w-full", className)}>
      {/* Desktop Stepper */}
      <div className="hidden md:block">
        <nav aria-label="Progress">
          <ol className="flex items-center">
            {steps.map((step, stepIdx) => (
              <li key={step.id} className={cn("relative", stepIdx !== steps.length - 1 && "pr-8 sm:pr-20")}>
                {/* Connector Line */}
                {stepIdx !== steps.length - 1 && (
                  <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div
                      className={cn("h-0.5 w-full", stepIdx < currentStep ? "bg-brand-primary" : "bg-brand-border")}
                    />
                  </div>
                )}

                {/* Step Circle */}
                <div className="relative flex h-8 w-8 items-center justify-center">
                  {stepIdx < currentStep ? (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                  ) : stepIdx === currentStep ? (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-brand-primary bg-brand-bg">
                      <span className="text-sm font-medium text-brand-primary">{stepIdx + 1}</span>
                    </div>
                  ) : (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-brand-border bg-brand-bg-2">
                      <span className="text-sm font-medium text-brand-fg-2">{stepIdx + 1}</span>
                    </div>
                  )}
                </div>

                {/* Step Label */}
                <div className="absolute top-10 left-1/2 transform -translate-x-1/2 text-center">
                  <p
                    className={cn("text-sm font-medium", stepIdx <= currentStep ? "text-brand-fg" : "text-brand-fg-2")}
                  >
                    {step.title}
                  </p>
                  {step.description && <p className="text-xs text-brand-fg-2 mt-1 max-w-24">{step.description}</p>}
                </div>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      {/* Mobile Progress Bar */}
      <div className="md:hidden">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-medium text-brand-fg">
            Paso {currentStep + 1} de {steps.length}
          </p>
          <p className="text-sm text-brand-fg-2">{Math.round(((currentStep + 1) / steps.length) * 100)}%</p>
        </div>
        <div className="w-full bg-brand-border rounded-full h-2">
          <div
            className="bg-brand-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
        <p className="text-sm font-medium text-brand-fg mt-2">{steps[currentStep]?.title}</p>
      </div>
    </div>
  )
}
