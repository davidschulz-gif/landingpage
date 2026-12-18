'use client'

import React, { useState } from 'react'
import { useLocale } from 'next-intl'
import Link from 'next/link'
import { NavbarDemo } from '@/components/adaptive-navbar-2'
import { FooterSection } from '@/components/footer-section'
import { appUrl } from '@/lib/constants'
import {
  Layers,
  Sparkles,
  Globe,
  ArrowLeft,
  ArrowRight,
  Clock,
  Cpu,
  Zap,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'

interface Render3DModelGuideProps {
  defaultLang?: 'en' | 'de'
}

export function Render3DModelGuide({ defaultLang }: Render3DModelGuideProps) {
  const locale = useLocale()
  const activeLang: 'en' | 'de' = defaultLang || (locale === 'de' ? 'de' : 'en')
  const isDe = activeLang === 'de'
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaq((prev) => (prev === index ? null : index))
  }

  const faqs = [
    {
      qEn: 'How does the Speckle Connector integrate with my existing CAD software?',
      qDe: 'Wie verbindet sich der Speckle Connector mit meiner bestehenden CAD-Software?',
      aEn: 'Speckle integrates natively via official plugins for Revit, Rhino/Grasshopper, Archicad, SketchUp, Blender, and AutoCAD. When you make changes in your desktop BIM software, simply send the model to your Speckle workspace. Typus connects via live webhooks to stream geometry updates directly into the browser viewport without manual file exports.',
      aDe: 'Speckle lässt sich über offizielle Plugins direkt in Revit, Rhino/Grasshopper, Archicad, SketchUp, Blender und AutoCAD einbinden. Änderungen im CAD-Modell sendest du mit einem Klick an deinen Speckle Workspace. Typus empfängt die Geometrie in Echtzeit per Webhook – ohne manuelles Dateiexportieren.',
    },
    {
      qEn: 'Do I need to apply materials or textures in SketchUp or Revit beforehand?',
      qDe: 'Muss ich vorab Texturen oder Materialien in SketchUp oder Revit vergeben?',
      aEn: 'No! Even untextured white clay models or raw massing studies work flawlessly. Typus analyzes the BIM hierarchy, structure layers, and surface volumes. You can assign photorealistic architectural materials using Regional Prompts and the built-in Texture Library directly inside Typus.',
      aDe: 'Nein! Selbst untexturierte weiße Baumassen oder rohe Modelle funktionieren hervorragend. Typus analysiert die BIM-Hierarchie, Geschossebenen und Bauteilvolumen. Fotorealistische Materialien weist du über regionale Prompts und die integrierte Texturbibliothek direkt in Typus zu.',
    },
    {
      qEn: "What file formats are supported if I don't use the Speckle desktop plugin?",
      qDe: 'Welche Dateiformate werden unterstützt, wenn ich kein Speckle-Plugin nutze?',
      aEn: "You can directly upload standard 3D formats including IFC (IFC 2x3, IFC 4), GLB, and OBJ directly from the 'Upload Model' button in your project dashboard.",
      aDe: "Du kannst gängige 3D-Formate wie IFC (IFC 2x3, IFC 4), GLB und OBJ direkt über den 'Upload Model' Button in deiner Projektübersicht hochladen.",
    },
    {
      qEn: 'How does Google Photorealistic 3D Tiles geolocation work?',
      qDe: 'Wie funktioniert die Google Photorealistic 3D Tiles Geolocation?',
      aEn: "Typus streams Google 3D Photorealistic Tiles into the WebGL viewer. Search any global address or city. The 'Auto Snap' algorithm detects topographical ground elevation, while Scale, Rotation, and 1-Meter Nudge pads let you calibrate alignment with pinpoint accuracy.",
      aDe: "Typus streamt fotorealistische Google 3D-Kacheln direkt in den Viewport. Suche einfach nach einer Adresse oder Stadt weltweit. 'Auto Snap' erkennt Geländehöhen automatisch; mit Skalierung, Drehung und 1-Meter-Feinjustierung passt du das Gebäude exakt in die Parzelle ein.",
    },
    {
      qEn: 'Which AI model should I choose for architectural presentations?',
      qDe: 'Welches KI-Modell eignet sich am besten für Architektur-Präsentationen?',
      aEn: 'For lightning-fast design explorations (10–15s), use Nano Banana 2. For final competitions and client brochures requiring micro-surface joinery, intricate reflections, and maximum texture fidelity, choose GPT Image 2 or FLUX 2 Pro.',
      aDe: 'Für blitzschnelle Entwurfsvarianten (10–15 Sek.) empfiehlt sich Nano Banana 2. Für finale Wettbewerbsabgaben und Bauherrenpräsentationen mit maximaler Materialtiefe, exakten Fugen und realistischen Reflexionen bieten sich GPT Image 2 und FLUX 2 Pro an.',
    },
  ]

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-neutral-900 flex flex-col font-sans">
      <NavbarDemo />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-16 sm:pb-24 space-y-12">
        {/* Top Sub-bar: Back + Language Switcher + App CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
          <div className="flex items-center gap-3">
            <Link
              href={`/${locale}/3d-view`}
              className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-neutral-900 transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 mr-1.5 group-hover:-translate-x-1 transition-transform" />
              <span>{isDe ? 'Zurück zu 3D-View' : 'Back to 3D View'}</span>
            </Link>
            <span className="hidden sm:inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 uppercase tracking-wider">
              {isDe ? 'Architektur-Leitfaden' : 'Architectural Guide'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Separate EN / DE route switcher */}
            <div className="flex items-center rounded-lg p-0.5 bg-neutral-100 border border-neutral-200 text-xs font-semibold">
              <Link
                href="/en/guides/render-3d-model-ai"
                className={`px-2.5 py-1 rounded-md transition-all ${
                  !isDe
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                EN
              </Link>
              <Link
                href="/de/guides/3d-modell-mit-ki-rendern"
                className={`px-2.5 py-1 rounded-md transition-all ${
                  isDe
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                DE
              </Link>
            </div>

            <a
              href={`${appUrl}/speckle`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-xs"
            >
              <span>{isDe ? '3D View Öffnen' : 'Open 3D View'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Article Header */}
        <section className="space-y-4 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs font-medium text-neutral-500">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              <span>{isDe ? '7 Min. Lesezeit' : '7 min read'}</span>
            </span>
            <span>•</span>
            <span>
              {isDe ? 'Offizieller Speckle 3D Leitfaden' : 'Official Speckle 3D Guide'}
            </span>
            <span>•</span>
            <span>{isDe ? 'Stand November 2026' : 'Updated November 2026'}</span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-neutral-950 leading-[1.16]"
            style={{ fontFamily: 'Arial, sans-serif' }}
          >
            {isDe
              ? '3D-Modelle mit KI rendern: Der vollständige Typus & Speckle Leitfaden'
              : 'How to Render 3D Models with AI: The Complete Typus & Speckle Guide'}
          </h1>

          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-3xl">
            {isDe
              ? 'Verbinde deine BIM/CAD-Modelle (SketchUp, Revit, Rhino, Archicad, IFC) über Speckle mit Typus. Bette sie in fotorealistische Google 3D-Kacheln ein, steuere Bauteile mit semantischen Regionalen Prompts und erstelle Renderings in Sekundenschnelle.'
              : 'Connect your BIM/CAD models (SketchUp, Revit, Rhino, Archicad, IFC) to Typus via Speckle. Embed models instantly into real-world Google Photorealistic 3D Tiles, assign materials with semantic Regional Prompts, and generate presentation renders in seconds.'}
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-left">
            <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-neutral-900">10–15s</div>
                <div className="text-[10px] text-neutral-500 truncate">
                  {isDe ? 'KI-Renderzeit' : 'AI Render Speed'}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Globe className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-neutral-900">Google 3D Tiles</div>
                <div className="text-[10px] text-neutral-500 truncate">
                  {isDe ? 'Reale Umgebung' : 'Real Topography'}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-neutral-900">5 Groupings</div>
                <div className="text-[10px] text-neutral-500 truncate">
                  {isDe ? 'Semantische Masken' : 'Semantic AI Masks'}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Cpu className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-neutral-900">Live Webhook</div>
                <div className="text-[10px] text-neutral-500 truncate">
                  {isDe ? 'Echtzeit-Synchronisation' : 'CAD Auto-Sync'}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hero Workstation Overview Screenshot */}
        <section className="space-y-3">
          <div className="relative group rounded-2xl overflow-hidden border border-neutral-200 shadow-lg bg-neutral-100">
            <img
              src="/images/3d-view/speckle_03_workstation_louvre.png"
              alt="Typus Speckle 3D Workstation with Model Tree, Standard Views, Google 3D Tiles, and Renders Gallery"
              className="w-full h-auto object-cover transform transition-transform duration-500 group-hover:scale-[1.01]"
            />
          </div>
          <p className="text-xs text-center text-neutral-500 italic">
            {isDe
              ? 'Abbildung 1: Die Typus 3D Workstation Oberfläche mit BIM-Modellbaum, fotorealistischer Google 3D-Umgebung am Louvre Paris, Standard-Kameraansichten und Live-Rendergalerie.'
              : 'Figure 1: The Typus 3D Workstation interface showcasing the BIM Model Tree, Google 3D Tiles contextual environment at the Louvre Paris, Standard Views, and live Renders gallery.'}
          </p>
        </section>

        {/* Introduction Narrative */}
        <section className="text-sm sm:text-base text-neutral-700 leading-relaxed space-y-4">
          <p>
            {isDe
              ? 'Klassische Architekturvisualisierung leidet unter zeitraubenden Engpässen: Umgebungsbauten und Gelände müssen mühsam nachmodelliert werden, UV-Koordinaten entpackt und komplexe Shader-Knoten kalibriert werden. Ändert sich der Entwurf im CAD-System, muss die Render-Szene oft von Grund auf neu aufgebaut werden.'
              : 'Traditional architectural rendering is plagued by tedious bottlenecks: manually modeling surrounding topography, unwrapping UV texture coordinates, tweaking complex PBR shader networks, and waiting hours for local GPUs to churn through rays. Even worse, when design changes happen in your CAD model, the entire setup has to be reconstructed from scratch.'}
          </p>
          <p>
            {isDe ? (
              <>
                Die <strong>Typus 3D View (Speckle 3D Workstation)</strong> löst diesen
                Flaschenhals komplett auf. Durch die Kombination eines aktiven{' '}
                <strong>Speckle BIM-Connectors</strong> mit gestreamten{' '}
                <strong>Google 3D-Kacheln</strong> und einer{' '}
                <strong>Regionalen KI-Prompt-Engine</strong> visualisieren Architekten rohe
                Baumassen direkt im Browser in 10 bis 15 Sekunden.
              </>
            ) : (
              <>
                <strong>Typus 3D View (Speckle 3D Workstation)</strong> eliminates this friction
                completely. By combining an active <strong>Speckle BIM Connector</strong> with
                streaming <strong>Google Photorealistic 3D Tiles</strong> and a proprietary{' '}
                <strong>Regional AI Prompting Engine</strong>, architects can bring raw massings
                directly to presentation quality in 10 to 15 seconds.
              </>
            )}
          </p>
        </section>

        {/* Detailed Step-by-Step Workflow */}
        <section className="space-y-12">
          <div className="border-b border-neutral-200 pb-3">
            <h2 className="text-xl sm:text-2xl font-normal tracking-tight text-neutral-950 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <span>
                {isDe
                  ? 'Vollständiger Schritt-für-Schritt Ablauf'
                  : 'Complete Step-by-Step Workflow'}
              </span>
            </h2>
          </div>

          {/* STEP 1 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                1
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-950">
                {isDe
                  ? 'CAD-Arbeitsbereich über Speckle Connector verbinden'
                  : 'Connect Your CAD Workspace via Speckle Connector'}
              </h3>
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed pl-11">
              {isDe
                ? 'Klicke in der oberen Menüleiste auf 3D View. Typus bietet eine zentrale Speckle-Schnittstelle, die sich nahtlos mit deinem persönlichen oder Unternehmens-Workspace verbindet. Über offizielle Plugins für Revit, Rhino, Archicad, SketchUp und AutoCAD empfängt Typus Änderungen per Webhook in Echtzeit.'
                : 'Navigate to 3D View in the top navigation bar. Typus provides a dedicated Speckle Connection hub that links with your personal or firm Speckle workspace. It integrates directly with plugins for Autodesk Revit, Rhino & Grasshopper, Graphisoft Archicad, SketchUp, Blender, and AutoCAD. The active CAD Webhook endpoint ensures that any geometry pushed from your desktop software triggers an immediate update in Typus.'}
            </p>

            <div className="pl-0 sm:pl-11 pt-2">
              <div className="rounded-xl overflow-hidden border border-neutral-200 shadow-sm bg-white">
                <img
                  src="/images/3d-view/speckle_01_connector.png"
                  alt="Speckle Connector integration page in Typus showing CAD connectors and active webhook"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p className="text-[11px] text-center text-neutral-500 italic pt-2">
                {isDe
                  ? 'Abbildung 2: Die Speckle Connector Schnittstelle mit aktivem Workspace, CAD-Plugins und Webhook-Status.'
                  : 'Figure 2: The Speckle Connection hub showing active workspace, third-party CAD connectors, and webhook configuration.'}
              </p>
            </div>
          </div>

          {/* STEP 2 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                2
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-950">
                {isDe
                  ? 'BIM-Modelle wählen oder hochladen (Speckle Streams, IFC, GLB)'
                  : 'Select or Upload BIM Models (Speckle Streams, IFC, GLB)'}
              </h3>
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed pl-11">
              {isDe
                ? 'In der Projektübersicht deines Workspaces findest du alle synchronisierten Projekte und Modell-Versionen. Über den Button "Upload Model" kannst du auch direkt IFC-, GLB- oder OBJ-Dateien hochladen, oder mit einem Klick auf "View 3D" die Workstation starten.'
                : 'From your Global Workspace dashboard, browse synchronized projects and model branches. You can upload new files directly using the "Upload Model" button (supporting IFC 2x3, IFC 4, GLB, and OBJ) or click "View 3D" next to any existing model version to launch the interactive workstation immediately.'}
            </p>

            <div className="pl-0 sm:pl-11 pt-2">
              <div className="rounded-xl overflow-hidden border border-neutral-200 shadow-sm bg-white">
                <img
                  src="/images/3d-view/speckle_02_projects_models.png"
                  alt="Typus Global Workspace showing Project Models and View 3D launch options"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p className="text-[11px] text-center text-neutral-500 italic pt-2">
                {isDe
                  ? 'Abbildung 3: Projektübersicht mit synchronisierten Modellen und direktem Start der 3D-Ansicht.'
                  : 'Figure 3: Global Workspace project dashboard listing models (such as IFC duplex architecture) and the direct View 3D launcher.'}
              </p>
            </div>
          </div>

          {/* STEP 3 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                3
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-950">
                {isDe
                  ? 'In realer Umgebung verankern (Google 3D Tiles) & Blickwinkel speichern'
                  : 'Ground in Real-World Context (Google 3D Tiles) & Save Camera Angles'}
              </h3>
            </div>
            <div className="pl-11 space-y-3 text-sm text-neutral-600 leading-relaxed">
              <p>
                {isDe
                  ? 'Kein stundenlanges Nachbauen von Nachbarschaften mehr. Aktiviere im linken Menü die 3D-Umgebung und tippe die Adresse deines Bauplatzes ein (z.B. Paris Hôtel de Ville):'
                  : 'Eliminate hours spent manually assembling 3D site context. In the left panel, enable the 3D Environment and search for any real-world site location worldwide (e.g., Paris Hôtel de Ville):'}
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-neutral-800 font-medium pl-1">
                <li>
                  <strong>Auto Snap:</strong>{' '}
                  {isDe
                    ? 'Erkennt die Geländehöhe und verankert das Fundament bündig im Terrain.'
                    : 'Detects topography elevation and locks your model foundation directly onto the ground.'}
                </li>
                <li>
                  <strong>Map Scale &amp; Rotation:</strong>{' '}
                  {isDe
                    ? 'Drehe und skaliere die Umgebung gradgenau passend zu den Flurstücksgrenzen.'
                    : 'Rotate the site (e.g. 18° rotation) to match municipal plot lines and true north.'}
                </li>
                <li>
                  <strong>Map Position Nudge (1M):</strong>{' '}
                  {isDe
                    ? 'Feinjustierung über das Steuerkreuz um einzelne Meter in alle Himmelsrichtungen.'
                    : 'Use the directional nudge pad for fine-grain meter-by-meter calibration.'}
                </li>
                <li>
                  <strong>Save 3D View:</strong>{' '}
                  {isDe
                    ? 'Klicke auf "save 3D view", um exakte Kamerakoordinaten abzuspeichern und später konsistente Varianten zu generieren.'
                    : 'Click "save 3D view" to bookmark precise camera coordinates into your project library, ensuring identical angles across revisions.'}
                </li>
              </ul>
            </div>

            <div className="pl-0 sm:pl-11 pt-2">
              <div className="rounded-xl overflow-hidden border border-neutral-200 shadow-sm bg-white">
                <img
                  src="/images/3d-view/speckle_03_workstation_louvre.png"
                  alt="Typus 3D Viewport with Google 3D Tiles in Paris, Auto Snap, and Saved 3D Views"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p className="text-[11px] text-center text-neutral-500 italic pt-2">
                {isDe
                  ? 'Abbildung 4: Georeferenzierte Google 3D-Kacheln am Louvre in Paris mit Lage-Steuerung und gespeicherten Ansichten.'
                  : 'Figure 4: Real-world Google 3D Tiles context at the Louvre in Paris, with precision geolocation controls and saved 3D views.'}
              </p>
            </div>
          </div>

          {/* STEP 4 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                4
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-950">
                {isDe
                  ? 'Bauteile segmentieren mit Regionalen Prompts & Gruppierungsstrategien'
                  : 'Extract Components with Regional Prompts & Semantic Groupings'}
              </h3>
            </div>
            <div className="pl-11 space-y-3 text-sm text-neutral-600 leading-relaxed">
              <p>
                {isDe
                  ? 'Statt ungenauer globaler Textprompts bietet Typus präzise Bauteilkontrolle. Klicke unter Regional Prompts auf den Extract-Button, um semantische Farbmasken direkt auf das 3D-Modell zu projizieren.'
                  : 'Instead of relying on vague text descriptions for the entire image, Typus gives you surgical, component-level control. Click the Extract button under Regional Prompts to generate semantic color overlays directly onto your 3D building.'}
              </p>
              <p>
                {isDe
                  ? 'Typus bietet 5 Gruppierungsstrategien für jede Phase des Entwurfs:'
                  : 'Typus includes 5 intelligent Grouping Strategies to match any stage of architectural development:'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200">
                  <span className="font-semibold text-neutral-950">1. Structure (Depth 0):</span>
                  <p className="text-neutral-600 mt-0.5">
                    Macro floor-by-floor zoning (Level 2, Level 1, Foundation T/FDN).
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200">
                  <span className="font-semibold text-neutral-950">2. Structure (Depth 1):</span>
                  <p className="text-neutral-600 mt-0.5">
                    Sub-divided architectural zones (A103, B103, A102) for granular facades.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200">
                  <span className="font-semibold text-neutral-950">3. Category:</span>
                  <p className="text-neutral-600 mt-0.5">
                    BIM classification elements (Furnishing Elements, Walls, Windows, Slabs).
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200">
                  <span className="font-semibold text-neutral-950">4. Material:</span>
                  <p className="text-neutral-600 mt-0.5">
                    Groups regions based on original model material assignments (Glass, Concrete, etc.).
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 sm:col-span-2">
                  <span className="font-semibold text-neutral-950">5. Object Name:</span>
                  <p className="text-neutral-600 mt-0.5">
                    Mesh-level segmentation supporting up to 190+ independent component prompt regions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* STEP 5 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                5
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-950">
                {isDe
                  ? 'Fotorealistische Materialien aus der integrierten Texturbibliothek zuweisen'
                  : 'Assign Photorealistic Materials from the Built-In Texture Library'}
              </h3>
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed pl-11">
              {isDe
                ? 'Statt lange Beschreibungen manuell einzutippen, klicke bei jedem Bauteil auf "Pick from Library". Typus öffnet einen kuratierten Materialkatalog mit Naturstein, Klinker, Holz, Terrazzo, Sichtbeton, Metall und Fliesen. Ein Klick überträgt realistische Materialeigenschaften direkt in den Prompt.'
                : 'Rather than typing lengthy descriptions by hand, click "Pick from Library" next to any region. Typus opens a curated architectural material catalog featuring real-world Stone, Brick, Wood, Terrazzo, Concrete, Metal, and Tile presets. Choosing a swatch (such as Wood Paver, Danish Medium Travertine, or Rough-Shuttered Concrete) instantly enriches the region prompt with exact tactile physical parameters.'}
            </p>

            <div className="pl-0 sm:pl-11 pt-2">
              <div className="rounded-xl overflow-hidden border border-neutral-200 shadow-sm bg-white">
                <img
                  src="/images/3d-view/speckle_04_texture_library.png"
                  alt="Architectural Texture Library in Typus showing stone, wood, concrete, and terrazzo swatches alongside Regional Prompts"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p className="text-[11px] text-center text-neutral-500 italic pt-2">
                {isDe
                  ? 'Abbildung 5: Die integrierte Architektur-Texturbibliothek mit vorgefertigten Material-Presets und semantischen Bauteil-Regionen.'
                  : 'Figure 5: The Typus Architectural Texture Library with high-resolution material presets and extracted semantic regions.'}
              </p>
            </div>
          </div>

          {/* STEP 6 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                6
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-950">
                {isDe
                  ? 'KI-Render-Modell wählen & präsentationsfertige Visualisierungen erstellen'
                  : 'Choose AI Render Model & Generate Publication-Ready Visuals'}
              </h3>
            </div>
            <div className="pl-11 space-y-3 text-sm text-neutral-600 leading-relaxed">
              <p>
                {isDe
                  ? 'Typus verfügt über eine Auswahl spezialisierter KI-Modelle für unterschiedliche Architekturphasen:'
                  : 'Typus includes a purpose-built model switch engineered specifically for architectural visualization workflows:'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs pt-1">
                <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-200">
                  <span className="font-semibold text-neutral-950">Nano Banana 2 (Recommended):</span>
                  <p className="text-neutral-600 mt-0.5">
                    Ultra-fast iterations (10–15s) with balanced daylight and crisp geometric alignment.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-200">
                  <span className="font-semibold text-neutral-950">GPT Image 2:</span>
                  <p className="text-neutral-600 mt-0.5">
                    Next-gen spatial understanding, advanced text/signage rendering, and intricate materiality.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-200">
                  <span className="font-semibold text-neutral-950">FLUX 2 Pro:</span>
                  <p className="text-neutral-600 mt-0.5">
                    Professional-grade photorealism with razor-sharp edges and high structural fidelity.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-200">
                  <span className="font-semibold text-neutral-950">Seedream 5 Lite &amp; Imagen 4:</span>
                  <p className="text-neutral-600 mt-0.5">
                    Exploratory atmospheres, soft diffuse lighting, and high dynamic range reflections.
                  </p>
                </div>
              </div>
              <p>
                {isDe
                  ? 'Wähle Seitenverhältnis und Beleuchtung (z.B. Even Daylight), stelle sicher, dass Match Input aktiv ist, und klicke auf "Generieren". Deine Renderings erscheinen sofort in der seitlichen Galerie.'
                  : 'Select your aspect ratio (3:2, 16:9, 4:3), set lighting to Even Daylight or Golden Hour, verify that Match Input is active, and click Generieren. Your generated visualisations populate the live Generated Renders drawer in real time.'}
              </p>
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="space-y-4">
          <div className="border-b border-neutral-200 pb-3">
            <h2 className="text-xl sm:text-2xl font-normal tracking-tight text-neutral-950">
              {isDe
                ? 'Klassische Render-Engines vs. Typus Speckle AI'
                : 'Traditional Render Engines vs. Typus Speckle AI'}
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3.5 sm:p-4">{isDe ? 'Arbeitsphase' : 'Workflow Stage'}</th>
                  <th className="p-3.5 sm:p-4">
                    {isDe ? 'Klassisch (V-Ray, Lumion)' : 'Traditional (V-Ray, Lumion, Twinmotion)'}
                  </th>
                  <th className="p-3.5 sm:p-4 text-blue-600 font-semibold">Typus 3D View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-neutral-800">
                <tr>
                  <td className="p-3.5 sm:p-4 font-medium">
                    {isDe ? 'BIM / CAD Synchronisation' : 'BIM / CAD Sync'}
                  </td>
                  <td className="p-3.5 sm:p-4 text-neutral-500">
                    {isDe
                      ? 'Manueller Export bei jeder Änderung'
                      : 'Manual FBX/OBJ exports per revision'}
                  </td>
                  <td className="p-3.5 sm:p-4 font-semibold text-emerald-600">
                    {isDe ? 'Live Speckle Webhook Connector' : 'Live Speckle Webhook connector'}
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 sm:p-4 font-medium">
                    {isDe ? 'Umgebungsbebauung' : 'Surrounding Context'}
                  </td>
                  <td className="p-3.5 sm:p-4 text-neutral-500">
                    {isDe
                      ? 'Stundenlanges Modellieren von Nachbarbauten'
                      : 'Hours modeling 3D context by hand'}
                  </td>
                  <td className="p-3.5 sm:p-4 font-semibold text-emerald-600">
                    {isDe
                      ? '1-Klick Google 3D Tiles weltweit'
                      : '1-Click Google 3D Tiles worldwide'}
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 sm:p-4 font-medium">
                    {isDe ? 'Materialzuweisung' : 'Material Assignment'}
                  </td>
                  <td className="p-3.5 sm:p-4 text-neutral-500">
                    {isDe
                      ? 'Mühsame UV-Maps & Shader-Netzwerke'
                      : 'Complex UV unwrapping & PBR nodes'}
                  </td>
                  <td className="p-3.5 sm:p-4 font-semibold text-emerald-600">
                    {isDe
                      ? '5 Regionale Strategien + Texturbibliothek'
                      : '5 Regional Strategies + Texture Library'}
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 sm:p-4 font-medium">{isDe ? 'Renderzeit' : 'Render Speed'}</td>
                  <td className="p-3.5 sm:p-4 text-neutral-500">
                    20 – 60 {isDe ? 'Minuten pro Bild' : 'mins per camera view'}
                  </td>
                  <td className="p-3.5 sm:p-4 font-semibold text-emerald-600">
                    10 – 15 {isDe ? 'Sekunden pro Bild' : 'seconds per view'}
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 sm:p-4 font-medium">{isDe ? 'Hardware' : 'Hardware Required'}</td>
                  <td className="p-3.5 sm:p-4 text-neutral-500">
                    €3,000+ {isDe ? 'GPU-Workstation' : 'GPU workstation'}
                  </td>
                  <td className="p-3.5 sm:p-4 font-semibold text-emerald-600">
                    {isDe ? '100% Cloud (Läuft auf jedem Laptop)' : '100% Cloud (Works on any browser)'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="space-y-4">
          <div className="border-b border-neutral-200 pb-3">
            <h2 className="text-xl sm:text-2xl font-normal tracking-tight text-neutral-950">
              {isDe ? 'Häufig gestellte Fragen' : 'Frequently Asked Questions'}
            </h2>
          </div>

          <div className="space-y-2.5">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-neutral-200 bg-white overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-neutral-900 hover:bg-neutral-50 transition-colors cursor-pointer"
                  >
                    <span>{isDe ? faq.qDe : faq.qEn}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 shrink-0 text-neutral-700" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0 text-neutral-500" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-sm text-neutral-600 leading-relaxed border-t border-neutral-100 pt-3">
                      {isDe ? faq.aDe : faq.aEn}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {/* Bottom CTA Card */}
        <section className="rounded-3xl p-6 sm:p-10 bg-neutral-50 border border-neutral-200 text-center space-y-4">
          <h2 className="text-xl sm:text-3xl font-normal tracking-tight text-neutral-950">
            {isDe
              ? 'Bereit, deinen 3D-Architektur-Workflow zu revolutionieren?'
              : 'Ready to supercharge your 3D architectural workflow?'}
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 max-w-xl mx-auto">
            {isDe
              ? 'Verbinde deinen Speckle-Account oder lade direkt ein IFC/GLB-Modell hoch. Erlebe reale Google 3D-Kacheln und erstelle überzeugende Visualisierungen in 15 Sekunden.'
              : 'Connect your Speckle account or upload an IFC/GLB model directly. Experience real-world Google 3D Tiles and render stunning client presentations in 15 seconds.'}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`${appUrl}/speckle`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-all"
            >
              <span>{isDe ? '3D View Workstation Starten' : 'Launch 3D View Workstation'}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={`${appUrl}/create`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-neutral-100 text-neutral-900 font-semibold text-sm border border-neutral-300 transition-all"
            >
              <span>{isDe ? '2D Create Modus Entdecken' : 'Explore 2D Create Mode'}</span>
            </a>
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}
