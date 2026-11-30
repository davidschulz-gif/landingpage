'use client'

import React from 'react'
import Image from 'next/image'
import {
  Sparkles,
  Layers,
  Globe,
  Sun,
  Camera,
  Scissors,
  CheckCircle2,
  Workflow,
  Cpu,
  ShieldCheck,
  Zap,
  Box
} from 'lucide-react'

interface ThreeDFeaturesGridProps {
  locale?: string
}

export function ThreeDFeaturesGrid({ locale = 'en' }: ThreeDFeaturesGridProps) {
  const isDe = locale === 'de'

  const features = [
    {
      num: '01',
      icon: Zap,
      titleEn: 'Real-Time Bi-Directional Cloud Streaming',
      titleDe: 'Echtzeit Cloud-Streaming & Synchronisation',
      descEn: 'Changes made in Revit, Rhino, or SketchUp update directly in your browser viewport in seconds via high-throughput WebSockets. No waiting for bulky exports.',
      descDe: 'Änderungen in Revit, Rhino oder SketchUp erscheinen per WebSocket in Sekunden im Browser-Viewport. Kein lästiges Warten auf manuelle Dateiexporte.',
      badgeEn: 'Zero Export Lag',
      badgeDe: 'Keine Exportzeiten',
      img: '/images/3d-view/speckle_01_connector.png'
    },
    {
      num: '02',
      icon: Globe,
      titleEn: 'Google Photorealistic 3D Tiles Geolocation',
      titleDe: 'Google 3D Tiles Georeferenzierung',
      descEn: 'Stream real-world photogrammetry and terrain elevations directly into the 3D viewport. Search any global address to contextualize your design with exact topological accuracy.',
      descDe: 'Streamen Sie reale Luftbilddaten und Geländetopografie direkt in den Viewport. Suchen Sie nach einer weltweiten Adresse und passen Sie das Gebäude millimetergenau ein.',
      badgeEn: 'Sub-Meter GIS Precision',
      badgeDe: 'Präzise Geodaten',
      img: '/images/3d-view/typus_3d_view_hero.png'
    },
    {
      num: '03',
      icon: Layers,
      titleEn: 'Selective BIM Hierarchy & Layer Isolation',
      titleDe: 'Selektive BIM-Hierarchie & Ebenenisolierung',
      descEn: 'Inspect floor-by-floor assemblies. Hide roofs to render interior floor plans, toggle structural columns, or isolate facade panels with 1-click BIM category filters.',
      descDe: 'Geschossweise Analyse: Blenden Sie Dächer für Innenraum-Renderings aus, isolieren Sie Tragstrukturen oder filtern Sie gezielt Fassadenelemente.',
      badgeEn: 'Full BIM Inspection',
      badgeDe: 'Volle BIM-Kontrolle',
      img: '/images/3d-view/speckle_03_workstation_louvre.png'
    },
    {
      num: '04',
      icon: Camera,
      titleEn: 'Multi-Angle Architectural Cameras & Ortho Slices',
      titleDe: 'Architektur-Kameras & Schnittperspektiven',
      descEn: 'Lock exact focal lengths, elevation views (Front, North, South), axonometrics, and section cuts. Every camera angle can be transformed into a finished render.',
      descDe: 'Exakte Brennweiten, Fassadenansichten (Nord, Süd, West), Axonometrien und Schnittansichten fixieren. Jeder Blickwinkel wird direkt zur fotorealistischen Visualisierung.',
      badgeEn: 'Dynamic Angles',
      badgeDe: 'Flexible Perspektiven',
      img: '/images/3d-view/typus_regional_prompts.png'
    },
    {
      num: '05',
      icon: Sun,
      titleEn: 'Daylight Simulation & Solar Orientation Studies',
      titleDe: 'Tageslichtsimulation & Sonnenstandsanalysen',
      descEn: 'Calibrate the solar azimuth and altitude based on time of day. Study cast shadows across building volumes, golden hour reflections, and evening twilight illumination.',
      descDe: 'Sonnenazimut und Sonnenhöhe exakt nach Tageszeit einstellen. Schattenwurf, Reflexionen der goldenen Stunde und abendliche Dämmerungsstimmung realistisch simulieren.',
      badgeEn: 'Accurate Shadows',
      badgeDe: 'Präziser Schattenwurf',
      img: '/images/3d-view/speckle_04_texture_library.png'
    },
    {
      num: '06',
      icon: Sparkles,
      titleEn: 'Direct AI Architectural Rendering Engine',
      titleDe: 'Direkte KI-Architektur-Rendering Engine',
      descEn: 'Powered by FLUX 2 Pro and GPT Image 2 models trained on architectural datasets. Preserves your exact structural proportions, window openings, and material finishes.',
      descDe: 'Angetrieben von speziell auf Architektur trainierten FLUX 2 Pro und GPT Image Modellen. Behält exakte Geometrien, Fensteröffnungen und Materialdetails verlässlich bei.',
      badgeEn: 'FLUX 2 Pro & GPT',
      badgeDe: 'FLUX 2 Pro & GPT',
      img: '/images/3d-view/typus_3d_render_result.png'
    }
  ]

  return (
    <section className="py-20 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white relative overflow-hidden border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isDe ? 'LEISTUNGSMERKMALE' : 'CORE CAPABILITIES'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight" style={{ fontFamily: 'Arial, sans-serif' }}>
            {isDe
              ? 'Konstruiert für Architekturbüros mit höchsten Ansprüchen.'
              : 'Engineered for High-Performance Architecture Studios.'}
          </h2>

          <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base md:text-lg leading-relaxed">
            {isDe
              ? 'Verbinden Sie die Präzision parametrischer BIM-Modelle mit der Schnelligkeit generativer KI-Visualisierung.'
              : 'Bridge the gap between precise parametric BIM engineering and instant generative AI architectural visualization.'}
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat) => {
            const Icon = feat.icon
            return (
              <div
                key={feat.num}
                className="rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/80 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Visual Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
                  <Image
                    src={feat.img}
                    alt={isDe ? feat.titleDe : feat.titleEn}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-[10px] font-mono font-bold text-white border border-white/20">
                    {isDe ? feat.badgeDe : feat.badgeEn}
                  </div>
                  <div className="absolute top-3 left-3 w-8 h-8 rounded-xl bg-blue-600/90 text-white flex items-center justify-center font-mono font-bold text-xs shadow-md">
                    {feat.num}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                      <Icon className="w-4 h-4" />
                      <span className="text-xs font-mono uppercase font-bold tracking-wider">
                        {isDe ? feat.badgeDe : feat.badgeEn}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white leading-snug">
                      {isDe ? feat.titleDe : feat.titleEn}
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {isDe ? feat.descDe : feat.descEn}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
