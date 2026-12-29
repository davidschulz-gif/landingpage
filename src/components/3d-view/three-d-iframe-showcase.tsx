'use client'

import React, { useState, useRef } from 'react'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import {
  Maximize2,
  RefreshCw,
  ExternalLink,
  Layers,
  Box,
  Globe,
  Sparkles,
  Camera,
  Compass,
  Sliders,
  CheckCircle2,
  ArrowRight,
  Eye,
  ShieldAlert
} from 'lucide-react'
import { appUrl } from '@/lib/constants'

interface ThreeDIframeShowcaseProps {
  locale?: string
}

type TabKey = 'speckle-live' | 'standalone-3d' | 'geospatial' | 'render'

export function ThreeDIframeShowcase({ locale }: ThreeDIframeShowcaseProps) {
  const hookLocale = useLocale()
  const activeLocale = locale || hookLocale
  const t = useTranslations('ThreeDIframeShowcase')
  const [activeTab, setActiveTab] = useState<TabKey>('speckle-live')
  const [iframeKey, setIframeKey] = useState<number>(0)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const handleRefresh = () => {
    setIsLoading(true)
    setIframeKey((prev) => prev + 1)
    setTimeout(() => setIsLoading(false), 500)
  }

  // Live Speckle Viewer Embed URL (uses backend demo account token from env, view-only mode)
  const liveSpeckleEmbedUrl = `${appUrl}/speckle/projects/9480f80c19/viewer?modelId=7f62872b8f&embed=true&viewOnly=true`
  
  // Standalone lightweight 3D viewer route
  const standaloneViewerUrl = `/${activeLocale}/viewers/3d-view`

  const getCurrentIframeSrc = () => {
    switch (activeTab) {
      case 'speckle-live':
        return liveSpeckleEmbedUrl
      case 'standalone-3d':
        return standaloneViewerUrl
      case 'geospatial':
        return liveSpeckleEmbedUrl
      default:
        return liveSpeckleEmbedUrl
    }
  }

  const currentIframeSrc = getCurrentIframeSrc()

  const tabs = [
    {
      id: 'speckle-live' as TabKey,
      label: t('tabs.speckleLive'),
      icon: Layers,
      badge: t('tabs.speckleLiveBadge')
    },
    {
      id: 'standalone-3d' as TabKey,
      label: t('tabs.standalone3d'),
      icon: Box,
      badge: 'WebGL'
    },
    {
      id: 'geospatial' as TabKey,
      label: 'Google 3D Tiles',
      icon: Globe,
      badge: 'Paris Louvre'
    },
    {
      id: 'render' as TabKey,
      label: t('tabs.render'),
      icon: Sparkles,
      badge: 'FLUX 2 Pro'
    }
  ]

  return (
    <div className="w-full space-y-4">
      {/* ── Top Viewport Navigation & Action Bar ──────────────────────── */}

      {/* ── Main Viewport Container ───────────────────────────────────── */}
      <div className="relative w-full rounded-2xl overflow-hidden border border-neutral-300 dark:border-neutral-800 bg-neutral-950 shadow-2xl">
        
        {/* Browser / Workstation Window Header (Removed Mock typusapp:// URL) */}
        <div className="h-9 bg-neutral-900 border-b border-neutral-800 px-4 flex items-center justify-between text-xs text-neutral-400">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
          </div>

          <div className="flex items-center gap-3 text-[11px] font-mono">
            <span className="text-blue-400 flex items-center gap-1 font-medium">
              <Eye className="w-3.5 h-3.5 text-blue-400" />
              <span>{t('status.interactiveViewOnly')}</span>
            </span>
            <span className="text-neutral-600 hidden sm:inline">|</span>
            <span className="text-emerald-400 hidden sm:flex items-center gap-1 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
              <span>{t('status.liveCloudConnected')}</span>
            </span>
          </div>
        </div>

        {/* Tab 1: Real Speckle 3D Viewport from typusapp */}
        {(activeTab === 'speckle-live' || activeTab === 'geospatial') && (
          <div className="w-full relative">
            <iframe
              key={`speckle-live-iframe-${iframeKey}-${activeTab}`}
              src={liveSpeckleEmbedUrl}
              className="w-full h-[620px] sm:h-[680px] md:h-[740px] lg:h-[780px] border-0 bg-neutral-950 transition-all duration-300"
              title={t('iframeTitles.speckleLive')}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            />
          </div>
        )}

        {/* Tab 2: Standalone 3D Viewport (Canvas / WebGL Client) */}
        {activeTab === 'standalone-3d' && (
          <div className="w-full relative">
            <iframe
              key={`standalone-iframe-${iframeKey}`}
              src={standaloneViewerUrl}
              className="w-full h-[620px] sm:h-[680px] md:h-[740px] lg:h-[780px] border-0 bg-neutral-950 transition-all duration-300"
              title={t('iframeTitles.standalone')}
              loading="lazy"
            />
          </div>
        )}

        {/* Tab 4: AI Photorealistic Render Output */}
        {activeTab === 'render' && (
          <div className="w-full h-[620px] sm:h-[680px] md:h-[740px] lg:h-[780px] relative bg-neutral-950 flex items-center justify-center p-3">
            <div className="relative w-full h-full rounded-xl overflow-hidden border border-neutral-800">
              <Image
                src="/images/3d-view/typus_3d_render_result.png"
                alt={t('render.imageAlt')}
                fill
                className="object-contain bg-black"
                priority
              />
              <div className="absolute top-4 left-4 bg-black/85 backdrop-blur-md px-3.5 py-2 rounded-xl border border-purple-500/40 text-xs font-semibold text-purple-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>{t('render.caption')}</span>
              </div>
              <div className="absolute bottom-4 right-4 bg-black/85 backdrop-blur-md px-4 py-2 rounded-xl border border-neutral-700 text-xs text-neutral-300 font-mono">
                <span>{t('render.meta')}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Viewport Feature Pills ───────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
        <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-neutral-900 dark:text-white">
              {t('pills.orbit.title')}
            </div>
            <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
              {t('pills.orbit.desc')}
            </div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-neutral-900 dark:text-white">
              Google 3D Tiles
            </div>
            <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
              {t('pills.tiles.desc')}
            </div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-neutral-900 dark:text-white">
              {t('pills.bim.title')}
            </div>
            <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
              {t('pills.bim.desc')}
            </div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-500/10 text-purple-500">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-neutral-900 dark:text-white">
              {t('pills.viewOnly.title')}
            </div>
            <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
              {t('pills.viewOnly.desc')}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
