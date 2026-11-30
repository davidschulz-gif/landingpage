'use client'

import React, { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

interface ThreeDFaqSectionProps {
  locale?: string
}

export function ThreeDFaqSection({ locale = 'en' }: ThreeDFaqSectionProps) {
  const isDe = locale === 'de'
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      qEn: 'How does the Speckle Connector integrate with my existing CAD and BIM software?',
      qDe: 'Wie verbindet sich der Speckle Connector mit meiner bestehenden CAD- und BIM-Software?',
      aEn: 'Speckle integrates natively via official plugins for Revit, Rhino/Grasshopper, Archicad, SketchUp, Blender, and AutoCAD. When you make changes in your desktop software, simply send the model to your Speckle workspace. Typus connects via live webhooks to stream geometry updates directly into the browser viewport without manual file exports.',
      aDe: 'Speckle lässt sich über offizielle Plugins direkt in Revit, Rhino/Grasshopper, Archicad, SketchUp, Blender und AutoCAD einbinden. Änderungen im CAD-Modell senden Sie mit einem Klick an Ihren Speckle Workspace. Typus empfängt die Geometrie in Echtzeit per Webhook – ganz ohne manuellen Dateiexport.'
    },
    {
      qEn: 'Do I need to texture or assign materials in Revit or SketchUp beforehand?',
      qDe: 'Muss ich vorab Texturen oder Materialien in Revit oder SketchUp vergeben?',
      aEn: 'No! Even untextured white clay models or raw massing studies work flawlessly. Typus analyzes the BIM hierarchy, structure layers, and surface volumes. You can assign photorealistic architectural materials using Regional Prompts and our built-in Texture Library directly inside Typus.',
      aDe: 'Nein! Selbst untexturierte weiße Baumassen oder rohe Modelle funktionieren hervorragend. Typus analysiert die BIM-Hierarchie, Geschossebenen und Bauteilvolumen. Fotorealistische Materialien weisen Sie über regionale Prompts und die integrierte Texturbibliothek direkt in Typus zu.'
    },
    {
      qEn: 'What direct file formats are supported if I don’t use a desktop plugin?',
      qDe: 'Welche Dateiformate werden unterstützt, wenn ich kein Desktop-Plugin nutze?',
      aEn: 'You can directly upload standard 3D formats including IFC (IFC 2x3, IFC 4, IFC 4.3), GLB, glTF, OBJ, and FBX directly from the "Upload Model" button in your project dashboard.',
      aDe: 'Sie können gängige 3D-Formate wie IFC (IFC 2x3, IFC 4, IFC 4.3), GLB, glTF, OBJ und FBX direkt über den "Upload Model" Button in Ihrer Projektübersicht hochladen.'
    },
    {
      qEn: 'How does Google Photorealistic 3D Tiles geolocation work?',
      qDe: 'Wie funktioniert die Google Photorealistic 3D Tiles Geolocation?',
      aEn: 'Typus streams Google 3D Photorealistic Tiles directly into the WebGL viewport. Search any global address or city coordinate. The Auto-Snap algorithm detects topographical ground elevation, while Scale, Rotation, and 1-Meter Nudge pads let you calibrate alignment with pinpoint accuracy.',
      aDe: 'Typus streamt fotorealistische Google 3D-Kacheln direkt in den Viewport. Suchen Sie nach einer weltweiten Adresse oder Stadt. "Auto-Snap" erkennt Geländehöhen automatisch; mit Skalierung, Drehung und 1-Meter-Feinjustierung passen Sie das Gebäude exakt in das Grundstück ein.'
    },
    {
      qEn: 'Do I need a high-end graphics workstation to run the 3D viewport?',
      qDe: 'Benötige ich eine teure Grafik-Workstation für den 3D-Viewport?',
      aEn: 'No. The 3D viewport runs entirely on standard WebGL 2.0 in modern browsers (Chrome, Safari, Edge, Firefox) on standard laptops, MacBooks, and even iPads. Heavy AI rendering is processed in high-performance cloud GPU clusters.',
      aDe: 'Nein. Der 3D-Viewport läuft vollständig über WebGL 2.0 im Browser (Chrome, Safari, Edge, Firefox) auf herkömmlichen Laptops, MacBooks oder iPads. Die aufwändige KI-Rendering-Berechnung erfolgt in unseren Hochleistungs-GPU-Clustern in der Cloud.'
    },
    {
      qEn: 'Are my architectural BIM models and proprietary designs kept private and secure?',
      qDe: 'Bleiben meine BIM-Modelle und Entwürfe datenschutzkonform und vertraulich?',
      aEn: 'Yes. All models, geometry, and prompt data are encrypted in transit (TLS 1.3) and at rest (AES-256). We operate on EU-based infrastructure in compliance with GDPR. Your designs are never used to train public models without your explicit consent.',
      aDe: 'Ja. Alle Modelle, Geometriedaten und Prompts werden nach höchsten Sicherheitsstandards (TLS 1.3 & AES-256) verschlüsselt. Wir arbeiten auf DSGVO-konformer EU-Infrastruktur. Ihre Entwürfe werden niemals ohne Ihre ausdrückliche Zustimmung zum Trainieren öffentlicher Modelle verwendet.'
    }
  ]

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section className="py-20 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white relative overflow-hidden border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{isDe ? 'HÄUFIG GESTELLTE FRAGEN' : 'FAQ'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-normal tracking-tight" style={{ fontFamily: 'Arial, sans-serif' }}>
            {isDe
              ? 'Alles, was Sie über 3D-View & Schnittstellen wissen müssen.'
              : 'Everything You Need to Know About 3D View & Integrations.'}
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden shadow-2xs transition-all"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-bold text-sm sm:text-base text-neutral-900 dark:text-white">
                    {isDe ? faq.qDe : faq.qEn}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 bg-blue-600 text-white dark:bg-blue-600' : 'text-neutral-500'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed border-t border-neutral-100 dark:border-neutral-800/80 pt-4">
                    {isDe ? faq.aDe : faq.aEn}
                  </div>
                )}
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
