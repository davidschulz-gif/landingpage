'use client'

import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import {
  RotateCcw,
  Maximize2,
  Minimize2,
  Sun,
  Layers,
  Box,
  Compass,
  MapPin,
  Sparkles,
  Eye,
  Sliders,
  Ruler,
  Camera,
  CheckCircle2,
  Globe,
  Share2,
  Download,
  Info,
  ChevronRight,
  ChevronDown,
  RefreshCw,
  SlidersHorizontal,
  FolderTree,
  Building,
  Scan
} from 'lucide-react'

export interface Interactive3DViewportProps {
  initialMode?: 'model' | 'geospatial' | 'materials' | 'render'
  isStandalone?: boolean
}

type CameraPreset = 'perspective' | 'top' | 'front' | 'iso' | 'street'
type ShadingMode = 'clay' | 'wireframe' | 'shaded' | 'ai-render'
type SunTime = 'morning' | 'noon' | 'golden' | 'dusk'

interface BIMElement {
  id: string
  name: string
  category: string
  family: string
  material: string
  volume: string
  level: string
  color: string
}

export function Interactive3DViewport({
  initialMode = 'model',
  isStandalone = false
}: Interactive3DViewportProps) {
  const t = useTranslations('Interactive3DViewport')

  const bimElements: BIMElement[] = useMemo(() => [
    {
      id: 'elem-01',
      name: t('bim.elem01Name'),
      category: 'OST_Walls',
      family: t('bim.elem01Family'),
      material: t('bim.elem01Material'),
      volume: '14.2 m³',
      level: t('bim.elem01Level'),
      color: '#38bdf8'
    },
    {
      id: 'elem-02',
      name: t('bim.elem02Name'),
      category: 'OST_Floors',
      family: t('bim.elem02Family'),
      material: t('bim.elem02Material'),
      volume: '28.5 m³',
      level: t('bim.elem02Level'),
      color: '#94a3b8'
    },
    {
      id: 'elem-03',
      name: t('bim.elem03Name'),
      category: 'OST_CurtainWallPanels',
      family: t('bim.elem03Family'),
      material: t('bim.elem03Material'),
      volume: '3.8 m³',
      level: t('bim.elem03Level'),
      color: '#d97706'
    },
    {
      id: 'elem-04',
      name: t('bim.elem04Name'),
      category: 'OST_StructuralColumns',
      family: t('bim.elem04Family'),
      material: t('bim.elem04Material'),
      volume: '5.6 m³',
      level: t('bim.elem04Level'),
      color: '#64748b'
    },
    {
      id: 'elem-05',
      name: t('bim.elem05Name'),
      category: 'OST_Roofs',
      family: t('bim.elem05Family'),
      material: t('bim.elem05Material'),
      volume: '42.0 m³',
      level: t('bim.elem05Level'),
      color: '#10b981'
    }
  ], [t])
  // Navigation & Viewport State
  const [activeTab, setActiveTab] = useState<'model' | 'geospatial' | 'materials' | 'render'>(initialMode)
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('perspective')
  const [shadingMode, setShadingMode] = useState<ShadingMode>('clay')
  const [sunTime, setSunTime] = useState<SunTime>('golden')
  
  // Interactive Orbit Angles
  const [rotationX, setRotationX] = useState<number>(25) // Tilt/Pitch
  const [rotationY, setRotationY] = useState<number>(-35) // Yaw/Azimuth
  const [zoomLevel, setZoomLevel] = useState<number>(1.05)
  const [isDragging, setIsDragging] = useState<boolean>(false)
  const dragStartRef = useRef<{ x: number; y: number; rotX: number; rotY: number }>({ x: 0, y: 0, rotX: 25, rotY: -35 })

  // Toggles
  const [showWireframe, setShowWireframe] = useState<boolean>(false)
  const [showDimensions, setShowDimensions] = useState<boolean>(true)
  const [showBIMInspector, setShowBIMInspector] = useState<boolean>(false)
  const [showSectionCut, setShowSectionCut] = useState<boolean>(false)
  const [selectedElementId, setSelectedElementId] = useState<string>('elem-01')
  
  // Simulation for AI Generation Pass
  const [isRenderingAI, setIsRenderingAI] = useState<boolean>(false)
  const [renderProgress, setRenderProgress] = useState<number>(0)
  
  // Selected Material for quick assignment
  const [selectedMaterial, setSelectedMaterial] = useState<string>('travertine')

  // Auto-rotation toggle
  const [autoRotate, setAutoRotate] = useState<boolean>(false)

  // Camera preset handler
  const applyCameraPreset = (preset: CameraPreset) => {
    setCameraPreset(preset)
    switch (preset) {
      case 'perspective':
        setRotationX(22)
        setRotationY(-38)
        setZoomLevel(1.05)
        break
      case 'top':
        setRotationX(85)
        setRotationY(0)
        setZoomLevel(0.95)
        break
      case 'front':
        setRotationX(2)
        setRotationY(0)
        setZoomLevel(1.15)
        break
      case 'iso':
        setRotationX(35)
        setRotationY(45)
        setZoomLevel(1.0)
        break
      case 'street':
        setRotationX(5)
        setRotationY(-25)
        setZoomLevel(1.3)
        break
    }
  }

  // Pointer drag for 3D orbit
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true)
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rotX: rotationX,
      rotY: rotationY
    }
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return
    const dx = e.clientX - dragStartRef.current.x
    const dy = e.clientY - dragStartRef.current.y
    
    // Invert Y for natural tilt
    const newRotX = Math.max(-10, Math.min(85, dragStartRef.current.rotX - dy * 0.4))
    const newRotY = (dragStartRef.current.rotY + dx * 0.5) % 360
    
    setRotationX(newRotX)
    setRotationY(newRotY)
  }

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false)
    try {
      ;(e.target as HTMLElement).releasePointerCapture(e.pointerId)
    } catch {
      // ignore
    }
  }

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    setZoomLevel((prev) => Math.min(1.8, Math.max(0.65, prev - e.deltaY * 0.001)))
  }

  // Auto-rotate effect
  useEffect(() => {
    if (!autoRotate) return
    const timer = setInterval(() => {
      setRotationY((prev) => (prev + 0.5) % 360)
    }, 30)
    return () => clearInterval(timer)
  }, [autoRotate])

  // Trigger AI Render Simulation
  const handleTriggerAIRender = () => {
    setIsRenderingAI(true)
    setRenderProgress(10)
    const interval = setInterval(() => {
      setRenderProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsRenderingAI(false)
          setShadingMode('ai-render')
          return 100
        }
        return prev + 15
      })
    }, 200)
  }

  const activeElement = bimElements.find((e) => e.id === selectedElementId) || bimElements[0]

  // Sun lighting variables based on sunTime
  const lightingStyle = useMemo(() => {
    switch (sunTime) {
      case 'morning':
        return {
          skyBg: 'from-amber-100 via-sky-100 to-sky-200 dark:from-slate-900 dark:via-blue-950 dark:to-neutral-900',
          ambientLight: 'rgba(251, 191, 36, 0.25)',
          sunAngle: t('sunAngleMorning'),
          shadowColor: 'rgba(30, 41, 59, 0.35)'
        }
      case 'noon':
        return {
          skyBg: 'from-sky-50 via-sky-100 to-sky-200 dark:from-slate-900 dark:via-slate-900 dark:to-neutral-950',
          ambientLight: 'rgba(255, 255, 255, 0.4)',
          sunAngle: t('sunAngleNoon'),
          shadowColor: 'rgba(15, 23, 42, 0.45)'
        }
      case 'golden':
        return {
          skyBg: 'from-amber-200/80 via-orange-100 to-sky-200 dark:from-amber-950/40 dark:via-slate-900 dark:to-neutral-950',
          ambientLight: 'rgba(245, 158, 11, 0.35)',
          sunAngle: t('sunAngleGolden'),
          shadowColor: 'rgba(49, 46, 129, 0.4)'
        }
      case 'dusk':
        return {
          skyBg: 'from-indigo-950 via-slate-900 to-neutral-950',
          ambientLight: 'rgba(99, 102, 241, 0.2)',
          sunAngle: t('sunAngleDusk'),
          shadowColor: 'rgba(15, 23, 42, 0.6)'
        }
    }
  }, [sunTime, t])

  const materialsList = useMemo(() => [
    { id: 'travertine', name: t('matTravertine'), color: '#d6c8b2' },
    { id: 'concrete', name: t('matConcrete'), color: '#9ca3af' },
    { id: 'timber', name: t('matTimber'), color: '#b45309' },
    { id: 'zinc', name: t('matZinc'), color: '#334155' }
  ], [t])

  const selectedMaterialName = materialsList.find((m) => m.id === selectedMaterial)?.name || selectedMaterial

  return (
    <div className={`w-full bg-neutral-950 text-white rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl flex flex-col font-sans select-none ${isStandalone ? 'min-h-screen rounded-none border-0' : 'h-[620px] md:h-[720px]'}`}>
      
      {/* ── Top Header Toolbar (Workstation UI) ────────────────────────── */}
      <div className="bg-neutral-900/95 border-b border-neutral-800 px-3 py-2 flex flex-wrap items-center justify-between gap-2 z-20 backdrop-blur-md">
        
        {/* Left: Project title & Cloud Sync Status */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-neutral-800/90 border border-neutral-700/60 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-neutral-200 text-[11px] tracking-wide">{t('liveSync')}</span>
          </div>
          
          <div className="hidden sm:flex items-center gap-2 text-xs text-neutral-300">
            <span className="font-bold text-white tracking-tight">Villa Zurich Horizon</span>
            <span className="text-neutral-500">·</span>
            <span className="text-neutral-400 text-[11px]">Revit 2025 / IFC 4.3</span>
            <span className="px-1.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/30 text-blue-400 text-[10px] font-mono">
              v4.12
            </span>
          </div>
        </div>

        {/* Center: Mode Switcher Tabs */}
        <div className="flex items-center bg-neutral-950/80 p-0.5 rounded-lg border border-neutral-800 text-[11px] font-medium">
          <button
            onClick={() => { setActiveTab('model'); if (shadingMode === 'ai-render') setShadingMode('clay') }}
            className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 transition cursor-pointer ${
              activeTab === 'model'
                ? 'bg-neutral-800 text-white shadow-xs font-semibold'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Box className="w-3.5 h-3.5 text-blue-400" />
            <span>{t('tabModel')}</span>
          </button>

          <button
            onClick={() => setActiveTab('geospatial')}
            className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 transition cursor-pointer ${
              activeTab === 'geospatial'
                ? 'bg-neutral-800 text-white shadow-xs font-semibold'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-emerald-400" />
            <span>{t('tabGeospatial')}</span>
          </button>

          <button
            onClick={() => setActiveTab('materials')}
            className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 transition cursor-pointer ${
              activeTab === 'materials'
                ? 'bg-neutral-800 text-white shadow-xs font-semibold'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Sliders className="w-3.5 h-3.5 text-amber-400" />
            <span>{t('tabMaterials')}</span>
          </button>

          <button
            onClick={() => { setActiveTab('render'); setShadingMode('ai-render') }}
            className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 transition cursor-pointer ${
              activeTab === 'render' || shadingMode === 'ai-render'
                ? 'bg-purple-600/90 text-white shadow-xs font-semibold'
                : 'text-purple-300 hover:text-white hover:bg-neutral-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-200" />
            <span>{t('tabRender')}</span>
          </button>
        </div>

        {/* Right: Quick Action Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShowBIMInspector(!showBIMInspector)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 border transition cursor-pointer ${
              showBIMInspector
                ? 'bg-blue-600 border-blue-500 text-white'
                : 'bg-neutral-800/80 border-neutral-700/60 text-neutral-300 hover:text-white'
            }`}
            title={t('bimInspectorTitle')}
          >
            <FolderTree className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{t('bimInspector')}</span>
          </button>

          <button
            onClick={handleTriggerAIRender}
            disabled={isRenderingAI}
            className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md transition cursor-pointer disabled:opacity-50"
          >
            <Sparkles className={`w-3.5 h-3.5 ${isRenderingAI ? 'animate-spin' : ''}`} />
            <span>{isRenderingAI ? t('renderingProgress', { progress: renderProgress }) : t('renderWithAI')}</span>
          </button>
        </div>
      </div>

      {/* ── Main Viewport Area with Sub-panels ──────────────────────────── */}
      <div className="relative flex-1 w-full overflow-hidden bg-neutral-950 flex">
        
        {/* Left Floating Tool Palette */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          
          {/* Camera Presets Dock */}
          <div className="bg-neutral-900/90 backdrop-blur-md border border-neutral-800 p-1.5 rounded-xl shadow-xl flex flex-col gap-1">
            <span className="text-[9px] uppercase font-bold text-neutral-500 px-2 py-0.5 tracking-wider">
              {t('anglesHeading')}
            </span>
            <button
              onClick={() => applyCameraPreset('perspective')}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium flex items-center gap-2 transition cursor-pointer ${
                cameraPreset === 'perspective' ? 'bg-blue-600 text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              <Compass className="w-3 h-3" />
              <span>{t('camPerspective')}</span>
            </button>
            <button
              onClick={() => applyCameraPreset('iso')}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium flex items-center gap-2 transition cursor-pointer ${
                cameraPreset === 'iso' ? 'bg-blue-600 text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              <Box className="w-3 h-3" />
              <span>{t('camIso')}</span>
            </button>
            <button
              onClick={() => applyCameraPreset('top')}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium flex items-center gap-2 transition cursor-pointer ${
                cameraPreset === 'top' ? 'bg-blue-600 text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              <Building className="w-3 h-3" />
              <span>{t('camTop')}</span>
            </button>
            <button
              onClick={() => applyCameraPreset('front')}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium flex items-center gap-2 transition cursor-pointer ${
                cameraPreset === 'front' ? 'bg-blue-600 text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              <Scan className="w-3 h-3" />
              <span>{t('camFront')}</span>
            </button>
            <button
              onClick={() => applyCameraPreset('street')}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium flex items-center gap-2 transition cursor-pointer ${
                cameraPreset === 'street' ? 'bg-blue-600 text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              <Eye className="w-3 h-3" />
              <span>{t('camStreet')}</span>
            </button>
          </div>

          {/* Shading Style Dock */}
          <div className="bg-neutral-900/90 backdrop-blur-md border border-neutral-800 p-1.5 rounded-xl shadow-xl flex flex-col gap-1">
            <span className="text-[9px] uppercase font-bold text-neutral-500 px-2 py-0.5 tracking-wider">
              {t('shadingHeading')}
            </span>
            <div className="grid grid-cols-2 gap-1 text-[10px]">
              <button
                onClick={() => setShadingMode('clay')}
                className={`px-2 py-1.5 rounded-md font-semibold transition cursor-pointer ${
                  shadingMode === 'clay' ? 'bg-neutral-700 text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {t('shadingClay')}
              </button>
              <button
                onClick={() => setShadingMode('wireframe')}
                className={`px-2 py-1.5 rounded-md font-semibold transition cursor-pointer ${
                  shadingMode === 'wireframe' ? 'bg-neutral-700 text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {t('shadingWireframe')}
              </button>
              <button
                onClick={() => setShadingMode('shaded')}
                className={`px-2 py-1.5 rounded-md font-semibold transition cursor-pointer ${
                  shadingMode === 'shaded' ? 'bg-neutral-700 text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {t('shadingBim')}
              </button>
              <button
                onClick={() => setShadingMode('ai-render')}
                className={`px-2 py-1.5 rounded-md font-semibold transition cursor-pointer ${
                  shadingMode === 'ai-render' ? 'bg-purple-600 text-white' : 'text-purple-300 hover:text-white'
                }`}
              >
                {t('shadingPhotoreal')}
              </button>
            </div>
          </div>

          {/* Solar & Day Simulation Dock */}
          <div className="bg-neutral-900/90 backdrop-blur-md border border-neutral-800 p-1.5 rounded-xl shadow-xl flex flex-col gap-1">
            <div className="flex items-center justify-between px-2 text-[9px] uppercase font-bold text-neutral-400 tracking-wider">
              <span className="flex items-center gap-1">
                <Sun className="w-2.5 h-2.5 text-amber-400" />
                <span>{t('sunAngleHeading')}</span>
              </span>
            </div>
            <div className="flex items-center gap-1 p-0.5 bg-neutral-950 rounded-lg text-[10px]">
              {(['morning', 'noon', 'golden', 'dusk'] as SunTime[]).map((st) => (
                <button
                  key={st}
                  onClick={() => setSunTime(st)}
                  className={`flex-1 py-1 rounded font-medium transition cursor-pointer ${
                    sunTime === st ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {t(`sun_${st}` as any)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Center 3D Interactive Canvas Viewport ────────────────────── */}
        <div
          className={`flex-1 h-full relative cursor-grab active:cursor-grabbing overflow-hidden bg-gradient-to-b ${lightingStyle.skyBg}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onWheel={handleWheel}
        >
          {/* Render Mode: If AI Render is chosen or finished, show the photoreal architectural result overlay */}
          {shadingMode === 'ai-render' ? (
            <div className="w-full h-full relative flex items-center justify-center p-4">
              <div className="relative w-full h-full max-w-5xl rounded-xl overflow-hidden border border-neutral-800 shadow-2xl">
                <Image
                  src="/images/3d-view/typus_3d_render_result.png"
                  alt={t('aiRenderAlt')}
                  fill
                  className="object-contain bg-black"
                  priority
                />
                <div className="absolute top-4 left-4 bg-black/85 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-purple-500/40 text-xs font-semibold text-purple-300 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  <span>{t('aiRenderBadge')}</span>
                </div>

                <div className="absolute bottom-4 right-4 bg-black/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-neutral-700 text-xs text-neutral-300 flex items-center gap-2">
                  <span>{t('inferenceTime')}</span>
                  <span className="text-neutral-500">|</span>
                  <span>{t('geometryPreserved')}</span>
                </div>
              </div>
            </div>
          ) : (
            /* Interactive 3D Vector Geometry Canvas */
            <div className="w-full h-full relative flex items-center justify-center">
              
              {/* Dynamic 3D Scene Transform Container */}
              <div
                className="transition-transform duration-75 ease-out select-none pointer-events-none"
                style={{
                  transform: `scale(${zoomLevel}) rotateX(${rotationX}deg) rotateY(${rotationY}deg)`,
                  transformStyle: 'preserve-3d',
                  perspective: '1200px'
                }}
              >
                {/* Ground Plane Grid with Coordinate Axis */}
                <div
                  className="w-[580px] h-[580px] -translate-x-1/2 -translate-y-1/2 absolute left-1/2 top-1/2 border border-neutral-700/40 rounded-full"
                  style={{
                    transform: 'translateZ(-140px) rotateX(90deg)',
                    background:
                      activeTab === 'geospatial'
                        ? 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, rgba(15, 23, 42, 0) 70%)'
                        : 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, rgba(15, 23, 42, 0) 70%)',
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                  }}
                >
                  {/* North Compass Axis */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1">
                    <span>{t('northAxis')}</span>
                  </div>
                </div>

                {/* Building Shadow Simulation */}
                <div
                  className="w-[340px] h-[220px] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-3xl blur-xl transition-all duration-300"
                  style={{
                    transform: `translateZ(-135px) rotateX(90deg) translate(${rotationY * 0.4}px, 20px)`,
                    backgroundColor: lightingStyle.shadowColor
                  }}
                />

                {/* ── 3D Architectural Massing Volumes ───────────────── */}
                <div className="relative w-[340px] h-[260px] pointer-events-auto">
                  
                  {/* Level 01: Ground Floor Glass Pavilion & Cast Concrete Core */}
                  <div
                    className={`absolute inset-x-4 bottom-0 h-[100px] rounded-xl transition-all duration-200 ${
                      shadingMode === 'wireframe'
                        ? 'border-2 border-dashed border-cyan-400 bg-transparent'
                        : shadingMode === 'shaded'
                        ? 'bg-neutral-800/80 border border-cyan-500/60 shadow-lg backdrop-blur-xs'
                        : 'bg-gradient-to-tr from-neutral-200 to-neutral-100 border border-neutral-300 shadow-md text-neutral-800'
                    }`}
                    style={{ transform: 'translateZ(0px)' }}
                    onClick={() => { setSelectedElementId('elem-01'); setShowBIMInspector(true) }}
                  >
                    {/* Mullions / Vertical Glazing Grid */}
                    <div className="w-full h-full grid grid-cols-6 divide-x divide-cyan-500/30 p-2">
                      <div className="col-span-2 flex flex-col justify-end p-2">
                        <span className="text-[10px] font-bold text-neutral-400">{t('mainEntrance')}</span>
                      </div>
                      <div className="col-span-4" />
                    </div>
                  </div>

                  {/* Level 02: Cantilevered Master Volume (Rotated Floating Box) */}
                  <div
                    className={`absolute -left-6 top-8 w-[380px] h-[110px] rounded-2xl transition-all duration-200 cursor-pointer shadow-2xl ${
                      shadingMode === 'wireframe'
                        ? 'border-2 border-emerald-400 bg-emerald-950/20'
                        : shadingMode === 'shaded'
                        ? 'bg-amber-900/60 border border-amber-500/50 text-white'
                        : 'bg-gradient-to-r from-neutral-100 via-stone-50 to-neutral-200 border border-neutral-300 text-neutral-900'
                    }`}
                    style={{
                      transform: 'translateZ(70px) rotateY(-4deg)',
                      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.45)'
                    }}
                    onClick={() => { setSelectedElementId('elem-02'); setShowBIMInspector(true) }}
                  >
                    {/* Timber Louvers & Horizontal Ribbon Window */}
                    <div className="w-full h-full flex flex-col justify-between p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-black/40 text-emerald-300 border border-emerald-500/30">
                          {t('cantileverLabel')}
                        </span>
                        <div className="flex gap-1">
                          <span className="w-2 h-2 rounded-full bg-amber-400" />
                          <span className="w-2 h-2 rounded-full bg-blue-400" />
                        </div>
                      </div>

                      {/* Timber Texture Simulation */}
                      <div className="w-full h-10 border-t border-b border-amber-600/30 flex items-center justify-around opacity-75">
                        {Array.from({ length: 14 }).map((_, i) => (
                          <div key={i} className="w-1 h-full bg-amber-700/50 rounded-xs" />
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-neutral-400 font-mono">
                        <span>{t('residentialSuite')}</span>
                        <span>240 m²</span>
                      </div>
                    </div>
                  </div>

                  {/* Level 03: Extensive Green Roof Garden with Parapet */}
                  <div
                    className={`absolute -left-4 top-2 w-[340px] h-[22px] rounded-lg transition-all ${
                      shadingMode === 'wireframe'
                        ? 'border border-green-400 bg-transparent'
                        : 'bg-emerald-900/70 border border-emerald-500/40 text-emerald-200'
                    }`}
                    style={{ transform: 'translateZ(135px)' }}
                    onClick={() => { setSelectedElementId('elem-05'); setShowBIMInspector(true) }}
                  >
                    <div className="w-full h-full flex items-center justify-center text-[9px] font-mono tracking-wider">
                      <span>{t('greenRoofLabel')}</span>
                    </div>
                  </div>

                  {/* Measurement HUD Callouts */}
                  {showDimensions && (
                    <>
                      {/* Width dimension line */}
                      <div
                        className="absolute -bottom-8 -left-4 w-[380px] flex items-center justify-between text-[10px] font-mono text-cyan-300 border-b border-dashed border-cyan-400/80 pb-0.5"
                        style={{ transform: 'translateZ(0px)' }}
                      >
                        <span>|</span>
                        <span className="bg-neutral-900/90 px-2 py-0.5 rounded border border-cyan-500/40 font-bold">
                          {t('dimWidth')}
                        </span>
                        <span>|</span>
                      </div>

                      {/* Height dimension line */}
                      <div
                        className="absolute -right-12 top-6 h-[170px] flex flex-col items-center justify-between text-[10px] font-mono text-amber-300 border-r border-dashed border-amber-400/80 pr-0.5"
                        style={{ transform: 'translateZ(30px)' }}
                      >
                        <span>—</span>
                        <span className="bg-neutral-900/90 px-1.5 py-0.5 rounded border border-amber-500/40 font-bold -rotate-90">
                          {t('dimHeight')}
                        </span>
                        <span>—</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Geospatial Overlay HUD when Geospatial Tab is Active */}
              {activeTab === 'geospatial' && (
                <div className="absolute top-4 right-4 bg-neutral-900/90 backdrop-blur-md border border-emerald-500/40 p-3 rounded-xl shadow-2xl max-w-xs space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-[11px] uppercase tracking-wider">
                    <Globe className="w-4 h-4" />
                    <span>{t('geoTitle')}</span>
                  </div>
                  <div className="space-y-1 font-mono text-[11px] text-neutral-300 bg-neutral-950 p-2 rounded-lg border border-neutral-800">
                    <div>{t('geoLat')}</div>
                    <div>{t('geoLng')}</div>
                    <div className="text-emerald-400">{t('geoElevation')}</div>
                    <div className="text-neutral-400">{t('geoTerrainSnap')}</div>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-neutral-400 pt-1">
                    <span>{t('geoNudge')}</span>
                    <span className="text-emerald-400 font-semibold">{t('geoCalibrated')}</span>
                  </div>
                </div>
              )}

              {/* Material Prompting HUD when Materials Tab is Active */}
              {activeTab === 'materials' && (
                <div className="absolute top-4 right-4 bg-neutral-900/90 backdrop-blur-md border border-amber-500/40 p-3 rounded-xl shadow-2xl max-w-sm space-y-2 text-xs">
                  <div className="flex items-center justify-between text-amber-400 font-bold text-[11px] uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5" />
                      <span>{t('matTitle')}</span>
                    </span>
                    <span className="text-neutral-400 text-[10px]">{t('matZone')}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                    {materialsList.map((mat) => (
                      <button
                        key={mat.id}
                        onClick={() => setSelectedMaterial(mat.id)}
                        className={`p-2 rounded-lg border text-left flex items-center gap-2 cursor-pointer transition ${
                          selectedMaterial === mat.id
                            ? 'bg-amber-500/20 border-amber-400 text-white font-semibold'
                            : 'bg-neutral-800/80 border-neutral-700 text-neutral-300 hover:border-neutral-500'
                        }`}
                      >
                        <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: mat.color }} />
                        <span className="truncate">{mat.name}</span>
                      </button>
                    ))}
                  </div>

                  <div className="bg-neutral-950 p-2 rounded-lg border border-neutral-800 font-mono text-[10px] text-neutral-400 leading-relaxed">
                    <span className="text-amber-400">{t('matPromptLabel')}</span> {t('matPromptText', { material: selectedMaterialName })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Bottom Right Floating Viewport HUD Controls */}
          <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 bg-neutral-900/90 backdrop-blur-md border border-neutral-800 px-3 py-1.5 rounded-xl shadow-xl text-xs">
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`p-1.5 rounded-lg transition cursor-pointer ${
                autoRotate ? 'bg-blue-600 text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
              title={t('toggleAutoOrbit')}
            >
              <RotateCcw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
            </button>

            <button
              onClick={() => setShowDimensions(!showDimensions)}
              className={`p-1.5 rounded-lg transition cursor-pointer ${
                showDimensions ? 'bg-neutral-800 text-cyan-400' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
              title={t('toggleDimensions')}
            >
              <Ruler className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => applyCameraPreset('perspective')}
              className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition cursor-pointer"
              title={t('resetCamera')}
            >
              <Compass className="w-3.5 h-3.5" />
            </button>

            <div className="h-4 w-px bg-neutral-800 mx-0.5" />

            <div className="text-[10px] font-mono text-neutral-400 flex items-center gap-2">
              <span>FOV: 45°</span>
              <span>{t('zoomLabel', { percent: Math.round(zoomLevel * 100) })}</span>
            </div>
          </div>

          {/* Bottom Left Drag Hint */}
          <div className="absolute bottom-4 left-4 z-10 hidden sm:flex items-center gap-2 bg-neutral-900/80 backdrop-blur-sm border border-neutral-800/80 px-2.5 py-1 rounded-lg text-[10px] text-neutral-400 font-mono">
            <span>🖱️ {t('orbitHint')}</span>
            <span>·</span>
            <span>{t('scrollHint')}</span>
          </div>
        </div>

        {/* ── Right Collapsible BIM Inspector Panel ─────────────────────── */}
        {showBIMInspector && (
          <div className="w-72 sm:w-80 h-full bg-neutral-900/98 border-l border-neutral-800 flex flex-col z-20 shadow-2xl transition-all">
            <div className="p-3 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/60">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-200">
                <FolderTree className="w-4 h-4 text-blue-400" />
                <span>{t('bimTreeTitle')}</span>
              </div>
              <button
                onClick={() => setShowBIMInspector(false)}
                className="text-neutral-400 hover:text-white text-xs p-1 rounded hover:bg-neutral-800"
                aria-label={t('closeBimInspector')}
              >
                ✕
              </button>
            </div>

            {/* Hierarchical Element List */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2 text-xs divide-y divide-neutral-800/60">
              <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider mb-2">
                {t('bimHierarchy')}
              </div>
              {bimElements.map((elem) => (
                <div
                  key={elem.id}
                  onClick={() => setSelectedElementId(elem.id)}
                  className={`pt-2 pb-2 px-2 rounded-lg cursor-pointer transition ${
                    selectedElementId === elem.id
                      ? 'bg-blue-600/20 border border-blue-500/50 text-white'
                      : 'hover:bg-neutral-800/60 text-neutral-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className="truncate">{elem.name}</span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-400">
                      {elem.level}
                    </span>
                  </div>
                  <div className="text-[10px] text-neutral-400 truncate mt-0.5 font-mono">
                    {elem.family}
                  </div>
                </div>
              ))}

              {/* Selected Element Detailed Parameter Inspector */}
              <div className="pt-4 space-y-2">
                <div className="text-[10px] font-bold uppercase tracking-wider text-blue-400 flex items-center gap-1">
                  <Info className="w-3 h-3" />
                  <span>{t('elementParameters')}</span>
                </div>

                <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-800 space-y-1.5 text-[11px] font-mono">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">{t('paramCategory')}</span>
                    <span className="text-neutral-200 font-semibold">{activeElement.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">{t('paramMaterial')}</span>
                    <span className="text-neutral-200 truncate max-w-[150px]">{activeElement.material}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">{t('paramVolume')}</span>
                    <span className="text-emerald-400">{activeElement.volume}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">{t('paramElevation')}</span>
                    <span className="text-neutral-300">{activeElement.level}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Filter Action in BIM Panel */}
            <div className="p-3 border-t border-neutral-800 bg-neutral-950/80 space-y-2 text-xs">
              <button
                onClick={handleTriggerAIRender}
                className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t('renderSelectedAI')}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── Bottom Status Bar ────────────────────────────────────────── */}
      <div className="bg-neutral-900 border-t border-neutral-800 px-3 py-1.5 flex flex-wrap items-center justify-between text-[11px] text-neutral-400 z-10 font-mono">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span>{t('webglStatus')}</span>
          </span>
          <span className="hidden sm:inline text-neutral-600">|</span>
          <span className="hidden sm:inline">{t('polygonsLabel')}</span>
          <span className="hidden sm:inline text-neutral-600">|</span>
          <span className="hidden sm:inline">{t('lightingLabel', { sunAngle: lightingStyle.sunAngle })}</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-emerald-400">● 60 FPS</span>
          <span className="text-neutral-600">|</span>
          <span>TYPUS 3D STUDIO v2.4</span>
        </div>
      </div>

    </div>
  )
}
