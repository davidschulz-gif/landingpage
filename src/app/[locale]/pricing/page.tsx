'use client'

import { NavbarDemo } from '@/components/adaptive-navbar-2'
import { FlashSaleHeaderMarquee } from '@/components/flash-sale-header-marquee'
import { ManyChatPricingSection } from '@/components/manychat-pricing-section'
import { TestimonialsSection } from '@/components/testimonials-section'
import { FooterSection } from '@/components/footer-section'
import { ToastProvider } from '@/components/providers/toast-provider'
import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations, useLocale } from 'next-intl'
import dynamic from 'next/dynamic'
import { useState, useEffect, Suspense } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { CornerSquares } from '@/components/common/corner-squares'
import { TestimonialMontageVideo } from '@/components/testimonial-montage-video'
import { OfficeLogosSlideshow } from '@/components/office-logos-slideshow'

const ComparisonSection = dynamic(
    () => import('@/components/comparison-section').then(mod => mod.ComparisonSection),
    {
        ssr: false,
        loading: () => <div className='h-96 bg-gray-100 animate-pulse' />,
    }
)

const DetailedFeaturesSection = dynamic(
    () => import('@/components/detailed-features-section').then(mod => mod.DetailedFeaturesSection),
    {
        ssr: false,
        loading: () => <div className='h-96 bg-gray-100 animate-pulse' />,
    }
)

const ReviewsSection = dynamic(
    () => import('@/components/reviews-section').then(mod => mod.ReviewsSection),
    {
        ssr: false,
        loading: () => <div className='h-96 bg-gray-100 animate-pulse' />,
    }
)

const ConciergePricingSection = dynamic(
    () =>
        import('@/components/concierge-pricing-section').then(
            mod => mod.ConciergePricingSection
        ),
    {
        ssr: false,
        loading: () => <div className='h-96 bg-gray-100 dark:bg-neutral-800 animate-pulse' />,
    }
)

const LinkedinSlideshow = dynamic(
  () =>
    import('@/components/linkedin-slideshow').then(
      mod => mod.LinkedinSlideshow
    ),
  {
    ssr: false,
    loading: () => <div className='h-[620px] bg-neutral-100 dark:bg-neutral-800/40 animate-pulse rounded-3xl max-w-3xl mx-auto' />,
  }
)


