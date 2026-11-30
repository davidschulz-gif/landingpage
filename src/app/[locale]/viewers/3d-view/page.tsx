'use client'

import React from 'react'
import { Interactive3DViewport } from '@/components/research-viewers/interactive-3d-viewport'

export default function ThreeDViewerRoute() {
  return (
    <div className="w-full min-h-screen bg-neutral-950 p-2 sm:p-4 flex flex-col justify-center">
      <Interactive3DViewport isStandalone={true} />
    </div>
  )
}
