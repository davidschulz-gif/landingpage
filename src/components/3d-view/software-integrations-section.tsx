'use client'

import React, { useState } from 'react'
import {
  Boxes,
  Layers,
  ArrowUpRight,
  Check,
  Download,
  ExternalLink,
  ChevronRight,
  Info,
  Sparkles,
  Zap,
  Globe,
  FileCode,
  Box
} from 'lucide-react'
import { renderLogo } from '@/components/three-d-integrations'
import { IntegrationsMarquee } from '@/components/integrations-marquee'

interface SoftwareIntegrationsSectionProps {
  locale?: string
}

type CategoryFilter = 'all' | 'bim' | 'cad-3d' | 'formats' | 'cloud'

interface IntegrationItem {
  id: string
  name: string
  category: 'bim' | 'cad-3d' | 'formats' | 'cloud'
  badge: string
  typeEn: string
  typeDe: string
  version: string
  descEn: string
  descDe: string
  syncMethodEn: string
  syncMethodDe: string
  featuresEn: string[]
  featuresDe: string[]
  logoKey: string
}

const INTEGRATIONS: IntegrationItem[] = [
  {
    id: 'revit',
    name: 'Autodesk Revit',
    category: 'bim',
    badge: 'Official Add-in',
    typeEn: 'BIM Software',
    typeDe: 'BIM-Software',
    version: '2021 – 2025',
    descEn: 'Direct live synchronization from Autodesk Revit. Preserves complex family parameters, sheet views, composite wall assemblies, and floor levels directly in the browser 3D viewport.',
    descDe: 'Direkte Live-Synchronisation aus Autodesk Revit. Überträgt komplexe Familienparameter, Planansichten, mehrschichtige Wandaufbauten und Geschossebenen nahtlos in den 3D-Viewport.',
    syncMethodEn: '1-Click Speckle Add-in Sync',
    syncMethodDe: '1-Klick Speckle Add-in Sync',
    featuresEn: [
      'Preserves complete BIM element hierarchy & family metadata',
      'Instant cloud streaming without manual IFC/DWG export',
      'Synchronizes 3D camera angles and sheet perspectives',
      'Supports selective element filtering by category and workset'
    ],
    featuresDe: [
      'Vollständige BIM-Elementhierarchie & Familienmetadaten bleiben erhalten',
      'Sofortiges Cloud-Streaming ohne manuellen IFC/DWG-Export',
      'Synchronisiert 3D-Kameraperspektiven und Planausschnitte',
      'Selektiver Elementexport nach Kategorien und Bearbeitungsbereichen'
    ],
    logoKey: 'revit'
  },
  {
    id: 'archicad',
    name: 'Graphisoft Archicad',
    category: 'bim',
    badge: 'Native Add-on',
    typeEn: 'BIM Software',
    typeDe: 'BIM-Software',
    version: 'v24 – v28',
    descEn: 'Connect your Archicad projects with TYPUS. Stream stories, zone classifications, building materials, and composite structural profiles with zero data loss.',
    descDe: 'Verbinden Sie Ihre Archicad-Projekte mit TYPUS. Streamen Sie Geschosse, Zonenklassifizierungen, Baustoffe und mehrschichtige Bauteile ohne Datenverlust.',
    syncMethodEn: 'Live Connector Add-on',
    syncMethodDe: 'Live Connector Add-on',
    featuresEn: [
      'Automatic transfer of Archicad composite walls and slabs',
      'Preserves IFC properties and classification systems',
      'Live geometry updates stream directly to cloud WebGL',
      'Multi-story building models synchronized in seconds'
    ],
    featuresDe: [
      'Automatische Übertragung mehrschichtiger Wände und Decken',
      'Erhalt aller IFC-Eigenschaften und Klassifizierungssysteme',
      'Live-Geometrieupdates direkt in den WebGL-Viewport',
      'Mehrgeschossige Gebäudemodelle in Sekunden synchronisiert'
    ],
    logoKey: 'archicad'
  },
  {
    id: 'sketchup',
    name: 'Trimble SketchUp',
    category: 'cad-3d',
    badge: 'Live Extension',
    typeEn: '3D Modeling',
    typeDe: '3D-Modellierung',
    version: '2020 – 2024+',
    descEn: 'Send SketchUp massing models and detailed exterior designs directly to TYPUS. No UV unwrapping needed—turn untextured white clay models into photorealistic renders.',
    descDe: 'Senden Sie SketchUp-Massenmodelle und detaillierte Entwürfe direkt an TYPUS. Kein aufwändiges UV-Unwrapping nötig – verwandeln Sie weiße Modelle in fotorealistische Renderings.',
    syncMethodEn: 'Extension Warehouse Plugin',
    syncMethodDe: 'Extension Warehouse Plugin',
    featuresEn: [
      'Live sync for components, groups, and tags',
      'Synchronizes custom scenes and camera focal lengths',
      'Automatic geometry triangulation & normal optimization',
      'Perfect for early conceptual massing studies'
    ],
    featuresDe: [
      'Live-Sync für Komponenten, Gruppen und Tags',
      'Übernimmt gespeicherte Szenen und Kamera-Brennweiten',
      'Automatische Triangulierung & Flächennormalen-Korrektur',
      'Ideal für frühe städtebauliche Massenstudien'
    ],
    logoKey: 'sketchup'
  },
  {
    id: 'rhino',
    name: 'McNeel Rhino',
    category: 'cad-3d',
    badge: 'Parametric Plugin',
    typeEn: 'Computational Design',
    typeDe: 'Parametrischer Entwurf',
    version: 'Rhino 7 & 8',
    descEn: 'Stream freeform NURBS, complex organic facades, and algorithmic scripts. Geometry converts smoothly to lightweight cloud WebGL meshes.',
    descDe: 'Streamen Sie Freiform-NURBS, organische Fassadenstrukturen und generative Skripte. Geometrien werden verzögerungsfrei in WebGL übertragen.',
    syncMethodEn: 'Rhino Package Manager (Yak)',
    syncMethodDe: 'Rhino Package Manager (Yak)',
    featuresEn: [
      'Direct node integration for real-time model baking',
      'NURBS, SubD, and mesh geometry auto-converted',
      'Supports massive urban masterplans and complex canopies',
      'Automated layer structure and user text attribute sync'
    ],
    featuresDe: [
      'Direkte Node-Integration für Live-Baking',
      'NURBS, SubD und Netze automatisch optimiert',
      'Unterstützt gigantische Masterpläne und komplexe Freiformdächer',
      'Erhalt von Ebenenhierarchien und User-Text-Attributen'
    ],
    logoKey: 'rhino'
  },
  {
    id: 'grasshopper',
    name: 'Grasshopper 3D',
    category: 'cad-3d',
    badge: 'Generative Design',
    typeEn: 'Visual Scripting',
    typeDe: 'Visuelle Programmierung',
    version: 'Grasshopper for Rhino 7/8',
    descEn: 'Drive parametric facade variations, solar shading studies, and algorithmic structural lattices live from your Grasshopper canvas directly into TYPUS.',
    descDe: 'Steuern Sie parametrische Fassadenvarianten, Verschattungsstudien und generative Gitterstrukturen direkt aus der Grasshopper-Arbeitsfläche nach TYPUS.',
    syncMethodEn: 'Grasshopper Node Connector',
    syncMethodDe: 'Grasshopper Node Connector',
    featuresEn: [
      'Automated batch branch generation from parametric sliders',
      'Live stream of calculated analytical meshes and color gradients',
      'Zero loss of component tags and custom metadata'
    ],
    featuresDe: [
      'Automatisierte Variantenberechnung über Schieberegler',
      'Live-Streaming berechneter Analyse-Netze mit Farbverläufen',
      'Kein Verlust von Bauteil-Tags und individuellen Metadaten'
    ],
    logoKey: 'grasshopper'
  },
  {
    id: 'blender',
    name: 'Blender 3D',
    category: 'cad-3d',
    badge: 'Open Source',
    typeEn: '3D Suite',
    typeDe: '3D-Suite',
    version: 'v3.6 – v4.2 LTS',
    descEn: 'Ideal for custom visualization pipelines. Synchronize architectural models, lighting setups, and camera rigs with TYPUS cloud generative AI rendering.',
    descDe: 'Perfekt für individuelle Visualisierungs-Pipelines. Synchronisieren Sie Modelle, Kameras und Lichtszenarien nahtlos mit der TYPUS KI-Rendering-Engine.',
    syncMethodEn: 'Blender Addon (Python)',
    syncMethodDe: 'Blender Addon (Python)',
    featuresEn: [
      'Synchronizes object hierarchy and modifier stacks',
      'Preserves material names and PBR texture assignments',
      'Direct camera sync matching focal length and aspect ratio',
      'Lightweight memory footprint in browser'
    ],
    featuresDe: [
      'Synchronisiert Objekthierarchien und Modifikatoren',
      'Erhalt von Materialbezeichnungen und PBR-Zuweisungen',
      'Exakte Kamera-Ausrichtung nach Brennweite und Bildformat',
      'Geringer Speicherverbrauch im Webbrowser'
    ],
    logoKey: 'blender'
  },
  {
    id: 'autocad',
    name: 'Autodesk AutoCAD',
    category: 'bim',
    badge: 'CAD Plugin',
    typeEn: 'CAD Software',
    typeDe: 'CAD-Software',
    version: '2020 – 2025',
    descEn: 'Send 2D architectural floor plans, elevations, and 3D solid massing directly from DWG files into the 3D workspace.',
    descDe: 'Übertragen Sie 2D-Grundrisse, Schnittansichten und 3D-Volumenmodelle direkt aus DWG-Dateien in den 3D-Arbeitsbereich.',
    syncMethodEn: 'AutoCAD Plugin Sync',
    syncMethodDe: 'AutoCAD Plugin Sync',
    featuresEn: [
      'Extracts 3D solid geometry and extruded polylines',
      'Preserves layer names and CAD block references',
      'Seamless transition from 2D drawings to 3D perspective'
    ],
    featuresDe: [
      'Extrahiert 3D-Volumenkörper und extrudierte Polygonzüge',
      'Erhält Ebenennamen und CAD-Blockreferenzen',
      'Nahtloser Übergang von 2D-Zeichnungen in die 3D-Perspektive'
    ],
    logoKey: 'autocad'
  },
  {
    id: 'navisworks',
    name: 'Autodesk Navisworks',
    category: 'bim',
    badge: 'Coordination',
    typeEn: 'Clash & Review',
    typeDe: 'Kollisionsprüfung',
    version: 'Manage 2022 – 2025',
    descEn: 'Aggregate multi-disciplinary federated construction models into cloud 3D viewing. Coordinate architecture, MEP, and structural clash detection in real time.',
    descDe: 'Führen Sie interdisziplinäre Gesamtmodelle im Web-3D-Viewport zusammen. Koordinieren Sie Architektur, TGA und Tragwerk ohne Performanceverlust.',
    syncMethodEn: 'Navisworks Exporter Plugin',
    syncMethodDe: 'Navisworks Exporter Plugin',
    featuresEn: [
      'Federates massive NWD/NWC multi-trade project models',
      'Preserves complete selection tree and clash metadata',
      'Lightning-fast browser rendering with zero lag'
    ],
    featuresDe: [
      'Führt gewerkeübergreifende Großmodelle zusammen',
      'Erhalt des vollständigen Auswahlbaums und Prüfberichte',
      'Ruckelfreies Browser-Rendering auch bei Großprojekten'
    ],
    logoKey: 'navisworks'
  },
  {
    id: 'vectorworks',
    name: 'Vectorworks Architect',
    category: 'bim',
    badge: 'BIM / CAD',
    typeEn: 'BIM Software',
    typeDe: 'BIM-Software',
    version: '2023 – 2025',
    descEn: 'Synchronize architectural building models, landscape layouts, and hybrid 2D/3D components directly into TYPUS.',
    descDe: 'Synchronisieren Sie Architekturmodelle, Freianlagen und hybride 2D/3D-Objekte direkt in die TYPUS-Umgebung.',
    syncMethodEn: 'Direct Connector & IFC Sync',
    syncMethodDe: 'Direkter Connector & IFC Sync',
    featuresEn: [
      'Bi-directional IFC 4.3 export compatibility',
      'Maintains story height and hybrid symbol representations',
      'Full support for terrain and site modeling'
    ],
    featuresDe: [
      'Bidirektionale IFC 4.3 Export-Kompatibilität',
      'Erhalt von Geschosshöhen und hybriden Symbolen',
      'Vollständige Unterstützung für Geländemodelle'
    ],
    logoKey: 'vectorworks'
  },
  {
    id: 'civil3d',
    name: 'Autodesk Civil 3D',
    category: 'bim',
    badge: 'Infrastructure',
    typeEn: 'Civil & Terrain',
    typeDe: 'Infrastruktur & Gelände',
    version: '2022 – 2025',
    descEn: 'Stream digital elevation surfaces (TIN), road corridor alignments, pipe networks, and parcel boundaries into the shared 3D viewport.',
    descDe: 'Streamen Sie Geländemodelle (DGM/TIN), Straßenachsen, Leitungsnetze und Flurstücke nahtlos in den 3D-Viewport.',
    syncMethodEn: 'Civil 3D Connector',
    syncMethodDe: 'Civil 3D Connector',
    featuresEn: [
      'Accurate topographic TIN surface meshing',
      'Corridor modeling aligned with architectural plots',
      'Georeferenced spatial coordinate accuracy'
    ],
    featuresDe: [
      'Präzise topografische DGM-Oberflächengitter',
      'Trassierung perfekt abgestimmt auf Hochbauentwürfe',
      'Georeferenzierte Lagegenauigkeit'
    ],
    logoKey: 'civil3d'
  },
  {
    id: 'tekla',
    name: 'Trimble Tekla Structures',
    category: 'bim',
    badge: 'Steel & Concrete',
    typeEn: 'Structural BIM',
    typeDe: 'Tragwerks-BIM',
    version: '2022 – 2024',
    descEn: 'Direct pipeline for structural steel framing, cast-in-place concrete, rebar cages, and connection detailing.',
    descDe: 'Direkte Pipeline für Stahlbaukonstruktionen, Ortbetonbauteile, Bewehrungsführung und Detailknoten.',
    syncMethodEn: 'Tekla Open API Link',
    syncMethodDe: 'Tekla Open API Link',
    featuresEn: [
      'LOD 400 fabrication-level geometry streaming',
      'Complete structural profile section catalog support',
      'Sub-millimeter bolt and joint precision'
    ],
    featuresDe: [
      'LOD 400 Ausführungsgeometrien im Browser streamen',
      'Vollständiger Profilkatalog für Stahl- und Betonbau',
      'Submillimetergenaue Schrauben- und Anschlussabbildung'
    ],
    logoKey: 'tekla'
  },
  {
    id: 'etabs',
    name: 'CSI ETABS',
    category: 'cad-3d',
    badge: 'Structural Analysis',
    typeEn: 'Finite Element Analysis',
    typeDe: 'Statik & FEM-Analyse',
    version: 'v19 – v21',
    descEn: 'Send analytical structural wireframes, load-bearing shear walls, and core bracing into the collaborative 3D scene.',
    descDe: 'Übertragen Sie statische Berechnungsmodelle, Aussteifungskerne und Schubwände in die kollaborative 3D-Szene.',
    syncMethodEn: 'ETABS Direct Plugin',
    syncMethodDe: 'ETABS Direct Plugin',
    featuresEn: [
      'Translates analytical centerlines into realistic 3D volumetric members',
      'Deformed shape and deflection visualization overlays',
      'Multi-story column load path inspection'
    ],
    featuresDe: [
      'Wandelt statische Systemlinien in realistische 3D-Volumenkörper',
      'Visualisierung von Verformungszuständen und Lastpfaden',
      'Geschossweise Stützenlasten direkt nachvollziehbar'
    ],
    logoKey: 'etabs'
  },
  {
    id: 'ifc-openbim',
    name: 'IFC (OpenBIM)',
    category: 'formats',
    badge: 'ISO 16739 Standard',
    typeEn: 'Open File Standard',
    typeDe: 'Offener Dateistandard',
    version: 'IFC 2x3 & IFC 4 / 4.3',
    descEn: 'Direct drag & drop file upload for any OpenBIM model. Parses spatial building hierarchies, property sets (Psets), and geometry instantly.',
    descDe: 'Direkter Drag-and-Drop Dateiupload für alle OpenBIM-Modelle. Erkennt Geschosshierarchien, Eigenschaftssätze (Psets) und Geometrien verzögerungsfrei.',
    syncMethodEn: 'Direct Upload (No Plugin Required)',
    syncMethodDe: 'Direkter Upload (Kein Plugin erforderlich)',
    featuresEn: [
      'Compatible with all certified BIM software worldwide',
      'Extracts IFC building elements (IfcWall, IfcSlab, IfcWindow)',
      'Zero proprietary vendor lock-in',
      'Supports models up to several gigabytes'
    ],
    featuresDe: [
      'Kompatibel mit jeder zertifizierten BIM-Software weltweit',
      'Extrahiert IFC-Bauteile (IfcWall, IfcSlab, IfcWindow)',
      'Keine Bindung an proprietäre Softwarehersteller',
      'Verarbeitet Modelle mit mehreren Gigabyte Dateigröße'
    ],
    logoKey: 'ifc'
  },
  {
    id: 'gltf-glb-obj',
    name: 'glTF / GLB / OBJ / FBX',
    category: 'formats',
    badge: '3D Standards',
    typeEn: '3D Asset Formats',
    typeDe: '3D-Asset Formate',
    version: 'glTF 2.0, OBJ, FBX, 3DM',
    descEn: 'Upload universal 3D mesh files directly. Optimized with DRACO compression for lightning-fast rendering in the WebGL viewport.',
    descDe: 'Universelle 3D-Dateien direkt hochladen. Automatisch mit DRACO-Kompression optimiert für flüssiges Rendering im Browser.',
    syncMethodEn: 'Direct Drag & Drop',
    syncMethodDe: 'Direkter Drag & Drop',
    featuresEn: [
      'Supports PBR textures (Albedo, Normal, Roughness)',
      'Automatic scale and axis orientation correction (Y-up / Z-up)',
      'Hardware-accelerated polygon streaming'
    ],
    featuresDe: [
      'Unterstützt PBR-Texturen (Albedo, Normal, Rauheit)',
      'Automatische Achsen- und Maßstabskorrektur (Y-up / Z-up)',
      'Hardware-beschleunigtes Polygon-Streaming'
    ],
    logoKey: 'gltf'
  },
  {
    id: 'speckle',
    name: 'Speckle AEC Data Platform',
    category: 'cloud',
    badge: 'Core Engine',
    typeEn: 'Cloud Pipeline',
    typeDe: 'Cloud-Plattform',
    version: 'Speckle 2.0 / Next-Gen',
    descEn: 'The open-source data foundation powering TYPUS 3D streaming. Enables team collaboration, automated version branches, and real-time live webhooks.',
    descDe: 'Das offene Datenfundament hinter dem TYPUS 3D-Streaming. Ermöglicht kollaboratives Arbeiten, Git-ähnliche Versionierung und Echtzeit-Webhooks.',
    syncMethodEn: 'Cloud Webhook & GraphQL API',
    syncMethodDe: 'Cloud-Webhook & GraphQL-API',
    featuresEn: [
      'Git-like commit history for 3D architecture models',
      'Granular multi-user permissions & workspace sharing',
      'Automated background geometry tessellation',
      'Zero file-size or polygon bottlenecks'
    ],
    featuresDe: [
      'Git-ähnliche Versionshistorie für 3D-Architekturmodelle',
      'Granulare Rechteverwaltung & Workspace-Freigabe',
      'Automatische Geometrie-Tessellierung in der Cloud',
      'Keine Einschränkungen bei Polygonmengen oder Dateigrößen'
    ],
    logoKey: 'speckle'
  },
  {
    id: 'google-3d-tiles',
    name: 'Google Photorealistic 3D Tiles',
    category: 'cloud',
    badge: 'Geospatial GIS',
    typeEn: 'Global 3D GIS',
    typeDe: 'Globale 3D-Geodaten',
    version: 'Cesium Ion & OGC 3D Tiles',
    descEn: 'Stream entire cities, terrain topography, and high-resolution aerial photogrammetry behind and around your 3D building in real time.',
    descDe: 'Streamen Sie ganze Stadtgebiete, topografische Geländehöhen und hochauflösende Luftbild-Photogrammetrie realitätsgetreu um Ihr Gebäude.',
    syncMethodEn: 'Live Streaming OGC 3D Tiles',
    syncMethodDe: 'Live-Streaming OGC 3D Tiles',
    featuresEn: [
      'Global coverage across Europe, North America, and worldwide',
      'Auto-Snap algorithm aligns building to exact terrain elevation',
      'Sub-meter accuracy for neighborhood and sun study validation',
      'Search any address or coordinate directly in viewport'
    ],
    featuresDe: [
      'Weltweite Abdeckung in Europa, Nordamerika und global',
      'Auto-Snap-Algorithmus passt Gebäude an reale Geländehöhe an',
      'Submeter-Präzision für Umgebungs- und Sonnenstandsanalysen',
      'Adresssuche oder GPS-Koordinateneingabe direkt im Viewport'
    ],
    logoKey: 'google'
  },
  {
    id: 'acc',
    name: 'Autodesk Construction Cloud',
    category: 'cloud',
    badge: 'BIM 360 / ACC',
    typeEn: 'Enterprise Cloud',
    typeDe: 'Enterprise Cloud',
    version: 'Autodesk Docs & Build',
    descEn: 'Direct integration with Autodesk Construction Cloud and BIM 360 repositories for automated project version syncing.',
    descDe: 'Direkte Anbindung an Autodesk Construction Cloud und BIM 360 Repositories für automatisierte Modell-Synchronisation.',
    syncMethodEn: 'ACC Cloud Integration',
    syncMethodDe: 'ACC Cloud Integration',
    featuresEn: [
      'Automated triggers on every published ACC document revision',
      'Enterprise SSO and role-based access management',
      'Zero manual file downloading or re-uploading required'
    ],
    featuresDe: [
      'Automatische Auslösung bei jeder neuen ACC-Planrevision',
      'Enterprise-SSO und rollenbasierte Rechteverwaltung',
      'Kein manuelles Herunterladen und Hochladen von Dateien nötig'
    ],
    logoKey: 'acc'
  },
  {
    id: 'powerbi',
    name: 'Microsoft Power BI',
    category: 'cloud',
    badge: 'Analytics & ESG',
    typeEn: 'Business Intelligence',
    typeDe: 'Business Intelligence',
    version: 'Power BI Desktop & Service',
    descEn: 'Embed interactive 3D architectural models directly into corporate dashboards for cost tracking, carbon calculations, and lifecycle KPI visual reports.',
    descDe: 'Binden Sie interaktive 3D-Modelle direkt in Dashboards ein für Kostenmonitoring, CO2-Bilanzen und Lebenszyklus-Kennzahlen.',
    syncMethodEn: 'Speckle Power BI Visual',
    syncMethodDe: 'Speckle Power BI Visual',
    featuresEn: [
      'Bi-directional cross-filtering between 3D elements and charts',
      'Visualize embodied carbon by floor and material assembly',
      'Real-time construction milestone percentage color coding'
    ],
    featuresDe: [
      'Bidirektionale Filterung zwischen 3D-Bauteilen und Diagrammen',
      'Visualisierung von Treibhausgasemissionen nach Geschossen',
      'Farbkodierung von Baufortschritten und Milestones'
    ],
    logoKey: 'powerbi'
  }
]

