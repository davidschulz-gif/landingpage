'use client'

import { NavbarDemo } from '@/components/adaptive-navbar-2'
import { FlashSaleHeaderMarquee } from '@/components/flash-sale-header-marquee'
import { ManyChatPricingSection } from '@/components/manychat-pricing-section'
import { FooterSection } from '@/components/footer-section'
import { useLocale } from 'next-intl'
import { ArrowLeft, Box } from 'lucide-react'
import Link from 'next/link'

export default function ThreeDPricingPage() {
  const locale = useLocale();
  const isDe = locale === 'de';

  return (
    <div className='relative w-full bg-[#FFFFFF] min-h-screen flex flex-col justify-between'>
      <div>
        <div className='sticky top-0 z-[1000] w-full bg-white/95 backdrop-blur-md pb-2'>
          <FlashSaleHeaderMarquee />
          <NavbarDemo isSticky={false} />
        </div>

        <main className="pt-4">
          <div className='max-w-7xl mx-auto px-4 mt-4'>
            <Link
              href={`/${locale}/pricing`}
              className="inline-flex items-center text-sm font-bold uppercase tracking-tight text-gray-500 hover:text-black transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              {isDe ? 'Zurück zu allen Plänen' : 'Back to All Plans'}
            </Link>
          </div>

          <div className="mt-4">
            <ManyChatPricingSection isStandalone={true} showOnly="3d" />
          </div>
        </main>
      </div>

      <FooterSection />
    </div>
  )
}
