import { appUrl } from '@/lib/constants'

export type BlogLocale = 'de' | 'en'

export interface BlogArticleItem {
  id: string
  href?: string
  externalUrl?: Record<BlogLocale, string>
  image: string
  badge: Record<BlogLocale, string>
  category: Record<BlogLocale, string>
  title: Record<BlogLocale, string>
  excerpt: Record<BlogLocale, string>
  date: Record<BlogLocale, string>
  readTime: Record<BlogLocale, string>
  ctaLabel?: Record<BlogLocale, string>
  featured?: boolean
}

export const BLOG_ARTICLES: BlogArticleItem[] = [
  {
    id: 'nano-banana-3',
    href: '/blog/nano-banana-3-for-architecture',
    image: '/blog/nano-banana-3/hero-architecture.webp',
    badge: {
      de: 'KI-MODELL & GUIDE',
      en: 'AI MODEL & GUIDE',
    },
    category: {
      de: 'Architektur & 3D-Visualisierung',
      en: 'Architecture & 3D Visualization',
    },
    title: {
      de: 'Nano Banana 3: Eine neue Ära der KI-gestützten Architekturvisualisierung',
      en: 'Nano Banana 3: A New Era of AI-Powered Architectural Visualization',
    },
    excerpt: {
      de: 'Verwandeln Sie Architekturkonzepte, 3D-Modellansichten und Materialreferenzen mit modernster KI-Bildgenerierung und -bearbeitung in realistische Visualisierungen.',
      en: 'Transform architectural concepts, 3D model views and design references into realistic visualizations with advanced AI image generation and editing.',
    },
    date: {
      de: '10. Dezember 2026',
      en: 'December 10, 2026',
    },
    readTime: {
      de: '8 Min. Lesezeit',
      en: '8 min read',
    },
    featured: true,
  },
  {
    id: 'siegrist',
    href: '/siegrist',
    image: '/siegrist/saint-aubin.jpg',
    badge: {
      de: 'ERFOLGSGESCHICHTE',
      en: 'SUCCESS STORY',
    },
    category: {
      de: 'Praxisbericht · Schweiz',
      en: 'Case Study · Switzerland',
    },
    title: {
      de: 'Schweizer Präzision trifft KI: Siegrist Architectes',
      en: 'Swiss precision meets AI: Siegrist Architectes',
    },
    excerpt: {
      de: 'Wie Siegrist Architectes KI-gestützte Visualisierung mit Typus.AI für präzise Wettbewerbsbeiträge und Entwurfsvarianten in der Schweiz einsetzt.',
      en: 'How Siegrist Architectes integrates AI visualization with Typus.AI into Swiss architectural competitions and design workflows.',
    },
    date: {
      de: '10. April 2026',
      en: 'April 10, 2026',
    },
    readTime: {
      de: '4 Min. Lesezeit',
      en: '4 min read',
    },
  },
  {
    id: 'ama-awards',
    href: '/ama-awards',
    image: '/artical-page/1.jpg',
    badge: {
      de: 'ERFOLGSGESCHICHTE',
      en: 'SUCCESS STORY',
    },
    category: {
      de: 'Auszeichnung & Kundenstory',
      en: 'Award & Client Story',
    },
    title: {
      de: 'Solo Architektin gewinnt AMA Award. Ohne Team. Nur mit KI.',
      en: 'Solo architect wins AMA Award. No team. Only AI.',
    },
    excerpt: {
      de: 'Wie eine eigenständige Architektin mit Typus.AI ein preisgekröntes Architekturprojekt entwickelte und damit den AMA Award gewann.',
      en: 'How an independent architect delivered an award-winning concept using Typus.AI and won the AMA Award.',
    },
    date: {
      de: '20. März 2026',
      en: 'March 20, 2026',
    },
    readTime: {
      de: '5 Min. Lesezeit',
      en: '5 min read',
    },
  },
  {
    id: '3d-step-by-step-guide',
    externalUrl: {
      de: `${appUrl}/guides/3d-modell-mit-ki-rendern`,
      en: `${appUrl}/guides/render-3d-model-ai`,
    },
    image: '/images/3d-view/speckle_03_workstation_louvre.png',
    badge: {
      de: 'SCHRITT-FÜR-SCHRITT-ANLEITUNG',
      en: 'STEP-BY-STEP GUIDE',
    },
    category: {
      de: '3D-Viewport & Speckle',
      en: '3D Viewport & Speckle',
    },
    title: {
      de: '3D-Modelle mit KI rendern: Schritt-für-Schritt-Anleitung',
      en: 'How to Render 3D Models with AI: Step-by-Step Guide',
    },
    excerpt: {
      de: 'Modelle aus Revit, Archicad, Rhino oder SketchUp mit Speckle in Typus laden, mit Google 3D Tiles verorten und Schritt für Schritt fotorealistisch rendern.',
      en: 'Stream models from Revit, Archicad, Rhino, or SketchUp via Speckle into Typus, geolocate with Google 3D Tiles, and render photorealistic visuals step by step.',
    },
    date: {
      de: '3D LEITFADEN',
      en: '3D GUIDE',
    },
    readTime: {
      de: '6 Min. Lesezeit',
      en: '6 min read',
    },
    ctaLabel: {
      de: 'SCHRITT FÜR SCHRITT ANLEITUNG',
      en: 'STEP-BY-STEP GUIDE',
    },
  },
]
