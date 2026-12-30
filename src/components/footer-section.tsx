'use client'
import { Github, Linkedin, Mail, Twitter } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import HeroEmailForm from './hero-email-form'
import SupportedPaymentMethods from './payment/SupportedPaymentMethods'
import { TrustedBySection } from './trusted-by-section'

const socialLinks = [
  {
    name: 'Twitter',
    icon: Twitter,
    href: '#twitter',
    color: 'hover:text-blue-400',
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    href: '#linkedin',
    color: 'hover:text-blue-600',
  },
  {
    name: 'GitHub',
    icon: Github,
    href: '#github',
    color: 'hover:text-gray-600',
  },
  {
    name: 'Email',
    icon: Mail,
    href: 'mailto:hello@typus.ai',
    color: 'hover:text-red-500',
  },
]

export function FooterSection() {
  const t = useTranslations('Footer')
  const locale = useLocale()

  const footerLinks = {
    solutions: [
      { name: t('links.create'), href: '#create' },
      { name: t('links.edit'), href: '#edit' },
      { name: t('links.upscale'), href: '#upscale' },
      { name: locale === 'de' ? 'Ihre Rechte (EU-AI-Act)' : 'Your Rights (EU AI Act)', href: `/${locale}/#rights` },
      { name: t('links.research'), href: `/${locale}/research` },
      { name: t('links.configurator'), href: `/${locale}/embedded-configurator` },
      // { name: t('links.bilderFlatrate'), href: '/done-for-you' },
    ],
    community: [
      { name: t('links.tutorials'), href: `/${locale}/tutorials` },
      { name: 'Blog', href: `/${locale}/blog` },
      { name: t('links.press'), href: '#press' },
      { name: t('links.reviews'), href: '#reviews' },
      { name: t('links.instagram'), href: '#instagram' },
      { name: t('links.linkedin'), href: '#linkedin' },
      { name: t('links.creator'), href: `/${locale}/creator-collaboration` },
    ],
    licenses: [
      { name: t('links.pricing'), href: '#pricing' },
      // Temporarily disabled until Speckle integration is ready
      // { name: t('links.plugins'), href: '#plugins' },
      { name: t('links.studentAccess'), href: `/${locale}/pricing#student-plan` },
    ],
    contact: [
      { name: locale === 'de' ? 'Unser Team' : 'Our Team', href: `/${locale}/#team` },
      { name: 'hello@typus.ai', href: 'mailto:hello@typus.ai' }
    ],
    legal: [
      { name: t('links.terms'), href: `https://app.typus.ai/terms?language=${locale}` },
      {
        name: t('links.dataPrivacy'),
        href: `https://app.typus.ai/data-privacy?language=${locale}`,
      },
      { name: t('links.imprint'), href: `https://app.typus.ai/imprint?language=${locale}` },
      { name: t('links.termsDoneForYou'), href: `/${locale}/terms-done-for-you` },
    ],
  }

  return (
    <footer className='border-t border-neutral-200 py-6' style={{ backgroundColor: '#f7f5f0' }}>
      <div className='max-w-6xl mx-auto px-4 py-4'>
        {/* Logo Section */}
        <div className='mb-12 flex flex-col items-center space-y-2'>
          <div className='bg-black size-4 m-3'></div>
          <span
            className='text-center uppercase font-logo font-normal'
            style={{
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: '18px',
              fontWeight: 400,
              letterSpacing: '2.5px',
              lineHeight: '1.3em',
              color: '#000',
              textTransform: 'uppercase',
            }}
          >
            TYPUS
          </span>
        </div>

        <div className='grid grid-cols-2 md:grid-cols-5 lg:grid-cols-5 gap-8'>
          <div>
            <h3 className='text-[10px] md:text-[11px] lg:text-[13px] font-medium text-gray-800 uppercase mb-4'>
              {t('solutions')}
            </h3>
            <ul className='space-y-2'>
              {footerLinks.solutions.map(link => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className='text-[12px] font-medium text-gray-900'
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className='text-[10px] md:text-[11px] lg:text-[13px] font-medium text-gray-800 uppercase mb-4'>
              {t('community')}
            </h3>
            <ul className='space-y-2'>
              {footerLinks.community.map(link => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className='text-[12px] font-medium text-gray-900'
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className='text-[10px] md:text-[11px] lg:text-[13px] font-medium text-gray-800 uppercase mb-4'>
              {t('licenses')}
            </h3>
            <ul className='space-y-2'>
              {footerLinks.licenses.map(link => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className='text-[12px] font-medium text-gray-900'
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className='text-[10px] md:text-[11px] lg:text-[13px] font-medium text-gray-800 uppercase mb-4'>
              {t('contact')}
            </h3>
            <ul className='space-y-2'>
              {footerLinks.contact.map(link => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className='text-[12px] font-medium text-gray-900'
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className='text-[10px] md:text-[11px] lg:text-[13px] font-medium text-gray-800 uppercase mb-4'>
              {t('legal')}
            </h3>
            <ul className='space-y-2'>
              {footerLinks.legal.map(link => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className='text-[12px] font-medium text-gray-900'
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className='flex flex-wrap gap-4 md:gap-8 justify-center mt-10 w-full items-center px-4'>
          <Link href="https://bdbau.org/mitglieder/" target="_blank" rel="noopener noreferrer" aria-label="BDBau Mitglied">
            <Image
              className='h-12 w-auto md:h-16 md:w-auto object-contain'
              src='/bdbau.png'
              alt=''
              width={200}
              height={200}
            />
          </Link>
          <div
            className={`flex items-center justify-center transition-transform ${locale === 'en' ? 'scale-[1.6] sm:scale-[2.5] px-6 sm:px-10' : ''
              }`}
          >
            <Image
              className='h-7 w-auto md:h-9'
              src={
                locale === 'de'
                  ? '/eu-kofinanziert-von-der-europaeischen-union.png'
                  : '/eu-kofinanziert-von-der-europaeischen-union-en.png'
              }
              alt=''
              width={200}
              height={200}
            />
          </div>
          <Image
            className='h-7 w-auto md:h-9'
            src='/Logo_MWIKE.jpg'
            alt=''
            width={200}
            height={200}
          />
        </div>

      </div>

      {/* EuroHPC Black Stripe (Full Width) */}
      <div className='w-full mt-10 py-6 md:py-8 px-4 bg-black flex flex-col items-center justify-center text-center'>
        <div className='flex items-center justify-center gap-6 md:gap-10 mb-5'>
          <div className='bg-white p-2 md:p-3 flex items-center justify-center h-[45px] md:h-[60px]'>
            <Image src='/logo_eu_flag_hires.png' alt='EU Flag' width={100} height={60} className='h-full w-auto object-contain' />
          </div>
          <Image src='/logo_eurohpc_ju_whitetext.png' alt='EuroHPC JU' width={200} height={60} className='h-[35px] md:h-[50px] w-auto object-contain' />
        </div>
        <p className='text-[10px] sm:text-xs text-gray-300 max-w-4xl leading-relaxed mx-auto'>
          {t('euroHpcFunding')}
        </p>
      </div>

      <div className='max-w-6xl mx-auto px-4'>

        {/* Email Form Section */}
        <div className='mt-12 xl:mt-16 mb-8 max-w-4xl mx-auto'>
          <div className='border-t border-gray-200 dark:border-gray-800 pt-8 flex justify-center flex-col items-center'>
            <HeroEmailForm showFeatures={false} />
          </div>
        </div>

        {/* Co-Financing & Integrations Section */}
        <div className='mb-8 max-w-4xl mx-auto'>
          <div className='border-t border-gray-200 dark:border-gray-800 pt-8'>
            <h3 className='text-sm md:text-base font-bold text-gray-900 dark:text-gray-100 mb-3 md:mb-4 text-center uppercase tracking-wide'>
              {t('coFinancingTitle')}
            </h3>
            <p className='text-xs md:text-sm text-gray-700 dark:text-gray-300 leading-relaxed text-center mb-6'>
              {t('coFinancing')}
            </p>
            <TrustedBySection showOnlyIntegrations={true} />
          </div>
        </div>

        <div className='border-t mt-10 border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4'>
          <div className='flex-shrink-0'>
            <SupportedPaymentMethods className='max-w-xs' />
          </div>
          <p className='text-xs text-gray-500'>{t('copyright')}</p>
        </div>
      </div>
    </footer>
  )
}
