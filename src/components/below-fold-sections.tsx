'use client'

import dynamic from 'next/dynamic'
import React, { useEffect, useRef, useState } from 'react'

const Reveal = dynamic(() => import('@/components/common/Reveal'), { ssr: false })

const LinkedinSlideshow = dynamic(
  () => import('@/components/linkedin-slideshow').then(mod => mod.LinkedinSlideshow),
  { ssr: false, loading: () => <div className='h-[620px] bg-neutral-100/60 rounded-3xl max-w-3xl mx-auto my-8' /> }
)

const KernelZoomShowcase = dynamic(
  () => import('@/components/kernel-zoom-showcase').then(mod => mod.KernelZoomShowcase),
  { ssr: false, loading: () => <div className='h-[500px] bg-neutral-100/40 rounded-[32px] max-w-7xl mx-auto my-8' /> }
)

const ImageTemplates = dynamic(
  () => import('@/components/image-templates').then(mod => mod.ImageTemplates),
  { ssr: false, loading: () => <div className='h-96 bg-gray-100/60' /> }
)

const FacadeMaterialSlideshow = dynamic(
  () => import('@/components/facade-material-slideshow').then(mod => mod.FacadeMaterialSlideshow),
  { ssr: false, loading: () => <div className='h-96 bg-gray-100/60' /> }
)

const SolutionSection = dynamic(
  () => import('@/components/solution-section').then(mod => mod.SolutionSection),
  { ssr: false, loading: () => <div className='h-96 bg-gray-100/60' /> }
)

const ThreeDIntegrations = dynamic(
  () => import('@/components/three-d-integrations').then(mod => mod.ThreeDIntegrations),
  { ssr: false, loading: () => <div className='h-96 bg-gray-100/60' /> }
)

const UseCasesSection = dynamic(
  () => import('@/components/use-cases-section').then(mod => mod.UseCasesSection),
  { ssr: false, loading: () => <div className='h-96 bg-gray-100/60' /> }
)

const AppShowcaseSection = dynamic(
  () => import('@/components/app-showcase-section').then(mod => mod.AppShowcaseSection),
  { ssr: false, loading: () => <div className='h-[700px] bg-neutral-100/60' /> }
)

const FloorplanShowcaseSection = dynamic(
  () => import('@/components/floorplan-showcase-section').then(mod => mod.FloorplanShowcaseSection),
  { ssr: false, loading: () => <div className='h-[700px] bg-neutral-100/60' /> }
)

const RightsSection = dynamic(
  () => import('@/components/rights-section').then(mod => mod.RightsSection),
  { ssr: false, loading: () => <div className='h-96 bg-gray-100/60' /> }
)

const HowItWorks = dynamic(
  () => import('@/components/how-it-works').then(mod => mod.HowItWorks),
  { ssr: false, loading: () => <div className='h-96 bg-gray-100/60' /> }
)

const PricingCTASection = dynamic(
  () => import('@/components/pricing-cta-section').then(mod => mod.PricingCTASection),
  { ssr: false, loading: () => <div className='h-64 bg-gray-100/60' /> }
)

const FeaturesSection = dynamic(
  () => import('@/components/features-section').then(mod => mod.FeaturesSection),
  { ssr: false, loading: () => <div className='h-96 bg-gray-100/60' /> }
)

const MeetOurTeamSection = dynamic(
  () => import('@/components/meet-our-team-section').then(mod => mod.MeetOurTeamSection),
  { ssr: false, loading: () => <div className='h-96 bg-gray-100/60' /> }
)

const ArticleCarouselSection = dynamic(
  () => import('@/components/article-carousel-section').then(mod => mod.ArticleCarouselSection),
  { ssr: false, loading: () => <div className='h-96 bg-gray-100/60' /> }
)

const BlogPromoSection = dynamic(
  () => import('@/components/blog-promo-section').then(mod => mod.BlogPromoSection),
  { ssr: false, loading: () => <div className='h-64 bg-gray-100/60' /> }
)

const CreatorShowcaseSection = dynamic(
  () => import('@/components/creator-showcase-section').then(mod => mod.CreatorShowcaseSection),
  { ssr: false, loading: () => <div className='h-96 bg-gray-100/60' /> }
)

const AcademyReelsSection = dynamic(
  () => import('@/components/academy-reels-section').then(mod => mod.AcademyReelsSection),
  { ssr: false, loading: () => <div className='h-96 bg-gray-100/60' /> }
)

const ReviewsSection = dynamic(
  () => import('@/components/reviews-section').then(mod => mod.ReviewsSection),
  { ssr: false, loading: () => <div className='h-[650px] bg-gray-100/60' /> }
)

