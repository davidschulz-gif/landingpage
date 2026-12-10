'use client'

import React, { useState } from 'react'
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

interface PromptExample {
  id: string
  category: string
  title: string
  recommendedSettings: string
  prompt: string
  image: string
  alt: string
}

interface FaqItem {
  question: string
  answer: string
}

interface NanoBanana3ArticleProps {
  locale: string
  faqs: FaqItem[]
}

const KEY_FEATURES = [
  {
    icon: Sparkles,
    title: 'Photorealistic Architectural Visualization',
    description:
      'Render crisp natural lighting, physically plausible reflections, ambient occlusion, and refined surface micro-textures across exterior and interior architectural scenes.',
    image: '/blog/nano-banana-3/modern-residential-exterior.webp',
    alt: 'Photorealistic Scandinavian timber and brick architectural residence generated with Nano Banana 3',
  },
  {
    icon: Layers,
    title: 'Advanced Image Editing',
    description:
      'Refine existing renders, site photographs, and design studies with natural-language instructions while preserving spatial composition and camera framing.',
    image: '/blog/nano-banana-3/facade-after.webp',
    alt: 'Urban building exterior transformed with fluted terracotta cladding and bronze window reveals',
  },
  {
    icon: Images,
    title: 'Material and Texture References',
    description:
      'Attach real brick samples, board-formed concrete finishes, wood grain, stone blocks, or interior mood boards so outputs reflect specific material selections.',
    image: '/blog/nano-banana-3/material-reference.webp',
    alt: 'Curated architectural material board featuring travertine, clay brick, smoked oak, bronze, and glass',
  },
  {
    icon: Paintbrush,
    title: 'Localized Image Editing',
    description:
      'Paint a binary mask over a single facade panel, window frame, interior wall, or courtyard zone to update that exact region while keeping unmasked areas intact.',
    image: '/blog/nano-banana-3/localized-editing.webp',
    alt: 'Architectural dining room interior showcasing targeted localized material and furniture refinement',
  },
  {
    icon: Maximize2,
    title: 'High-Resolution Output',
    description:
      'Generate crisp imagery at 1K, 2K, 4K, and 8K resolution tiers directly from the model API for client presentations, competition boards, and large-format print.',
    image: '/blog/nano-banana-3/high-res-detail.webp',
    alt: 'High-resolution architectural detail of board-formed concrete, cedar battens, steel mullions, and glazing',
  },
  {
    icon: Grid,
    title: 'Transparent Backgrounds',
    description:
      'Create native RGBA PNG assets with clean alpha transparency—ideal for furniture cutouts, architectural entourage, landscaping assets, and presentation boards.',
    image: '/blog/nano-banana-3/luxury-interior.webp',
    alt: 'Minimalist double-height architectural living space with natural stone and bespoke furniture',
  },
  {
    icon: ImageIcon,
    title: 'Multi-Reference Workflows',
    description:
      'Combine your primary 3D viewport capture with multiple material, landscape, and atmosphere references in a single structured multimodal request.',
    image: '/blog/nano-banana-3/landscape-enhancement.webp',
    alt: 'Cast-concrete courtyard pavilion framed by layered architectural landscaping and reflecting pool',
  },
  {
    icon: MessageSquare,
    title: 'Multi-Turn Refinement',
    description:
      'Iterate step by step—first establish daylight materials, then adjust evening lighting, swap facade cladding, or fine-tune landscaping across saved versions.',
    image: '/blog/nano-banana-3/day-to-night-after.webp',
    alt: 'Lakeside cultural pavilion refined into blue-hour twilight with warm glowing interior lighting',
  },
]

