import type { Metadata } from 'next'
import { Render3DModelGuide } from '@/components/guides/Render3DModelGuide'

const SITE_URL = 'https://typus.ai'

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'de' }]
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const isDe = locale === 'de' || true
  const canonicalUrl = `${SITE_URL}/de/guides/3d-modell-mit-ki-rendern`

  const title = isDe
    ? '3D-Modelle mit KI rendern: Der vollständige Typus & Speckle Leitfaden'
    : 'How to Render 3D Models with AI: The Complete Typus & Speckle Guide'
  const description =
    'Verbinde deine BIM/CAD-Modelle über Speckle mit Typus, platziere sie in Google 3D Tiles und erstelle fotorealistische Renderings in Sekunden.'

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${SITE_URL}/en/guides/render-3d-model-ai`,
        de: `${SITE_URL}/de/guides/3d-modell-mit-ki-rendern`,
        'x-default': `${SITE_URL}/en/guides/render-3d-model-ai`,
      },
    },
    openGraph: {
      type: 'article',
      url: canonicalUrl,
      title,
      description,
      siteName: 'Typus AI',
      locale: 'de_DE',
      images: [`${SITE_URL}/images/3d-view/speckle_03_workstation_louvre.png`],
    },
  }
}

export default async function Render3DModelGuideGermanPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return <Render3DModelGuide defaultLang={locale === 'en' ? 'en' : 'de'} />
}
