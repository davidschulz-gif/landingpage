'use client'

import React from 'react'
import { useLocale } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { NavbarDemo } from '@/components/adaptive-navbar-2'
import { FooterSection } from '@/components/footer-section'
import { CornerSquares } from '@/components/common/corner-squares'
import { ArrowLeft, ArrowRight, PlayCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const TUTORIAL_VIDEO_URL =
  'https://typus-ai.s3.eu-central-1.amazonaws.com/tutorials/tutorial_01.mp4'

export default function TutorialsPage() {
  const locale = useLocale()
  const isDe = locale === 'de'

  return (
    <div className="relative w-full bg-[#FFFFFF] min-h-screen flex flex-col justify-between">
      <div>
        <NavbarDemo />

        <main className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto space-y-10">
            <div>
              <Link
                href="/"
                className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-black transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                {isDe ? 'Zurück zur Startseite' : 'Back to Home'}
              </Link>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="text-center space-y-4 max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-200 text-xs font-bold uppercase tracking-wider text-neutral-800">
                <PlayCircle className="w-4 h-4 text-black" />
                <span>{isDe ? 'VIDEO-TUTORIALS' : 'VIDEO TUTORIALS'}</span>
              </div>

              <h1 className="heading-primary leading-tight">
                {isDe ? 'Typus Tutorials' : 'Typus Tutorials'}
              </h1>

              <p className="text-neutral-600 text-sm sm:text-base md:text-lg leading-relaxed font-sans">
                {isDe
                  ? 'Erfahren Sie Schritt für Schritt, wie Sie Ihre Skizzen, CAD-Dateien und 3D-Modelle mit Typus.AI in fotorealistische Architekturvisualisierungen verwandeln.'
                  : 'Learn step by step how to transform your sketches, CAD files, and 3D models into photorealistic architectural visualizations with Typus.AI.'}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="relative bg-white border border-neutral-200 rounded-3xl shadow-[0_24px_60px_-20px_rgba(0,0,0,0.12)] overflow-hidden"
            >
              <CornerSquares />

              <div className="px-6 py-4 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-neutral-50/70">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-black text-white text-[10px] font-bold uppercase tracking-widest shrink-0">
                    Tutorial 01
                  </span>
                  <h2 className="text-sm sm:text-base font-bold text-neutral-900 font-sans">
                    {isDe
                      ? 'Team & Workspace mit mehreren Plätzen nutzen und verwalten'
                      : 'How to Use & Manage Your Team and Multi-Seat Workspace'}
                  </h2>
                </div>
              </div>

              <div className="relative aspect-video w-full bg-black">
                <video
                  src={TUTORIAL_VIDEO_URL}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain"
                >
                  {isDe
                    ? 'Ihr Browser unterstützt das Video-Tag nicht.'
                    : 'Your browser does not support the video tag.'}
                </video>
              </div>

              <div className="px-6 py-5 bg-white border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-neutral-600 font-sans text-center sm:text-left">
                  {isDe
                    ? 'Bereit, Ihre eigenen Entwürfe direkt auszuprobieren?'
                    : 'Ready to try visualizing your own designs right away?'}
                </p>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-black text-white hover:bg-neutral-800 text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
                >
                  <span>
                    {isDe ? 'Jetzt kostenlos testen' : 'Test now for free'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </main>
      </div>

      <FooterSection />
    </div>
  )
}
