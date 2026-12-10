import type { Metadata } from 'next'
import { NanoBanana3Article } from '@/components/blog/NanoBanana3Article'

const SITE_URL = 'https://typus.ai'
const SLUG = 'blog/nano-banana-3-for-architecture'
const HERO_IMAGE = `${SITE_URL}/blog/nano-banana-3/hero-architecture.webp`

const FAQS = [
  {
    question: 'What is Nano Banana 3?',
    answer:
      'Nano Banana 3 (official model identifier: gemini-nano-banana-3) is Google’s multimodal image generation and editing model. It supports text-to-image generation, image-to-image editing, multiple visual reference inputs, native binary-mask localized editing, transparent RGBA PNG generation, and high-resolution outputs up to 8K.',
  },
  {
    question: 'Can Nano Banana 3 generate architectural renders?',
    answer:
      'Yes. Nano Banana 3 generates photorealistic exterior and interior architectural visualizations from text descriptions, sketches, existing site photographs, or captured 3D model viewports with realistic daylight, global illumination, reflections, and surface textures.',
  },
  {
    question: 'Can it edit existing architectural images?',
    answer:
      'Yes. You can upload an existing render or building photograph in TypusApp Create Image or Edit mode, describe the desired lighting, atmosphere, or material changes, and iterate across multiple follow-up prompts while keeping version history.',
  },
  {
    question: 'Can it change facade materials?',
    answer:
      'Yes. By attaching material reference images (such as brick, board-formed concrete, travertine stone, fluted terracotta, or timber cladding) or painting a localized mask over the facade, Nano Banana 3 updates surface finishes while respecting the building’s proportions and openings.',
  },
  {
    question: 'Can it work with reference images?',
    answer:
      'Yes. Both Create Image and Typus 3D Studio allow you to attach multiple material, furniture, landscape, and mood-board reference images alongside your primary input view in a single structured request.',
  },
  {
    question: 'Can I use Nano Banana 3 with Speckle 3D models?',
    answer:
      'Yes. Inside Typus 3D Studio, you can open any Speckle architectural model, navigate to your preferred camera angle, select Nano Banana 3, capture the live 3D viewport automatically, apply architectural presets or material references, and compare the original viewport against the generated render. Your underlying Speckle 3D/BIM geometry remains unchanged.',
  },
  {
    question: 'Does Nano Banana 3 support localized image editing?',
    answer:
      'Yes. Nano Banana 3 natively supports hard binary PNG masks (BASE_IMAGE + MASK). In TypusApp, you can use Edit Area in 3D View or Edit by Area in the Edit workspace to paint the exact region you want to change while preserving unmasked areas.',
  },
  {
    question: 'What image resolutions are supported?',
    answer:
      'Nano Banana 3 supports 1K, 2K, 4K, and 8K native output tiers via the Gemini API, across aspect ratios including 1:1, 3:2, 2:3, 4:3, 3:4, 5:4, 4:5, 16:9, 9:16, and 21:9. In TypusApp, 1K, 2K, and 4K are available across standard plans, and 8K is available for PRO+ workspaces.',
  },
  {
    question: 'How do I use Nano Banana 3 in TypusApp?',
    answer:
      'Open TypusApp Create Image, Edit, or Speckle 3D Studio, select "Nano Banana 3" from the model dropdown, enter your architectural prompt (or choose one of the 10 editable presets in 3D Studio), optionally attach reference images, pick your resolution and aspect ratio, and generate.',
  },
]

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const validLocale = locale === 'de' ? 'de' : 'en'
  const canonicalUrl = `${SITE_URL}/${validLocale}/${SLUG}`

  const title =
    validLocale === 'de'
      ? 'Nano Banana 3 für Architektur | KI-Visualisierung mit Typus'
      : 'Nano Banana 3 for Architecture | AI Visualization with Typus'

  const description =
    validLocale === 'de'
      ? 'Entdecken Sie Nano Banana 3 für Architekturvisualisierung. Erstellen und bearbeiten Sie fotorealistische Architektur-Renderings aus 3D-Modellen, Materialreferenzen und KI-Workflows in TypusApp.'
      : 'Explore Nano Banana 3 for architectural visualization. Generate and edit photorealistic architectural images using 3D models, material references and AI-powered workflows in TypusApp.'

  return {
    title,
    description,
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
      title,
      description,
      siteName: 'Typus AI',
      locale: validLocale === 'de' ? 'de_DE' : 'en_US',
      publishedTime: '2026-12-10T00:00:00.000Z',
      authors: ['Typus AI'],
      images: [
        {
          url: HERO_IMAGE,
          width: 1600,
          height: 900,
          alt: 'Nano Banana 3 architectural visualization with TypusApp',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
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
  const validLocale = locale === 'de' ? 'de' : 'en'
  const pageUrl = `${SITE_URL}/${validLocale}/${SLUG}`

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Nano Banana 3: A New Era of AI-Powered Architectural Visualization',
    description:
      'Explore Nano Banana 3 for architectural visualization. Generate and edit photorealistic architectural images using 3D models, material references and AI-powered workflows in TypusApp.',
    image: [HERO_IMAGE],
    datePublished: '2026-12-10T00:00:00.000Z',
    dateModified: '2026-12-10T00:00:00.000Z',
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
    about: [
      { '@type': 'Thing', name: 'Architectural Visualization' },
      { '@type': 'Thing', name: 'Google Nano Banana 3' },
      { '@type': 'Thing', name: 'Speckle 3D Viewer' },
    ],
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/${validLocale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${SITE_URL}/${validLocale}/blog/nano-banana-3-for-architecture`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Nano Banana 3 for Architecture',
        item: pageUrl,
      },
    ],
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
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
      <NanoBanana3Article locale={validLocale} faqs={FAQS} />
    </>
  )
}
