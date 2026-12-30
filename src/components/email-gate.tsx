'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const EmailGateModal = dynamic(
  () => import('./email-gate-modal').then(mod => mod.EmailGateModal),
  { ssr: false }
)

export function EmailGate({ children }: { children: React.ReactNode }) {
  const [showGate, setShowGate] = useState(false)
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null)

  useEffect(() => {
    const handleShowGate = (e: Event) => {
      const customEvent = e as CustomEvent<{ redirectUrl?: string }>
      const targetUrl = customEvent.detail?.redirectUrl || null
      setRedirectUrl(targetUrl)
      setShowGate(true)
      document.body.style.overflow = 'hidden'
    }

    window.addEventListener('show-email-gate', handleShowGate)
    return () => {
      window.removeEventListener('show-email-gate', handleShowGate)
    }
  }, [])

  return (
    <>
      {children}
      {showGate && (
        <EmailGateModal
          redirectUrl={redirectUrl}
          onClose={() => {
            document.body.style.overflow = ''
            setShowGate(false)
          }}
        />
      )}
    </>
  )
}
