'use client'

import React from 'react'
import {
  UploadCloud,
  Compass,
  Palette,
  Sparkles,
  ArrowRight,
  CheckCircle2
} from 'lucide-react'

interface ThreeDWorkflowSectionProps {
  locale?: string
}

export function ThreeDWorkflowSection({ locale = 'en' }: ThreeDWorkflowSectionProps) {
  const isDe = locale === 'de'

  const steps = [
    {
      num: '01',
      icon: UploadCloud,
      titleEn: 'Connect CAD / BIM Software',
      titleDe: 'CAD / BIM verbinden',
      descEn: 'Install the official Speckle plugin in Revit, Archicad, Rhino, or SketchUp. Or simply drag & drop your IFC, GLB, or OBJ model into your project dashboard.',
      descDe: 'Installieren Sie das offizielle Plugin in Revit, Archicad, Rhino oder SketchUp. Oder ziehen Sie Ihre IFC-, GLB- oder OBJ-Datei einfach per Drag & Drop ins Dashboard.'
    },
    {
      num: '02',
      icon: Compass,
      titleEn: 'Orbit & Geolocate in 3D Viewport',
      titleDe: '3D-Viewport & Georeferenzierung',
      descEn: 'Inspect building proportions in the interactive WebGL viewport. Search any real-world address to stream Google 3D Tiles and auto-snap to topological ground elevation.',
      descDe: 'Modellproportionen im WebGL-Viewport untersuchen. Weltweite Adresse suchen, um fotorealistische Google 3D Tiles zu streamen und automatisch am Gelände einzurasten.'
    },
    {
      num: '03',
      icon: Palette,
      titleEn: 'Assign Materials & Choose Perspectives',
      titleDe: 'Materialien zuweisen & Blickwinkel wählen',
      descEn: 'Pick architectural camera views (eye-level street view, axonometric, or dramatic aerial). Tag surfaces with materials from our certified building catalog.',
      descDe: 'Architektur-Perspektiven fixieren (Augenhöhe, Axonometrie oder Vogelperspektive). Oberflächen gezielt mit Baustoffen aus dem Materialkatalog belegen.'
    },
    {
      num: '04',
      icon: Sparkles,
      titleEn: 'Generate 4K Photoreal Render in Seconds',
      titleDe: '4K-Visualisierung in Sekunden rendern',
      descEn: 'Hit "Render with AI". In under 30 seconds, FLUX 2 Pro transforms your 3D wireframe or clay model into an ultra-photorealistic presentation visual.',
      descDe: 'Klicken Sie auf "Render with AI". In unter 30 Sekunden verwandelt FLUX 2 Pro das 3D-Modell in eine publikationsreife Architekturvisualisierung.'
    }
  ]

  return (
    <section className="py-20 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white relative overflow-hidden border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
            <span>{isDe ? 'WORKFLOW & PROZESS' : 'SEAMLESS PIPELINE'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight" style={{ fontFamily: 'Arial, sans-serif' }}>
            {isDe
              ? 'Vom 3D-Entwurf zum fotorealistischen Rendering in 4 Schritten.'
              : 'From 3D Design to Photoreal Presentation in 4 Simple Steps.'}
          </h2>

          <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base md:text-lg leading-relaxed">
            {isDe
              ? 'Keine Tage mehr für manuelle Render-Setups, Shader-Konfigurationen und endlose Renderfarmen.'
              : 'Say goodbye to tedious UV mapping, complex shader nodes, and multi-hour cloud render queues.'}
          </p>
        </div>

        {/* 4 Steps Stepper */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <div
                key={step.num}
                className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between relative group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-blue-600/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-2xl font-mono font-bold text-neutral-300 dark:text-neutral-700">
                      {step.num}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-neutral-900 dark:text-white leading-snug">
                    {isDe ? step.titleDe : step.titleEn}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {isDe ? step.descDe : step.descEn}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isDe ? 'Automatisiert & Intuitiv' : 'Automated & Fast'}</span>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