const ARCHITECTURAL_WORKFLOWS = [
  {
    tag: '01 · Exterior',
    title: 'Exterior Visualization',
    description:
      'Turn early massing studies and Speckle 3D exports into convincing architectural daylight photography with grounded materiality and believable sky illumination.',
    image: '/blog/nano-banana-3/modern-residential-exterior.webp',
    alt: 'Modern residential exterior architectural visualization in birch forest',
  },
  {
    tag: '02 · Interior',
    title: 'Interior Visualization',
    description:
      'Explore natural daylight behavior, honed stone floors, timber joinery, and soft textile warmth across residential and hospitality interiors.',
    image: '/blog/nano-banana-3/luxury-interior.webp',
    alt: 'Luxury double-height architectural living room interior visualization',
  },
  {
    tag: '03 · Cladding',
    title: 'Facade Material Replacement',
    description:
      'Compare stucco, fluted terracotta, brick masonry, timber louvers, or travertine stone options on the exact same elevation before committing in BIM.',
    image: '/blog/nano-banana-3/facade-after.webp',
    alt: 'Facade material transformation showing fluted terracotta cladding on four-story urban building',
  },
  {
    tag: '04 · Atmosphere',
    title: 'Lighting & Time-of-Day Changes',
    description:
      'Present a design across crisp midday sun, warm golden hour, and blue-hour twilight with physically plausible interior glow and glazing reflections.',
    image: '/blog/nano-banana-3/day-to-night-after.webp',
    alt: 'Blue-hour evening lighting study of contemporary concrete and glass lakeside pavilion',
  },
  {
    tag: '05 · Site Context',
    title: 'Landscape Enhancement',
    description:
      'Enrich barren site planes with regional tree species, ornamental grasses, gravel pathways, and water features that respect building massing.',
    image: '/blog/nano-banana-3/landscape-enhancement.webp',
    alt: 'Architectural courtyard landscape with ornamental grasses, maples, and basalt reflecting pool',
  },
  {
    tag: '06 · Staging',
    title: 'Furniture & Decor Changes',
    description:
      'Use localized Edit Area masking to swap seating, dining tables, lighting fixtures, or wall finishes without regenerating the entire interior perspective.',
    image: '/blog/nano-banana-3/localized-editing.webp',
    alt: 'Architectural dining space with solid oak furniture and brushed-brass pendant lighting',
  },
  {
    tag: '07 · Deliverables',
    title: 'Design Presentation Preparation',
    description:
      'Export 4K and 8K architectural imagery, transparent PNG cutouts, and consistent multi-angle sets ready for client decks and design competitions.',
    image: '/blog/nano-banana-3/workflow-studio.webp',
    alt: 'Contemporary timber and glass civic library facing sunlit stone public plaza',
  },
  {
    tag: '08 · Detailing',
    title: 'Architectural Concept Refinement',
    description:
      'Inspect tectonic junctions—how timber battens meet steel mullions and board-formed concrete—at high resolution during schematic and design development.',
    image: '/blog/nano-banana-3/high-res-detail.webp',
    alt: 'High-resolution architectural facade junction detail of concrete, steel, wood, and glass',
  },
]

const TYPUS_WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Open your architectural 3D model',
    description:
      'Launch any synced Speckle project in Typus 3D Studio—supporting Rhino, Revit, Archicad, SketchUp, and Blender models directly in your browser.',
  },
  {
    step: '02',
    title: 'Choose your camera angle',
    description:
      'Orbit, pan, or recall saved 3D viewpoints (and optionally enable the real-world 3D surrounding map) to frame the exact architectural perspective.',
  },
  {
    step: '03',
    title: 'Open AI Visualization and select Nano Banana 3',
    description:
      'Pick Nano Banana 3 from the 3D Studio model selector. Typus captures your live 3D viewport directly as the primary architectural reference.',
  },
  {
    step: '04',
    title: 'Write your visualization prompt',
    description:
      'Start from one of 10 editable architectural presets—such as Photorealistic Exterior, Golden Hour, or Luxury Villa—or author your own custom brief.',
  },
  {
    step: '05',
    title: 'Attach optional material or design references',
    description:
      'Upload brick samples, stone finishes, wood textures, furniture pieces, or mood boards so Nano Banana 3 applies your palette while respecting proportions.',
  },
  {
    step: '06',
    title: 'Select the output resolution',
    description:
      'Choose 1K, 2K, 4K, or 8K resolution and aspect ratio with transparent credit-cost previews before submitting.',
  },
  {
    step: '07',
    title: 'Generate and refine the result',
    description:
      'Inspect the original 3D viewport against the render with the interactive comparison slider, then use Edit Again or masked Edit Area to polish details.',
  },
]

