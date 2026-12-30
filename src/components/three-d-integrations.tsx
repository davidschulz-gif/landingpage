'use client'

import { motion } from 'framer-motion'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { ArrowRight, Box, Link2, Sliders, ShieldCheck } from 'lucide-react'
import { renderLogo } from './integration-logos'

export { renderLogo }

const IntegrationCard = ({
  title,
  description,
  hasLogo,
  badge,
  infoIcon,
}: {
  title: string
  description: string
  hasLogo: string
  badge?: string | boolean
  infoIcon?: boolean
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="relative flex flex-col h-full bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 p-3 rounded-xl shadow-xs hover:shadow-md transition-all duration-300 group overflow-hidden"
    >
      {/* Background Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none group-hover:opacity-[0.03] transition-opacity">
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
      </div>

      {/* Top Section: Logo & Badge */}
      <div className="flex justify-between items-start mb-1 relative z-10">
        <div className="h-12 min-w-12 flex items-center justify-start flex-shrink-0">
          {renderLogo(hasLogo)}
        </div>
        {badge && (
          <span className="bg-black dark:bg-white text-white dark:text-black text-[8px] font-extrabold tracking-widest px-2 py-0.5 rounded-full uppercase scale-90 origin-top-right mt-0.5">
            {badge}
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="text-[14.5px] font-bold text-neutral-900 dark:text-white mb-0.5 flex items-center gap-1.5 relative z-10 font-sans leading-tight">
        {title}
        {infoIcon && (
          <span className="text-neutral-400 dark:text-neutral-500 text-xs select-none">
            ⓘ
          </span>
        )}
      </h3>

      {/* Description */}
      <p className="text-neutral-500 dark:text-neutral-400 text-[11.5px] leading-snug font-sans font-medium flex-grow relative z-10">
        {description}
      </p>
    </motion.div>
  )
}

export const ThreeDIntegrations = () => {
  const t = useTranslations('Integrations')
  const locale = useLocale()
  const isDe = locale === 'de'

  const benefits = [
    { key: 'planning', icon: Link2 },
    { key: 'control', icon: Sliders },
    { key: 'security', icon: ShieldCheck },
  ]

  const platforms = [
    { key: 'acc', hasLogo: 'acc' },
    { key: 'ifc', hasLogo: 'ifc' },
    { key: 'revit', hasLogo: 'revit' },
    { key: 'powerbi', hasLogo: 'powerbi' },
    { key: 'rhino', hasLogo: 'rhino' },
    { key: 'sketchup', hasLogo: 'sketchup' },
    { key: 'navisworks', hasLogo: 'navisworks' },
    { key: 'grasshopper', hasLogo: 'grasshopper' },
    { key: 'blender', hasLogo: 'blender' },
    { key: 'archicad', hasLogo: 'archicad' },
    { key: 'civil3d', hasLogo: 'civil3d' },
    { key: 'autocad', hasLogo: 'autocad' },
    { key: 'etabs', hasLogo: 'etabs' },
    { key: 'tekla', hasLogo: 'tekla' },
    { key: 'vectorworks', hasLogo: 'vectorworks', infoIcon: true },
    { key: 'databricks', hasLogo: 'databricks', badge: 'New' },
    { key: 'snowflake', hasLogo: 'snowflake', badge: 'New' },
  ]

  return (
    <section className="py-16 px-6 relative overflow-hidden bg-[#FDFDFD] dark:bg-neutral-950/20 border-y border-neutral-100 dark:border-neutral-900">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-10">
          <h2 className="heading-primary mb-4 text-left">
            {t('header')}
          </h2>
        </div>

        {/* Benefits Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12 pb-12 border-b border-neutral-100 dark:border-neutral-900">
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.key}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col items-start"
              >
                <div className="w-14 h-14 bg-neutral-50 dark:bg-neutral-900 text-black dark:text-white rounded-xl flex items-center justify-center mb-4 border border-neutral-100/50 dark:border-neutral-800/50">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="subheading-primary mb-2 dark:text-white font-sans ">
                  {t(`benefits.${benefit.key}.title`)}
                </h3>
                <p className="text-neutral-500 dark:text-neutral-400 text-[13px] leading-relaxed font-sans font-medium">
                  {t(`benefits.${benefit.key}.description`)}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Platforms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {platforms.map((platform) => (
            <IntegrationCard
              key={platform.key}
              title={t(`${platform.key}.title`)}
              description={t(`${platform.key}.description`)}
              hasLogo={platform.hasLogo}
              badge={platform.badge}
              infoIcon={platform.infoIcon}
            />
          ))}



         
        </div>

        <div className="mt-8 lg:mt-12" >
         {/* 3D View Page CTA Card filling remaining grid row */}
          <Link
            href="/3d-view"
            className="block h-full sm:col-span-1 md:col-span-1 lg:col-span-3 group"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="relative h-full  text-white border border-neutral-800 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              <div className="space-y-1.5 relative z-10">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-blue-400">
                  <Box className="w-3.5 h-3.5" />
                  <span>TYPUS 3D-VIEW</span>
                </div>
                <h3 className="text-base sm:text-lg  tracking-tight font-bold text-neutral-900 dark:text-white font-sans">
                  {isDe
                    ? '3D-Ansicht & Live-Viewport entdecken'
                    : 'Explore 3D View & Live Viewport'}
                </h3>
                <p className="text-neutral-400 text-xs sm:text-[13px] leading-snug font-sans max-w-xl">
                  {isDe
                    ? 'CAD- & BIM-Modelle direkt im Browser visualisieren, mit Google 3D Tiles verorten und fotorealistisch rendern.'
                    : 'Visualize CAD & BIM models directly in your browser, geolocate with Google 3D Tiles, and render photorealistically.'}
                </p>
              </div>

              <span className="relative z-10 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black group-hover:bg-blue-600 group-hover:text-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0">
                <span>{isDe ? 'Zur 3D-Ansicht' : 'Explore 3D View'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </motion.div>
          </Link>
        </div>
      </div>
    </section>
  )
}