const FAQSection = dynamic(
  () => import('@/components/faq-section').then(mod => mod.FAQSection),
  { ssr: false, loading: () => <div className='h-96 bg-gray-100/60' /> }
)

const FooterSection = dynamic(
  () => import('@/components/footer-section').then(mod => mod.FooterSection),
  { ssr: false, loading: () => <div className='h-64 bg-gray-100/60' /> }
)

const FloatingBuzzer = dynamic(
  () => import('@/components/floating-buzzer').then(mod => mod.FloatingBuzzer),
  { ssr: false }
)

function LazySection({
  children,
  minHeight = 400,
  id,
  className,
  forceMount = false,
}: {
  children: React.ReactNode
  minHeight?: number
  id?: string
  className?: string
  forceMount?: boolean
}) {
  const [shouldRender, setShouldRender] = useState(forceMount)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (forceMount && !shouldRender) {
      setShouldRender(true)
      return
    }
    if (shouldRender) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldRender(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldRender(true)
          observer.disconnect()
        }
      },
      { rootMargin: '400px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [shouldRender, forceMount])

  return (
    <div
      ref={ref}
      id={!shouldRender ? id : undefined}
      className={className}
      style={!shouldRender ? { minHeight } : undefined}
    >
      {shouldRender ? children : null}
    </div>
  )
}

export function BelowFoldSections({ locale }: { locale: string }) {
  const [forceAll, setForceAll] = useState(false)

  // If visitor navigates directly to a hash anchor (e.g. /de#team or /de#rights), mount sections immediately
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash && window.location.hash.length > 1) {
        setForceAll(true)
      }
    }
    checkHash()
    window.addEventListener('hashchange', checkHash)
    return () => window.removeEventListener('hashchange', checkHash)
  }, [])

  return (
    <>
      <LazySection minHeight={620} id='community-feed' forceMount={forceAll}>
        <LinkedinSlideshow />
      </LazySection>

      <LazySection minHeight={520} className='hidden md:block' id='kernel-zoom-section' forceMount={forceAll}>
        <KernelZoomShowcase />
      </LazySection>

      <LazySection minHeight={600} forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <ImageTemplates />
        </Reveal>
      </LazySection>

      <LazySection minHeight={540} forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <FacadeMaterialSlideshow />
        </Reveal>
      </LazySection>

      <LazySection minHeight={700} id='solutions' forceMount={forceAll}>
        <SolutionSection />
      </LazySection>

      <LazySection minHeight={600} forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <ThreeDIntegrations />
        </Reveal>
      </LazySection>

      <LazySection minHeight={500} forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <UseCasesSection />
        </Reveal>
      </LazySection>

      <LazySection minHeight={850} forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <AppShowcaseSection locale={locale} />
        </Reveal>
      </LazySection>

      <LazySection minHeight={900} forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <FloorplanShowcaseSection locale={locale} />
        </Reveal>
      </LazySection>

      <LazySection minHeight={500} id='rights' forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <RightsSection />
        </Reveal>
      </LazySection>

      <LazySection minHeight={520} forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <HowItWorks />
        </Reveal>
      </LazySection>

      <LazySection minHeight={320} forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <PricingCTASection />
        </Reveal>
      </LazySection>

      <LazySection minHeight={650} forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <FeaturesSection />
        </Reveal>
      </LazySection>

      <LazySection minHeight={650} id='team' forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <MeetOurTeamSection />
        </Reveal>
      </LazySection>

      <LazySection minHeight={550} id='press' forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <ArticleCarouselSection />
        </Reveal>
      </LazySection>

      <LazySection minHeight={450} id='success-stories' forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <BlogPromoSection />
        </Reveal>
      </LazySection>

      <LazySection minHeight={550} id='creators' forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <CreatorShowcaseSection style={{ backgroundColor: '#f7f5f0' }} />
        </Reveal>
      </LazySection>

      <LazySection minHeight={550} id='academy-tutorials' forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <AcademyReelsSection />
        </Reveal>
      </LazySection>

      <LazySection minHeight={700} id='reviews' forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <ReviewsSection />
        </Reveal>
      </LazySection>

      <LazySection minHeight={520} forceMount={forceAll}>
        <Reveal
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <FAQSection />
        </Reveal>
      </LazySection>

      <LazySection minHeight={480} forceMount={forceAll}>
        <FooterSection />
      </LazySection>

      <FloatingBuzzer triggerPopup={true} />
    </>
  )
}
