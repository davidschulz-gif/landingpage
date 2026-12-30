'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useLocale } from 'next-intl'
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { CornerSquares } from './common/corner-squares'

interface FacadeSlide {
  src: string
  labelEn: string
  labelDe: string
}

const FACADE_SLIDES: FacadeSlide[] = [
  {
    src: '/carousel2/facade-1-white-fluted-ceramic.webp',
    labelEn: 'White Fluted Ceramic',
    labelDe: 'Weiße geriffelte Keramik',
  },
  {
    src: '/carousel2/facade-2-sage-timber.webp',
    labelEn: 'Sage Timber',
    labelDe: 'Salbeigrünes Holz',
  },
  {
    src: '/carousel2/facade-3-terracotta-stack.webp',
    labelEn: 'Terracotta Stack',
    labelDe: 'Terrakotta-Klinker',
  },
  {
    src: '/carousel2/facade-4-glazed-green-brick.webp',
    labelEn: 'Glazed Green Brick',
    labelDe: 'Glasierter grüner Backstein',
  },
  {
    src: '/carousel2/facade-5-sand-brick.webp',
    labelEn: 'Sand Brick',
    labelDe: 'Sandfarbener Backstein',
  },
  {
    src: '/carousel2/facade-6-concrete-red-frames.webp',
    labelEn: 'Concrete & Red Frames',
    labelDe: 'Sichtbeton & rote Rahmen',
  },
]

export const FacadeMaterialSlideshow: React.FC = () => {
  const locale = useLocale()
  const isDe = locale === 'de'
  const [api, setApi] = useState<CarouselApi>()
  const [selectedIndex, setSelectedIndex] = useState(0)

  useEffect(() => {
    if (!api) return
    const updateIndex = () => setSelectedIndex(api.selectedScrollSnap())
    updateIndex()
    api.on('select', updateIndex)
    api.on('reInit', updateIndex)
    return () => {
      api.off('select', updateIndex)
      api.off('reInit', updateIndex)
    }
  }, [api])

  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-10 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="heading-primary text-center leading-none mb-4">
            {isDe
              ? 'Eine Fassade. Sechs Materialvarianten.'
              : 'One Façade. Six Material Variations.'}
          </h2>
          <p className="text-gray-500 text-center dark:text-neutral-400 text-sm md:text-base font-medium font-sans">
            {isDe
              ? 'Erkunden Sie präzise Materialwechsel bei unveränderter Gebäudegeometrie.'
              : 'Explore instant material transformations while preserving architectural geometry.'}
          </p>
        </div>

        <div className="relative px-2 sm:px-6 md:px-10">
          <Carousel
            setApi={setApi}
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full max-w-6xl mx-auto"
          >
            <CarouselContent className="-ml-3 md:-ml-5">
              {FACADE_SLIDES.map((slide, index) => {
                const label = isDe ? slide.labelDe : slide.labelEn
                return (
                  <CarouselItem
                    key={slide.src}
                    className="pl-3 md:pl-5 basis-[85%] sm:basis-1/2 lg:basis-1/3"
                  >
                    <div className="group relative aspect-[4/5] rounded-[28px] overflow-hidden border border-neutral-200/80 bg-neutral-100 shadow-sm hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.18)] transition-all duration-500">
                      <CornerSquares size="w-1.5 h-1.5" />
                      <Image
                        src={slide.src}
                        alt={label}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-neutral-900 text-xs font-semibold tracking-tight shadow-sm">
                          {label}
                        </span>
                        <span className="text-[11px] font-medium text-white/90 tabular-nums">
                          {index + 1} / {FACADE_SLIDES.length}
                        </span>
                      </div>
                    </div>
                  </CarouselItem>
                )
              })}
            </CarouselContent>

            <CarouselPrevious className="left-1 sm:-left-4 md:-left-6 size-10 md:size-12 rounded-full bg-white/95 hover:bg-black hover:text-white border-neutral-200 shadow-lg cursor-pointer" />
            <CarouselNext className="right-1 sm:-right-4 md:-right-6 size-10 md:size-12 rounded-full bg-white/95 hover:bg-black hover:text-white border-neutral-200 shadow-lg cursor-pointer" />
          </Carousel>

          {/* Dot Indicators */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {FACADE_SLIDES.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => api?.scrollTo(idx)}
                aria-label={`Go to slide ${idx + 1}: ${isDe ? slide.labelDe : slide.labelEn}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  selectedIndex === idx
                    ? 'w-7 bg-neutral-900'
                    : 'w-2 bg-neutral-300 hover:bg-neutral-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
