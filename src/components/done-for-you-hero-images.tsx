'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

const ALL_IMAGES = [
  // Top Cluster (More horizontal, premium renders)
  { src: 'https://prai-vision.s3.eu-central-1.amazonaws.com/templates/low-aerial-modern-residential.jpg', desktop: { width: 315, height: 175, x: 370, y: -325, rotate: 0, speed: -0.12 } },

  // Left Cluster
  { src: 'https://prai-vision.s3.eu-central-1.amazonaws.com/templates/european-waterfront-residential-building.jpg', desktop: { width: 300, height: 195, x: -665, y: -150, rotate: -1, speed: -0.2 } },
  { src: 'https://prai-vision.s3.eu-central-1.amazonaws.com/templates/berlin-modern-apartment.jpg', desktop: { width: 300, height: 175, x: -660, y: 20, rotate: -5, speed: -0.08 } },
  { src: 'https://prai-vision.s3.eu-central-1.amazonaws.com/templates/brutalist-cliffside-concrete-house.jpg', desktop: { width: 300, height: 175, x: -665, y: 190, rotate: -5, speed: -0.12 } },

  // Right Cluster
  { src: '/image_templates/arch-terracotta-townhouse.jpg', desktop: { width: 315, height: 195, x: 365, y: -150, rotate: 1, speed: -0.2 } },
  { src: 'https://prai-vision.s3.eu-central-1.amazonaws.com/templates/modern-coastal-green-facade.jpg', desktop: { width: 300, height: 175, x: 360, y: 20, rotate: 5, speed: -0.08 } },
  { src: '/kernal-zoom/image-22072.png', desktop: { width: 300, height: 175, x: 365, y: 190, rotate: 5, speed: -0.12 } },

  // Grid images integrated
  { src: '/image_templates/arch-curved-brick-building.jpg', desktop: { width: 315, height: 195, x: -685, y: -325, rotate: 0, speed: -0.2 } },
]

export const FloatingCollage = () => {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 1024) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = 0
        const y = Math.min(window.scrollY, 1000)
        ALL_IMAGES.forEach((img, i) => {
          const el = itemRefs.current[i]
          if (el) {
            el.style.transform = `translate3d(0, ${y * img.desktop.speed}px, 0) rotate(${img.desktop.rotate}deg)`
          }
        })
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div className="absolute inset-x-0 top-0 h-[740px] pointer-events-none overflow-hidden z-0">
      {/* Subtle Grid Background for that designer look */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      />

      {/* Desktop-only Floating Architectural Collage */}
      <div className="hidden lg:flex relative w-full h-full max-w-[1700px] mx-auto items-center justify-center">
        {ALL_IMAGES.map((img, i) => (
          <div
            key={i}
            ref={el => { itemRefs.current[i] = el }}
            style={{
              position: 'absolute',
              zIndex: 10,
              left: `calc(50% + ${img.desktop.x}px)`,
              top: `calc(50% + ${img.desktop.y}px)`,
              width: img.desktop.width,
              height: img.desktop.height,
              transform: `translate3d(0, 0, 0) rotate(${img.desktop.rotate}deg)`,
              willChange: 'transform',
            }}
            className="rounded-none overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] backdrop-blur-sm"
          >
            <Image
              src={img.src}
              alt={`Hero architectural render ${i + 1}`}
              fill
              priority={i < 2}
              className="object-cover transition-transform duration-700 hover:scale-110"
              sizes="320px"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
