import type { MetadataRoute } from 'next'

const BASE_URL = 'https://typus.ai'

const ROUTES: Array<{
  path: string
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
  priority: number
}> = [
  { path: '', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/blog/nano-banana-3-for-architecture', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/3d-view', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/guides/render-3d-model-ai', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/guides/3d-modell-mit-ki-rendern', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/create', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/upscale', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/ai-floor-plan-generator', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/overview-of-features', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/pricing', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/pricing/3d', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/for-manufacturers', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/ama-awards', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/siegrist', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/tutorials', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/research', changeFrequency: 'monthly', priority: 0.65 },
  { path: '/book-a-demo', changeFrequency: 'monthly', priority: 0.65 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const locales = ['en', 'de'] as const

  return ROUTES.flatMap((route) =>
    locales.map((locale) => ({
      url: `${BASE_URL}/${locale}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: {
          en: `${BASE_URL}/en${route.path}`,
          de: `${BASE_URL}/de${route.path}`,
        },
      },
    }))
  )
}
