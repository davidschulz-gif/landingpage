'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { appUrl } from '@/lib/constants'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

type ReelCategory =
  | 'all'
  | 'layerEdit'
  | 'speckle3d'
  | 'floorPlan3d'
  | 'createMaterials'
  | 'upscale'

interface AcademyReelItem {
  id: string
  category: Exclude<ReelCategory, 'all'>
}

const INSTAGRAM_EMBED_WIDTH = 330
const INSTAGRAM_EMBED_HEIGHT = 570
const CARD_WIDTH = 220
const CARD_SCALE = CARD_WIDTH / INSTAGRAM_EMBED_WIDTH
const CARD_HEIGHT = Math.round(INSTAGRAM_EMBED_HEIGHT * CARD_SCALE)

const ACADEMY_SHORTFORM_REELS: AcademyReelItem[] = [
  { id: 'Dg-LOboPDA8', category: 'layerEdit' },
  { id: 'Dg4awiIvSff', category: 'floorPlan3d' },
  { id: 'Dgy_cCqvYm4', category: 'speckle3d' },
  { id: 'DgwZdatPM35', category: 'speckle3d' },
  { id: 'DgcBdECBazQ', category: 'layerEdit' },
  { id: 'DgMt80yiFbY', category: 'createMaterials' },
  { id: 'Df4MFm-jfiw', category: 'createMaterials' },
  { id: 'DfmVEGcGwEi', category: 'createMaterials' },
  { id: 'DOQrXRlDLNT', category: 'createMaterials' },
  { id: 'DON7E5QDJTR', category: 'createMaterials' },
  { id: 'DN8l7aFjNE1', category: 'createMaterials' },
  { id: 'DO0oqUaDERX', category: 'layerEdit' },
  { id: 'DOIxzr4jAHH', category: 'upscale' },
]

const CATEGORY_ORDER: ReelCategory[] = [
  'all',
  'layerEdit',
  'speckle3d',
  'floorPlan3d',
  'createMaterials',
  'upscale',
]

export function AcademyReelsSection() {
  const t = useTranslations('AcademyReels')
  const [activeCategory, setActiveCategory] = useState<ReelCategory>('all')

  const visibleReels =
    activeCategory === 'all'
      ? ACADEMY_SHORTFORM_REELS
      : ACADEMY_SHORTFORM_REELS.filter(reel => reel.category === activeCategory)

  return (
    <section
      id='academy-tutorials'
      className='w-full py-16 border-t border-neutral-200/70'
      style={{ backgroundColor: '#f7f5f0' }}
    >
      <div className='max-w-7xl mx-auto px-4'>
        <div className='mb-8 max-w-3xl mx-auto text-center space-y-3'>
          <h2 className='heading-primary'>{t('title')}</h2>
          <p className='text-gray-500 text-sm md:text-base font-medium font-sans'>
            {t('subtitle')}
          </p>
        </div>

        <div className='flex flex-wrap items-center justify-center gap-2 mb-8'>
          {CATEGORY_ORDER.map(category => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type='button'
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-neutral-900 text-white border-neutral-900'
                    : 'bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-neutral-900'
                }`}
              >
                {t(`categories.${category}`)}
              </button>
            )
          })}
        </div>

        <Carousel
          key={activeCategory}
          opts={{ align: 'start' }}
          className='w-full max-w-6xl mx-auto'
        >
          <CarouselContent className='-ml-4'>
            {visibleReels.map(reel => {
              const title = t(`items.${reel.id}`)
              const categoryLabel = t(`categories.${reel.category}`)
              return (
                <CarouselItem key={reel.id} className='pl-4 basis-[236px]'>
                  <div className='space-y-2.5' style={{ width: CARD_WIDTH }}>
                    <div
                      className='rounded-2xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-white'
                      style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
                    >
                      <iframe
                        src={`https://www.instagram.com/reel/${reel.id}/embed/`}
                        title={title}
                        className='border-0 block'
                        style={{
                          width: INSTAGRAM_EMBED_WIDTH,
                          height: INSTAGRAM_EMBED_HEIGHT,
                          transform: `scale(${CARD_SCALE})`,
                          transformOrigin: 'top left',
                        }}
                        scrolling='no'
                        allow='autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share'
                        allowFullScreen
                        loading='lazy'
                      />
                    </div>
                    <div className='px-0.5 space-y-1'>
                      <span className='inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border border-neutral-300 text-neutral-600 bg-white'>
                        {categoryLabel}
                      </span>
                      <a
                        href={`https://www.instagram.com/reel/${reel.id}/`}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='block text-sm font-medium text-neutral-900 hover:underline leading-snug line-clamp-2'
                      >
                        {title}
                      </a>
                    </div>
                  </div>
                </CarouselItem>
              )
            })}
          </CarouselContent>
          <CarouselPrevious className='p-2.5 bg-white text-neutral-800 rounded-full shadow-md border border-neutral-200 hover:border-[#f05a47] hover:text-[#f05a47] transition-all duration-300 cursor-pointer active:scale-95' />
          <CarouselNext className='p-2.5 bg-white text-neutral-800 rounded-full shadow-md border border-neutral-200 hover:border-[#f05a47] hover:text-[#f05a47] transition-all duration-300 cursor-pointer active:scale-95' />
        </Carousel>

        <div className='mt-10 flex justify-center'>
          <a
            href={`${appUrl}/academy`}
            className='inline-flex items-center gap-2 bg-transparent hover:bg-[#f05a47] text-[#f05a47] hover:text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-full border border-[#f05a47] transition-all duration-300 shadow-xs hover:shadow-sm active:scale-95 group'
          >
            <span>{t('academyBtn')}</span>
            <ArrowRight className='w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5' />
          </a>
        </div>
      </div>
    </section>
  )
}