const PROMPT_EXAMPLES: PromptExample[] = [
  {
    id: 'modern-villa',
    category: 'Exterior · Villa',
    title: 'Modern Villa Exterior Visualization',
    recommendedSettings: 'Nano Banana 3 · 16:9 · 2K or 4K',
    prompt:
      'Photorealistic architectural exterior photograph of this cantilevered hillside villa in crisp late-afternoon Mediterranean sunlight. Honed pale travertine stone cladding, warm oiled oak soffits, slim dark bronze window mullions with clear low-iron glazing, subtle warm interior glow, turquoise infinity pool reflections, native olive trees and ornamental grasses, shot on 24mm tilt-shift architectural lens, preserve exact building geometry and camera perspective.',
    image: '/blog/nano-banana-3/viewport-after.webp',
    alt: 'Modern Mediterranean hillside villa exterior visualization',
  },
  {
    id: 'luxury-interior',
    category: 'Interior · Residential',
    title: 'Luxury Residential Interior',
    recommendedSettings: 'Nano Banana 3 · 4:3 · 2K or 4K',
    prompt:
      'Editorial interior architectural visualization of this double-height living room with soft diffused daylight entering through full-height glazing. Honed cream limestone floors, fluted walnut wall joinery, monolithic travertine fireplace, low-profile natural linen sofa, subtle contact shadows and physically accurate global illumination, keep room boundaries, ceiling height, and openings unchanged.',
    image: '/blog/nano-banana-3/luxury-interior.webp',
    alt: 'Luxury residential double-height interior render',
  },
  {
    id: 'concrete-facade',
    category: 'Materials · Facade',
    title: 'Contemporary Concrete & Timber Facade',
    recommendedSettings: 'Nano Banana 3 · 4:3 · 4K',
    prompt:
      'Elevate the exterior facade of this building with tactile architectural board-formed concrete panels showing subtle tie-rod recesses, crisp blackened steel window frames, warm vertical western red cedar louver battens, and realistic sky reflections across triple-glazed glass. Natural overcast daylight highlighting fine surface micro-texture without altering facade openings or proportions.',
    image: '/blog/nano-banana-3/high-res-detail.webp',
    alt: 'Contemporary board-formed concrete and cedar facade detail',
  },
  {
    id: 'golden-hour',
    category: 'Lighting · Golden Hour',
    title: 'Golden-Hour Architectural Render',
    recommendedSettings: 'Nano Banana 3 · 16:9 · 2K or 4K',
    prompt:
      'Warm golden-hour architectural visualization with low-angle late-afternoon sunlight grazing across the concrete and timber surfaces, casting long crisp diagonal shadows. Soft amber-to-pale-blue horizon sky, warm 2700K interior lighting subtly glowing through windows, serene reflective water in the foreground, maintain exact architectural massing and viewpoint.',
    image: '/blog/nano-banana-3/hero-architecture.webp',
    alt: 'Golden-hour cantilevered concrete and timber residence by alpine lake',
  },
  {
    id: 'night-visualization',
    category: 'Lighting · Twilight',
    title: 'Night-Time Architectural Visualization',
    recommendedSettings: 'Nano Banana 3 · 16:9 · 2K or 4K',
    prompt:
      'Blue-hour twilight architectural visualization under a deep cobalt evening sky. Illuminate the interior spaces with balanced warm 2700K architectural lighting visible through clear glazing, add discreet recessed soffit downlights and subtle pathway illumination, realistic reflections across wet stone paving and water, preserve exact building geometry and camera angle.',
    image: '/blog/nano-banana-3/day-to-night-after.webp',
    alt: 'Blue-hour night architectural visualization of lakeside pavilion',
  },
  {
    id: 'landscape-enhancement',
    category: 'Site · Landscape',
    title: 'Landscape & Courtyard Enhancement',
    recommendedSettings: 'Nano Banana 3 · 4:3 · 2K',
    prompt:
      'Enhance the surrounding landscape around this minimalist concrete architecture with layered native ornamental grasses, sculpted multi-stem Japanese maples, pale crushed gravel walkways, and a calm dark basalt reflecting pool. Natural morning sunlight filtering through foliage with realistic leaf shadows across the ground plane, keeping the building structure completely faithful.',
    image: '/blog/nano-banana-3/landscape-enhancement.webp',
    alt: 'Architectural landscape enhancement around minimalist concrete pavilion',
  },
]

