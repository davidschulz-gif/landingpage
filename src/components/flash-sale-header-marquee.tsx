'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Timer, Tag, Flame } from 'lucide-react'
import { useLocale } from 'next-intl'
import { apiUrl } from '@/lib/constants'
import {
  getActiveCoupon,
  saveCouponActivation,
  markCouponAsExpired,
  getCouponActivation,
  removeCouponActivation,
  isCouponExpired,
  normalizeCouponCode,
  hasAvailableDiscountSlots,
  formatDiscountLabel,
  STANDARD_PROMO_CODE,
  TEMPORARY_PROMO_CAMPAIGN,
  isTemporaryPromoActive,
  getDefaultPromoCode,
  usesSessionExpiration,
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
  const defaultPromoCode = getDefaultPromoCode()

  // Hidden until backend/API confirms a valid active discount is available
  const [internalVisible, setInternalVisible] = useState(false)
  const [marqueeMode, setMarqueeMode] = useState<'promo' | 'countdown'>('promo')
  const [couponCode, setCouponCode] = useState(normalizeCouponCode(propCode) || defaultPromoCode)
  const [discountText, setDiscountText] = useState(propDiscountText || '')
  const [timeLeft, setTimeLeft] = useState<number>(24 * 60 * 60)
  const [copied, setCopied] = useState(false)

  const isVisible =
    propIsVisible === false || forceExpired ? false : internalVisible

  const activeCodeRef = useRef<string>(couponCode)
  activeCodeRef.current = couponCode

  const validateAndSyncDiscount = useCallback(
    async (signal?: AbortSignal) => {
      if (propIsVisible === false || forceExpired) {
        setInternalVisible(false)
        return
      }

      const candidates: string[] = []
      const pushCandidate = (code?: string | null) => {
        const norm = normalizeCouponCode(code)
        if (norm && !candidates.includes(norm)) {
          candidates.push(norm)
        }
      }

      const currentDefaultCode = getDefaultPromoCode()
      const tempActive = isTemporaryPromoActive()

      if (propCode) {
        pushCandidate(propCode)
      } else {
        if (typeof window !== 'undefined') {
          const searchParams = new URLSearchParams(window.location.search)
          pushCandidate(searchParams.get('promoCode') || searchParams.get('coupon'))
        }
        const active = getActiveCoupon()
        if (tempActive) {
          // During the temporary X40 campaign (until 19.12.2026), prioritize X40 over a stale cached T30
          if (active && active.code !== STANDARD_PROMO_CODE) {
            pushCandidate(active.code)
          }
          pushCandidate(currentDefaultCode)
        } else {
          // After 19.12.2026, automatically revert to STANDARD_PROMO_CODE ('T30')
          if (active && active.code !== TEMPORARY_PROMO_CAMPAIGN.code) {
            pushCandidate(active.code)
          }
          pushCandidate(currentDefaultCode)
        }
      }

      for (const candidate of candidates) {
        if (isCouponExpired(candidate)) {
          continue
        }

        try {
          const response = await fetch(
            `${apiUrl}/api/subscription/public/validate-promo-code`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              cache: 'no-store',
              signal,
              body: JSON.stringify({
                promoCode: candidate,
                currency: 'eur',
              }),
            }
          )

          if (signal?.aborted) return

          const data = await response.json().catch(() => null)

          if (!response.ok || !data?.valid || !hasAvailableDiscountSlots(data.discount)) {
            removeCouponActivation(candidate)
            continue
          }

          const verifiedCode = normalizeCouponCode(data.code || candidate)
          const dynamicLabel =
            propDiscountText || formatDiscountLabel(data.discount, isDe)

          // Only T30 enters 24h session countdown mode; temporary codes stay in promo mode without 24h expiry
          if (usesSessionExpiration(verifiedCode)) {
            const existingActivation = getCouponActivation(verifiedCode)
            if (existingActivation && !isCouponExpired(verifiedCode)) {
              setCouponCode(verifiedCode)
              setDiscountText(dynamicLabel)
              setMarqueeMode('countdown')
              setTimeLeft(
                Math.max(0, Math.floor((existingActivation.expiresAt - Date.now()) / 1000))
              )
              setInternalVisible(true)
              return
            }

            if (propIsVisible && propCode) {
              const record = saveCouponActivation(verifiedCode, dynamicLabel, data.discount)
              if (record.isExpired) {
                continue
              }
              setCouponCode(record.code)
              setDiscountText(dynamicLabel)
              setMarqueeMode('countdown')
              setTimeLeft(Math.max(0, Math.floor((record.expiresAt - Date.now()) / 1000)))
              setInternalVisible(true)
              return
            }
          }

          setCouponCode(verifiedCode)
          setDiscountText(dynamicLabel)
          setMarqueeMode('promo')
          setInternalVisible(true)
          return
        } catch (err: any) {
          if (err?.name === 'AbortError') return
        }
      }

      // No valid active discount available: completely hide marquee
      if (!signal?.aborted) {
        setInternalVisible(false)
      }
    },
    [propCode, propDiscountText, propIsVisible, forceExpired, isDe]
  )

  // 1. Verify discount availability from backend on mount / prop change
  useEffect(() => {
    const controller = new AbortController()
    validateAndSyncDiscount(controller.signal)
    return () => controller.abort()
  }, [validateAndSyncDiscount])

  // 2. Real-time countdown timer that strictly applies to T30 (24h session expiration)
  useEffect(() => {
    if (!isVisible || marqueeMode !== 'countdown' || !usesSessionExpiration(couponCode)) return

    const hideExpired = (codeToExpire: string) => {
      markCouponAsExpired(codeToExpire)
      setInternalVisible(false)
      setTimeLeft(0)

      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('typus-coupon-applied', {
            detail: {
              isApplied: false,
              code: codeToExpire,
              discountText: '',
              expired: true,
            },
          })
        )
      }
    }

    const tick = () => {
      const currentCode = activeCodeRef.current

      if (isCouponExpired(currentCode)) {
        hideExpired(currentCode)
        return
      }

      const record = getCouponActivation(currentCode) || getActiveCoupon()
      if (!record) {
        hideExpired(currentCode)
        return
      }

      const diff = Math.max(0, Math.floor((record.expiresAt - Date.now()) / 1000))
      if (diff <= 0) {
        hideExpired(record.code)
      } else {
        setTimeLeft(diff)
      }
    }

    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [isVisible, marqueeMode, couponCode])

  // 3. Listen for coupon events and cross-tab storage changes
  useEffect(() => {
    const handleCouponAppliedEvent = (e: any) => {
      if (!e.detail) return

      if (e.detail.expired) {
        setInternalVisible(false)
        return
      }

      if (e.detail.isApplied) {
        const code = normalizeCouponCode(e.detail.code || getDefaultPromoCode())
        if (
          !code ||
          isCouponExpired(code) ||
          (e.detail.discount && !hasAvailableDiscountSlots(e.detail.discount))
        ) {
          setInternalVisible(false)
          return
        }

        const text =
          e.detail.discountText ||
          (e.detail.discount ? formatDiscountLabel(e.detail.discount, isDe) : '')
        if (!text) {
          validateAndSyncDiscount()
          return
        }

        const record = saveCouponActivation(code, text, e.detail.discount)
        if (record.isExpired) {
          setInternalVisible(false)
          return
        }

        setCouponCode(record.code)
        setDiscountText(record.discountText)
        if (usesSessionExpiration(record.code)) {
          setMarqueeMode('countdown')
          setTimeLeft(Math.max(0, Math.floor((record.expiresAt - Date.now()) / 1000)))
        } else {
          setMarqueeMode('promo')
        }
        setInternalVisible(true)
      } else {
        validateAndSyncDiscount()
      }
    }

    const handleStorageEvent = (e: StorageEvent) => {
      if (e.key === null || e.key.includes('typus_')) {
        validateAndSyncDiscount()
      }
    }

    window.addEventListener('typus-coupon-applied', handleCouponAppliedEvent)
    window.addEventListener('storage', handleStorageEvent)

    return () => {
      window.removeEventListener('typus-coupon-applied', handleCouponAppliedEvent)
      window.removeEventListener('storage', handleStorageEvent)
    }
  }, [isDe, validateAndSyncDiscount])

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
          navigator.clipboard.writeText(couponCode)
          setCopied(true)
          setTimeout(() => setCopied(false), 2500)
        }
      } catch {
        // ignore clipboard errors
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

  if (!isVisible || !discountText) return null

  const isPromo = marqueeMode === 'promo'
  const isTempX40Banner =
    couponCode === TEMPORARY_PROMO_CAMPAIGN.code && isTemporaryPromoActive()

  const messagePromoDE = isTempX40Banner
    ? `TEMPORÄRE AKTION • ${discountText} • NUR BIS ${TEMPORARY_PROMO_CAMPAIGN.endDateLabelDE} • CODE: ${couponCode}`
    : `TEMPORÄRE AKTION • ${discountText} • CODE: ${couponCode}`
  const messagePromoEN = isTempX40Banner
    ? `TEMPORARY PROMOTION • ${discountText} • ENDS ${TEMPORARY_PROMO_CAMPAIGN.endDateLabelEN} • CODE: ${couponCode}`
    : `TEMPORARY PROMOTION • ${discountText} • CODE: ${couponCode}`

  const messageActiveDE =
    'Begrenzte Plätze verfügbar. Dieser Platz ist für 24 Stunden für Sie reserviert.'
  const messageActiveEN =
    'Limited spaces available. This seat is reserved for you for 24 hours.'

  const messagePrimary = isPromo
    ? isDe
      ? messagePromoDE
      : messagePromoEN
    : isDe
      ? messageActiveDE
      : messageActiveEN

  const messageSecondary = isPromo
    ? isDe
      ? messagePromoEN
      : messagePromoDE
    : isDe
      ? messageActiveEN
      : messageActiveDE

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
                <Flame className="w-4 h-4 fill-white shrink-0 animate-pulse" />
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
                <Flame className="w-4 h-4 fill-white shrink-0 animate-pulse" />
                <span>{messageSecondary}</span>
              </span>
            </div>
          </div>

          {/* Right Badge: Promo code or Countdown timer */}
          {isPromo ? (
            <button
              type="button"
              onClick={handleBadgeClick}
              className="shrink-0 flex items-center gap-2 bg-white text-[#FF3F34] px-3.5 py-1 rounded-full text-xs sm:text-sm font-sans font-bold tracking-wider uppercase shadow-xs hover:bg-white/95 transition-all active:scale-95 cursor-pointer"
              title={isDe ? 'Code kopieren' : 'Copy code'}
            >
              <Tag className="w-4 h-4 text-[#FF3F34] shrink-0" />
              <span className="text-[#FF3F34]">
                {copied ? (isDe ? 'KOPIERT!' : 'COPIED!') : `CODE: ${couponCode}`}
              </span>
            </button>
          ) : (
            <div className="shrink-0 flex items-center gap-2 bg-white text-[#FF3F34] px-3.5 py-1 rounded-full text-xs sm:text-sm font-mono font-bold tracking-widest shadow-xs">
              <Timer
                className="w-4 h-4 shrink-0 animate-spin text-[#FF3F34]"
                style={{ animationDuration: '6s' }}
              />
              <span className="text-[#FF3F34]">
                {isDe ? 'ENDET IN' : 'EXPIRES IN'}: {formatTime(timeLeft)}
              </span>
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
