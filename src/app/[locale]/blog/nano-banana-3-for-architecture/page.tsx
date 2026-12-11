import type { Metadata } from 'next'
import { NanoBanana3Article } from '@/components/blog/NanoBanana3Article'
import {
  NANO_BANANA_3_CONTENT,
  type SupportedBlogLocale,
} from '@/components/blog/nanoBanana3Content'

const SITE_URL = 'https://typus.ai'
const SLUG = 'blog/nano-banana-3-for-architecture'
const HERO_IMAGE = `${SITE_URL}/blog/nano-banana-3/hero-architecture.webp`

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'de' }]
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const validLocale: SupportedBlogLocale = locale === 'de' ? 'de' : 'en'
  const canonicalUrl = `${SITE_URL}/${validLocale}/${SLUG}`
  const { seo } = NANO_BANANA_3_CONTENT[validLocale]

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${SITE_URL}/en/${SLUG}`,
        de: `${SITE_URL}/de/${SLUG}`,
        'x-default': `${SITE_URL}/en/${SLUG}`,
      },
    },
    openGraph: {
      type: 'article',
      url: canonicalUrl,
      title: seo.title,
      description: seo.description,
      siteName: 'Typus AI',
      locale: validLocale === 'de' ? 'de_DE' : 'en_US',
      publishedTime: '2026-12-10T00:00:00.000Z',
      authors: ['Typus AI'],
      images: [
        {
          url: HERO_IMAGE,
          width: 1600,
          height: 900,
          alt: seo.heroAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [HERO_IMAGE],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}

export default async function NanoBanana3BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const validLocale: SupportedBlogLocale = locale === 'de' ? 'de' : 'en'
  const pageUrl = `${SITE_URL}/${validLocale}/${SLUG}`
  const content = NANO_BANANA_3_CONTENT[validLocale]
  const faqs = content.faqSection.items

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: content.seo.articleHeadline,
    description: content.seo.description,
    image: [HERO_IMAGE],
    datePublished: '2026-12-10T00:00:00.000Z',
    dateModified: '2026-12-11T00:00:00.000Z',
    inLanguage: validLocale,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
    author: {
      '@type': 'Organization',
      name: 'Typus AI',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Typus AI',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo/typus_logo_black_transparent.png`,
      },
    },
    about: content.seo.aboutTopics.map((name) => ({ '@type': 'Thing', name })),
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: content.seo.breadcrumbHome,
        item: `${SITE_URL}/${validLocale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${SITE_URL}/${validLocale}/${SLUG}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: content.seo.breadcrumbCurrent,
        item: pageUrl,
      },
    ],
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: validLocale,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <NanoBanana3Article locale={validLocale} faqs={faqs} />
    </>
  )
}