const OFFICIAL_MODEL_SPECS = [
  { label: 'Official Model Identifier', value: 'gemini-nano-banana-3' },
  { label: 'Provider & API Endpoint', value: 'Google Gemini API (v1beta generateContent)' },
  { label: 'Core Modes', value: 'Text-to-Image generation & Image-to-Image editing' },
  { label: 'Verified Output Resolutions', value: '1K, 2K, 4K, and 8K native output tiers' },
  { label: 'Supported Aspect Ratios', value: '1:1, 3:2, 2:3, 4:3, 3:4, 5:4, 4:5, 16:9, 9:16, 21:9' },
  { label: 'Supported Input Formats', value: 'PNG, JPEG, WebP (multimodal inline image inputs)' },
  { label: 'Reference Image Support', value: 'Multiple reference images in a single multimodal request' },
  { label: 'Localized Mask Editing', value: 'Native binary PNG mask editing (BASE_IMAGE + MASK metadata)' },
  { label: 'Transparent Background', value: 'Native RGBA PNG output via background: "transparent"' },
]

const TYPUS_PLATFORM_SPECS = [
  { label: '3D BIM & CAD Integration', value: 'Live Speckle 3D viewport capture + optional Google 3D surrounding map' },
  { label: 'Architectural Presets', value: '10 editable architectural lighting, exterior, interior & material presets' },
  { label: 'Interactive Edit Area', value: 'Built-in brush & eraser mask canvas inside both 3D View and Edit studio' },
  { label: 'Before / After Review', value: 'Interactive viewport-vs-render comparison slider, split view & download' },
  { label: 'Account & Billing', value: 'Unified personal & shared workspace credits with automatic failure refunds' },
  { label: 'Project Management', value: 'Persistent generation history, saved 3D viewpoints & S3 asset storage' },
]

function PromptCopyCard({ item }: { item: PromptExample }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.prompt)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for older browsers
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
            aria-label={`Copy prompt: ${item.title}`}
          >
            {copied ? (
              <>
                <Check className='h-3.5 w-3.5 text-emerald-600' />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className='h-3.5 w-3.5' />
                <span>Copy Prompt</span>
              </>
            )}
          </button>
        </div>

        <div className='relative flex-1 rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-xs leading-relaxed text-neutral-200'>
          <p className='whitespace-pre-wrap' style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace' }}>
            {item.prompt}
          </p>
        </div>
      </div>
    </div>
  )
}

