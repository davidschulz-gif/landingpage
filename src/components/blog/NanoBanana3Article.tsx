'use client'

import React, { Suspense, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Copy,
  ChevronDown,
  Layers,
  Sparkles,
  Image as ImageIcon,
  Paintbrush,
  Maximize2,
  Grid,
  Images,
  MessageSquare,
  Box,
  Compass,
  Sliders,
  History,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react'
import { NavbarDemo } from '@/components/adaptive-navbar-2'
import { FooterSection } from '@/components/footer-section'
import { ToastProvider } from '@/components/providers/toast-provider'
import { CornerSquares } from '@/components/common/corner-squares'
import { Compare } from '@/components/ui/compare'
import { Link } from '@/i18n/navigation'
import { appUrl } from '@/lib/constants'
import {
  NANO_BANANA_3_CONTENT,
  type BenefitItem,
  type FaqItem,
  type FeatureItem,
  type PromptExample,
  type SupportedBlogLocale,
} from './nanoBanana3Content'

interface NanoBanana3ArticleProps {
  locale: string
  faqs?: FaqItem[]
}

const FEATURE_ICONS: Record<FeatureItem['iconKey'], React.ComponentType<{ className?: string }>> = {
  sparkles: Sparkles,
  layers: Layers,
  images: Images,
  paintbrush: Paintbrush,
  maximize: Maximize2,
  grid: Grid,
  image: ImageIcon,
  message: MessageSquare,
}

const BENEFIT_ICONS: Record<BenefitItem['iconKey'], React.ComponentType<{ className?: string }>> = {
  box: Box,
  compass: Compass,
  sliders: Sliders,
  history: History,
}

function PromptCopyCard({
  item,
  copyLabel,
  copiedLabel,
  copyAriaPrefix,
}: {
  item: PromptExample
  copyLabel: string
  copiedLabel: string
  copyAriaPrefix: string
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.prompt)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = item.prompt
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className='relative flex flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white'>
      <CornerSquares size='w-1.5 h-1.5' color='#171717' />
      <div className='relative aspect-[16/10] w-full overflow-hidden bg-[#f7f5f0]'>
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes='(max-width: 768px) 100vw, 50vw'
          className='object-cover transition-transform duration-500 hover:scale-[1.03]'
        />
        <span className='absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold tracking-wider text-neutral-900 uppercase'>
          {item.category}
        </span>
      </div>

      <div className='flex flex-1 flex-col p-6'>
        <div className='mb-3 flex items-start justify-between gap-3'>
          <div>
            <h3 className='text-lg font-medium text-black'>{item.title}</h3>
            <p className='mt-0.5 text-xs text-neutral-500'>{item.recommendedSettings}</p>
          </div>
          <button
            type='button'
            onClick={handleCopy}
            className='inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#e5e7eb] bg-[#f7f5f0] px-3 py-1.5 text-xs font-medium text-neutral-900 transition-colors hover:bg-neutral-200'
            aria-label={`${copyAriaPrefix}: ${item.title}`}
          >
            {copied ? (
              <>
                <Check className='h-3.5 w-3.5 text-emerald-600' />
                <span>{copiedLabel}</span>
              </>
            ) : (
              <>
                <Copy className='h-3.5 w-3.5' />
                <span>{copyLabel}</span>
              </>
            )}
          </button>
        </div>

        <div className='relative flex-1 rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-xs leading-relaxed text-neutral-200'>
          <p
            className='whitespace-pre-wrap'
            style={{
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
            }}
          >
            {item.prompt}
          </p>
        </div>
      </div>
    </div>
  )
}

