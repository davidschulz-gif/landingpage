'use client'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'
import { ActionButton } from './action-button'
import { BreathingAnimationText } from './breathing-animation-text'
import { CornerSquares } from './common/corner-squares'

export function ReviewsSection() {
  const t = useTranslations('Reviews')
  const containerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (isVisible) return
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return
    const initResize = () => {
      if (typeof (window as any).iFrameResize === 'function') {
        ;(window as any).iFrameResize(
          { log: false, checkOrigin: false },
          '#testimonialto-b6f883ac-9b79-48ea-b5f2-20cadc234b2b'
        )
      }
    }
    if (typeof (window as any).iFrameResize === 'function') {
      initResize()
      return
    }
    const existing = document.querySelector('script[src="https://testimonial.to/js/iframeResizer.min.js"]') as HTMLScriptElement | null
    if (existing) {
      existing.addEventListener('load', initResize)
      return () => existing.removeEventListener('load', initResize)
    }
    const script = document.createElement('script')
    script.src = 'https://testimonial.to/js/iframeResizer.min.js'
    script.async = true
    script.onload = initResize
    document.body.appendChild(script)
  }, [isVisible])

  return (
    <section
      ref={containerRef}
      className='w-full max-w-[100%] md:max-w-[80%] mx-auto px-4 py-16 overflow-hidden relative'
      style={{ backgroundColor: '#FFFFFF' }}
      id='reviews'
    >
      {/* Featured Testimonial - Using dedicated component */}
      {/* <div className="max-w-2xl mx-auto">
          <FeaturedTestimonialSection />
        </div> */}
      {/* Header */}
      {/* <div className='my-12'>
        <motion.div
          className='text-center max-w-3xl mx-auto'
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <BreathingAnimationText animationType='black-gray'>
            <h2
              className='text-[30px] font-normal text-black mb-6 font-soyuz-grotes'
            // style={{
            //   fontFamily: 'Arial',
            // }}
            >
            
            </h2>
          </BreathingAnimationText>
        </motion.div>
      </div> */}

      <div className="mb-12 relative z-10 max-w-7xl mx-auto text-left px-4">
          <div className="">
            <h2 className="text-center  heading-primary mb-4">
              {t('title')}
            </h2>
          
          </div>
        </div>

      {/* Vertical Layout */}
      <div className='space-y-8'>
        {/* Animated Reviews - Full Width with 3 Columns */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <style jsx>{`
            #testimonialto-b6f883ac-9b79-48ea-b5f2-20cadc234b2b {
              position: relative;
              border-radius: 16px;
              overflow: hidden;
            }
            #testimonialto-b6f883ac-9b79-48ea-b5f2-20cadc234b2b::after {
              content: '';
              position: absolute;
              bottom: 0;
              right: 0;
              width: 100px;
              height: 50px;
              background: #FFFFFF;
              z-index: 10;
            }
          `}</style>
          <div className='relative w-full mx-auto bg-white border border-neutral-200 dark:border-neutral-800 rounded-2xl p-2 sm:p-4 shadow-sm'>
            <CornerSquares />
            <div className='rounded-xl overflow-hidden min-h-[600px]'>
              {isVisible ? (
                <iframe
                  id='testimonialto-b6f883ac-9b79-48ea-b5f2-20cadc234b2b'
                  src='https://embed-v2.testimonial.to/w/yanus?id=b6f883ac-9b79-48ea-b5f2-20cadc234b2b&columns=3'
                  title='Typus AI Customer Reviews'
                  aria-label='Reviews'
                  width='100%'
                  height='600px'
                  loading='lazy'
                  className='overflow-hidden'
                ></iframe>
              ) : (
                <div className='w-full h-[600px] bg-neutral-50 animate-pulse rounded-xl' />
              )}
            </div>
          </div>
        </motion.div>

        {/* View All Reviews Button */}
        <motion.div
          className='flex justify-center mt-8'
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <ActionButton href='https://testimonial.to/typus-ai/all'>
            {t('viewAllReviews')}
          </ActionButton>
        </motion.div>
      </div>
    </section>
  )
}
