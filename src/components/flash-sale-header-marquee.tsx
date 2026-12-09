'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Timer, Tag, Flame, AlertCircle } from 'lucide-react'
import { useLocale } from 'next-intl'
import {
  getActiveCoupon,
  saveCouponActivation,
  markCouponAsExpired,
  getCouponActivation,
  isCouponExpired,
  EXPIRED_COUPON_MESSAGE_DE,
  EXPIRED_COUPON_MESSAGE_EN,
} from '@/lib/coupon-storage'

interface FlashSaleHeaderMarqueeProps {
  couponCode?: string
  discountText?: string
  isVisible?: boolean
  forceExpired?: boolean
}

export function FlashSaleHeaderMarquee({
  couponCode: propCode,
  discountText: propDiscountText,
  isVisible: propIsVisible,
  forceExpired,
}: FlashSaleHeaderMarqueeProps) {
  const locale = useLocale()
  const isDe = locale === 'de'

  // Avoid Next.js SSR hydration mismatches by initializing false on server
  const [internalVisible, setInternalVisible] = useState(true)
  const [marqueeMode, setMarqueeMode] = useState<'promo' | 'countdown' | 'expired'>('promo')
  const [couponCode, setCouponCode] = useState(propCode || 'T30')
  const [discountText, setDiscountText] = useState(propDiscountText || (isDe ? '30% RABATT' : '30% OFF'))
  const [timeLeft, setTimeLeft] = useState<number>(24 * 60 * 60) // 24 hours (86400s)
  const [copied, setCopied] = useState(false)

  const isVisible = propIsVisible !== undefined ? propIsVisible : internalVisible
  const activeCodeRef = useRef<string>(couponCode)
  activeCodeRef.current = couponCode

  // 1. Initial client-side restoration from localStorage
  useEffect(() => {
    const codeToCheck = propCode || 'T30'

    if (forceExpired) {
      setInternalVisible(true)
      setMarqueeMode('expired')
      setCouponCode(codeToCheck)
      return
    }

    // Check if there is an active unexpired coupon in localStorage
    const active = getActiveCoupon()

    if (active && !isCouponExpired(active.code)) {
      setInternalVisible(true)
      setMarqueeMode('countdown')
      setCouponCode(active.code)
      setDiscountText(active.discountText)
      const diff = Math.max(0, Math.floor((active.expiresAt - Date.now()) / 1000))
      setTimeLeft(diff)
    } else if (propIsVisible && propCode) {
      // If parent explicitly set isVisible=true with a specific code, activate with 24h timer
      const textToUse = propDiscountText || (isDe ? '30% RABATT' : '30% OFF')
      const record = saveCouponActivation(codeToCheck, textToUse)

      if (record.isExpired) {
        setInternalVisible(true)
        setMarqueeMode(record.code.toUpperCase() === 'T30' ? 'expired' : 'promo')
        setCouponCode(record.code)
      } else {
        setInternalVisible(true)
        setMarqueeMode('countdown')
        setCouponCode(record.code)
        setDiscountText(record.discountText)
        const diff = Math.max(0, Math.floor((record.expiresAt - Date.now()) / 1000))
        setTimeLeft(diff)
      }
    } else {
      // Default state before code is entered (even if T30 previously expired; expired banner only shows on T30 entry attempt)
      setInternalVisible(true)
      setMarqueeMode('promo')
      setCouponCode(propCode || 'T30')
    }
  }, [propIsVisible, propCode, propDiscountText, forceExpired])

  // 2. Real-time countdown timer that strictly references the expirationTimestamp
  useEffect(() => {
    if (!isVisible || marqueeMode !== 'countdown') return

    const tick = () => {
      const currentCode = activeCodeRef.current

      if (isCouponExpired(currentCode)) {
        markCouponAsExpired(currentCode)
        setMarqueeMode('promo')
        setTimeLeft(0)

        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent('typus-coupon-applied', {
              detail: {
                isApplied: false,
                code: currentCode,
                discountText: '',
                expired: true,
                autoExpired: true,
              },
            })
          )
        }
        return
      }

      const record = getCouponActivation(currentCode) || getActiveCoupon()

      if (!record) {
        // Expired or missing
        markCouponAsExpired(currentCode)
        setMarqueeMode('promo')
        setTimeLeft(0)

        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent('typus-coupon-applied', {
              detail: {
                isApplied: false,
                code: currentCode,
                discountText: '',
                expired: true,
                autoExpired: true,
              },
            })
          )
        }
        return
      }

      const diff = Math.max(0, Math.floor((record.expiresAt - Date.now()) / 1000))

      if (diff <= 0) {
        // 24-hour period has expired! Clear active discount and revert to promo until T30 is re-entered
        markCouponAsExpired(record.code)
        setMarqueeMode('promo')
        setTimeLeft(0)

        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent('typus-coupon-applied', {
              detail: {
                isApplied: false,
                code: record.code,
                discountText: '',
                expired: true,
                autoExpired: true,
              },
            })
          )
        }
      } else {
        setTimeLeft(diff)
      }
    }

    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [isVisible, marqueeMode, couponCode])

  // 3. Listen for window events and cross-tab storage changes
  useEffect(() => {
    const handleCouponAppliedEvent = (e: any) => {
      if (!e.detail) return

      if (e.detail.expired) {
        if (e.detail.autoExpired) {
          setMarqueeMode('promo')
          setInternalVisible(true)
          return
        }
        const enteredCode = (e.detail.code || '').trim().toUpperCase()
        if (enteredCode === 'T30') {
          setMarqueeMode('expired')
          setInternalVisible(true)
          setCouponCode('T30')
        }
        return
      }

      if (e.detail.isApplied) {
        const code = e.detail.code || 'T30'
        const text = e.detail.discountText || (isDe ? '30% RABATT' : '30% OFF')

        if (isCouponExpired(code)) {
          setMarqueeMode(code.trim().toUpperCase() === 'T30' ? 'expired' : 'promo')
          setInternalVisible(true)
          setCouponCode(code)
          return
        }

        // Persist coupon activation in localStorage (starts 24h timer once, or reuses valid timer)
        const record = saveCouponActivation(code, text, e.detail.discount)

        if (record.isExpired) {
          setMarqueeMode(record.code.toUpperCase() === 'T30' ? 'expired' : 'promo')
          setInternalVisible(true)
          setCouponCode(record.code)
        } else {
          setMarqueeMode('countdown')
          setInternalVisible(true)
          setCouponCode(record.code)
          setDiscountText(record.discountText)
          const diff = Math.max(0, Math.floor((record.expiresAt - Date.now()) / 1000))
          setTimeLeft(diff)
        }
      } else {
        // Not applied and not expired: revert to promo marquee
        setMarqueeMode('promo')
        setInternalVisible(true)
      }
    }

    const handleStorageEvent = (e: StorageEvent) => {
      if (e.key === null || e.key.includes('typus_')) {
        const active = getActiveCoupon()
        if (active && !isCouponExpired(active.code)) {
          setMarqueeMode('countdown')
          setInternalVisible(true)
          setCouponCode(active.code)
          setDiscountText(active.discountText)
          const diff = Math.max(0, Math.floor((active.expiresAt - Date.now()) / 1000))
          setTimeLeft(diff)
        } else {
          setMarqueeMode('promo')
          setInternalVisible(true)
        }
      }
    }

    window.addEventListener('typus-coupon-applied', handleCouponAppliedEvent)
    window.addEventListener('storage', handleStorageEvent)

    return () => {
      window.removeEventListener('typus-coupon-applied', handleCouponAppliedEvent)
      window.removeEventListener('storage', handleStorageEvent)
    }
  }, [])

  // Format seconds as HH:MM:SS or MM:SS
  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600)
    const m = Math.floor((totalSeconds % 3600) / 60)
    const s = totalSeconds % 60

    if (h > 0) {
      return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
    }
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  const handleBadgeClick = () => {
    if (marqueeMode === 'promo') {
      try {
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
          navigator.clipboard.writeText('T30')
          setCopied(true)
          setTimeout(() => setCopied(false), 2500)
        }
      } catch (e) {
        // ignore
      }
      const input =
        document.getElementById('prof-promo-code-input') ||
        (document.querySelector('input[placeholder*="Code"]') as HTMLInputElement | null)
      if (input) {
        input.scrollIntoView({ behavior: 'smooth', block: 'center' })
        input.focus()
      }
    }
  }

  if (!isVisible) return null

  const isExpired = marqueeMode === 'expired'
  const isPromo = marqueeMode === 'promo'

  // Promo messages (default before code is entered)
  const messagePromoDE = 'TEMPORÄRE AKTION • 30% RABATT • CODE: T30'
  const messagePromoEN = 'TEMPORARY PROMOTION • 30% OFF • CODE: T30'

  // Active reservation messages (after code is entered)
  const messageActiveDE = 'Begrenzte Plätze verfügbar. Dieser Platz ist für 24 Stunden für Sie reserviert.'
  const messageActiveEN = 'Limited spaces available. This seat is reserved for you for 24 hours.'

  // Expired messages
  const messageExpiredDE = EXPIRED_COUPON_MESSAGE_DE
  const messageExpiredEN = EXPIRED_COUPON_MESSAGE_EN

  const messagePrimary = isPromo
    ? (isDe ? messagePromoDE : messagePromoEN)
    : isExpired
      ? (isDe ? messageExpiredDE : messageExpiredEN)
      : (isDe ? messageActiveDE : messageActiveEN)

  const messageSecondary = isPromo
    ? (isDe ? messagePromoEN : messagePromoDE)
    : isExpired
      ? (isDe ? messageExpiredEN : messageExpiredDE)
      : (isDe ? messageActiveEN : messageActiveDE)

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="w-full text-white relative z-[99999] overflow-hidden shadow-md"
        style={{ backgroundColor: '#FF3F34' }}
      >
        <div className="py-2.5 px-4 flex items-center justify-between max-w-7xl mx-auto gap-4">
          {/* Continuous Bilingual Marquee Ticker */}
          <div className="relative flex-1 overflow-hidden whitespace-nowrap">
            <div className="inline-flex animate-marquee gap-8 items-center text-xs sm:text-sm font-bold tracking-wider uppercase font-sans">
              <span className="flex items-center gap-2">
                {isExpired ? (
                  <AlertCircle className="w-4 h-4 fill-white text-[#FF3F34] shrink-0" />
                ) : (
                  <Flame className="w-4 h-4 fill-white shrink-0 animate-pulse" />
                )}
                <span>{messagePrimary}</span>
              </span>
              <span className="flex items-center gap-2">
                <span>{messageSecondary}</span>
              </span>
              <span className="flex items-center gap-2">
                <Tag className="w-4 h-4 shrink-0" />
                <span>{messagePrimary}</span>
              </span>
              <span className="flex items-center gap-2">
                {isExpired ? (
                  <AlertCircle className="w-4 h-4 fill-white text-[#FF3F34] shrink-0" />
                ) : (
                  <Flame className="w-4 h-4 fill-white shrink-0 animate-pulse" />
                )}
                <span>{messageSecondary}</span>
              </span>
            </div>
          </div>

          {/* Right Badge: Promo code / Countdown timer / Expired badge */}
          {marqueeMode === 'promo' ? (
            <button
              type="button"
              onClick={handleBadgeClick}
              className="shrink-0 flex items-center gap-2 bg-white text-[#FF3F34] px-3.5 py-1 rounded-full text-xs sm:text-sm font-sans font-bold tracking-wider uppercase shadow-xs hover:bg-white/95 transition-all active:scale-95 cursor-pointer"
              title={isDe ? 'Code kopieren' : 'Copy code'}
            >
              <Tag className="w-4 h-4 text-[#FF3F34] shrink-0" />
              <span className="text-[#FF3F34]">
                {copied ? (isDe ? 'KOPIERT!' : 'COPIED!') : 'CODE: T30'}
              </span>
            </button>
          ) : marqueeMode === 'countdown' ? (
            <div className="shrink-0 flex items-center gap-2 bg-white text-[#FF3F34] px-3.5 py-1 rounded-full text-xs sm:text-sm font-mono font-bold tracking-widest shadow-xs">
              <Timer className="w-4 h-4 shrink-0 animate-spin text-[#FF3F34]" style={{ animationDuration: '6s' }} />
              <span className="text-[#FF3F34]">
                {isDe ? 'ENDET IN' : 'EXPIRES IN'}: {formatTime(timeLeft)}
              </span>
            </div>
          ) : (
            <div className="shrink-0 flex items-center gap-2 bg-white text-[#FF3F34] px-3.5 py-1 rounded-full text-xs sm:text-sm font-sans font-bold tracking-wider uppercase shadow-xs">
              <AlertCircle className="w-4 h-4 text-[#FF3F34] shrink-0" />
              <span className="text-[#FF3F34]">{isDe ? 'KEIN RABATT VERFÜGBAR' : 'NO DISCOUNT AVAILABLE'}</span>
            </div>
          )}
        </div>

        <style jsx>{`
          @keyframes marquee {
            0% {
              transform: translateX(0%);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          .animate-marquee {
            display: inline-flex;
            white-space: nowrap;
            animation: marquee 25s linear infinite;
          }
        `}</style>
      </motion.div>
    </AnimatePresence>
  )
}