function PricingContent() {
    const tHero = useTranslations('Hero')
    const locale = useLocale();
    const searchParams = useSearchParams()
    const t = useTranslations('Pricing')
    const token = searchParams.get('token')
    const showBillingToggle = false
    const [viewMode, setViewMode] = useState<'app' | 'education' | 'floorplan' | 'agent' | '3d'>('app')

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const hash = window.location.hash
            const tabParam = searchParams.get('tab') || searchParams.get('mode') || searchParams.get('plan')
            if (hash === '#3d' || hash === '#3d-view' || tabParam === '3d' || tabParam === '3d-view') {
                setViewMode('3d')
            } else if (hash === '#agent' || hash === '#ai-agent' || tabParam === 'agent' || tabParam === 'ai-agent') {
                setViewMode('agent')
            } else if (hash === '#floorplan' || tabParam === 'floorplan' || tabParam === 'floor-plan') {
                setViewMode('floorplan')
            } else if (hash === '#student-plan' || tabParam === 'education' || tabParam === 'student') {
                setViewMode('education')
            }
        }
    }, [searchParams])

    return (
        <div className='relative w-full bg-[#FFFFFF]'>
            <div className='sticky top-0 z-[1000] w-full bg-white/95 backdrop-blur-md pb-2'>
                <FlashSaleHeaderMarquee />
                <NavbarDemo isSticky={false} />
            </div>

            <main className="pt-4">

                <div className='max-w-7xl mx-auto px-4 mt-4'>
                    <Link
                        href={`/${locale}`}
                        className="inline-flex items-center text-sm font-bold uppercase tracking-tight text-gray-500 hover:text-black transition-colors group"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                        {locale === 'de' ? 'Zurück zur Startseite' : 'Back to Home'}
                    </Link>
                </div>


                {/* Only show the tab toggle if there is no token (token auto-selects the plan) */}
                {!token && (
                    <div className='flex justify-center mt-2 mb-2 relative z-40 px-4'>
                        <div className='p-1 bg-transparent border border-neutral-300 dark:border-neutral-700 rounded-full inline-flex relative'>
                            {['education', 'app', 'floorplan', '3d'].map((mode) => (
                                <button
                                    key={mode}
                                    onClick={() => setViewMode(mode as any)}
                                    className={`relative z-10 px-3.5 py-1.5 sm:px-5 sm:py-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider rounded-full transition-colors duration-300 ${viewMode === mode ? 'text-black dark:text-white' : 'text-neutral-500 hover:text-neutral-700 dark:text-neutral-400'}`}
                                    style={{ fontFamily: 'Arial' }}
                                >
                                    {viewMode === mode && (
                                        <motion.div
                                            layoutId='pricing-toggle'
                                            className='absolute inset-0 bg-white dark:bg-neutral-800 rounded-full border border-neutral-300 dark:border-neutral-600 shadow-xs'
                                            initial={false}
                                            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    <span className='relative z-20'>
                                        {mode === 'app'
                                              ? tHero('appOfferTitle')
                                              : mode === 'floorplan'
                                                ? tHero('floorPlanOfferTitle')
                                                : mode === '3d'
                                                ? tHero('threeDOfferTitle')
                                                : mode === 'agent'
                                                  ? tHero('agentOfferTitle')
                                                  : tHero('educationOfferTitle')}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <AnimatePresence mode="wait">
                    {viewMode === 'app' ? (
                        <motion.div
                            key="app"
                            initial={{ opacity: 1, y: 0 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ManyChatPricingSection isStandalone={true} showOnly="regular" verificationToken={token || undefined} showBillingToggle={showBillingToggle} />
                        </motion.div>
                    ) : viewMode === 'floorplan' ? (
                        <motion.div
                            key="floorplan"
                            initial={{ opacity: 1, y: 0 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ManyChatPricingSection isStandalone={true} showOnly="floorplan" verificationToken={token || undefined} />
                        </motion.div>
                                        ) : viewMode === '3d' ? (
                        <motion.div
                            key="3d"
                            initial={{ opacity: 1, y: 0 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ManyChatPricingSection isStandalone={true} showOnly="3d" verificationToken={token || undefined} />
                        </motion.div>
                    ) : viewMode === 'agent' ? (
                        <motion.div
                            key="agent"
                            initial={{ opacity: 1, y: 0 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ManyChatPricingSection isStandalone={true} showOnly="agent" verificationToken={token || undefined} />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="education"
                            initial={{ opacity: 1, y: 0 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ManyChatPricingSection isStandalone={true} showOnly="educational" verificationToken={token || undefined} />
                        </motion.div>
                    )}
                </AnimatePresence>

                  {/* Additional Video Section */}
                <div className='max-w-4xl mx-auto px-4 mb-8 relative z-20'>
                    <div className='relative w-full rounded-2xl md:rounded-3xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-black shadow-2xl'>
                        <CornerSquares />
                        <div className='relative aspect-video w-full bg-black'>
                            <iframe
                                src="https://www.youtube-nocookie.com/embed/yfo80BvvjsI"
                                title="Typus AI Video"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                                loading="lazy"
                                className="w-full h-full border-0"
                            />
                        </div>
                    </div>
                </div>

                {/* Prominent Hero Testimonial Video Showcase */}
                <div className='max-w-4xl mx-auto px-4 mt-4 mb-6 relative z-20'>
                    <TestimonialMontageVideo
                        badge={locale === 'de' ? 'KUNDENSTIMMEN' : 'WHAT ARCHITECTS SAY'}
                        title={locale === 'de' ? 'Warum führende Architekten auf Typus setzen' : 'Why Leading Architects Choose Typus'}
                    />
                </div>

              

                {/* Architecture Office Logos Slideshow */}
                <OfficeLogosSlideshow className='relative z-20 mb-2' />

                
        {/* Credit Deduction Overview & Status */}
        <div className='w-full max-w-3xl mx-auto mt-4 mb-8 z-20 relative'>
          <div className='border border-black/10 bg-white'>
            <div className='border-b border-black/10 px-3 py-2'>
              <h3
                className='text-[11px]  text-black lowercase tracking-wider text-center'
                style={{ fontFamily: 'Arial' }}
              >
                {t('creditDeduction.title')}
              </h3>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/10'>
              {/* Image Credits */}
              <div className='px-4 py-3'>
                <div className='flex items-center gap-1.5 mb-2'>
                  <svg className='w-3.5 h-3.5 text-black flex-shrink-0' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.8}>
                    <rect x='3' y='3' width='18' height='18' rx='2' strokeLinecap='round' strokeLinejoin='round' />
                    <circle cx='8.5' cy='8.5' r='1.5' />
                    <polyline points='21 15 16 10 5 21' strokeLinecap='round' strokeLinejoin='round' />
                  </svg>
                  <h4
                    className='text-[10px]  tracking-wide text-black'
                    style={{ fontFamily: 'Arial' }}
                  >
                    {t('creditDeduction.imageGeneration')}
                  </h4>
                </div>
                <div className='space-y-0.5'>
                  {[
                    { label: t('creditDeduction.resolution1K'), credits: t('creditDeduction.credit1') },
                    { label: t('creditDeduction.resolution2K'), credits: t('creditDeduction.credits3') },
                    { label: t('creditDeduction.resolution4K'), credits: t('creditDeduction.credits5') },
                  ].map(({ label, credits }) => (
                    <div key={label} className='flex items-center justify-between py-1 border-b border-black/5 last:border-0'>
                      <span
                        className='text-[9px] font-medium text-gray-500'
                        style={{ fontFamily: 'Arial' }}
                      >
                        {label}
                      </span>
                      <span
                        className='text-[9px]  text-black bg-gray-100 px-1.5 py-0.5 rounded-[2px]'
                        style={{ fontFamily: 'Arial' }}
                      >
                        {credits}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Video Credits */}
              <div className='px-4 py-3'>
                <div className='flex items-center gap-1.5 mb-2'>
                  <svg className='w-3.5 h-3.5 text-black flex-shrink-0' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.8}>
                    <polygon points='23 7 16 12 23 17 23 7' strokeLinecap='round' strokeLinejoin='round' />
                    <rect x='1' y='5' width='15' height='14' rx='2' strokeLinecap='round' strokeLinejoin='round' />
                  </svg>
                  <h4
                    className='text-[10px]  tracking-wide text-black'
                    style={{ fontFamily: 'Arial' }}
                  >
                    {t('creditDeduction.videoGeneration')}
                  </h4>
                </div>
                <div className='space-y-0.5'>
                  {[
                    { label: '4s / 5s', credits: t('creditDeduction.credits25') },
                    { label: '8s / 10s', credits: t('creditDeduction.credits50') },
                    { label: '12s', credits: t('creditDeduction.credits75') },
                  ].map(({ label, credits }) => (
                    <div key={label} className='flex items-center justify-between py-1 border-b border-black/5 last:border-0'>
                      <span
                        className='text-[9px] font-medium text-gray-500'
                        style={{ fontFamily: 'Arial' }}
                      >
                        {label}
                      </span>
                      <span
                        className='text-[9px]  text-black bg-gray-100 px-1.5 py-0.5 rounded-[2px]'
                        style={{ fontFamily: 'Arial' }}
                      >
                        {credits}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upscaling Credits */}
              <div className='px-4 py-3'>
                <div className='flex items-center gap-1.5 mb-2'>
                  <svg className='w-3.5 h-3.5 text-black flex-shrink-0' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.8}>
                    <polyline points='17 11 12 6 7 11' strokeLinecap='round' strokeLinejoin='round' />
                    <polyline points='17 18 12 13 7 18' strokeLinecap='round' strokeLinejoin='round' />
                  </svg>
                  <h4
                    className='text-[10px]  tracking-wide text-black'
                    style={{ fontFamily: 'Arial' }}
                  >
                    {t('creditDeduction.imageUpscaling')}
                  </h4>
                </div>
                <div className='space-y-0.5'>
                  {[
                    { label: t('creditDeduction.upscaleFactor2'), credits: t('creditDeduction.upscaleCredits20') },
                    { label: t('creditDeduction.upscaleFactor4'), credits: t('creditDeduction.upscaleCredits40') },
                    { label: t('creditDeduction.upscaleFactor8'), credits: t('creditDeduction.upscaleCredits50') },
                    { label: t('creditDeduction.upscaleFactor16'), credits: t('creditDeduction.upscaleCredits80') },
                  ].map(({ label, credits }) => (
                    <div key={label} className='flex items-center justify-between py-1 border-b border-black/5 last:border-0'>
                      <span
                        className='text-[9px] font-medium text-gray-500'
                        style={{ fontFamily: 'Arial' }}
                      >
                        {label}
                      </span>
                      <span
                        className='text-[9px]  text-black bg-gray-100 px-1.5 py-0.5 rounded-[2px]'
                        style={{ fontFamily: 'Arial' }}
                      >
                        {credits}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className='flex flex-wrap justify-center items-center gap-4 mt-2.5 text-gray-400'>
            <div className='flex items-center gap-1.5'>
              <Check className='w-3 h-3 text-emerald-500' />
              <span className='text-[8px] uppercase tracking-wider font-semibold text-gray-400' style={{ fontFamily: 'Arial' }}>Safe & Secure Checkout</span>
            </div>
            <div className='flex items-center gap-1.5'>
              <Check className='w-3 h-3 text-emerald-500' />
              <span className='text-[8px] uppercase tracking-wider font-semibold text-gray-400' style={{ fontFamily: 'Arial' }}>Cancel Anytime</span>
            </div>
            <div className='flex items-center gap-1.5'>
              <Check className='w-3 h-3 text-emerald-500' />
              <span className='text-[8px] uppercase tracking-wider font-semibold text-gray-400' style={{ fontFamily: 'Arial' }}>No Setup Fee</span>
            </div>
          </div>
        </div>

         <TestimonialsSection />


                <LinkedinSlideshow />

                <div className="w-full py-16 my-8" style={{ backgroundColor: '#f7f5f0' }}>
                    <div className="max-w-7xl mx-auto px-4 relative">
                        <CornerSquares />
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-100px' }}
                        >
                            <ComparisonSection />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-100px' }}
                            className="mt-12"
                        >
                            <DetailedFeaturesSection />
                        </motion.div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    viewport={{ once: true, margin: '-100px' }}
                >
                    <ReviewsSection />
                </motion.div>

                {/* <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <TestimonialsSection />
                </motion.div> */}
            </main>

            <FooterSection />
            <ToastProvider />
        </div>
    )
}

export default function PricingPage() {
    return (
        <Suspense fallback={
            <div className='min-h-screen w-full bg-white flex items-center justify-center'>
                <div className='w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin' />
            </div>
        }>
            <PricingContent />
        </Suspense>
    )
}
