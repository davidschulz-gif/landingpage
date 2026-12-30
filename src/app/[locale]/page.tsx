import { NavbarDemo } from '@/components/adaptive-navbar-2'
import { MainHero } from '@/components/main-hero'
import { OfficeLogosSlideshow } from '@/components/office-logos-slideshow'
import { IntegrationsMarquee } from '@/components/integrations-marquee'
import { TrustedBySection } from '@/components/trusted-by-section'
import { BelowFoldSections } from '@/components/below-fold-sections'
import { routing } from '@/i18n/routing'
import { useLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import dynamic from 'next/dynamic'
import Script from 'next/script'
import { use } from 'react'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

const TestimonialMontageVideo = dynamic(
  () =>
    import('@/components/testimonial-montage-video').then(
      mod => mod.TestimonialMontageVideo
    ),
  {
    loading: () => (
      <div className='h-[420px] bg-neutral-900 animate-pulse rounded-3xl max-w-5xl mx-auto' />
    ),
  }
)

export default function Home({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale: paramLocale } = use(params)
  setRequestLocale(paramLocale)
  const locale = useLocale()

  return (
    <>
      {/* Structured Data for SEO */}
      <Script
        id='structured-data'
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Typus AI',
            description:
              'AI-powered architectural visualization platform that transforms CAD files and sketches into photorealistic renders while preserving structural integrity.',
            url: 'https://typus.ai',
            applicationCategory: 'DesignApplication',
            operatingSystem: 'Web Browser',
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
            },
            creator: {
              '@type': 'Organization',
              name: 'Typus AI',
              url: 'https://typus.ai',
            },
            featureList: [
              'AI-powered architectural visualization',
              'CAD file processing',
              'Photorealistic rendering',
              'Structure preservation',
              'Real-time processing',
            ],
          }),
        }}
      />

      {/* Organization Schema */}
      <Script
        id='organization-schema'
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Typus AI',
            url: 'https://typus.ai',
            logo: 'https://typus.ai/logo/typus_logo_red_transp.png',
            description:
              'Leading AI-powered architectural visualization platform',
            foundingDate: '2024',
            industry: 'Artificial Intelligence',
            serviceArea: 'Worldwide',
            knowsAbout: [
              'Artificial Intelligence',
              'Architectural Visualization',
              '3D Rendering',
              'CAD Processing',
              'Design Automation',
            ],
          }),
        }}
      />

      {/* Main Content - Always Rendered */}
      <div className='relative w-full overflow-x-clip bg-[#FFFFFF]' style={{ backgroundColor: '#FFFFFF' }}>
        {/* Navbar */}
        <NavbarDemo />

        <main>
          {/* Hero Section */}
          <MainHero />

          {/* Architecture Office Logos Slideshow */}
          <OfficeLogosSlideshow />

          {/* Hero Testimonial Showcase Video with Playlist Slider */}
          <div id='testimonial-videos' className='w-full max-w-5xl mx-auto px-4 pt-2 pb-8 md:pb-12 relative z-20 scroll-mt-28'>
            <TestimonialMontageVideo
              showBadge={true}
              title={
                locale === 'de'
                  ? 'Das sagen führende Architekten & Planer'
                  : 'What Leading Architects & Designers Say'
              }
            />
          </div>

          {/* 3D Integrations Marquee */}
          <IntegrationsMarquee />

          {/* Trust Logos (Certified By, GPU Engine, As Seen On, Finalist) */}
          <div className='w-full max-w-7xl mx-auto px-4 py-1 md:py-12 border-b border-neutral-100 dark:border-neutral-900'>
            <TrustedBySection showOnlyOthers={true} />
          </div>

          {/* Deferred Below-the-Fold Sections (viewport-triggered dynamic imports) */}
          <BelowFoldSections locale={locale} />
        </main>
      </div>
    </>
  )
}