export function SoftwareIntegrationsSection({ locale = 'en' }: SoftwareIntegrationsSectionProps) {
  const isDe = locale === 'de'
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all')
  const [selectedIntegration, setSelectedIntegration] = useState<IntegrationItem | null>(INTEGRATIONS[0])

  const filteredIntegrations = INTEGRATIONS.filter((item) => {
    if (activeCategory === 'all') return true
    return item.category === activeCategory
  })

  return (
    <section id="integrations" className="py-20 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white relative overflow-hidden border-t border-neutral-200 dark:border-neutral-800">
      
      {/* Background radial glow */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[400px] bg-blue-500/5 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[350px] bg-emerald-500/5 blur-[140px] pointer-events-none rounded-full" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* ── Section Header ───────────────────────────────────────── */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
            <Boxes className="w-3.5 h-3.5" />
            <span>{isDe ? 'KOMPATIBILITÄT & SCHNITTSTELLEN' : 'SOFTWARE COMPATIBILITY'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-neutral-900 dark:text-white" style={{ fontFamily: 'Arial, sans-serif' }}>
            {isDe
              ? 'Arbeitet nahtlos mit Ihrer Architektur-Software.'
              : 'Works Seamlessly With Your Existing CAD & BIM Tools.'}
          </h2>

          <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base md:text-lg leading-relaxed">
            {isDe
              ? 'Kein mühsames Exportieren, kein Konvertierungsverlust. Verbinden Sie Ihr gewohntes Modellierprogramm mit einem Klick und streamen Sie Ihre Entwürfe direkt in die TYPUS KI-Visualisierungs-Engine.'
              : 'Zero export friction, zero conversion headaches. Connect your favorite modeling software with a single click and stream your models straight into the TYPUS generative AI pipeline.'}
          </p>
        </div>

        {/* ── Integrations Marquee Ribbon (Original Brand Logos Ribbon) ── */}
        <div className="py-2 -mx-4 sm:-mx-6 lg:-mx-8">
          <IntegrationsMarquee />
        </div>

        {/* ── Filter Tabs ──────────────────────────────────────────── */}
        <div className="flex items-center justify-center gap-2 flex-wrap pt-2">
          {[
            { id: 'all' as CategoryFilter, label: isDe ? 'Alle Integrationen' : 'All Integrations' },
            { id: 'bim' as CategoryFilter, label: isDe ? 'BIM-Software' : 'BIM Software' },
            { id: 'cad-3d' as CategoryFilter, label: isDe ? '3D & Entwurf' : '3D & Computational' },
            { id: 'formats' as CategoryFilter, label: isDe ? 'Dateiformate (IFC/GLB)' : 'Direct Formats' },
            { id: 'cloud' as CategoryFilter, label: isDe ? 'Cloud & Geodaten' : 'Cloud & GIS' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-neutral-900 dark:bg-white text-white dark:text-black shadow-md'
                  : 'bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* ── Grid of Integrations with Original Logos ──────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredIntegrations.map((item) => {
            const isSelected = selectedIntegration?.id === item.id
            return (
              <div
                key={item.id}
                onClick={() => setSelectedIntegration(item)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between group ${
                  isSelected
                    ? 'bg-white dark:bg-neutral-900 border-blue-500 shadow-xl ring-2 ring-blue-500/20'
                    : 'bg-white dark:bg-neutral-900/70 border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-700 shadow-xs hover:shadow-md'
                }`}
              >
                <div className="space-y-4">
                  
                  {/* Top card header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {/* Original Brand Logo Box */}
                      <div className="w-12 h-12 rounded-xl bg-neutral-100 dark:bg-neutral-800/90 border border-neutral-200/80 dark:border-neutral-700/80 p-2 flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform overflow-hidden [&>svg]:w-full [&>svg]:h-full [&>svg]:max-h-full [&>img]:h-full [&>img]:w-auto [&>img]:max-h-full [&>img]:object-contain">
                        {renderLogo(item.logoKey, "w-8 h-8 max-h-8 object-contain")}
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-neutral-900 dark:text-white group-hover:text-blue-500 transition-colors">
                          {item.name}
                        </h3>
                        <div className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5 font-medium">
                          <span>{isDe ? item.typeDe : item.typeEn}</span>
                          <span>·</span>
                          <span className="font-mono text-[11px]">{item.version}</span>
                        </div>
                      </div>
                    </div>

                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-1 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 shrink-0">
                      {item.badge}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-3">
                    {isDe ? item.descDe : item.descEn}
                  </p>

                  {/* Feature Highlights */}
                  <div className="space-y-1.5 pt-2 border-t border-neutral-100 dark:border-neutral-800">
                    {(isDe ? item.featuresDe : item.featuresEn).slice(0, 2).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-[11px] text-neutral-600 dark:text-neutral-300">
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Card Footer */}
                <div className="mt-5 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
                    <Zap className="w-3 h-3 text-amber-500" />
                    <span>{isDe ? item.syncMethodDe : item.syncMethodEn}</span>
                  </span>

                  <span className="text-blue-500 font-bold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    <span>{isDe ? 'Details' : 'Inspect'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {/* ── Active Integration Deep-Dive Drawer / Showcase ─────────── */}
        {selectedIntegration && (
          <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-neutral-900 text-white border border-neutral-800 shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Details */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-3">
                  {/* Original Brand Logo Box */}
                  <div className="w-14 h-14 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 p-2.5 flex items-center justify-center shrink-0 shadow-md overflow-hidden [&>svg]:w-full [&>svg]:h-full [&>svg]:max-h-full [&>img]:h-full [&>img]:w-auto [&>img]:max-h-full [&>img]:object-contain">
                    {renderLogo(selectedIntegration.logoKey, "w-10 h-10 max-h-10 object-contain")}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-2xl font-bold tracking-tight">
                        {selectedIntegration.name}
                      </h3>
                      <span className="px-2 py-0.5 rounded-md bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-mono">
                        {selectedIntegration.badge}
                      </span>
                    </div>
                    <div className="text-xs text-neutral-400">
                      {isDe ? selectedIntegration.typeDe : selectedIntegration.typeEn} · {selectedIntegration.version}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-neutral-300 leading-relaxed">
                  {isDe ? selectedIntegration.descDe : selectedIntegration.descEn}
                </p>

                {/* All Key Capabilities */}
                <div className="space-y-2.5 pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block">
                    {isDe ? 'Hauptfunktionen der Schnittstelle:' : 'Key Integration Capabilities:'}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(isDe ? selectedIntegration.featuresDe : selectedIntegration.featuresEn).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-neutral-200 bg-neutral-800/60 p-2.5 rounded-xl border border-neutral-700/50">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Quick Setup & Workflow */}
              <div className="lg:col-span-5 bg-neutral-950 p-6 rounded-2xl border border-neutral-800 space-y-4">
                <div className="flex items-center justify-between text-xs border-b border-neutral-800 pb-3">
                  <span className="font-bold text-white uppercase tracking-wider">
                    {isDe ? 'Schnellstart-Anleitung' : 'Quick Connection Guide'}
                  </span>
                  <span className="text-emerald-400 font-mono text-[11px]">30s Setup</span>
                </div>

                <div className="space-y-3 text-xs text-neutral-300 font-mono">
                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-600/30 text-blue-400 border border-blue-500/40 flex items-center justify-center font-bold text-[11px] shrink-0">
                      1
                    </span>
                    <p className="leading-snug">
                      {isDe
                        ? `Plugin für ${selectedIntegration.name} installieren oder Datei bereitstellen.`
                        : `Install official plugin for ${selectedIntegration.name} or prepare your model.`}
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-600/30 text-blue-400 border border-blue-500/40 flex items-center justify-center font-bold text-[11px] shrink-0">
                      2
                    </span>
                    <p className="leading-snug">
                      {isDe
                        ? 'Auf "Send to TYPUS" klicken. Geometrie und BIM-Daten streamen live in die Cloud.'
                        : 'Click "Send to TYPUS". Geometry and BIM data stream live into your cloud workspace.'}
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-600/30 text-blue-400 border border-blue-500/40 flex items-center justify-center font-bold text-[11px] shrink-0">
                      3
                    </span>
                    <p className="leading-snug">
                      {isDe
                        ? 'Im Web-Viewport 3D-Kamera ausrichten, Texturen zuweisen und fotorealistisch rendern.'
                        : 'Orbit camera in browser viewport, select regional prompts & render photoreal AI visuals.'}
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="https://speckle.systems/connectors/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-md"
                  >
                    <span>{isDe ? 'Plugin herunterladen & verbinden' : 'Get Connector Plugin'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  )
}
