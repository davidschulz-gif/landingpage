'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { MediaBucketUrl } from '@/lib/constants'
import { IconRefresh } from '@tabler/icons-react'

interface ComparisonItem {
  id: number
  title: string
  desc: string
  alt: string
  beforeSrc: string
  afterSrc: string
  aspectRatio: string
}

export function LandingComparisons() {
  const t = useTranslations('LandingComparisons')

  const items: ComparisonItem[] = [
    {
      id: 1,
      title: t('item1Title'),
      desc: t('item1Desc'),
      alt: t('item1Alt'),
      beforeSrc: MediaBucketUrl + "before-after/a_before.webp",
      afterSrc: MediaBucketUrl + "before-after/a_after.webp",
      aspectRatio: "1/1"
    },
    {
      id: 2,
      title: t('item2Title'),
      desc: t('item2Desc'),
      alt: t('item2Alt'),
      beforeSrc: MediaBucketUrl + "before-after/b_before.webp",
      afterSrc: MediaBucketUrl + "before-after/b_after.webp",
      aspectRatio: "2688/1536"
    },
    {
      id: 3,
      title: t('item3Title'),
      desc: t('item3Desc'),
      alt: t('item3Alt'),
      beforeSrc: MediaBucketUrl + "before-after/c_before.webp",
      afterSrc: MediaBucketUrl + "before-after/c_after.webp",
      aspectRatio: "2000/1143"
    },
    {
      id: 4,
      title: t('item4Title'),
      desc: t('item4Desc'),
      alt: t('item4Alt'),
      beforeSrc: MediaBucketUrl + "before-after/d_before.webp",
      afterSrc: MediaBucketUrl + "before-after/d_after.webp",
      aspectRatio: "4864/3328"
    }
  ]

  // Track manual toggle state for mobile taps, hover will trigger automatically on hover
  const [activeToggles, setActiveToggles] = useState<Record<number, boolean>>({})
  const [hoveredStates, setHoveredStates] = useState<Record<number, boolean>>({})

  const handleToggle = (id: number) => {
    setActiveToggles(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section className="py-16 md:py-24 bg-[#FFFFFF] dark:bg-neutral-950/10 border-t border-neutral-100 dark:border-neutral-900" id="landing-comparisons-section">
      <div className="max-w-5xl mx-auto px-4">
        
        {/* Header Block */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
            {t('eyebrow')}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-[32px] font-normal text-black dark:text-white tracking-tight leading-tight mt-3 mb-4" style={{ fontFamily: 'Arial' }}>
            {t('title')}
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed">
            {t('subtitle')}
          </p>
        </div>

        {/* Distributed Comparison Feed */}
        <div className="space-y-24">

          {/* Item 1 */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex-1 space-y-4 text-left">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">{t('projectLabel', { number: '01' })}</span>
              <h3 className="text-xl sm:text-2xl font-normal text-black dark:text-white tracking-tight" style={{ fontFamily: 'Arial' }}>
                {items[0].title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                {items[0].desc}
              </p>
            </div>
            
            <div 
              className="w-full md:w-[420px] aspect-square bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800/80 rounded-2xl overflow-hidden shadow-md relative cursor-pointer select-none active:scale-[0.99] transition-transform duration-200"
              onClick={() => handleToggle(1)}
              onMouseEnter={() => setHoveredStates(prev => ({ ...prev, [1]: true }))}
              onMouseLeave={() => setHoveredStates(prev => ({ ...prev, [1]: false }))}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={(hoveredStates[1] || activeToggles[1]) ? 'enhanced' : 'original'}
                  src={(hoveredStates[1] || activeToggles[1]) ? items[0].afterSrc : items[0].beforeSrc}
                  initial={{ opacity: 0.1 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.1 }}
                  transition={{ duration: 0.25 }}
                  alt={items[0].alt}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute bottom-3 right-3 bg-black/60 text-white px-2 py-1 rounded text-[8px] font-bold uppercase tracking-wider flex items-center gap-1 pointer-events-none">
                <IconRefresh size={10} />
                <span>{(hoveredStates[1] || activeToggles[1]) ? t('badgeEnhanced') : t('badgeOriginal')}</span>
              </div>
            </div>
          </div>

          {/* Distributed Content Block A */}
          <div className="py-8 border-y border-neutral-100 dark:border-neutral-900 text-center max-w-3xl mx-auto space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-black dark:text-white">
              {t('blockATitle')}
            </h4>
            <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed">
              {t('blockADesc')}
            </p>
          </div>

          {/* Item 2 */}
          <div className="flex flex-col md:flex-row-reverse items-center justify-between gap-12">
            <div className="flex-1 space-y-4 text-left">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">{t('projectLabel', { number: '02' })}</span>
              <h3 className="text-xl sm:text-2xl font-normal text-black dark:text-white tracking-tight" style={{ fontFamily: 'Arial' }}>
                {items[1].title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                {items[1].desc}
              </p>
            </div>
            
            <div 
              className="w-full md:w-[420px] aspect-[2688/1536] bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800/80 rounded-2xl overflow-hidden shadow-md relative cursor-pointer select-none active:scale-[0.99] transition-transform duration-200"
              onClick={() => handleToggle(2)}
              onMouseEnter={() => setHoveredStates(prev => ({ ...prev, [2]: true }))}
              onMouseLeave={() => setHoveredStates(prev => ({ ...prev, [2]: false }))}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={(hoveredStates[2] || activeToggles[2]) ? 'enhanced' : 'original'}
                  src={(hoveredStates[2] || activeToggles[2]) ? items[1].afterSrc : items[1].beforeSrc}
                  initial={{ opacity: 0.1 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.1 }}
                  transition={{ duration: 0.25 }}
                  alt={items[1].alt}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute bottom-3 right-3 bg-black/60 text-white px-2 py-1 rounded text-[8px] font-bold uppercase tracking-wider flex items-center gap-1 pointer-events-none">
                <IconRefresh size={10} />
                <span>{(hoveredStates[2] || activeToggles[2]) ? t('badgeEnhanced') : t('badgeOriginal')}</span>
              </div>
            </div>
          </div>

          {/* Distributed Content Block B */}
          <div className="py-8 border-y border-neutral-100 dark:border-neutral-900 text-center max-w-3xl mx-auto space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-black dark:text-white">
              {t('blockBTitle')}
            </h4>
            <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed">
              {t('blockBDesc')}
            </p>
          </div>

          {/* Item 3 */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex-1 space-y-4 text-left">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">{t('projectLabel', { number: '03' })}</span>
              <h3 className="text-xl sm:text-2xl font-normal text-black dark:text-white tracking-tight" style={{ fontFamily: 'Arial' }}>
                {items[2].title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                {items[2].desc}
              </p>
            </div>
            
            <div 
              className="w-full md:w-[420px] aspect-[2000/1143] bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800/80 rounded-2xl overflow-hidden shadow-md relative cursor-pointer select-none active:scale-[0.99] transition-transform duration-200"
              onClick={() => handleToggle(3)}
              onMouseEnter={() => setHoveredStates(prev => ({ ...prev, [3]: true }))}
              onMouseLeave={() => setHoveredStates(prev => ({ ...prev, [3]: false }))}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={(hoveredStates[3] || activeToggles[3]) ? 'enhanced' : 'original'}
                  src={(hoveredStates[3] || activeToggles[3]) ? items[2].afterSrc : items[2].beforeSrc}
                  initial={{ opacity: 0.1 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.1 }}
                  transition={{ duration: 0.25 }}
                  alt={items[2].alt}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute bottom-3 right-3 bg-black/60 text-white px-2 py-1 rounded text-[8px] font-bold uppercase tracking-wider flex items-center gap-1 pointer-events-none">
                <IconRefresh size={10} />
                <span>{(hoveredStates[3] || activeToggles[3]) ? t('badgeEnhanced') : t('badgeOriginal')}</span>
              </div>
            </div>
          </div>

          {/* Distributed Content Block C */}
          <div className="py-8 border-y border-neutral-100 dark:border-neutral-900 text-center max-w-3xl mx-auto space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-black dark:text-white">
              {t('blockCTitle')}
            </h4>
            <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed">
              {t('blockCDesc')}
            </p>
          </div>

          {/* Item 4 */}
          <div className="flex flex-col md:flex-row-reverse items-center justify-between gap-12">
            <div className="flex-1 space-y-4 text-left">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">{t('projectLabel', { number: '04' })}</span>
              <h3 className="text-xl sm:text-2xl font-normal text-black dark:text-white tracking-tight" style={{ fontFamily: 'Arial' }}>
                {items[3].title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                {items[3].desc}
              </p>
            </div>
            
            <div 
              className="w-full md:w-[420px] aspect-[4864/3328] bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800/80 rounded-2xl overflow-hidden shadow-md relative cursor-pointer select-none active:scale-[0.99] transition-transform duration-200"
              onClick={() => handleToggle(4)}
              onMouseEnter={() => setHoveredStates(prev => ({ ...prev, [4]: true }))}
              onMouseLeave={() => setHoveredStates(prev => ({ ...prev, [4]: false }))}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={(hoveredStates[4] || activeToggles[4]) ? 'enhanced' : 'original'}
                  src={(hoveredStates[4] || activeToggles[4]) ? items[3].afterSrc : items[3].beforeSrc}
                  initial={{ opacity: 0.1 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.1 }}
                  transition={{ duration: 0.25 }}
                  alt={items[3].alt}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute bottom-3 right-3 bg-black/60 text-white px-2 py-1 rounded text-[8px] font-bold uppercase tracking-wider flex items-center gap-1 pointer-events-none">
                <IconRefresh size={10} />
                <span>{(hoveredStates[4] || activeToggles[4]) ? t('badgeEnhanced') : t('badgeOriginal')}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
