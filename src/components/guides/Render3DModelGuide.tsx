'use client'

import React, { useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import Link from 'next/link'
import { NavbarDemo } from '@/components/adaptive-navbar-2'
import { FooterSection } from '@/components/footer-section'
import { appUrl } from '@/lib/constants'
import {
  Layers,
  Sparkles,
  Globe,
  ArrowLeft,
  ArrowRight,
  Clock,
  Cpu,
  Zap,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'

interface Render3DModelGuideProps {
  defaultLang?: 'en' | 'de'
}

export function Render3DModelGuide({ defaultLang }: Render3DModelGuideProps) {
  const locale = useLocale()
  const activeLang: 'en' | 'de' = defaultLang || (locale === 'de' ? 'de' : 'en')
  const isDe = activeLang === 'de'
  const t = useTranslations('Render3DModelGuide')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaq((prev) => (prev === index ? null : index))
  }

  const faqKeys = ['speckle', 'materials', 'formats', 'geolocation', 'models'] as const

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-neutral-900 flex flex-col font-sans">
      <NavbarDemo />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-16 sm:pb-24 space-y-12">
        {/* Top Sub-bar: Back + Language Switcher + App CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
          <div className="flex items-center gap-3">
            <Link
              href={`/${locale}/3d-view`}
              className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-neutral-900 transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 mr-1.5 group-hover:-translate-x-1 transition-transform" />
              <span>{t('topBar.backTo3dView')}</span>
            </Link>
            <span className="hidden sm:inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 uppercase tracking-wider">
              {t('topBar.badge')}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Separate EN / DE route switcher */}
            <div className="flex items-center rounded-lg p-0.5 bg-neutral-100 border border-neutral-200 text-xs font-semibold">
              <Link
                href="/en/guides/render-3d-model-ai"
                className={`px-2.5 py-1 rounded-md transition-all ${
                  !isDe
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                EN
              </Link>
              <Link
                href="/de/guides/3d-modell-mit-ki-rendern"
                className={`px-2.5 py-1 rounded-md transition-all ${
                  isDe
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                DE
              </Link>
            </div>

            <a
              href={`${appUrl}/speckle`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-xs"
            >
              <span>{t('topBar.open3dView')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Article Header */}
        <section className="space-y-4 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs font-medium text-neutral-500">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              <span>{t('header.readTime')}</span>
            </span>
            <span>•</span>
            <span>
              {t('header.officialGuide')}
            </span>
            <span>•</span>
            <span>{t('header.updated')}</span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-neutral-950 leading-[1.16]"
            style={{ fontFamily: 'Arial, sans-serif' }}
          >
            {t('header.title')}
          </h1>

          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-3xl">
            {t('header.subtitle')}
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-left">
            <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-neutral-900">10–15s</div>
                <div className="text-[10px] text-neutral-500 truncate">
                  {t('metrics.renderSpeed')}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Globe className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-neutral-900">Google 3D Tiles</div>
                <div className="text-[10px] text-neutral-500 truncate">
                  {t('metrics.topography')}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-neutral-900">{t('metrics.groupingsTitle')}</div>
                <div className="text-[10px] text-neutral-500 truncate">
                  {t('metrics.groupingsSubtitle')}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Cpu className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-neutral-900">{t('metrics.webhookTitle')}</div>
                <div className="text-[10px] text-neutral-500 truncate">
                  {t('metrics.webhookSubtitle')}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hero Workstation Overview Screenshot */}
        <section className="space-y-3">
          <div className="relative group rounded-2xl overflow-hidden border border-neutral-200 shadow-lg bg-neutral-100">
            <img
              src="/images/3d-view/speckle_03_workstation_louvre.png"
              alt={t('figures.fig1Alt')}
              className="w-full h-auto object-cover transform transition-transform duration-500 group-hover:scale-[1.01]"
            />
          </div>
          <p className="text-xs text-center text-neutral-500 italic">
            {t('figures.fig1Caption')}
          </p>
        </section>

        {/* Introduction Narrative */}
        <section className="text-sm sm:text-base text-neutral-700 leading-relaxed space-y-4">
          <p>{t('intro.p1')}</p>
          <p>
            {t.rich('intro.p2', {
              strong: (chunks) => <strong>{chunks}</strong>,
            })}
          </p>
        </section>

        {/* Detailed Step-by-Step Workflow */}
        <section className="space-y-12">
          <div className="border-b border-neutral-200 pb-3">
            <h2 className="text-xl sm:text-2xl font-normal tracking-tight text-neutral-950 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <span>{t('workflow.heading')}</span>
            </h2>
          </div>

          {/* STEP 1 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                1
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-950">
                {t('workflow.step1.title')}
              </h3>
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed pl-11">
              {t('workflow.step1.body')}
            </p>

            <div className="pl-0 sm:pl-11 pt-2">
              <div className="rounded-xl overflow-hidden border border-neutral-200 shadow-sm bg-white">
                <img
                  src="/images/3d-view/speckle_01_connector.png"
                  alt={t('figures.fig2Alt')}
                  className="w-full h-auto object-cover"
                />
              </div>
              <p className="text-[11px] text-center text-neutral-500 italic pt-2">
                {t('figures.fig2Caption')}
              </p>
            </div>
          </div>

          {/* STEP 2 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                2
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-950">
                {t('workflow.step2.title')}
              </h3>
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed pl-11">
              {t('workflow.step2.body')}
            </p>

            <div className="pl-0 sm:pl-11 pt-2">
              <div className="rounded-xl overflow-hidden border border-neutral-200 shadow-sm bg-white">
                <img
                  src="/images/3d-view/speckle_02_projects_models.png"
                  alt={t('figures.fig3Alt')}
                  className="w-full h-auto object-cover"
                />
              </div>
              <p className="text-[11px] text-center text-neutral-500 italic pt-2">
                {t('figures.fig3Caption')}
              </p>
            </div>
          </div>

          {/* STEP 3 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                3
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-950">
                {t('workflow.step3.title')}
              </h3>
            </div>
            <div className="pl-11 space-y-3 text-sm text-neutral-600 leading-relaxed">
              <p>{t('workflow.step3.intro')}</p>
              <ul className="list-disc list-inside space-y-1.5 text-neutral-800 font-medium pl-1">
                <li>
                  <strong>Auto Snap:</strong> {t('workflow.step3.autoSnap')}
                </li>
                <li>
                  <strong>Map Scale &amp; Rotation:</strong> {t('workflow.step3.mapScale')}
                </li>
                <li>
                  <strong>Map Position Nudge (1M):</strong> {t('workflow.step3.nudge')}
                </li>
                <li>
                  <strong>Save 3D View:</strong> {t('workflow.step3.saveView')}
                </li>
              </ul>
            </div>

            <div className="pl-0 sm:pl-11 pt-2">
              <div className="rounded-xl overflow-hidden border border-neutral-200 shadow-sm bg-white">
                <img
                  src="/images/3d-view/speckle_03_workstation_louvre.png"
                  alt={t('figures.fig4Alt')}
                  className="w-full h-auto object-cover"
                />
              </div>
              <p className="text-[11px] text-center text-neutral-500 italic pt-2">
                {t('figures.fig4Caption')}
              </p>
            </div>
          </div>

          {/* STEP 4 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                4
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-950">
                {t('workflow.step4.title')}
              </h3>
            </div>
            <div className="pl-11 space-y-3 text-sm text-neutral-600 leading-relaxed">
              <p>{t('workflow.step4.p1')}</p>
              <p>{t('workflow.step4.p2')}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200">
                  <span className="font-semibold text-neutral-950">{t('workflow.step4.g1Title')}</span>
                  <p className="text-neutral-600 mt-0.5">{t('workflow.step4.g1Desc')}</p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200">
                  <span className="font-semibold text-neutral-950">{t('workflow.step4.g2Title')}</span>
                  <p className="text-neutral-600 mt-0.5">{t('workflow.step4.g2Desc')}</p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200">
                  <span className="font-semibold text-neutral-950">{t('workflow.step4.g3Title')}</span>
                  <p className="text-neutral-600 mt-0.5">{t('workflow.step4.g3Desc')}</p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200">
                  <span className="font-semibold text-neutral-950">{t('workflow.step4.g4Title')}</span>
                  <p className="text-neutral-600 mt-0.5">{t('workflow.step4.g4Desc')}</p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 sm:col-span-2">
                  <span className="font-semibold text-neutral-950">{t('workflow.step4.g5Title')}</span>
                  <p className="text-neutral-600 mt-0.5">{t('workflow.step4.g5Desc')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* STEP 5 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                5
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-950">
                {t('workflow.step5.title')}
              </h3>
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed pl-11">
              {t('workflow.step5.body')}
            </p>

            <div className="pl-0 sm:pl-11 pt-2">
              <div className="rounded-xl overflow-hidden border border-neutral-200 shadow-sm bg-white">
                <img
                  src="/images/3d-view/speckle_04_texture_library.png"
                  alt={t('figures.fig5Alt')}
                  className="w-full h-auto object-cover"
                />
              </div>
              <p className="text-[11px] text-center text-neutral-500 italic pt-2">
                {t('figures.fig5Caption')}
              </p>
            </div>
          </div>

          {/* STEP 6 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                6
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-950">
                {t('workflow.step6.title')}
              </h3>
            </div>
            <div className="pl-11 space-y-3 text-sm text-neutral-600 leading-relaxed">
              <p>{t('workflow.step6.intro')}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs pt-1">
                <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-200">
                  <span className="font-semibold text-neutral-950">{t('workflow.step6.m1Title')}</span>
                  <p className="text-neutral-600 mt-0.5">{t('workflow.step6.m1Desc')}</p>
                </div>
                <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-200">
                  <span className="font-semibold text-neutral-950">{t('workflow.step6.m2Title')}</span>
                  <p className="text-neutral-600 mt-0.5">{t('workflow.step6.m2Desc')}</p>
                </div>
                <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-200">
                  <span className="font-semibold text-neutral-950">{t('workflow.step6.m3Title')}</span>
                  <p className="text-neutral-600 mt-0.5">{t('workflow.step6.m3Desc')}</p>
                </div>
                <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-200">
                  <span className="font-semibold text-neutral-950">{t('workflow.step6.m4Title')}</span>
                  <p className="text-neutral-600 mt-0.5">{t('workflow.step6.m4Desc')}</p>
                </div>
              </div>
              <p>{t('workflow.step6.outro')}</p>
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="space-y-4">
          <div className="border-b border-neutral-200 pb-3">
            <h2 className="text-xl sm:text-2xl font-normal tracking-tight text-neutral-950">
              {t('comparison.heading')}
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3.5 sm:p-4">{t('comparison.colStage')}</th>
                  <th className="p-3.5 sm:p-4">{t('comparison.colTraditional')}</th>
                  <th className="p-3.5 sm:p-4 text-blue-600 font-semibold">Typus 3D View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-neutral-800">
                <tr>
                  <td className="p-3.5 sm:p-4 font-medium">{t('comparison.rowSyncStage')}</td>
                  <td className="p-3.5 sm:p-4 text-neutral-500">{t('comparison.rowSyncTrad')}</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-emerald-600">{t('comparison.rowSyncTypus')}</td>
                </tr>
                <tr>
                  <td className="p-3.5 sm:p-4 font-medium">{t('comparison.rowContextStage')}</td>
                  <td className="p-3.5 sm:p-4 text-neutral-500">{t('comparison.rowContextTrad')}</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-emerald-600">{t('comparison.rowContextTypus')}</td>
                </tr>
                <tr>
                  <td className="p-3.5 sm:p-4 font-medium">{t('comparison.rowMaterialStage')}</td>
                  <td className="p-3.5 sm:p-4 text-neutral-500">{t('comparison.rowMaterialTrad')}</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-emerald-600">{t('comparison.rowMaterialTypus')}</td>
                </tr>
                <tr>
                  <td className="p-3.5 sm:p-4 font-medium">{t('comparison.rowSpeedStage')}</td>
                  <td className="p-3.5 sm:p-4 text-neutral-500">{t('comparison.rowSpeedTrad')}</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-emerald-600">{t('comparison.rowSpeedTypus')}</td>
                </tr>
                <tr>
                  <td className="p-3.5 sm:p-4 font-medium">{t('comparison.rowHardwareStage')}</td>
                  <td className="p-3.5 sm:p-4 text-neutral-500">{t('comparison.rowHardwareTrad')}</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-emerald-600">{t('comparison.rowHardwareTypus')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="space-y-4">
          <div className="border-b border-neutral-200 pb-3">
            <h2 className="text-xl sm:text-2xl font-normal tracking-tight text-neutral-950">
              {t('faq.heading')}
            </h2>
          </div>

          <div className="space-y-2.5">
            {faqKeys.map((key, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={key}
                  className="rounded-xl border border-neutral-200 bg-white overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-neutral-900 hover:bg-neutral-50 transition-colors cursor-pointer"
                  >
                    <span>{t(`faq.items.${key}.q`)}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 shrink-0 text-neutral-700" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0 text-neutral-500" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-sm text-neutral-600 leading-relaxed border-t border-neutral-100 pt-3">
                      {t(`faq.items.${key}.a`)}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {/* Bottom CTA Card */}
        <section className="rounded-3xl p-6 sm:p-10 bg-neutral-50 border border-neutral-200 text-center space-y-4">
          <h2 className="text-xl sm:text-3xl font-normal tracking-tight text-neutral-950">
            {t('cta.heading')}
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 max-w-xl mx-auto">
            {t('cta.description')}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`${appUrl}/speckle`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-all"
            >
              <span>{t('cta.launchWorkstation')}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={`${appUrl}/create`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-neutral-100 text-neutral-900 font-semibold text-sm border border-neutral-300 transition-all"
            >
              <span>{t('cta.exploreCreate')}</span>
            </a>
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}