export function NanoBanana3Article({ locale, faqs }: NanoBanana3ArticleProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)
  const [activeCompareTab, setActiveCompareTab] = useState<'viewport' | 'facade' | 'lighting'>('viewport')

  const isDe = locale === 'de'
  const tryCreateHref = `${appUrl}/create`
  const try3DStudioHref = `${appUrl}/speckle/projects`

  const compareConfigs = {
    viewport: {
      label: isDe ? '3D-Ansicht → Rendering' : '3D Viewport → Render',
      caption:
        'A raw white architectural clay 3D massing viewport transformed directly by Nano Banana 3 in TypusApp while preserving building proportions, cantilevered floor plates, window openings, and camera perspective.',
      firstImage: '/blog/nano-banana-3/viewport-before.webp',
      secondImage: '/blog/nano-banana-3/viewport-after.webp',
      firstLabel: '3D Model Viewport',
      secondLabel: 'Nano Banana 3 Render',
    },
    facade: {
      label: isDe ? 'Fassadenmaterial-Tausch' : 'Facade Material Swap',
      caption:
        'Same four-story urban elevation, window rhythm, and camera framing—transitioned from pale smooth stucco to fluted terracotta rainscreen cladding with bronze window reveals.',
      firstImage: '/blog/nano-banana-3/facade-before.webp',
      secondImage: '/blog/nano-banana-3/facade-after.webp',
      firstLabel: 'Original Stucco Facade',
      secondLabel: 'Fluted Terracotta Edit',
    },
    lighting: {
      label: isDe ? 'Tag → Blaue Stunde' : 'Daylight → Blue Hour',
      caption:
        'The same lakeside concrete and glass pavilion shifted from crisp midday sun into cobalt twilight with warm 2700K interior museum lighting and water reflections.',
      firstImage: '/blog/nano-banana-3/day-to-night-before.webp',
      secondImage: '/blog/nano-banana-3/day-to-night-after.webp',
      firstLabel: 'Midday Daylight',
      secondLabel: 'Blue-Hour Twilight',
    },
  }

  const activeCompare = compareConfigs[activeCompareTab]

  return (
    <div className='relative w-full bg-white text-black'>
      <NavbarDemo />

      <main className='pt-24 pb-20'>
        {/* Breadcrumb */}
        <div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
          <nav aria-label='Breadcrumb' className='mb-8 flex flex-wrap items-center gap-2 text-xs text-neutral-500'>
            <Link href='/' className='transition-colors hover:text-black'>
              Typus
            </Link>
            <span>/</span>
            <span className='text-neutral-500'>Blog</span>
            <span>/</span>
            <span className='font-medium text-black'>Nano Banana 3 for Architecture</span>
          </nav>
        </div>

        {/* SECTION 1 — HERO */}
        <section className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='mx-auto max-w-4xl text-center'>
            <div className='mb-5 inline-flex items-center gap-2 rounded-full border border-[#e5e7eb] bg-[#f7f5f0] px-4 py-1.5 text-xs font-semibold tracking-wider text-neutral-800 uppercase'>
              <span className='inline-block h-2 w-2 rounded-full bg-[#ff3636]' />
              <span>Google Nano Banana 3 · gemini-nano-banana-3</span>
            </div>

            <h1 className='text-4xl font-normal tracking-tight text-black sm:text-5xl lg:text-[54px] lg:leading-[1.12]'>
              Nano Banana 3: A New Era of AI-Powered Architectural Visualization
            </h1>

            <p className='mx-auto mt-6 max-w-3xl text-base leading-relaxed text-neutral-600 sm:text-lg'>
              Transform architectural concepts, 3D model views and design references into realistic visualizations with advanced AI image generation and editing.
            </p>

            <p className='mx-auto mt-3 max-w-2xl text-sm text-neutral-500'>
              Now natively integrated across TypusApp Create Image, localized mask editing, and Speckle 3D Studio—supporting up to 8K resolution, multi-reference material boards, and RGBA transparent PNGs.
            </p>

            <div className='mt-8 flex flex-wrap items-center justify-center gap-4'>
              <a
                href={tryCreateHref}
                className='inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700'
              >
                <span>Try Nano Banana 3</span>
                <ArrowRight className='h-4 w-4' />
              </a>
              <Link
                href='/3d-view'
                className='inline-flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-[#f7f5f0] px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-200'
              >
                <Box className='h-4 w-4' />
                <span>Explore Typus 3D Studio</span>
              </Link>
            </div>

            <div className='mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-neutral-500'>
              <span>Published by Typus Editorial</span>
              <span>·</span>
              <span>8 min read</span>
              <span>·</span>
              <span>Architecture, Interiors & 3D Visualization</span>
            </div>
          </div>

          {/* Hero Visual */}
          <div className='relative mt-12 overflow-hidden rounded-3xl border border-[#e5e7eb] bg-[#f7f5f0]'>
            <CornerSquares size='w-2 h-2' color='#171717' />
            <div className='relative aspect-[16/9] w-full'>
              <Image
                src='/blog/nano-banana-3/hero-architecture.webp'
                alt='Cantilevered board-formed concrete and warm cedar architectural residence overlooking an alpine lake at golden morning light, rendered with Nano Banana 3'
                fill
                priority
                sizes='(max-width: 1200px) 100vw, 1152px'
                className='object-cover'
              />
            </div>
            <div className='flex flex-wrap items-center justify-between gap-2 border-t border-[#e5e7eb] bg-white px-6 py-3.5 text-xs text-neutral-600'>
              <span>
                Original architectural visualization rendered with Google{' '}
                <code className='rounded bg-[#f7f5f0] px-1.5 py-0.5 text-black'>gemini-nano-banana-3</code>
              </span>
              <span className='font-medium text-neutral-900'>16:9 · 2K Architectural Daylight</span>
            </div>
          </div>
        </section>

        {/* SECTION 2 — BEFORE AND AFTER */}
        <section className='mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col justify-between gap-6 md:flex-row md:items-end'>
            <div className='max-w-2xl'>
              <p className='text-xs font-semibold tracking-widest text-blue-600 uppercase'>
                Before & After Comparison
              </p>
              <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
                From 3D Model Viewports to Photorealistic Architecture
              </h2>
              <p className='mt-3 text-base leading-relaxed text-neutral-600'>
                Drag the comparison handle to inspect how Nano Banana 3 elevates raw architectural massing, facade materials, and lighting while respecting original proportions and framing.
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
              key={activeCompareTab}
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
                Model Overview
              </p>
              <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
                What Is Nano Banana 3?
              </h2>
              <p className='mt-4 text-sm leading-relaxed text-neutral-600'>
                Nano Banana 3 (<code className='rounded bg-white px-1.5 py-0.5 text-black'>gemini-nano-banana-3</code>) is Google&apos;s production-focused multimodal image generation and editing model built for layout precision, visual references, and high-resolution creative workflows.
              </p>
            </div>

            <div className='space-y-5 text-base leading-relaxed text-neutral-700 lg:col-span-7'>
              <p>
                Traditional text-to-image generators often struggle in architectural practice: they invent arbitrary window rhythms, distort structural grids, and ignore real material specifications. Nano Banana 3 addresses these challenges with strong multimodal conditioning—combining a primary architectural viewport or photograph with material reference images and structured editing instructions in one request.
              </p>
              <p>
                Beyond first-pass visualization, the model supports native binary-mask localized editing (<code className='rounded bg-white px-1.5 py-0.5 text-xs text-black'>BASE_IMAGE</code> + <code className='rounded bg-white px-1.5 py-0.5 text-xs text-black'>MASK</code>), native RGBA alpha transparency for cutouts and presentation assets, and high-resolution outputs up to 8K.
              </p>
              <p className='rounded-xl border border-[#e5e7eb] bg-white p-4 text-sm text-neutral-600'>
                <strong className='font-semibold text-black'>Important architectural distinction:</strong>{' '}
                Nano Banana 3 performs generative visual enhancement and editing on rendered images—it does not modify your underlying BIM or 3D CAD geometry. Your Speckle model remains untouched while you iterate rapidly on materiality, atmosphere, and context.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4 — KEY FEATURES */}
        <section className='mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='max-w-3xl'>
            <p className='text-xs font-semibold tracking-widest text-blue-600 uppercase'>
              Core Capabilities
            </p>
            <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
              Eight Capabilities Built for Architectural Visualization
            </h2>
            <p className='mt-3 text-base leading-relaxed text-neutral-600'>
              Every capability below is verified against the official <code className='rounded bg-[#f7f5f0] px-1.5 py-0.5 text-sm text-black'>gemini-nano-banana-3</code> API and integrated directly into TypusApp.
            </p>
          </div>

          <div className='mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'>
            {KEY_FEATURES.map((feat) => {
              const Icon = feat.icon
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
              Practical Applications
            </p>
            <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
              Architectural Workflows From Concept to Presentation
            </h2>
            <p className='mt-3 text-base leading-relaxed text-neutral-600'>
              How architects, interior designers, and 3D visualization artists apply Nano Banana 3 across real studio milestones.
            </p>
          </div>

          <div className='mt-10 grid grid-cols-1 gap-6 md:grid-cols-2'>
            {ARCHITECTURAL_WORKFLOWS.map((wf) => (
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
                  Step-by-Step Guide
                </p>
                <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
                  How to Use Nano Banana 3 in TypusApp
                </h2>
                <p className='mt-3 text-base leading-relaxed text-neutral-600'>
                  Follow this seven-step workflow inside Typus 3D Studio (Speckle) or jump directly into Create Image for text-to-image and image-to-image studies.
                </p>
              </div>
              <div className='relative overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white lg:col-span-6'>
                <div className='relative aspect-[16/9] w-full'>
                  <Image
                    src='/blog/nano-banana-3/workflow-studio.webp'
                    alt='Contemporary timber and glass civic architecture visualized through the TypusApp Nano Banana 3 workflow'
                    fill
                    sizes='(max-width: 1024px) 100vw, 540px'
                    className='object-cover'
                  />
                </div>
              </div>
            </div>

            <div className='mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
              {TYPUS_WORKFLOW_STEPS.map((item) => (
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
                    Ready in Browser
                  </span>
                  <h3 className='mt-3 text-lg font-semibold text-white'>
                    Launch Your Speckle Model Now
                  </h3>
                  <p className='mt-2 text-sm leading-relaxed text-blue-100'>
                    No local GPU required. Connect Speckle or upload a reference directly in TypusApp.
                  </p>
                </div>
                <a
                  href={try3DStudioHref}
                  className='mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-50'
                >
                  <span>Open 3D Studio</span>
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
              Prompt Library
            </p>
            <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
              Ready-to-Use Architectural Prompt Examples
            </h2>
            <p className='mt-3 text-base leading-relaxed text-neutral-600'>
              Copy any prompt below directly into TypusApp Create Image or 3D Studio and tailor materials, climate, and lighting to your project.
            </p>
          </div>

          <div className='mt-10 grid grid-cols-1 gap-6 md:grid-cols-2'>
            {PROMPT_EXAMPLES.map((example) => (
              <PromptCopyCard key={example.id} item={example} />
            ))}
          </div>
        </section>

        {/* SECTION 8 — TECHNICAL SPECIFICATIONS */}
        <section className='mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='max-w-3xl'>
            <p className='text-xs font-semibold tracking-widest text-blue-600 uppercase'>
              Verified Technical Specifications
            </p>
            <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
              Nano Banana 3 Specifications & TypusApp Integration
            </h2>
            <p className='mt-3 text-base leading-relaxed text-neutral-600'>
              Below we clearly separate verified official Google model specifications from TypusApp&apos;s platform-level architectural workflow capabilities.
            </p>
          </div>

          <div className='mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2'>
            {/* Official Model Specs */}
            <div className='relative rounded-3xl border border-[#e5e7eb] bg-white p-6 sm:p-8'>
              <CornerSquares size='w-1.5 h-1.5' color='#171717' />
              <div className='mb-6 flex items-center justify-between border-b border-[#e5e7eb] pb-4'>
                <div>
                  <span className='text-[11px] font-semibold tracking-widest text-blue-600 uppercase'>
                    Official Model API
                  </span>
                  <h3 className='mt-1 text-xl font-semibold text-black'>
                    Google Nano Banana 3 Capabilities
                  </h3>
                </div>
                <code className='rounded-lg bg-[#f7f5f0] px-2.5 py-1 text-xs font-semibold text-black'>
                  gemini-nano-banana-3
                </code>
              </div>

              <dl className='divide-y divide-[#e5e7eb]'>
                {OFFICIAL_MODEL_SPECS.map((spec) => (
                  <div key={spec.label} className='grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4'>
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
                    Platform Workflow
                  </span>
                  <h3 className='mt-1 text-xl font-semibold text-black'>
                    TypusApp-Specific Features
                  </h3>
                </div>
                <span className='rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-black'>
                  TypusApp
                </span>
              </div>

              <dl className='divide-y divide-[#e5e7eb]'>
                {TYPUS_PLATFORM_SPECS.map((spec) => (
                  <div key={spec.label} className='grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4'>
                    <dt className='text-xs font-semibold text-neutral-500 uppercase sm:col-span-5'>
                      {spec.label}
                    </dt>
                    <dd className='text-sm text-neutral-900 sm:col-span-7'>{spec.value}</dd>
                  </div>
                ))}
              </dl>

              <p className='mt-6 rounded-xl border border-[#e5e7eb] bg-white p-4 text-xs leading-relaxed text-neutral-600'>
                Note: Custom arbitrary pixel width/height parameters are not supported on the standard Gemini REST <code className='text-black'>generateContent</code> endpoint; TypusApp exposes verified aspect ratios and 1K–8K resolution tiers directly.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 9 — WHY USE NANO BANANA 3 WITH TYPUSAPP */}
        <section className='mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 gap-8 rounded-3xl border border-[#e5e7eb] bg-white p-8 sm:p-12 lg:grid-cols-12'>
            <div className='lg:col-span-5'>
              <p className='text-xs font-semibold tracking-widest text-blue-600 uppercase'>
                Integrated Studio Ecosystem
              </p>
              <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
                Why Use Nano Banana 3 Inside TypusApp?
              </h2>
              <p className='mt-4 text-base leading-relaxed text-neutral-600'>
                Running an image model in isolation forces architects to constantly export screenshots, re-upload files, and lose track of project revisions. TypusApp connects Nano Banana 3 directly to your 3D design environment.
              </p>
              <div className='mt-6 flex flex-wrap gap-3'>
                <Link
                  href='/create'
                  className='inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline'
                >
                  <span>Explore Create Image</span>
                  <ArrowRight className='h-4 w-4' />
                </Link>
                <span className='text-neutral-300'>|</span>
                <Link
                  href='/3d-view'
                  className='inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline'
                >
                  <span>Explore 3D View</span>
                  <ArrowRight className='h-4 w-4' />
                </Link>
              </div>
            </div>

            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7'>
              {[
                {
                  icon: Box,
                  title: 'Direct Speckle 3D Viewports',
                  text: 'Capture live camera angles from your BIM/CAD models—optionally composited with real-world 3D surrounding tiles—without leaving the viewer.',
                },
                {
                  icon: Compass,
                  title: 'Architecture-First Prompting',
                  text: 'Built-in geometry-preservation directives and 10 editable architectural presets keep framing, floor counts, and facade openings coherent.',
                },
                {
                  icon: Sliders,
                  title: 'Material References & Masking',
                  text: 'Attach multiple texture samples or paint localized Edit Area masks directly on your rendered results for fast design revisions.',
                },
                {
                  icon: History,
                  title: 'History, Workspaces & Credits',
                  text: 'Every visualization is stored in your project history with personal or shared team workspace credits and automatic refunds on provider failures.',
                },
              ].map((benefit) => {
                const Icon = benefit.icon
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
              Frequently Asked Questions
            </p>
            <h2 className='mt-2 text-3xl font-normal tracking-tight text-black sm:text-4xl'>
              Nano Banana 3 & TypusApp FAQ
            </h2>
          </div>

          <div className='mt-10 divide-y divide-[#e5e7eb] rounded-3xl border border-[#e5e7eb] bg-[#f7f5f0] px-6 sm:px-8'>
            {faqs.map((faq, idx) => {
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
                <span>Live in Create Image, Edit & Speckle 3D Studio</span>
              </div>
              <h2 className='text-3xl font-normal tracking-tight text-white sm:text-4xl lg:text-[42px]'>
                Bring Your Architectural Ideas to Life
              </h2>
              <p className='mt-4 text-base leading-relaxed text-neutral-300'>
                Turn your architectural models and creative references into compelling visual experiences with TypusApp and Nano Banana 3.
              </p>
              <div className='mt-8 flex flex-wrap items-center justify-center gap-4'>
                <a
                  href={tryCreateHref}
                  className='inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500'
                >
                  <span>Start Creating with Typus</span>
                  <ArrowRight className='h-4 w-4' />
                </a>
                <a
                  href={try3DStudioHref}
                  className='inline-flex items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800'
                >
                  <span>Open Speckle 3D Studio</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterSection />
      <ToastProvider />
    </div>
  )
}
