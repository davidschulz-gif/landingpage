'use client'

import React from 'react'
import { Check, X, Zap } from 'lucide-react'

interface ThreeDComparisonSectionProps {
  locale?: string
}

export function ThreeDComparisonSection({ locale = 'en' }: ThreeDComparisonSectionProps) {
  const isDe = locale === 'de'

  const comparisonRows = [
    {
      featureEn: 'Time to generate first rendering',
      featureDe: 'Dauer bis zum ersten Rendering',
      traditional: isDe ? '3 – 8 Stunden (Shader & Licht-Setup)' : '3 – 8 hours (Shaders & light setup)',
      typus: isDe ? '15 – 30 Sekunden' : '15 – 30 seconds',
      highlight: true
    },
    {
      featureEn: 'File Export Requirements',
      featureDe: 'Dateiexport-Aufwand',
      traditional: isDe ? 'Manuell FBX/OBJ/Collada exportieren' : 'Manual FBX/OBJ/Collada export files',
      typus: isDe ? '1-Klick Live Sync direkt aus CAD' : '1-click direct live sync from CAD',
      highlight: false
    },
    {
      featureEn: 'Hardware / GPU Demand',
      featureDe: 'Hardware- & GPU-Bedarf',
      traditional: isDe ? 'Teure Workstation / GPU-Renderfarmen' : 'Expensive workstations / GPU farms',
      typus: isDe ? '100% Browser WebGL – läuft auf jedem Laptop' : '100% browser WebGL – runs on any laptop',
      highlight: true
    },
    {
      featureEn: 'Surrounding City Context',
      featureDe: 'Städtebaulicher Umgebungskontext',
      traditional: isDe ? 'Mühsam von Hand nachmodellieren' : 'Tedious manual 3D modeling of neighbors',
      typus: isDe ? 'Google 3D Tiles weltweit mit 1 Klick' : 'Google 3D Tiles streamed anywhere on Earth',
      highlight: true
    },
    {
      featureEn: 'Iterating Camera Angles',
      featureDe: 'Blickwinkel ändern & iterieren',
      traditional: isDe ? 'Neues Rendering berechnen (30-60 Min.)' : 'Full re-render required (30-60 min each)',
      typus: isDe ? 'Kamera im Viewport drehen & sofort rendern' : 'Orbit camera in viewport & render instantly',
      highlight: false
    },
    {
      featureEn: 'Cost per Rendering View',
      featureDe: 'Kosten pro gerenderter Perspektive',
      traditional: isDe ? '€ 500 – € 2.500 (Visualisierungsbüro)' : '€ 500 – € 2,500 (External agency)',
      typus: isDe ? 'In TYPUS Flatrate-Credits enthalten' : 'Included in flexible TYPUS subscription',
      highlight: true
    }
  ]

  return (
    <section className="py-20 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white relative overflow-hidden border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 text-xs font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            <span>{isDe ? 'EFFIZIENZ-VERGLEICH' : 'WORKFLOW COMPARISON'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight" style={{ fontFamily: 'Arial, sans-serif' }}>
            {isDe
              ? 'Klassisches 3D-Rendering vs. TYPUS KI-Pipeline.'
              : 'Traditional 3D Visualization vs. TYPUS AI Cloud Engine.'}
          </h2>

          <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base md:text-lg leading-relaxed">
            {isDe
              ? 'Sehen Sie selbst, wie Architekturbüros ihre Visualisierungszeit von Tagen auf wenige Minuten reduzieren.'
              : 'See how modern architecture studios cut their visualization cycles from days to minutes.'}
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-xl bg-neutral-50 dark:bg-neutral-950">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 text-xs uppercase tracking-wider font-mono">
                <th className="py-5 px-6 font-bold text-neutral-500 dark:text-neutral-400">
                  {isDe ? 'Kriterium' : 'Criteria'}
                </th>
                <th className="py-5 px-6 font-bold text-neutral-500 dark:text-neutral-400">
                  {isDe ? 'Traditioneller 3D-Workflow' : 'Traditional 3D Workflow'}
                </th>
                <th className="py-5 px-6 font-bold bg-blue-600/10 text-blue-600 dark:text-blue-400">
                  {isDe ? 'TYPUS 3D View + KI' : 'TYPUS 3D View + AI'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 text-xs sm:text-sm">
              {comparisonRows.map((row, idx) => (
                <tr
                  key={idx}
                  className={`transition-colors ${
                    row.highlight
                      ? 'bg-blue-50/40 dark:bg-blue-950/20'
                      : 'hover:bg-neutral-100/50 dark:hover:bg-neutral-900/50'
                  }`}
                >
                  <td className="py-4 px-6 font-semibold text-neutral-900 dark:text-white">
                    {isDe ? row.featureDe : row.featureEn}
                  </td>
                  <td className="py-4 px-6 text-neutral-500 dark:text-neutral-400 flex items-center gap-2">
                    <X className="w-4 h-4 text-red-500 shrink-0" />
                    <span>{row.traditional}</span>
                  </td>
                  <td className="py-4 px-6 font-semibold text-neutral-900 dark:text-white bg-blue-600/5">
                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 font-bold" />
                      <span className="text-neutral-900 dark:text-white">{row.typus}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  )
}