export function NanoBanana3Article({ locale, faqs }: NanoBanana3ArticleProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)
  const [activeCompareTab, setActiveCompareTab] = useState<'viewport' | 'facade' | 'lighting'>(
    'viewport'
  )

  const validLocale: SupportedBlogLocale = locale === 'de' ? 'de' : 'en'
  const content = NANO_BANANA_3_CONTENT[validLocale]
  const resolvedFaqs = faqs && faqs.length > 0 ? faqs : content.faqSection.items

  const tryCreateHref = `${appUrl}/create`
  const try3DStudioHref = `${appUrl}/speckle/projects`
  const compareConfigs = content.compareSection.tabs
  const activeCompare = compareConfigs[activeCompareTab]

  return (
    <div className='relative w-full bg-white text-black'>
      <Suspense fallback={null}>
        <NavbarDemo />
      </Suspense>

      <main className='pt-24 pb-20'>
        {/* Breadcrumb */}
        <div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
          <nav
            aria-label='Breadcrumb'
            className='mb-8 flex flex-wrap items-center gap-2 text-xs text-neutral-500'
          >
            <Link href='/' className='transition-colors hover:text-black'>
              Typus
            </Link>
            <span>/</span>
            <span className='text-neutral-500'>Blog</span>
            <span>/</span>
            <span className='font-medium text-black'>{content.seo.breadcrumbCurrent}</span>
          </nav>
        </div>

        {/* SECTION 1 — HERO */}
        <section className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='mx-auto max-w-4xl text-center'>
            <div className='mb-5 inline-flex items-center gap-2 rounded-full border border-[#e5e7eb] bg-[#f7f5f0] px-4 py-1.5 text-xs font-semibold tracking-wider text-neutral-800 uppercase'>
              <span className='inline-block h-2 w-2 rounded-full bg-[#ff3636]' />
              <span>{content.hero.badge}</span>
            </div>

            <h1 className='text-4xl font-normal tracking-tight text-black sm:text-5xl lg:text-[54px] lg:leading-[1.12]'>
              {content.hero.headline}
            </h1>

            <p className='mx-auto mt-6 max-w-3xl text-base leading-relaxed text-neutral-600 sm:text-lg'>
              {content.hero.lead}
            </p>

            <p className='mx-auto mt-3 max-w-2xl text-sm text-neutral-500'>
              {content.hero.sublead}
            </p>

            <div className='mt-8 flex flex-wrap items-center justify-center gap-4'>
              <a
                href={tryCreateHref}
                className='inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700'
              >
                <span>{content.hero.primaryCta}</span>
                <ArrowRight className='h-4 w-4' />
              </a>
              <Link
                href='/3d-view'
                className='inline-flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-[#f7f5f0] px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-200'
              >
                <Box className='h-4 w-4' />
                <span>{content.hero.secondaryCta}</span>
              </Link>
            </div>

            <div className='mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-neutral-500'>
              <span>{content.hero.metaAuthor}</span>
              <span>·</span>
              <span>{content.hero.metaReadTime}</span>
              <span>·</span>
              <span>{content.hero.metaCategory}</span>
            </div>
          </div>

          {/* Hero Visual */}
          <div className='relative mt-12 overflow-hidden rounded-3xl border border-[#e5e7eb] bg-[#f7f5f0]'>
            <CornerSquares size='w-2 h-2' color='#171717' />
            <div className='relative aspect-[16/9] w-full'>
              <Image
                src='/blog/nano-banana-3/hero-architecture.webp'
                alt={content.seo.heroAlt}
                fill
                priority
                sizes='(max-width: 1200px) 100vw, 1152px'
                className='object-cover'
              />
            </div>
            <div className='flex flex-wrap items-center justify-between gap-2 border-t border-[#e5e7eb] bg-white px-6 py-3.5 text-xs text-neutral-600'>
              <span>
                {content.hero.imageCaptionPrefix}{' '}
                <code className='rounded bg-[#f7f5f0] px-1.5 py-0.5 text-black'>
                  gemini-nano-banana-3
                </code>
              </span>
              <span className='font-medium text-neutral-900'>{content.hero.imageCaptionSuffix}</span>
            </div>
          </div>
        </section>

        {/* SECTION 2 — BEFORE AND AFTER */}
        <section className='mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col justify-between gap-6 md:flex-row md:items-end'>
            <div className='max-w-2xl'>
              <p className='text-xs font-semibold tracking-widest text-blue-600 uppercase'>
                {content.compareSection.eyebrow}
              </p>
              <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
                {content.compareSection.title}
              </h2>
              <p className='mt-3 text-base leading-relaxed text-neutral-600'>
                {content.compareSection.subtitle}
              </p>
            </div>

            <div className='flex flex-wrap gap-2'>
              {(['viewport', 'facade', 'lighting'] as const).map((tab) => (
                <button
                  key={tab}
                  type='button'
                  onClick={() => setActiveCompareTab(tab)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                    activeCompareTab === tab
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-[#e5e7eb] bg-[#f7f5f0] text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {compareConfigs[tab].label}
                </button>
              ))}
            </div>
          </div>

          <div className='relative mt-8 overflow-hidden rounded-3xl border border-[#e5e7eb] bg-[#f7f5f0] p-3 sm:p-5'>
            <CornerSquares size='w-2 h-2' color='#171717' />
            <Compare
              key={`${validLocale}-${activeCompareTab}`}
              firstImage={activeCompare.firstImage}
              secondImage={activeCompare.secondImage}
              firstImageLabel={activeCompare.firstLabel}
              secondImageLabel={activeCompare.secondLabel}
              slideMode='drag'
              showHandlebar={true}
              initialSliderPercentage={50}
              className='aspect-[16/9] h-auto w-full rounded-2xl'
              firstImageClassName='object-cover object-center'
              secondImageClassname='object-cover object-center'
            />
            <p className='mt-4 px-2 text-xs leading-relaxed text-neutral-600 sm:text-sm'>
              {activeCompare.caption}
            </p>
          </div>
        </section>

        {/* SECTION 3 — WHAT IS NANO BANANA 3? */}
        <section className='mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 items-start gap-12 rounded-3xl border border-[#e5e7eb] bg-[#f7f5f0] p-8 sm:p-12 lg:grid-cols-12'>
            <div className='lg:col-span-5'>
              <p className='text-xs font-semibold tracking-widest text-blue-600 uppercase'>
                {content.whatIsSection.eyebrow}
              </p>
              <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
                {content.whatIsSection.title}
              </h2>
              <p className='mt-4 text-sm leading-relaxed text-neutral-600'>
                {content.whatIsSection.introBeforeCode}
                <code className='rounded bg-white px-1.5 py-0.5 text-black'>
                  gemini-nano-banana-3
                </code>
                {content.whatIsSection.introAfterCode}
              </p>
            </div>

            <div className='space-y-5 text-base leading-relaxed text-neutral-700 lg:col-span-7'>
              <p>{content.whatIsSection.p1}</p>
              <p>
                {content.whatIsSection.p2BeforeCode}
                <code className='rounded bg-white px-1.5 py-0.5 text-xs text-black'>BASE_IMAGE</code>
                {content.whatIsSection.p2Middle}
                <code className='rounded bg-white px-1.5 py-0.5 text-xs text-black'>MASK</code>
                {content.whatIsSection.p2AfterCode}
              </p>
              <p className='rounded-xl border border-[#e5e7eb] bg-white p-4 text-sm text-neutral-600'>
                <strong className='font-semibold text-black'>
                  {content.whatIsSection.distinctionLabel}
                </strong>{' '}
                {content.whatIsSection.distinctionText}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4 — KEY FEATURES */}
        <section className='mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='max-w-3xl'>
            <p className='text-xs font-semibold tracking-widest text-blue-600 uppercase'>
              {content.featuresSection.eyebrow}
            </p>
            <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
              {content.featuresSection.title}
            </h2>
            <p className='mt-3 text-base leading-relaxed text-neutral-600'>
              {content.featuresSection.subtitleBeforeCode}{' '}
              <code className='rounded bg-[#f7f5f0] px-1.5 py-0.5 text-sm text-black'>
                gemini-nano-banana-3
              </code>{' '}
              {content.featuresSection.subtitleAfterCode}
            </p>
          </div>

          <div className='mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'>
            {content.featuresSection.items.map((feat) => {
              const Icon = FEATURE_ICONS[feat.iconKey]
              return (
                <article
                  key={feat.title}
                  className='group relative flex flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white'
                >
                  <div className='relative aspect-[4/3] w-full overflow-hidden bg-[#f7f5f0]'>
                    <Image
                      src={feat.image}
                      alt={feat.alt}
                      fill
                      sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
                      className='object-cover transition-transform duration-500 group-hover:scale-105'
                    />
                  </div>
                  <div className='flex flex-1 flex-col p-5'>
                    <div className='mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#e5e7eb] bg-[#f7f5f0] text-black'>
                      <Icon className='h-4 w-4' />
                    </div>
                    <h3 className='text-base font-semibold text-black'>{feat.title}</h3>
                    <p className='mt-2 text-sm leading-relaxed text-neutral-600'>
                      {feat.description}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* SECTION 5 — ARCHITECTURAL WORKFLOWS */}
        <section className='mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='max-w-3xl'>
            <p className='text-xs font-semibold tracking-widest text-blue-600 uppercase'>
              {content.workflowsSection.eyebrow}
            </p>
            <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
              {content.workflowsSection.title}
            </h2>
            <p className='mt-3 text-base leading-relaxed text-neutral-600'>
              {content.workflowsSection.subtitle}
            </p>
          </div>

          <div className='mt-10 grid grid-cols-1 gap-6 md:grid-cols-2'>
            {content.workflowsSection.items.map((wf) => (
              <div
                key={wf.title}
                className='relative grid grid-cols-1 overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white sm:grid-cols-12'
              >
                <div className='relative aspect-[4/3] sm:col-span-5 sm:aspect-auto'>
                  <Image
                    src={wf.image}
                    alt={wf.alt}
                    fill
                    sizes='(max-width: 640px) 100vw, 280px'
                    className='object-cover'
                  />
                </div>
                <div className='flex flex-col justify-center p-6 sm:col-span-7'>
                  <span className='text-[11px] font-semibold tracking-widest text-blue-600 uppercase'>
                    {wf.tag}
                  </span>
                  <h3 className='mt-1.5 text-lg font-semibold text-black'>{wf.title}</h3>
                  <p className='mt-2 text-sm leading-relaxed text-neutral-600'>{wf.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6 — HOW TO USE NANO BANANA 3 IN TYPUSAPP */}
        <section className='mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='rounded-3xl border border-[#e5e7eb] bg-[#f7f5f0] p-8 sm:p-12'>
            <div className='grid grid-cols-1 items-center gap-10 lg:grid-cols-12'>
              <div className='lg:col-span-6'>
                <p className='text-xs font-semibold tracking-widest text-blue-600 uppercase'>
                  {content.howToSection.eyebrow}
                </p>
                <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
                  {content.howToSection.title}
                </h2>
                <p className='mt-3 text-base leading-relaxed text-neutral-600'>
                  {content.howToSection.subtitle}
                </p>
              </div>
              <div className='relative overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white lg:col-span-6'>
                <div className='relative aspect-[16/9] w-full'>
                  <Image
                    src='/blog/nano-banana-3/workflow-studio.webp'
                    alt={content.howToSection.imageAlt}
                    fill
                    sizes='(max-width: 1024px) 100vw, 540px'
                    className='object-cover'
                  />
                </div>
              </div>
            </div>

            <div className='mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
              {content.howToSection.steps.map((item) => (
                <div
                  key={item.step}
                  className='relative flex flex-col rounded-2xl border border-[#e5e7eb] bg-white p-5'
                >
                  <span className='inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white'>
                    {item.step}
                  </span>
                  <h3 className='mt-4 text-base font-semibold text-black'>{item.title}</h3>
                  <p className='mt-2 text-sm leading-relaxed text-neutral-600'>
                    {item.description}
                  </p>
                </div>
              ))}
              <div className='flex flex-col justify-between rounded-2xl border border-blue-600 bg-blue-600 p-5 text-white'>
                <div>
                  <span className='text-xs font-semibold tracking-wider text-blue-100 uppercase'>
                    {content.howToSection.browserCardEyebrow}
                  </span>
                  <h3 className='mt-3 text-lg font-semibold text-white'>
                    {content.howToSection.browserCardTitle}
                  </h3>
                  <p className='mt-2 text-sm leading-relaxed text-blue-100'>
                    {content.howToSection.browserCardText}
                  </p>
                </div>
                <a
                  href={try3DStudioHref}
                  className='mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-50'
                >
                  <span>{content.howToSection.browserCardCta}</span>
                  <ExternalLink className='h-3.5 w-3.5' />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 — PROMPT EXAMPLES */}
        <section className='mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='max-w-3xl'>
            <p className='text-xs font-semibold tracking-widest text-blue-600 uppercase'>
              {content.promptsSection.eyebrow}
            </p>
            <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
              {content.promptsSection.title}
            </h2>
            <p className='mt-3 text-base leading-relaxed text-neutral-600'>
              {content.promptsSection.subtitle}
            </p>
          </div>

          <div className='mt-10 grid grid-cols-1 gap-6 md:grid-cols-2'>
            {content.promptsSection.items.map((example) => (
              <PromptCopyCard
                key={example.id}
                item={example}
                copyLabel={content.promptsSection.copyLabel}
                copiedLabel={content.promptsSection.copiedLabel}
                copyAriaPrefix={content.promptsSection.copyAriaPrefix}
              />
            ))}
          </div>
        </section>

        {/* SECTION 8 — TECHNICAL SPECIFICATIONS */}
        <section className='mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='max-w-3xl'>
            <p className='text-xs font-semibold tracking-widest text-blue-600 uppercase'>
              {content.specsSection.eyebrow}
            </p>
            <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
              {content.specsSection.title}
            </h2>
            <p className='mt-3 text-base leading-relaxed text-neutral-600'>
              {content.specsSection.subtitle}
            </p>
          </div>

          <div className='mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2'>
            {/* Official Model Specs */}
            <div className='relative rounded-3xl border border-[#e5e7eb] bg-white p-6 sm:p-8'>
              <CornerSquares size='w-1.5 h-1.5' color='#171717' />
              <div className='mb-6 flex items-center justify-between border-b border-[#e5e7eb] pb-4'>
                <div>
                  <span className='text-[11px] font-semibold tracking-widest text-blue-600 uppercase'>
                    {content.specsSection.officialEyebrow}
                  </span>
                  <h3 className='mt-1 text-xl font-semibold text-black'>
                    {content.specsSection.officialTitle}
                  </h3>
                </div>
                <code className='rounded-lg bg-[#f7f5f0] px-2.5 py-1 text-xs font-semibold text-black'>
                  gemini-nano-banana-3
                </code>
              </div>

              <dl className='divide-y divide-[#e5e7eb]'>
                {content.specsSection.officialSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className='grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4'
                  >
                    <dt className='text-xs font-semibold text-neutral-500 uppercase sm:col-span-5'>
                      {spec.label}
                    </dt>
                    <dd className='text-sm text-neutral-900 sm:col-span-7'>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* TypusApp Platform Features */}
            <div className='relative rounded-3xl border border-[#e5e7eb] bg-[#f7f5f0] p-6 sm:p-8'>
              <CornerSquares size='w-1.5 h-1.5' color='#171717' />
              <div className='mb-6 flex items-center justify-between border-b border-[#e5e7eb] pb-4'>
                <div>
                  <span className='text-[11px] font-semibold tracking-widest text-neutral-600 uppercase'>
                    {content.specsSection.platformEyebrow}
                  </span>
                  <h3 className='mt-1 text-xl font-semibold text-black'>
                    {content.specsSection.platformTitle}
                  </h3>
                </div>
                <span className='rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-black'>
                  TypusApp
                </span>
              </div>

              <dl className='divide-y divide-[#e5e7eb]'>
                {content.specsSection.platformSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className='grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4'
                  >
                    <dt className='text-xs font-semibold text-neutral-500 uppercase sm:col-span-5'>
                      {spec.label}
                    </dt>
                    <dd className='text-sm text-neutral-900 sm:col-span-7'>{spec.value}</dd>
                  </div>
                ))}
              </dl>

              <p className='mt-6 rounded-xl border border-[#e5e7eb] bg-white p-4 text-xs leading-relaxed text-neutral-600'>
                {content.specsSection.noteBeforeCode}{' '}
                <code className='text-black'>generateContent</code>{' '}
                {content.specsSection.noteAfterCode}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 9 — WHY USE NANO BANANA 3 WITH TYPUSAPP */}
        <section className='mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 gap-8 rounded-3xl border border-[#e5e7eb] bg-white p-8 sm:p-12 lg:grid-cols-12'>
            <div className='lg:col-span-5'>
              <p className='text-xs font-semibold tracking-widest text-blue-600 uppercase'>
                {content.whySection.eyebrow}
              </p>
              <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
                {content.whySection.title}
              </h2>
              <p className='mt-4 text-base leading-relaxed text-neutral-600'>
                {content.whySection.subtitle}
              </p>
              <div className='mt-6 flex flex-wrap gap-3'>
                <Link
                  href='/create'
                  className='inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline'
                >
                  <span>{content.whySection.linkCreate}</span>
                  <ArrowRight className='h-4 w-4' />
                </Link>
                <span className='text-neutral-300'>|</span>
                <Link
                  href='/3d-view'
                  className='inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline'
                >
                  <span>{content.whySection.link3DView}</span>
                  <ArrowRight className='h-4 w-4' />
                </Link>
              </div>
            </div>

            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7'>
              {content.whySection.benefits.map((benefit) => {
                const Icon = BENEFIT_ICONS[benefit.iconKey]
                return (
                  <div
                    key={benefit.title}
                    className='rounded-2xl border border-[#e5e7eb] bg-[#f7f5f0] p-5'
                  >
                    <div className='mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white text-black'>
                      <Icon className='h-4 w-4' />
                    </div>
                    <h3 className='text-base font-semibold text-black'>{benefit.title}</h3>
                    <p className='mt-1.5 text-sm leading-relaxed text-neutral-600'>
                      {benefit.text}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* SECTION 10 — FAQ */}
        <section className='mx-auto mt-24 max-w-4xl px-4 sm:px-6 lg:px-8'>
          <div className='text-center'>
            <p className='text-xs font-semibold tracking-widest text-blue-600 uppercase'>
              {content.faqSection.eyebrow}
            </p>
            <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
              {content.faqSection.title}
            </h2>
          </div>

          <div className='mt-10 divide-y divide-[#e5e7eb] rounded-3xl border border-[#e5e7eb] bg-[#f7f5f0] px-6 sm:px-8'>
            {resolvedFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx
              return (
                <div key={faq.question} className='py-5'>
                  <button
                    type='button'
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className='flex w-full cursor-pointer items-center justify-between gap-4 text-left'
                  >
                    <span className='text-base font-medium text-black sm:text-lg'>
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-neutral-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-black' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className='overflow-hidden'
                      >
                        <p className='pt-3 pr-8 text-sm leading-relaxed text-neutral-600 sm:text-base'>
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </section>

        {/* SECTION 11 — FINAL CTA */}
        <section className='mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='relative overflow-hidden rounded-3xl border border-[#e5e7eb] bg-neutral-950 px-8 py-16 text-center text-white sm:px-16'>
            <CornerSquares size='w-2 h-2' color='#525252' />
            <div className='mx-auto max-w-2xl'>
              <div className='mb-4 inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900 px-3.5 py-1 text-xs font-semibold text-neutral-200'>
                <CheckCircle2 className='h-3.5 w-3.5 text-emerald-400' />
                <span>{content.finalCta.badge}</span>
              </div>
              <h2 className='text-3xl font-normal tracking-tight text-white sm:text-4xl lg:text-[42px]'>
                {content.finalCta.title}
              </h2>
              <p className='mt-4 text-base leading-relaxed text-neutral-300'>
                {content.finalCta.subtitle}
              </p>
              <div className='mt-8 flex flex-wrap items-center justify-center gap-4'>
                <a
                  href={tryCreateHref}
                  className='inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500'
                >
                  <span>{content.finalCta.primaryCta}</span>
                  <ArrowRight className='h-4 w-4' />
                </a>
                <a
                  href={try3DStudioHref}
                  className='inline-flex items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800'
                >
                  <span>{content.finalCta.secondaryCta}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Suspense fallback={null}>
        <FooterSection />
        <ToastProvider />
      </Suspense>
    </div>
  )
}
