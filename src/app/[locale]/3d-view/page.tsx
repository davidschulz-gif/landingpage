'use client'

import React, { useState, useEffect } from 'react'
import { useLocale } from 'next-intl'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { NavbarDemo } from '@/components/adaptive-navbar-2'
import { FooterSection } from '@/components/footer-section'
import { ThreeDIframeShowcase } from '@/components/3d-view/three-d-iframe-showcase'
import { SoftwareIntegrationsSection } from '@/components/3d-view/software-integrations-section'
import { ThreeDFeaturesGrid } from '@/components/3d-view/three-d-features-grid'
import { ThreeDWorkflowSection } from '@/components/3d-view/three-d-workflow-section'
import { ThreeDComparisonSection } from '@/components/3d-view/three-d-comparison-section'
import { ThreeDFaqSection } from '@/components/3d-view/three-d-faq-section'
import { ManyChatPricingSection } from '@/components/manychat-pricing-section'
import { CornerSquares } from '@/components/common/corner-squares'
import { appUrl } from '@/lib/constants'
import {
  Box,
  Layers,
  Globe,
  Sparkles,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Calendar,
  Zap,
  Compass,
  Building2,
  Workflow,
  Cpu
} from 'lucide-react'

export default function ThreeDViewLandingPage() {
  const locale = useLocale()
  const isDe = locale === 'de'
  const [isClient, setIsClient] = useState(false)

  const CALENDAR_URL = 'https://calendar.app.google/DT1AnWNC7GQvDfJk8'

  useEffect(() => {
    setIsClient(true)
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="relative w-full bg-white dark:bg-neutral-950 min-h-screen flex flex-col justify-between selection:bg-blue-600/20 selection:text-blue-600 font-sans">
      
      <div>
        <NavbarDemo />

        {/* ── HERO SECTION ─────────────────────────────────────────── */}
        <section className="relative pt-32 sm:pt-40 pb-20 md:pb-28 overflow-hidden bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800">
          
          {/* Subtle Background Glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-blue-500/5 blur-[160px] pointer-events-none rounded-full" />
          <div className="absolute top-1/2 right-10 w-[450px] h-[350px] bg-emerald-500/5 blur-[140px] pointer-events-none rounded-full" />

          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="text-center max-w-5xl mx-auto space-y-6"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span>{isDe ? 'TYPUS 3D-VIEW & INTEGRATIONEN' : 'TYPUS 3D VIEW & CAD/BIM PIPELINE'}</span>
                <span className="text-neutral-400">·</span>
                <span className="text-blue-500 font-mono text-[11px]">Next-Gen WebGL</span>
              </div>

              {/* Main Headline */}
              <h1
                className="max-w-4xl mx-auto text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-neutral-950 dark:text-white leading-[1.08]"
                style={{ fontFamily: 'Arial, sans-serif' }}
              >
                {isDe ? (
                  <>
                    Vom 3D-Modell direkt zur{' '}
                    <span className="underline decoration-blue-500 underline-offset-8">
                      fotorealistischen KI.
                    </span>
                  </>
                ) : (
                  <>
                    From 3D CAD & BIM to{' '}
                    <span className="underline decoration-blue-500 underline-offset-8">
                      Photoreal AI.
                    </span>
                  </>
                )}
              </h1>

              {/* Subtitle */}
              <p className="text-neutral-600 dark:text-neutral-300 text-base sm:text-lg md:text-xl font-normal max-w-3xl mx-auto leading-relaxed">
                {isDe
                  ? 'Modelle aus Revit, Archicad, Rhino und SketchUp mit 1 Klick in den browserbasierten 3D-Viewport streamen. Mit Google 3D Tiles realitätsgetreu in der Umgebung platzieren und in Sekunden publikationsreife Visualisierungen rendern.'
                  : 'Stream models from Revit, Archicad, Rhino, and SketchUp directly into a browser-based 3D viewport. Geolocate with Google 3D Tiles and generate publication-ready architectural visualizations in seconds.'}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                <button
                  onClick={() => scrollToSection('viewport')}
                  className="px-6 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm flex items-center gap-2 shadow-lg hover:shadow-xl transition-all cursor-pointer"
                >
                  <Box className="w-4 h-4" />
                  <span>{isDe ? '3D-Viewport Ausprobieren' : 'Explore 3D Viewport'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => scrollToSection('integrations')}
                  className="px-6 py-3.5 rounded-full bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-bold text-sm border border-neutral-300 dark:border-neutral-700 transition cursor-pointer"
                >
                  <span>{isDe ? 'Software-Schnittstellen ansehen' : 'View Supported Software'}</span>
                </button>

                <a
                  href={CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full bg-transparent hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-600 dark:text-neutral-400 font-semibold text-sm transition flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{isDe ? 'Demo buchen' : 'Book a Demo'}</span>
                </a>

                <a
                  href={`${appUrl}/academy`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-bold text-sm border border-neutral-300 dark:border-neutral-700 transition flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{isDe ? 'Schritt für Schritt Anleitung' : 'Step-by-Step Guide'}</span>
                </a>

                <Link
                  href={`/${locale}/guides/${isDe ? '3d-modell-mit-ki-rendern' : 'render-3d-model-ai'}`}
                  className="px-6 py-3.5 rounded-full bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-bold text-sm border border-neutral-300 dark:border-neutral-700 transition flex items-center gap-2"
                >
                  <Globe className="w-4 h-4" />
                  <span>{isDe ? '3D-Kontext Anleitung' : '3D Context Guide'}</span>
                </Link>
              </div>

              {/* Key Trust Stats & Pills */}
              <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-neutral-500 dark:text-neutral-400 font-mono border-t border-neutral-200/60 dark:border-neutral-800/80 max-w-3xl mx-auto">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>{isDe ? '1-Klick Live Sync' : '1-Click Live Sync'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>{isDe ? 'BIM-Ebenen & Metadaten erhalten' : 'BIM Hierarchy Preserved'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>{isDe ? 'Google 3D Tiles Geodaten' : 'Google 3D Tiles GIS'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>{isDe ? 'Keine teure GPU nötig' : 'Zero Local GPU Needed'}</span>
                </div>
              </div>

            </motion.div>

          </div>
        </section>

        {/* ── INTERACTIVE 3D VIEWPORT IFRAME SHOWCASE ──────────────── */}
        <section id="viewport" className="py-16 md:py-24 bg-white dark:bg-neutral-950 relative border-b border-neutral-200 dark:border-neutral-800">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                <Box className="w-4 h-4" />
                <span>{isDe ? 'INTERAKTIVE VORSCHAU IM IFRAME' : 'LIVE 3D VIEWPORT IN IFRAME'}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-neutral-900 dark:text-white" style={{ fontFamily: 'Arial, sans-serif' }}>
                {isDe
                  ? 'Erleben Sie die 3D-Ansicht direkt in Aktion.'
                  : 'Experience the 3D Viewport Directly in Action.'}
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base leading-relaxed">
                {isDe
                  ? 'Drehen Sie das Architekturmodell, testen Sie Kameraperspektiven, schalten Sie Sonnenstände um und prüfen Sie BIM-Elemente. Genau so erleben Sie TYPUS im täglichen Entwurfsprozess.'
                  : 'Orbit the architectural model, test camera angles, simulate sun daylight, and inspect BIM element properties. Exactly how you experience TYPUS in your daily workflow.'}
              </p>
            </div>

            {/* Embedded Iframe Showcase */}
            {isClient && <ThreeDIframeShowcase locale={locale} />}

          </div>
        </section>

        {/* ── COMPREHENSIVE SOFTWARE INTEGRATIONS ─────────────────── */}
        <SoftwareIntegrationsSection locale={locale} />

        {/* ── 3D PRICING PLANS ────────────────────────────────────── */}
        <ManyChatPricingSection isStandalone={true} showOnly="3d" embedded={true} />

        {/* ── DEEP-DIVE CAPABILITIES GRID ──────────────────────────── */}
        <ThreeDFeaturesGrid locale={locale} />

        {/* ── 4-STEP WORKFLOW ──────────────────────────────────────── */}
        <ThreeDWorkflowSection locale={locale} />

        {/* ── COMPARISON TABLE ─────────────────────────────────────── */}
        <ThreeDComparisonSection locale={locale} />

        {/* ── FAQ SECTION ─────────────────────────────────────────── */}
        <ThreeDFaqSection locale={locale} />

        {/* ── FINAL CALL TO ACTION BANNER ──────────────────────────── */}
        <section className="py-20 bg-neutral-900 text-white relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-blue-600/10 blur-[150px] pointer-events-none rounded-full" />
          
          <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight" style={{ fontFamily: 'Arial, sans-serif' }}>
              {isDe
                ? 'Bereit, Ihre 3D-Modelle mit KI zum Leben zu erwecken?'
                : 'Ready to Bring Your 3D CAD & BIM Models to Life with AI?'}
            </h2>

            <p className="text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {isDe
                ? 'Schließen Sie sich hunderten führenden Architekturbüros an, die TYPUS für Wettbewerbe, Bauherrenpräsentationen und frühe Entwurfsphasen nutzen.'
                : 'Join hundreds of leading architecture firms using TYPUS for competitions, client reviews, and early-stage design exploration.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link
                href={`/${locale}/pricing/3d`}
                className="px-8 py-4 rounded-full bg-white text-neutral-900 hover:bg-neutral-100 font-bold text-sm flex items-center gap-2 shadow-xl hover:shadow-2xl transition"
              >
                <Box className="w-4 h-4 text-blue-600" />
                <span>{isDe ? '3D Pläne ab €49' : '3D Plans from €49'}</span>
              </Link>

              <a
                href={`${appUrl}/arch-3d`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm flex items-center gap-2 shadow-xl hover:shadow-2xl transition"
              >
                <span>{isDe ? 'Jetzt 3D Studio Starten' : 'Start 3D Studio'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-bold text-sm border border-neutral-700 transition flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>{isDe ? 'Live Demo für Büro vereinbaren' : 'Schedule Studio Demo'}</span>
              </a>
            </div>
          </div>
        </section>

      </div>

      <FooterSection />

    </div>
  )
}
