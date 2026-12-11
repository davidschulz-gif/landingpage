export type SupportedBlogLocale = 'en' | 'de'

export interface PromptExample {
  id: string
  category: string
  title: string
  recommendedSettings: string
  prompt: string
  image: string
  alt: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface FeatureItem {
  iconKey:
    | 'sparkles'
    | 'layers'
    | 'images'
    | 'paintbrush'
    | 'maximize'
    | 'grid'
    | 'image'
    | 'message'
  title: string
  description: string
  image: string
  alt: string
}

export interface WorkflowItem {
  tag: string
  title: string
  description: string
  image: string
  alt: string
}

export interface StepItem {
  step: string
  title: string
  description: string
}

export interface SpecRow {
  label: string
  value: string
}

export interface BenefitItem {
  iconKey: 'box' | 'compass' | 'sliders' | 'history'
  title: string
  text: string
}

export interface CompareItem {
  label: string
  caption: string
  firstImage: string
  secondImage: string
  firstLabel: string
  secondLabel: string
}

export interface NanoBanana3BlogContent {
  seo: {
    title: string
    description: string
    heroAlt: string
    articleHeadline: string
    breadcrumbHome: string
    breadcrumbCurrent: string
    aboutTopics: string[]
  }
  hero: {
    badge: string
    headline: string
    lead: string
    sublead: string
    primaryCta: string
    secondaryCta: string
    metaAuthor: string
    metaReadTime: string
    metaCategory: string
    imageCaptionPrefix: string
    imageCaptionSuffix: string
  }
  compareSection: {
    eyebrow: string
    title: string
    subtitle: string
    tabs: {
      viewport: CompareItem
      facade: CompareItem
      lighting: CompareItem
    }
  }
  whatIsSection: {
    eyebrow: string
    title: string
    introBeforeCode: string
    introAfterCode: string
    p1: string
    p2BeforeCode: string
    p2Middle: string
    p2AfterCode: string
    distinctionLabel: string
    distinctionText: string
  }
  featuresSection: {
    eyebrow: string
    title: string
    subtitleBeforeCode: string
    subtitleAfterCode: string
    items: FeatureItem[]
  }
  workflowsSection: {
    eyebrow: string
    title: string
    subtitle: string
    items: WorkflowItem[]
  }
  howToSection: {
    eyebrow: string
    title: string
    subtitle: string
    imageAlt: string
    steps: StepItem[]
    browserCardEyebrow: string
    browserCardTitle: string
    browserCardText: string
    browserCardCta: string
  }
  promptsSection: {
    eyebrow: string
    title: string
    subtitle: string
    copyLabel: string
    copiedLabel: string
    copyAriaPrefix: string
    items: PromptExample[]
  }
  specsSection: {
    eyebrow: string
    title: string
    subtitle: string
    officialEyebrow: string
    officialTitle: string
    officialSpecs: SpecRow[]
    platformEyebrow: string
    platformTitle: string
    platformSpecs: SpecRow[]
    noteBeforeCode: string
    noteAfterCode: string
  }
  whySection: {
    eyebrow: string
    title: string
    subtitle: string
    linkCreate: string
    link3DView: string
    benefits: BenefitItem[]
  }
  faqSection: {
    eyebrow: string
    title: string
    items: FaqItem[]
  }
  finalCta: {
    badge: string
    title: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
  }
}

export const NANO_BANANA_3_CONTENT: Record<SupportedBlogLocale, NanoBanana3BlogContent> = {
  en: {
    seo: {
      title: 'Nano Banana 3 for Architecture | AI Visualization with Typus',
      description:
        'Explore Nano Banana 3 for architectural visualization. Generate and edit photorealistic architectural images using 3D models, material references and AI-powered workflows in TypusApp.',
      heroAlt:
        'Cantilevered board-formed concrete and warm cedar architectural residence overlooking an alpine lake at golden morning light, rendered with Nano Banana 3',
      articleHeadline: 'Nano Banana 3: A New Era of AI-Powered Architectural Visualization',
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Nano Banana 3 for Architecture',
      aboutTopics: ['Architectural Visualization', 'Google Nano Banana 3', 'Speckle 3D Viewer'],
    },
    hero: {
      badge: 'Google Nano Banana 3 · gemini-nano-banana-3',
      headline: 'Nano Banana 3: A New Era of AI-Powered Architectural Visualization',
      lead: 'Transform architectural concepts, 3D model views and design references into realistic visualizations with advanced AI image generation and editing.',
      sublead:
        'Now natively integrated across TypusApp Create Image, localized mask editing, Layer Studio, and Speckle 3D Studio—supporting up to 8K resolution, multi-reference material boards, and RGBA transparent PNGs.',
      primaryCta: 'Try Nano Banana 3',
      secondaryCta: 'Explore Typus 3D Studio',
      metaAuthor: 'Published by Typus Editorial',
      metaReadTime: '8 min read',
      metaCategory: 'Architecture, Interiors & 3D Visualization',
      imageCaptionPrefix: 'Original architectural visualization rendered with Google',
      imageCaptionSuffix: '16:9 · 2K Architectural Daylight',
    },
    compareSection: {
      eyebrow: 'Before & After Comparison',
      title: 'From 3D Model Viewports to Photorealistic Architecture',
      subtitle:
        'Drag the comparison handle to inspect how Nano Banana 3 elevates raw architectural massing, facade materials, and lighting while respecting original proportions and framing.',
      tabs: {
        viewport: {
          label: '3D Viewport → Render',
          caption:
            'A raw white architectural clay 3D massing viewport transformed directly by Nano Banana 3 in TypusApp while preserving building proportions, cantilevered floor plates, window openings, and camera perspective.',
          firstImage: '/blog/nano-banana-3/viewport-before.webp',
          secondImage: '/blog/nano-banana-3/viewport-after.webp',
          firstLabel: '3D Model Viewport',
          secondLabel: 'Nano Banana 3 Render',
        },
        facade: {
          label: 'Facade Material Swap',
          caption:
            'Same four-story urban elevation, window rhythm, and camera framing—transitioned from pale smooth stucco to fluted terracotta rainscreen cladding with bronze window reveals.',
          firstImage: '/blog/nano-banana-3/facade-before.webp',
          secondImage: '/blog/nano-banana-3/facade-after.webp',
          firstLabel: 'Original Stucco Facade',
          secondLabel: 'Fluted Terracotta Edit',
        },
        lighting: {
          label: 'Daylight → Blue Hour',
          caption:
            'The same lakeside concrete and glass pavilion shifted from crisp midday sun into cobalt twilight with warm 2700K interior museum lighting and water reflections.',
          firstImage: '/blog/nano-banana-3/day-to-night-before.webp',
          secondImage: '/blog/nano-banana-3/day-to-night-after.webp',
          firstLabel: 'Midday Daylight',
          secondLabel: 'Blue-Hour Twilight',
        },
      },
    },
    whatIsSection: {
      eyebrow: 'Model Overview',
      title: 'What Is Nano Banana 3?',
      introBeforeCode: 'Nano Banana 3 (',
      introAfterCode:
        ') is Google’s production-focused multimodal image generation and editing model built for layout precision, visual references, and high-resolution creative workflows.',
      p1: 'Traditional text-to-image generators often struggle in architectural practice: they invent arbitrary window rhythms, distort structural grids, and ignore real material specifications. Nano Banana 3 addresses these challenges with strong multimodal conditioning—combining a primary architectural viewport or photograph with material reference images and structured editing instructions in one request.',
      p2BeforeCode: 'Beyond first-pass visualization, the model supports native binary-mask localized editing (',
      p2Middle: ' + ',
      p2AfterCode:
        '), native RGBA alpha transparency for cutouts and presentation assets, and high-resolution outputs up to 8K.',
      distinctionLabel: 'Important architectural distinction:',
      distinctionText:
        'Nano Banana 3 performs generative visual enhancement and editing on rendered images—it does not modify your underlying BIM or 3D CAD geometry. Your Speckle model remains untouched while you iterate rapidly on materiality, atmosphere, and context.',
    },
    featuresSection: {
      eyebrow: 'Core Capabilities',
      title: 'Eight Capabilities Built for Architectural Visualization',
      subtitleBeforeCode: 'Every capability below is verified against the official',
      subtitleAfterCode: 'API and integrated directly into TypusApp.',
      items: [
        {
          iconKey: 'sparkles',
          title: 'Photorealistic Architectural Visualization',
          description:
            'Render crisp natural lighting, physically plausible reflections, ambient occlusion, and refined surface micro-textures across exterior and interior architectural scenes.',
          image: '/blog/nano-banana-3/modern-residential-exterior.webp',
          alt: 'Photorealistic Scandinavian timber and brick architectural residence generated with Nano Banana 3',
        },
        {
          iconKey: 'layers',
          title: 'Advanced Image Editing',
          description:
            'Refine existing renders, site photographs, and design studies with natural-language instructions while preserving spatial composition and camera framing.',
          image: '/blog/nano-banana-3/facade-after.webp',
          alt: 'Urban building exterior transformed with fluted terracotta cladding and bronze window reveals',
        },
        {
          iconKey: 'images',
          title: 'Material and Texture References',
          description:
            'Attach real brick samples, board-formed concrete finishes, wood grain, stone blocks, or interior mood boards so outputs reflect specific material selections.',
          image: '/blog/nano-banana-3/material-reference.webp',
          alt: 'Curated architectural material board featuring travertine, clay brick, smoked oak, bronze, and glass',
        },
        {
          iconKey: 'paintbrush',
          title: 'Localized Image Editing',
          description:
            'Paint a binary mask over a single facade panel, window frame, interior wall, or courtyard zone to update that exact region while keeping unmasked areas intact.',
          image: '/blog/nano-banana-3/localized-editing.webp',
          alt: 'Architectural dining room interior showcasing targeted localized material and furniture refinement',
        },
        {
          iconKey: 'maximize',
          title: 'High-Resolution Output',
          description:
            'Generate crisp imagery at 1K, 2K, 4K, and 8K resolution tiers directly from the model API for client presentations, competition boards, and large-format print.',
          image: '/blog/nano-banana-3/high-res-detail.webp',
          alt: 'High-resolution architectural detail of board-formed concrete, cedar battens, steel mullions, and glazing',
        },
        {
          iconKey: 'grid',
          title: 'Transparent Backgrounds',
          description:
            'Create native RGBA PNG assets with clean alpha transparency—ideal for furniture cutouts, architectural entourage, landscaping assets, and presentation boards.',
          image: '/blog/nano-banana-3/luxury-interior.webp',
          alt: 'Minimalist double-height architectural living space with natural stone and bespoke furniture',
        },
        {
          iconKey: 'image',
          title: 'Multi-Reference Workflows',
          description:
            'Combine your primary 3D viewport capture with multiple material, landscape, and atmosphere references in a single structured multimodal request.',
          image: '/blog/nano-banana-3/landscape-enhancement.webp',
          alt: 'Cast-concrete courtyard pavilion framed by layered architectural landscaping and reflecting pool',
        },
        {
          iconKey: 'message',
          title: 'Multi-Turn Refinement',
          description:
            'Iterate step by step—first establish daylight materials, then adjust evening lighting, swap facade cladding, or fine-tune landscaping across saved versions.',
          image: '/blog/nano-banana-3/day-to-night-after.webp',
          alt: 'Lakeside cultural pavilion refined into blue-hour twilight with warm glowing interior lighting',
        },
      ],
    },
    workflowsSection: {
      eyebrow: 'Practical Applications',
      title: 'Architectural Workflows From Concept to Presentation',
      subtitle:
        'How architects, interior designers, and 3D visualization artists apply Nano Banana 3 across real studio milestones.',
      items: [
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
      ],
    },
    howToSection: {
      eyebrow: 'Step-by-Step Guide',
      title: 'How to Use Nano Banana 3 in TypusApp',
      subtitle:
        'Follow this seven-step workflow inside Typus 3D Studio (Speckle) or jump directly into Create Image for text-to-image and image-to-image studies.',
      imageAlt:
        'Contemporary timber and glass civic architecture visualized through the TypusApp Nano Banana 3 workflow',
      steps: [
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
            'Inspect the original 3D viewport against the render with the interactive comparison slider, then use Edit Again, masked Edit Area, or Layer Studio to polish details.',
        },
      ],
      browserCardEyebrow: 'Ready in Browser',
      browserCardTitle: 'Launch Your Speckle Model Now',
      browserCardText:
        'No local GPU required. Connect Speckle or upload a reference directly in TypusApp.',
      browserCardCta: 'Open 3D Studio',
    },
    promptsSection: {
      eyebrow: 'Prompt Library',
      title: 'Ready-to-Use Architectural Prompt Examples',
      subtitle:
        'Copy any prompt below directly into TypusApp Create Image or 3D Studio and tailor materials, climate, and lighting to your project.',
      copyLabel: 'Copy Prompt',
      copiedLabel: 'Copied',
      copyAriaPrefix: 'Copy prompt',
      items: [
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
      ],
    },
    specsSection: {
      eyebrow: 'Verified Technical Specifications',
      title: 'Nano Banana 3 Specifications & TypusApp Integration',
      subtitle:
        'Below we clearly separate verified official Google model specifications from TypusApp’s platform-level architectural workflow capabilities.',
      officialEyebrow: 'Official Model API',
      officialTitle: 'Google Nano Banana 3 Capabilities',
      officialSpecs: [
        { label: 'Official Model Identifier', value: 'gemini-nano-banana-3' },
        { label: 'Provider & API Endpoint', value: 'Google Gemini API (v1beta generateContent)' },
        { label: 'Core Modes', value: 'Text-to-Image generation & Image-to-Image editing' },
        { label: 'Verified Output Resolutions', value: '1K, 2K, 4K, and 8K native output tiers' },
        {
          label: 'Supported Aspect Ratios',
          value: '1:1, 3:2, 2:3, 4:3, 3:4, 5:4, 4:5, 16:9, 9:16, 21:9',
        },
        {
          label: 'Supported Input Formats',
          value: 'PNG, JPEG, WebP (multimodal inline image inputs)',
        },
        {
          label: 'Reference Image Support',
          value: 'Multiple reference images in a single multimodal request',
        },
        {
          label: 'Localized Mask Editing',
          value: 'Native binary PNG mask editing (BASE_IMAGE + MASK metadata)',
        },
        {
          label: 'Transparent Background',
          value: 'Native RGBA PNG output via background: "transparent"',
        },
      ],
      platformEyebrow: 'Platform Workflow',
      platformTitle: 'TypusApp-Specific Features',
      platformSpecs: [
        {
          label: '3D BIM & CAD Integration',
          value: 'Live Speckle 3D viewport capture + optional Google 3D surrounding map',
        },
        {
          label: 'Architectural Presets',
          value: '10 editable architectural lighting, exterior, interior & material presets',
        },
        {
          label: 'Interactive Edit Area & Layers',
          value: 'Built-in mask canvas in 3D View plus non-destructive Layer Studio with SAM 3 selection',
        },
        {
          label: 'Before / After Review',
          value: 'Interactive viewport-vs-render comparison slider, split view & download',
        },
        {
          label: 'Account & Billing',
          value: 'Unified personal & shared workspace credits with automatic failure refunds',
        },
        {
          label: 'Project Management',
          value: 'Persistent generation history, saved 3D viewpoints & S3 asset storage',
        },
      ],
      noteBeforeCode:
        'Note: Custom arbitrary pixel width/height parameters are not supported on the standard Gemini REST',
      noteAfterCode:
        'endpoint; TypusApp exposes verified aspect ratios and 1K–8K resolution tiers directly.',
    },
    whySection: {
      eyebrow: 'Integrated Studio Ecosystem',
      title: 'Why Use Nano Banana 3 Inside TypusApp?',
      subtitle:
        'Running an image model in isolation forces architects to constantly export screenshots, re-upload files, and lose track of project revisions. TypusApp connects Nano Banana 3 directly to your 3D design environment.',
      linkCreate: 'Explore Create Image',
      link3DView: 'Explore 3D View',
      benefits: [
        {
          iconKey: 'box',
          title: 'Direct Speckle 3D Viewports',
          text: 'Capture live camera angles from your BIM/CAD models—optionally composited with real-world 3D surrounding tiles—without leaving the viewer.',
        },
        {
          iconKey: 'compass',
          title: 'Architecture-First Prompting',
          text: 'Built-in geometry-preservation directives and 10 editable architectural presets keep framing, floor counts, and facade openings coherent.',
        },
        {
          iconKey: 'sliders',
          title: 'Material References & Masking',
          text: 'Attach multiple texture samples or paint localized Edit Area masks directly on your rendered results for fast design revisions.',
        },
        {
          iconKey: 'history',
          title: 'History, Workspaces & Credits',
          text: 'Every visualization is stored in your project history with personal or shared team workspace credits and automatic refunds on provider failures.',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Frequently Asked Questions',
      title: 'Nano Banana 3 & TypusApp FAQ',
      items: [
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
            'Yes. Nano Banana 3 natively supports hard binary PNG masks (BASE_IMAGE + MASK). In TypusApp, you can use Edit Area in 3D View or Layer Studio in the Edit workspace to paint the exact region you want to change while preserving unmasked areas.',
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
      ],
    },
    finalCta: {
      badge: 'Live in Create Image, Edit & Speckle 3D Studio',
      title: 'Bring Your Architectural Ideas to Life',
      subtitle:
        'Turn your architectural models and creative references into compelling visual experiences with TypusApp and Nano Banana 3.',
      primaryCta: 'Start Creating with Typus',
      secondaryCta: 'Open Speckle 3D Studio',
    },
  },

  de: {
    seo: {
      title: 'Nano Banana 3 für Architektur | KI-Visualisierung mit Typus',
      description:
        'Entdecken Sie Nano Banana 3 für Architekturvisualisierung. Erstellen und bearbeiten Sie fotorealistische Architektur-Renderings aus 3D-Modellen, Materialreferenzen und KI-Workflows in TypusApp.',
      heroAlt:
        'Auskragendes Wohnhaus aus Sichtbeton und warmem Zedernholz an einem Alpensee im goldenen Morgenlicht, gerendert mit Nano Banana 3',
      articleHeadline: 'Nano Banana 3: Eine neue Ära der KI-gestützten Architekturvisualisierung',
      breadcrumbHome: 'Startseite',
      breadcrumbCurrent: 'Nano Banana 3 für Architektur',
      aboutTopics: ['Architekturvisualisierung', 'Google Nano Banana 3', 'Speckle 3D Viewer'],
    },
    hero: {
      badge: 'Google Nano Banana 3 · gemini-nano-banana-3',
      headline: 'Nano Banana 3: Eine neue Ära der KI-gestützten Architekturvisualisierung',
      lead: 'Verwandeln Sie Architekturkonzepte, 3D-Modellansichten und Materialreferenzen mit modernster KI-Bildgenerierung und -bearbeitung in realistische Visualisierungen.',
      sublead:
        'Jetzt nativ integriert in TypusApp Bilderstellung, lokalisierte Maskenbearbeitung, Layer Studio und Speckle 3D Studio – mit bis zu 8K-Auflösung, Multi-Referenz-Materialboards und transparenten RGBA-PNGs.',
      primaryCta: 'Nano Banana 3 testen',
      secondaryCta: 'Typus 3D Studio entdecken',
      metaAuthor: 'Veröffentlicht von der Typus Redaktion',
      metaReadTime: '8 Min. Lesezeit',
      metaCategory: 'Architektur, Innenarchitektur & 3D-Visualisierung',
      imageCaptionPrefix: 'Originale Architekturvisualisierung, gerendert mit Google',
      imageCaptionSuffix: '16:9 · 2K Architektur-Tageslicht',
    },
    compareSection: {
      eyebrow: 'Vorher-Nachher-Vergleich',
      title: 'Von der 3D-Modellansicht zur fotorealistischen Architektur',
      subtitle:
        'Ziehen Sie den Schieberegler, um zu sehen, wie Nano Banana 3 rohe Baumassenstudien, Fassadenmaterialien und Lichtstimmungen veredelt – unter Wahrung von Proportionen und Kameraperspektive.',
      tabs: {
        viewport: {
          label: '3D-Ansicht → Rendering',
          caption:
            'Eine weiße 3D-Baumassenansicht, direkt von Nano Banana 3 in TypusApp transformiert – bei vollständigem Erhalt von Gebäudeproportionen, auskragenden Geschossdecken, Fensteröffnungen und Kameraperspektive.',
          firstImage: '/blog/nano-banana-3/viewport-before.webp',
          secondImage: '/blog/nano-banana-3/viewport-after.webp',
          firstLabel: '3D-Modellansicht',
          secondLabel: 'Nano Banana 3 Rendering',
        },
        facade: {
          label: 'Fassadenmaterial-Tausch',
          caption:
            'Dieselbe viergeschossige Straßenfassade mit identischem Fensterrhythmus und Bildausschnitt – von hellem Glattputz zu gerillter Terrakotta-Vorhangfassade mit Bronzelaibungen.',
          firstImage: '/blog/nano-banana-3/facade-before.webp',
          secondImage: '/blog/nano-banana-3/facade-after.webp',
          firstLabel: 'Originale Putzfassade',
          secondLabel: 'Gerillte Terrakotta-Fassade',
        },
        lighting: {
          label: 'Tag → Blaue Stunde',
          caption:
            'Derselbe See-Pavillon aus Sichtbeton und Glas, verwandelt von klarer Mittagssonne in kobaltblaue Dämmerung mit warmem 2700K-Innenlicht und realistischen Wasserspiegelungen.',
          firstImage: '/blog/nano-banana-3/day-to-night-before.webp',
          secondImage: '/blog/nano-banana-3/day-to-night-after.webp',
          firstLabel: 'Mittagssonne',
          secondLabel: 'Blaue Stunde',
        },
      },
    },
    whatIsSection: {
      eyebrow: 'Modellübersicht',
      title: 'Was ist Nano Banana 3?',
      introBeforeCode: 'Nano Banana 3 (',
      introAfterCode:
        ') ist Googles produktionsreifes multimodales KI-Modell für Bildgenerierung und -bearbeitung – entwickelt für hohe Layoutpräzision, visuelle Referenzen und hochauflösende Kreativ-Workflows.',
      p1: 'Herkömmliche Text-zu-Bild-Generatoren stoßen in der Architekturpraxis schnell an Grenzen: Sie erfinden willkürliche Fensterrhythmen, verzerren Tragwerksraster und ignorieren konkrete Materialvorgaben. Nano Banana 3 löst diese Probleme durch präzise multimodale Steuerung – indem eine primäre 3D-Ansicht oder Fotografie zusammen mit Materialreferenzen und strukturierten Bearbeitungsanweisungen in einer einzigen Anfrage verarbeitet wird.',
      p2BeforeCode:
        'Über die Erstvisualisierung hinaus unterstützt das Modell native lokalisierte Bearbeitung mit binären Masken (',
      p2Middle: ' + ',
      p2AfterCode:
        '), echte RGBA-Transparenz für Freisteller und Präsentationselemente sowie hochauflösende Ausgaben bis zu 8K.',
      distinctionLabel: 'Wichtige architektonische Abgrenzung:',
      distinctionText:
        'Nano Banana 3 führt generative visuelle Aufwertung und Bildbearbeitung auf gerenderten Ansichten durch – Ihre zugrunde liegende BIM- oder 3D-CAD-Geometrie wird dabei nicht verändert. Ihr Speckle-Modell bleibt vollständig unangetastet, während Sie schnell Materialität, Lichtstimmung und Umgebung iterieren.',
    },
    featuresSection: {
      eyebrow: 'Kernfunktionen',
      title: 'Acht Funktionen speziell für die Architekturvisualisierung',
      subtitleBeforeCode: 'Jede der folgenden Funktionen wurde gegen die offizielle',
      subtitleAfterCode: 'API verifiziert und direkt in TypusApp integriert.',
      items: [
        {
          iconKey: 'sparkles',
          title: 'Fotorealistische Architekturvisualisierung',
          description:
            'Erzeugen Sie klares Tageslicht, physikalisch plausible Reflexionen, Umgebungsverdeckung und feine Oberflächenstrukturen für Außen- und Innenräume.',
          image: '/blog/nano-banana-3/modern-residential-exterior.webp',
          alt: 'Fotorealistisches skandinavisches Wohnhaus aus Holz und Ziegel, generiert mit Nano Banana 3',
        },
        {
          iconKey: 'layers',
          title: 'Präzise Bildbearbeitung',
          description:
            'Verfeinern Sie bestehende Renderings, Bestandsfotos und Entwurfsstudien per natürlicher Sprache – bei konsistenter Raumkomposition und Perspektive.',
          image: '/blog/nano-banana-3/facade-after.webp',
          alt: 'Städtisches Gebäude mit gerillter Terrakotta-Fassade und bronzefarbenen Fensterlaibungen',
        },
        {
          iconKey: 'images',
          title: 'Material- und Texturreferenzen',
          description:
            'Laden Sie echte Klinkermuster, Sichtbeton-Schalungsbilder, Holzmaserungen, Natursteine oder Moodboards hoch, damit das Ergebnis exakt Ihre Materialwahl widerspiegelt.',
          image: '/blog/nano-banana-3/material-reference.webp',
          alt: 'Kuratiertes Architektur-Materialboard mit Travertin, Ziegel, Räuchereiche, Bronze und Glas',
        },
        {
          iconKey: 'paintbrush',
          title: 'Lokalisierte Bildbearbeitung',
          description:
            'Markieren Sie per binärer Maske gezielt ein Fassadenfeld, Fensterrahmen, eine Innenwand oder den Innenhof, um exakt diesen Bereich anzupassen.',
          image: '/blog/nano-banana-3/localized-editing.webp',
          alt: 'Architektonischer Essbereich mit gezielter lokalisierter Material- und Möbelbearbeitung',
        },
        {
          iconKey: 'maximize',
          title: 'Hochauflösende Ausgaben bis 8K',
          description:
            'Generieren Sie gestochen scharfe Bilder in 1K, 2K, 4K und 8K direkt über die Modell-API – für Kundenpräsentationen, Wettbewerbspläne und Großformatdrucke.',
          image: '/blog/nano-banana-3/high-res-detail.webp',
          alt: 'Hochauflösendes Architekturdetail aus Sichtbeton, Zedernholzlamellen, Stahlprofilen und Verglasung',
        },
        {
          iconKey: 'grid',
          title: 'Transparente Hintergründe',
          description:
            'Erstellen Sie native RGBA-PNGs mit sauberem Alpha-Kanal – ideal für Möbelfreisteller, Staffage, Vegetationselemente und Layout-Boards.',
          image: '/blog/nano-banana-3/luxury-interior.webp',
          alt: 'Minimalistischer zweigeschossiger Wohnraum mit Natursteinboden und maßgefertigter Möblierung',
        },
        {
          iconKey: 'image',
          title: 'Multi-Referenz-Workflows',
          description:
            'Kombinieren Sie Ihre primäre 3D-Ansicht mit mehreren Material-, Landschafts- und Atmosphärenreferenzen in einer strukturierten multimodalen Anfrage.',
          image: '/blog/nano-banana-3/landscape-enhancement.webp',
          alt: 'Sichtbeton-Innenhofpavillon umgeben von gestaffelter Architekturbegrünung und Wasserbecken',
        },
        {
          iconKey: 'message',
          title: 'Mehrstufige Verfeinerung',
          description:
            'Iterieren Sie Schritt für Schritt – legen Sie zunächst Tageslicht-Materialien fest, passen Sie anschließend Abendlicht, Fassade oder Bepflanzung in gespeicherten Versionen an.',
          image: '/blog/nano-banana-3/day-to-night-after.webp',
          alt: 'Kulturpavillon am See verfeinert zur Blauen Stunde mit warm leuchtendem Innenraum',
        },
      ],
    },
    workflowsSection: {
      eyebrow: 'Praxisanwendungen',
      title: 'Architektur-Workflows vom Entwurf bis zur Präsentation',
      subtitle:
        'Wie Architekturbüros, Innenarchitekten und 3D-Visualisierer Nano Banana 3 in realen Projektphasen einsetzen.',
      items: [
        {
          tag: '01 · Außenraum',
          title: 'Außenvisualisierung',
          description:
            'Verwandeln Sie frühe Kubaturstudien und Speckle-3D-Exporte in überzeugende Tageslicht-Architekturfotografie mit glaubwürdiger Materialität und Himmelslicht.',
          image: '/blog/nano-banana-3/modern-residential-exterior.webp',
          alt: 'Moderne Wohnhaus-Außenvisualisierung in einer Birkenwald-Umgebung',
        },
        {
          tag: '02 · Innenraum',
          title: 'Innenraumvisualisierung',
          description:
            'Erkunden Sie natürliches Tageslicht, geschliffene Natursteinböden, maßgefertigte Holzeinbauten und feine Textiloberflächen für Wohn- und Hospitality-Projekte.',
          image: '/blog/nano-banana-3/luxury-interior.webp',
          alt: 'Hochwertige zweigeschossige Wohnraum-Innenvisualisierung',
        },
        {
          tag: '03 · Fassade',
          title: 'Fassadenmaterial-Austausch',
          description:
            'Vergleichen Sie Putz, gerillte Terrakotta, Klinkermauerwerk, Holzlamellen oder Travertin an exakt derselben Ansicht, bevor Sie die Entscheidung im BIM-Modell umsetzen.',
          image: '/blog/nano-banana-3/facade-after.webp',
          alt: 'Fassadentransformation mit gerillter Terrakotta-Bekleidung an einem viergeschossigen Stadthaus',
        },
        {
          tag: '04 · Atmosphäre',
          title: 'Licht- und Tageszeitwechsel',
          description:
            'Präsentieren Sie Ihren Entwurf bei klarer Mittagssonne, warmer Goldener Stunde oder Blauer Stunde mit physikalisch stimmigem Innenlicht und Glasreflexionen.',
          image: '/blog/nano-banana-3/day-to-night-after.webp',
          alt: 'Abendlichtstudie eines zeitgenössischen Beton- und Glaspavillons am See',
        },
        {
          tag: '05 · Umfeld',
          title: 'Landschafts- und Freiraumgestaltung',
          description:
            'Beleben Sie karge Grundstücksflächen mit standortgerechten Gehölzen, Ziergräsern, Kieswegen und Wasserflächen – harmonisch abgestimmt auf die Gebäudegeometrie.',
          image: '/blog/nano-banana-3/landscape-enhancement.webp',
          alt: 'Architektonischer Innenhof mit Ziergräsern, Fächerahorn und Basalt-Wasserbecken',
        },
        {
          tag: '06 · Einrichtung',
          title: 'Möbel- und Ausstattungsänderungen',
          description:
            'Nutzen Sie lokalisierte Maskierung, um Sitzmöbel, Esstische, Leuchten oder Wandbeläge gezielt auszutauschen, ohne die gesamte Innenraumperspektive neu zu generieren.',
          image: '/blog/nano-banana-3/localized-editing.webp',
          alt: 'Architektonischer Essbereich mit Massivholzmöbeln aus Eiche und gebürsteter Messing-Pendelleuchte',
        },
        {
          tag: '07 · Präsentation',
          title: 'Vorbereitung von Kundenpräsentationen',
          description:
            'Exportieren Sie 4K- und 8K-Visualisierungen, transparente PNG-Freisteller und konsistente Perspektivserien direkt für Bauherren-Decks und Wettbewerbe.',
          image: '/blog/nano-banana-3/workflow-studio.webp',
          alt: 'Zeitgenössische Bibliothek aus Holz und Glas an einem sonnigen Natursteinplatz',
        },
        {
          tag: '08 · Detaillierung',
          title: 'Verfeinerung architektonischer Details',
          description:
            'Prüfen Sie konstruktive Fügungen – wie Holzlamellen auf Stahlprofile und Sichtbeton treffen – hochauflösend bereits in der Entwurfs- und Ausführungsplanung.',
          image: '/blog/nano-banana-3/high-res-detail.webp',
          alt: 'Hochauflösendes Fassadendetail mit Sichtbeton, Stahl, Holz und Glas',
        },
      ],
    },
    howToSection: {
      eyebrow: 'Schritt-für-Schritt-Anleitung',
      title: 'So nutzen Sie Nano Banana 3 in TypusApp',
      subtitle:
        'Folgen Sie diesem siebenteiligen Workflow im Typus 3D Studio (Speckle) oder starten Sie direkt in der Bilderstellung für Text-zu-Bild- und Bild-zu-Bild-Studien.',
      imageAlt:
        'Zeitgenössische Holz- und Glasarchitektur, visualisiert mit dem TypusApp Nano Banana 3 Workflow',
      steps: [
        {
          step: '01',
          title: 'Architektur-3D-Modell öffnen',
          description:
            'Öffnen Sie ein beliebiges synchronisiertes Speckle-Projekt im Typus 3D Studio – direkt im Browser für Rhino-, Revit-, Archicad-, SketchUp- und Blender-Modelle.',
        },
        {
          step: '02',
          title: 'Kameraperspektive wählen',
          description:
            'Navigieren Sie frei im Modell oder rufen Sie gespeicherte 3D-Ansichten ab (optional inklusive realer 3D-Umgebungskarte), um den gewünschten Blickwinkel festzulegen.',
        },
        {
          step: '03',
          title: 'KI-Visualisierung öffnen & Nano Banana 3 wählen',
          description:
            'Wählen Sie Nano Banana 3 in der Modellauswahl des 3D Studios. Typus erfasst Ihre aktuelle 3D-Ansicht automatisch als primäre Architekturreferenz.',
        },
        {
          step: '04',
          title: 'Visualisierungs-Prompt formulieren',
          description:
            'Starten Sie mit einem von 10 editierbaren Architektur-Presets – z. B. Fotorealistisches Exterior, Goldene Stunde oder Luxusvilla – oder schreiben Sie Ihren eigenen Prompt.',
        },
        {
          step: '05',
          title: 'Optionale Material- oder Designreferenzen anhängen',
          description:
            'Laden Sie Ziegelmuster, Naturstein-Oberflächen, Holztexturen, Möbel oder Moodboards hoch, damit Nano Banana 3 Ihre Palette präzise übernimmt.',
        },
        {
          step: '06',
          title: 'Ausgabeauflösung festlegen',
          description:
            'Wählen Sie 1K, 2K, 4K oder 8K sowie das gewünschte Seitenverhältnis – inklusive transparenter Credit-Vorschau vor der Generierung.',
        },
        {
          step: '07',
          title: 'Ergebnis generieren und verfeinern',
          description:
            'Vergleichen Sie Original-3D-Ansicht und Rendering per interaktivem Schieberegler und nutzen Sie Erneut bearbeiten, Bereich bearbeiten oder das Layer Studio für den Feinschliff.',
        },
      ],
      browserCardEyebrow: 'Direkt im Browser',
      browserCardTitle: 'Speckle-Modell jetzt visualisieren',
      browserCardText:
        'Keine lokale GPU erforderlich. Verbinden Sie Speckle oder laden Sie eine Referenz direkt in TypusApp hoch.',
      browserCardCta: '3D Studio öffnen',
    },
    promptsSection: {
      eyebrow: 'Prompt-Bibliothek',
      title: 'Praxiserprobte Architektur-Prompts zum Kopieren',
      subtitle:
        'Kopieren Sie jeden Prompt direkt in TypusApp Bilderstellung oder 3D Studio und passen Sie Materialien, Klima und Lichtstimmung an Ihr Projekt an.',
      copyLabel: 'Prompt kopieren',
      copiedLabel: 'Kopiert',
      copyAriaPrefix: 'Prompt kopieren',
      items: [
        {
          id: 'modern-villa',
          category: 'Außenraum · Villa',
          title: 'Moderne Hangvilla im Abendlicht',
          recommendedSettings: 'Nano Banana 3 · 16:9 · 2K oder 4K',
          prompt:
            'Fotorealistische Architekturaufnahme dieser auskragenden Hangvilla im klaren mediterranen Spätnachmittagslicht. Geschliffene helle Travertin-Natursteinfassade, warm geölte Eichenholz-Untersichten, schlanke dunkelbronzene Fensterprofile mit klarer Weißglasverglasung, dezentes warmes Innenlicht, Reflexionen im türkisfarbenen Infinity-Pool, Olivenbäume und Ziergräser, aufgenommen mit 24mm Tilt-Shift-Architekturobjektiv, exakte Gebäudegeometrie und Kameraperspektive strikt beibehalten.',
          image: '/blog/nano-banana-3/viewport-after.webp',
          alt: 'Außenvisualisierung einer modernen mediterranen Hangvilla',
        },
        {
          id: 'luxury-interior',
          category: 'Innenraum · Wohnen',
          title: 'Hochwertiger zweigeschossiger Wohnraum',
          recommendedSettings: 'Nano Banana 3 · 4:3 · 2K oder 4K',
          prompt:
            'Redaktionelle Innenarchitektur-Visualisierung dieses zweigeschossigen Wohnzimmers mit weichem diffusem Tageslicht durch raumhohe Verglasungen. Geschliffener cremefarbener Kalksteinboden, gerillte Wandverkleidung aus Nussbaumholz, monolithischer Travertin-Kamin, niedriges Naturleinen-Sofa, feine Kontaktschatten und physikalisch korrekte globale Beleuchtung, Raumgrenzen, Deckenhöhe und Öffnungen unverändert beibehalten.',
          image: '/blog/nano-banana-3/luxury-interior.webp',
          alt: 'Hochwertige Innenvisualisierung eines zweigeschossigen Wohnbereichs',
        },
        {
          id: 'concrete-facade',
          category: 'Material · Fassade',
          title: 'Zeitgenössische Sichtbeton- & Holzfassade',
          recommendedSettings: 'Nano Banana 3 · 4:3 · 4K',
          prompt:
            'Veredle die Außenfassade dieses Gebäudes mit haptischen Sichtbeton-Platten mit feiner Brettschalungsstruktur und präzisen Ankerlöchern, schlanken geschwärzten Stahlfensterrahmen, warmen vertikalen Lamellen aus rotem Zedernholz und realistischen Himmelsreflexionen auf Dreifachverglasung. Natürliches diffuses Tageslicht betont die feine Mikrotextur, ohne Fassadenöffnungen oder Proportionen zu verändern.',
          image: '/blog/nano-banana-3/high-res-detail.webp',
          alt: 'Zeitgenössisches Fassadendetail aus Sichtbeton und Zedernholz',
        },
        {
          id: 'golden-hour',
          category: 'Licht · Goldene Stunde',
          title: 'Architektur-Rendering zur Goldenen Stunde',
          recommendedSettings: 'Nano Banana 3 · 16:9 · 2K oder 4K',
          prompt:
            'Warme Architekturvisualisierung zur Goldenen Stunde mit tiefstehender Spätnachmittagssonne, die streifend über Sichtbeton- und Holzflächen fällt und lange präzise Diagonalschatten wirft. Sanfter Horizontverlauf von Bernstein zu hellem Blau, warmes 2700K-Innenlicht schimmert dezent durch die Verglasung, ruhige spiegelnde Wasserfläche im Vordergrund, exakte Baumasse und Blickrichtung beibehalten.',
          image: '/blog/nano-banana-3/hero-architecture.webp',
          alt: 'Auskragendes Wohnhaus aus Sichtbeton und Holz am Alpensee zur Goldenen Stunde',
        },
        {
          id: 'night-visualization',
          category: 'Licht · Dämmerung',
          title: 'Nacht- & Blaue-Stunde-Visualisierung',
          recommendedSettings: 'Nano Banana 3 · 16:9 · 2K oder 4K',
          prompt:
            'Architekturvisualisierung zur Blauen Stunde unter einem tiefen kobaltblauen Abendhimmel. Beleuchte die Innenräume ausgewogen mit warmem 2700K-Architekturlicht sichtbar durch klare Verglasungen, ergänze dezente Deckeneinbaustrahler in den Untersichten und zurückhaltende Wegebeleuchtung, realistische Spiegelungen auf feuchtem Natursteinpflaster und Wasser, exakte Gebäudegeometrie und Kamerawinkel bewahren.',
          image: '/blog/nano-banana-3/day-to-night-after.webp',
          alt: 'Nachtvisualisierung eines See-Pavillons zur Blauen Stunde',
        },
        {
          id: 'landscape-enhancement',
          category: 'Freiraum · Landschaft',
          title: 'Landschafts- & Innenhof-Aufwertung',
          recommendedSettings: 'Nano Banana 3 · 4:3 · 2K',
          prompt:
            'Werte die umgebende Freiraumgestaltung dieser minimalistischen Betonarchitektur auf mit mehrschichtigen heimischen Ziergräsern, skulpturalen mehrstämmigen Fächerahornen, hellen wassergebundenen Kieswegen und einem ruhigen dunklen Basalt-Wasserbecken. Natürliches Morgenlicht filtert durch das Laub und wirft realistische Blätterschatten auf den Boden, während die Gebäudestruktur vollständig erhalten bleibt.',
          image: '/blog/nano-banana-3/landscape-enhancement.webp',
          alt: 'Architektonische Freiraumaufwertung rund um einen minimalistischen Betonpavillon',
        },
      ],
    },
    specsSection: {
      eyebrow: 'Verifizierte technische Spezifikationen',
      title: 'Nano Banana 3 Spezifikationen & TypusApp-Integration',
      subtitle:
        'Nachfolgend trennen wir transparent zwischen den offiziell verifizierten Fähigkeiten des Google-Modells und den plattformspezifischen Architektur-Workflows von TypusApp.',
      officialEyebrow: 'Offizielle Modell-API',
      officialTitle: 'Google Nano Banana 3 Fähigkeiten',
      officialSpecs: [
        { label: 'Offizielle Modell-ID', value: 'gemini-nano-banana-3' },
        { label: 'Anbieter & API-Endpunkt', value: 'Google Gemini API (v1beta generateContent)' },
        { label: 'Kernmodi', value: 'Text-zu-Bild-Generierung & Bild-zu-Bild-Bearbeitung' },
        { label: 'Verifizierte Auflösungen', value: '1K, 2K, 4K und 8K native Ausgabestufen' },
        {
          label: 'Unterstützte Seitenverhältnisse',
          value: '1:1, 3:2, 2:3, 4:3, 3:4, 5:4, 4:5, 16:9, 9:16, 21:9',
        },
        {
          label: 'Unterstützte Eingabeformate',
          value: 'PNG, JPEG, WebP (multimodale Inline-Bildeingaben)',
        },
        {
          label: 'Referenzbild-Unterstützung',
          value: 'Mehrere Referenzbilder in einer multimodalen Anfrage',
        },
        {
          label: 'Lokalisierte Maskenbearbeitung',
          value: 'Native binäre PNG-Maskenbearbeitung (BASE_IMAGE + MASK Metadaten)',
        },
        {
          label: 'Transparenter Hintergrund',
          value: 'Native RGBA-PNG-Ausgabe über background: "transparent"',
        },
      ],
      platformEyebrow: 'Plattform-Workflow',
      platformTitle: 'TypusApp-spezifische Funktionen',
      platformSpecs: [
        {
          label: '3D-BIM- & CAD-Integration',
          value: 'Live-Speckle-3D-Viewport-Erfassung + optionale Google-3D-Umgebungskarte',
        },
        {
          label: 'Architektur-Presets',
          value: '10 editierbare Presets für Licht, Außenraum, Innenraum & Materialien',
        },
        {
          label: 'Interaktive Maskierung & Ebenen',
          value: 'Integrierte Masken-Leinwand im 3D View sowie non-destruktives Layer Studio mit SAM-3-Auswahl',
        },
        {
          label: 'Vorher-Nachher-Prüfung',
          value: 'Interaktiver Vergleichsregler zwischen 3D-Ansicht und Rendering, Split-View & Download',
        },
        {
          label: 'Konten & Abrechnung',
          value: 'Einheitliche persönliche & geteilte Workspace-Credits inkl. automatischer Erstattung bei Fehlern',
        },
        {
          label: 'Projektmanagement',
          value: 'Persistenter Generierungsverlauf, gespeicherte 3D-Ansichten & S3-Asset-Speicherung',
        },
      ],
      noteBeforeCode:
        'Hinweis: Frei wählbare Pixel-Breite/-Höhe-Parameter werden vom Standard-Gemini-REST-Endpunkt',
      noteAfterCode:
        'nicht unterstützt; TypusApp stellt alle verifizierten Seitenverhältnisse und 1K–8K-Auflösungsstufen direkt bereit.',
    },
    whySection: {
      eyebrow: 'Integriertes Studio-Ökosystem',
      title: 'Warum Nano Banana 3 direkt in TypusApp nutzen?',
      subtitle:
        'Ein isoliertes Bildmodell zwingt Architektinnen und Architekten dazu, ständig Screenshots zu exportieren, Dateien neu hochzuladen und Projektversionen manuell zu sortieren. TypusApp verbindet Nano Banana 3 nahtlos mit Ihrer 3D-Entwurfsumgebung.',
      linkCreate: 'Bilderstellung entdecken',
      link3DView: '3D View entdecken',
      benefits: [
        {
          iconKey: 'box',
          title: 'Direkte Speckle-3D-Ansichten',
          text: 'Erfassen Sie Live-Kameraperspektiven Ihrer BIM-/CAD-Modelle – optional kombiniert mit realen 3D-Umgebungsdaten – ohne den Viewer zu verlassen.',
        },
        {
          iconKey: 'compass',
          title: 'Architektur-fokussiertes Prompting',
          text: 'Integrierte Geometrie-Erhaltungsregeln und 10 editierbare Architektur-Presets halten Bildausschnitt, Geschosszahl und Fassadenöffnungen konsistent.',
        },
        {
          iconKey: 'sliders',
          title: 'Materialreferenzen & Maskierung',
          text: 'Hängen Sie mehrere Texturmuster an oder maskieren Sie einzelne Bereiche direkt auf Ihrem Rendering für schnelle Entwurfsrevisionen.',
        },
        {
          iconKey: 'history',
          title: 'Verlauf, Workspaces & Credits',
          text: 'Jede Visualisierung wird im Projektverlauf gespeichert – mit persönlichen oder geteilten Team-Credits und automatischer Rückerstattung bei API-Fehlern.',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Häufig gestellte Fragen',
      title: 'FAQ zu Nano Banana 3 & TypusApp',
      items: [
        {
          question: 'Was ist Nano Banana 3?',
          answer:
            'Nano Banana 3 (offizielle Modell-ID: gemini-nano-banana-3) ist Googles multimodales KI-Modell zur Bildgenerierung und -bearbeitung. Es unterstützt Text-zu-Bild, Bild-zu-Bild-Bearbeitung, mehrere visuelle Referenzen, native lokalisierte Bearbeitung mit binären Masken, transparente RGBA-PNGs sowie hochauflösende Ausgaben bis 8K.',
        },
        {
          question: 'Kann Nano Banana 3 Architektur-Renderings erstellen?',
          answer:
            'Ja. Nano Banana 3 erzeugt fotorealistische Außen- und Innenraumvisualisierungen aus Textbeschreibungen, Skizzen, Bestandsfotos oder direkt erfassten 3D-Modellansichten – mit realistischem Tageslicht, globaler Beleuchtung, Spiegelungen und feinen Oberflächentexturen.',
        },
        {
          question: 'Lassen sich bestehende Architektur-Bilder bearbeiten?',
          answer:
            'Ja. Sie können ein vorhandenes Rendering oder Gebäudefoto in TypusApp Bilderstellung, Bearbeiten oder im Layer Studio hochladen, gewünschte Änderungen an Licht, Atmosphäre oder Materialien beschreiben und über mehrere Schritte hinweg mit gespeichertem Versionsverlauf iterieren.',
        },
        {
          question: 'Kann Nano Banana 3 Fassadenmaterialien austauschen?',
          answer:
            'Ja. Indem Sie Materialreferenzen (wie Klinker, Sichtbeton, Travertin, gerillte Terrakotta oder Holzschalung) anhängen oder die Fassade gezielt maskieren, tauscht Nano Banana 3 Oberflächen unter Wahrung von Gebäudeproportionen und Fensteröffnungen aus.',
        },
        {
          question: 'Funktioniert das Modell mit Referenzbildern?',
          answer:
            'Ja. Sowohl in der Bilderstellung als auch im Typus 3D Studio und Layer Studio können Sie mehrere Material-, Möbel-, Landschafts- und Moodboard-Referenzen zusammen mit Ihrer Hauptansicht in einer strukturierten Anfrage übergeben.',
        },
        {
          question: 'Kann ich Nano Banana 3 mit Speckle-3D-Modellen verwenden?',
          answer:
            'Ja. Im Typus 3D Studio öffnen Sie beliebige Speckle-Architekturmodelle, stellen Ihren Kamerawinkel ein, wählen Nano Banana 3, erfassen die Live-3D-Ansicht automatisch, nutzen Architektur-Presets oder Materialreferenzen und vergleichen Vorher und Nachher direkt nebeneinander. Ihre Speckle-3D-/BIM-Geometrie bleibt unverändert.',
        },
        {
          question: 'Unterstützt Nano Banana 3 lokalisierte Bildbearbeitung?',
          answer:
            'Ja. Nano Banana 3 unterstützt nativ binäre PNG-Masken (BASE_IMAGE + MASK). In TypusApp nutzen Sie dafür Bereich bearbeiten im 3D View oder das non-destruktive Layer Studio im Edit-Bereich, um exakt markierte Regionen zu ändern und unmarkierte Bereiche zu bewahren.',
        },
        {
          question: 'Welche Bildauflösungen werden unterstützt?',
          answer:
            'Nano Banana 3 unterstützt nativ 1K, 2K, 4K und 8K über die Gemini API – in Seitenverhältnissen wie 1:1, 3:2, 2:3, 4:3, 3:4, 5:4, 4:5, 16:9, 9:16 und 21:9. In TypusApp stehen 1K, 2K und 4K in den Standard-Tarifen zur Verfügung, 8K für PRO+ Workspaces.',
        },
        {
          question: 'Wie verwende ich Nano Banana 3 in TypusApp?',
          answer:
            'Öffnen Sie TypusApp Bilderstellung, Bearbeiten (inkl. Layer Studio) oder das Speckle 3D Studio, wählen Sie „Nano Banana 3“ in der Modellauswahl, geben Sie Ihren Prompt ein (oder nutzen Sie eines der 10 Architektur-Presets), hängen Sie optional Referenzen an, wählen Sie Auflösung sowie Seitenverhältnis und starten Sie die Generierung.',
        },
      ],
    },
    finalCta: {
      badge: 'Live in Bilderstellung, Layer Studio & Speckle 3D Studio',
      title: 'Erwecken Sie Ihre Architekturideen zum Leben',
      subtitle:
        'Verwandeln Sie Ihre 3D-Modelle und kreativen Referenzen mit TypusApp und Nano Banana 3 in eindrucksvolle visuelle Erlebnisse.',
      primaryCta: 'Jetzt mit Typus starten',
      secondaryCta: 'Speckle 3D Studio öffnen',
    },
  },
}
