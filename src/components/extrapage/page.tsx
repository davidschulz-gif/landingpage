'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import Link from 'next/link'
import { getOrderPageData } from '@/components/order-overview-data'
import { Check, Loader2, X, ArrowLeft } from 'lucide-react'
import { IconMail, IconX, IconAlertCircle, IconLoader2 } from '@tabler/icons-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useIsEurope } from '@/hooks/use-is-europe'
import { apiUrl } from '@/lib/constants'
import OnboardingWizard from '@/components/onboarding/onboarding-wizard'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { ToastProvider } from '@/components/providers/toast-provider'

const apiBaseUrl = `${apiUrl}/api/subscription/public/`

export default function OrderPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const locale = useLocale()
  const isEurope = useIsEurope()
  const t = useTranslations('Pricing')
  const tModal = useTranslations('SubscriptionModal')

  const planParam = searchParams.get('plan') || 'pro'
  const billingParam = searchParams.get('billing') || 'monthly'
  const rawSeatsParam = Number(searchParams.get('seats') || 0)
  const seatsParam = rawSeatsParam > 0 ? rawSeatsParam : (planParam.toUpperCase() === 'TEAM' ? 10 : planParam.toUpperCase() === 'PRO' ? 2 : 1)
  const urlPromoCode = searchParams.get('promoCode') || ''

  const planId = `${planParam.toLowerCase()}-${billingParam.toLowerCase()}`
  const data = getOrderPageData(planId, locale)

  // Consents & Checkboxes
  const [checked1, setChecked1] = useState(false)
  const [checked2, setChecked2] = useState(false)
  const [checked3, setChecked3] = useState(false)
  const allChecked = checked1 && checked2 && checked3

  // Flow State
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false)
  const [userEmail, setUserEmail] = useState('')
  const [marketingConsent, setMarketingConsent] = useState(true)
  const [privacyConsent, setPrivacyConsent] = useState(false)
  const [termsConsent, setTermsConsent] = useState(false)
  
  const [isVerifyingEmail, setIsVerifyingEmail] = useState(false)
  const [emailError, setEmailError] = useState<string | null>(null)
  
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [onboardingData, setOnboardingData] = useState<any>(null)
  const [universityName, setUniversityName] = useState<string | null>(null)
  
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Plan Prices & Stripe IDs
  const [plans, setPlans] = useState<any[]>([])
  const [stripePriceId, setStripePriceId] = useState('')
  const [isVat, setIsVat] = useState(true)
  const [locationContinent, setLocationContinent] = useState<string | null>(null)
  const [locationCountryCode, setLocationCountryCode] = useState<string | null>(null)
  const [locationCurrency, setLocationCurrency] = useState<string | null>(null)
  const [planCurrency, setPlanCurrency] = useState<'eur' | 'usd'>('eur')

  // Promo code
  const [promoCode, setPromoCode] = useState(urlPromoCode)
  const [promoDiscount, setPromoDiscount] = useState<any>(null)

  useEffect(() => {
    fetchPlans()
  }, [isEurope])

  // Sync window.isCheckoutActive state to prevent BeforeYouGoPopup interference
  useEffect(() => {
    if (typeof window !== 'undefined') {
      (window as any).isCheckoutActive = isEmailModalOpen || showOnboarding;
    }
    return () => {
      if (typeof window !== 'undefined') {
        (window as any).isCheckoutActive = false;
      }
    };
  }, [isEmailModalOpen, showOnboarding])

  const fetchPlans = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}plans?currency=${isEurope ? 'eur' : 'usd'}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      })
      const plansData = await response.json()
      setPlans(plansData?.regularPlans || [])
      setPlanCurrency(plansData?.currency || 'eur')
      if (plansData?.location?.isVat !== undefined) {
        setIsVat(plansData.location.isVat)
      }
      if (plansData?.location?.continent) {
        setLocationContinent(plansData.location.continent)
      }
      if (plansData?.location?.country_code) {
        setLocationCountryCode(plansData.location.country_code)
      }
      if (plansData?.location?.currency) {
        setLocationCurrency(plansData.location.currency)
      }
    } catch (error) {
      console.error('Failed to fetch plans:', error)
    }
  }

  // Resolve stripe price ID once plans are loaded
  useEffect(() => {
    if (plans.length > 0) {
      const targetPlan =
        plans.find((p: any) => p.planType.toLowerCase() === planParam.toLowerCase() && Number(p.seats || 1) === seatsParam) ||
        plans.find((p: any) => p.planType.toLowerCase() === planParam.toLowerCase())
      if (targetPlan) {
        const stripePrices = targetPlan.stripePrices || {}
        const mappedPriceId = billingParam.toLowerCase() === 'yearly' ? stripePrices.YEARLY : stripePrices.MONTHLY
        setStripePriceId(mappedPriceId || '')
      }
    }
  }, [plans, planParam, billingParam, seatsParam])

  // Validate URL promo code if present
  useEffect(() => {
    if (urlPromoCode) {
      validatePromo(urlPromoCode)
    }
  }, [urlPromoCode, planParam, billingParam])

  const validatePromo = async (code: string) => {
    if (!code) return
    try {
      const response = await fetch(`${apiBaseUrl}validate-promo-code`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          promoCode: code.trim(),
          billingCycle: billingParam.toUpperCase(),
          planType: planParam.toUpperCase(),
          isEducational: false,
          currency: planCurrency,
        }),
      })
      const res = await response.json()
      if (response.ok && res.valid) {
        setPromoDiscount(res.discount)
      }
    } catch (e) {
      console.error('Promo validation error:', e)
    }
  }

  const handleStartOrder = () => {
    if (!allChecked) return
    setIsEmailModalOpen(true)
  }

  const handleEmailSubmit = async () => {
    if (!userEmail || !userEmail.trim()) {
      setEmailError(tModal('errorRequired'))
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(userEmail.trim())) {
      setEmailError(tModal('errorInvalidEmail'))
      return
    }

    setIsVerifyingEmail(true)
    setEmailError(null)

    try {
      const verifyResponse = await fetch(`${apiBaseUrl}verify-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail.trim(), isEducational: false }),
      })
      const verifyData = await verifyResponse.json()

      if (!verifyResponse.ok) {
        toast.error(verifyData.message || 'An unexpected error occurred')
        setEmailError(verifyData.message || 'An unexpected error occurred')
        setIsVerifyingEmail(false)
        return
      }

      if (verifyData.universityName) {
        setUniversityName(verifyData.universityName)
      }

      if (verifyData.data) {
        setOnboardingData(verifyData.data)
      }

      setIsVerifyingEmail(false)
      setIsEmailModalOpen(false)
      setShowOnboarding(true)
    } catch (error: any) {
      console.error('Email verification error:', error)
      setEmailError(error.message || 'Failed to verify email')
      setIsVerifyingEmail(false)
    }
  }

  const getTrackingCookies = () => {
    if (typeof document === 'undefined') return {}

    const getCookiesMap = () => document.cookie.split(';').reduce((acc, cookie) => {
      const [key, value] = cookie.split('=').map(c => c.trim())
      if (key) acc[key] = value
      return acc
    }, {} as Record<string, string>)

    let cookies = getCookiesMap()
    const urlParams = new URLSearchParams(window.location.search)
    const gclid = urlParams.get('gclid') || cookies['gclid'] || null
    const gbraid = urlParams.get('gbraid') || cookies['gbraid'] || null
    const wbraid = urlParams.get('wbraid') || cookies['wbraid'] || null

    if (urlParams.get('gclid')) {
      document.cookie = `gclid=${gclid}; path=/; max-age=7776000`
    }

    return {
      _ga: cookies['_ga'] || null,
      _ga_QR6YQP6P8N: cookies['_ga_QR6YQP6P8N'] || null,
      _fbp: cookies['_fbp'] || null,
      FPID: cookies['FPID'] || null,
      gclid: cookies['gclid'] || urlParams.get('gclid') || null,
      gbraid: cookies['gbraid'] || urlParams.get('gbraid') || null,
      wbraid: cookies['wbraid'] || urlParams.get('wbraid') || null,
      utm_source: cookies['utm_source'] || urlParams.get('utm_source') || null,
      utm_medium: cookies['utm_medium'] || urlParams.get('utm_medium') || null,
      utm_campaign: cookies['utm_campaign'] || urlParams.get('utm_campaign') || null,
      utm_content: cookies['utm_content'] || urlParams.get('utm_content') || null,
      utm_term: cookies['utm_term'] || urlParams.get('utm_term') || null,
      utm_campaign_name: cookies['utm_campaign_name'] || urlParams.get('utm_campaign_name') || null,
      gad_source: cookies['gad_source'] || urlParams.get('gad_source') || null,
      gad_campaignid: cookies['gad_campaignid'] || urlParams.get('gad_campaignid') || null,
      bi: cookies['stapeUserId'] || null,
    }
  }

  const handleOnboardingComplete = async (completedOnboardingData: any) => {
    setOnboardingData(completedOnboardingData)
    setShowOnboarding(false)
    setIsSubmitting(true)

    try {
      // 1. Submit Onboarding Data
      try {
        const submitResponse = await fetch(`${apiUrl}/api/onboarding/public/submit`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: userEmail.trim(),
            marketingConsent,
            privacyConsent,
            termsConsent,
            language: locale,
            ...(locationCountryCode && { countryCode: locationCountryCode }),
            ...(locationCurrency && { currency: locationCurrency }),
            ...(locationContinent && { continent: locationContinent }),
            ...completedOnboardingData
          }),
        })
        if (!submitResponse.ok) {
          console.error('Failed to save public onboarding data:', await submitResponse.json())
        }
      } catch (e) {
        console.error('Error submitting public onboarding data:', e)
      }

      // 2. Call Stripe Checkout
      const checkoutData = {
        email: userEmail.trim(),
        planType: planParam.toUpperCase(),
        billingCycle: billingParam.toUpperCase(),
        seats: seatsParam,
        isEducational: false,
        promoCode: promoDiscount ? promoCode.trim() : null,
        currency: planCurrency,
        cancelUrl: window.location.href,
        marketingConsent,
        privacyConsent,
        termsConsent,
        language: locale,
        onboardingData: completedOnboardingData,
        trackingData: getTrackingCookies(),
      }

      const response = await fetch(`${apiBaseUrl}checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(checkoutData)
      })
      
      const resData = await response.json()
      if (resData.url) {
        window.location.href = resData.url
      } else {
        toast.error(resData.message || 'Failed to create checkout session')
        setIsSubmitting(false)
      }
    } catch (e) {
      console.error(e)
      toast.error('Network error. Please try again.')
      setIsSubmitting(false)
    }
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFFFF]">
        <Loader2 className="animate-spin text-black" size={40} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] py-12 px-4 sm:px-6 lg:px-8 font-sans text-gray-900">
      <div className="max-w-4xl mx-auto">
        <Link
          href={`/${locale}/pricing`}
          className="mb-8 inline-flex items-center text-sm  uppercase tracking-tight text-gray-500 hover:text-black transition-colors group"
        >
          <ArrowLeft className="w-4.5 h-4.5 mr-2 group-hover:-translate-x-1 transition-transform" />
          {locale === 'de' ? 'Zurück zur Preisseite' : 'Back to Pricing'}
        </Link>

        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
          <div className="p-8 sm:p-12">
            {/* Header */}
            <h1 className="heading-primary mb-8 leading-tight" style={{ fontFamily: 'Arial' }}>
              {data.title}
            </h1>

            <div className="mb-8">
              <h2 className="subheading-primary mb-2">{data.offer}</h2>
              <p className="text-gray-600">{data.audience}</p>
            </div>

            <hr className="my-10 border-gray-100" />

            {/* Pricing */}
            <div className="mb-10">
              <h2 className="subheading-primary mb-5">{data.pricingTitle}</h2>
              <div className="font-black text-xl mb-3">{data.pricingMain}</div>
              <ul className="space-y-2 mb-4">
                {data.pricingList.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-2 text-black mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {data.pricingDesc && <p className="text-sm text-gray-500 italic mt-4">{data.pricingDesc}</p>}
            </div>

            <hr className="my-10 border-gray-100" />

            {/* Scope */}
            <div className="mb-10">
              <h2 className="subheading-primary mb-5">{data.scopeTitle}</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                {data.scopeDesc.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            <hr className="my-10 border-gray-100" />

            {/* Credit System */}
            <div className="mb-10">
              <h2 className="subheading-primary mb-5">{data.creditSystemTitle}</h2>
              {data.creditSystemDesc && <p className="mb-8 text-gray-700">{data.creditSystemDesc}</p>}

              <h3 className="text-lg  mb-3">{data.includedCreditsTitle}</h3>
              <div className=" mb-1">{data.includedCreditsMain}</div>
              <div className="text-sm text-gray-600 mb-8">{data.includedCreditsSub}</div>

              <h3 className="text-lg  mb-3">{data.creditNoticeTitle}</h3>
              <p className="mb-3">{data.creditNoticeDesc}</p>
              <p className="mb-2 font-medium">{data.creditNoticeListTitle}</p>
              <ul className="space-y-2 mb-4">
                {data.creditNoticeList.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-2 text-black mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm italic mb-8">{data.creditNoticeFooter}</p>

              <h3 className="text-lg  mb-3">{data.extraCreditsTitle}</h3>
              <p className="mb-3">{data.extraCreditsDesc}</p>
              <p className="mb-2 font-medium">{data.extraCreditsListTitle}</p>
              <ul className="space-y-2 mb-4">
                {data.extraCreditsList.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-2 text-black mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {data.extraCreditsFooter && <p className="text-sm italic mb-10">{data.extraCreditsFooter}</p>}

              {/* Tables */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {data.tables.map((table, i) => (
                  <div key={i} className="bg-gray-50 p-5 rounded-xl border border-gray-200 shadow-sm">
                    <h4 className=" mb-4 border-b border-gray-200 pb-2">{table.title}</h4>
                    <ul className="space-y-3 text-sm">
                      {table.items.map((item, j) => (
                        <li key={j} className="flex items-start">
                          <span className="mr-2 text-gray-400 mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <hr className="my-10 border-gray-100" />

            {/* Usage Category */}
            <div className="mb-10">
              <h2 className="text-2xl  mb-5">{data.usageCategoryTitle}</h2>
              <div className="space-y-4 text-gray-700">
                {data.usageCategoryDesc.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>

            <hr className="my-10 border-gray-100" />

            {/* Support */}
            <div className="mb-10">
              <h2 className="text-2xl  mb-5">{data.supportTitle}</h2>
              <div className="space-y-4 text-gray-700 mb-8">
                {data.supportDesc.map((p, i) => <p key={i}>{p}</p>)}
              </div>

              {data.satisfactionTitle && <h3 className="text-xl  mb-4 mt-8">{data.satisfactionTitle}</h3>}
              {data.satisfactionDesc && <div className="space-y-4 text-gray-700 mb-8">
                {data.satisfactionDesc.map((p, i) => <p key={i}>{p}</p>)}
              </div>}

              {data.satisfactionNoticeTitle && <h3 className="text-xl  mb-4 mt-8">{data.satisfactionNoticeTitle}</h3>}
              {data.satisfactionNoticeDesc && <div className="space-y-4 text-gray-700 mb-8">
                {data.satisfactionNoticeDesc.map((p, i) => <p key={i}>{p}</p>)}
              </div>}
            </div>

            <hr className="my-10 border-gray-100" />

            {/* Included Features */}
            <div className="mb-10">
              <h2 className="text-2xl  mb-5">{data.includedFeaturesTitle}</h2>
              <ul className="space-y-3">
                {data.includedFeaturesList.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-3 text-black mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <hr className="my-10 border-gray-100" />

            {/* Funding */}
            <div className="mb-10">
              <h2 className="text-2xl  mb-5">{data.fundingTitle}</h2>
              <div className="space-y-4 text-gray-700">
                {data.fundingDesc.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>

            <hr className="my-10 border-gray-100" />

            {/* Terms */}
            <div className="mb-10">
              <h2 className="text-2xl  mb-5">{data.termsTitle}</h2>
              {data.termsDesc && <p className="mb-5">{data.termsDesc}</p>}
              <ul className="space-y-3">
                {data.termsList.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-3 text-black mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <hr className="my-10 border-gray-100" />

            {/* AGB & Consent (Checkboxes) */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-10 mb-10 shadow-sm">
              <h2 className="text-2xl  mb-4">{data.agbTitle}</h2>
              <p className="mb-6 font-medium text-gray-800">{data.agbDesc}</p>
              
              {data.agbList && (
                <ul className="space-y-3 mb-8">
                  {data.agbList.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="mr-3 text-gray-400 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="space-y-5 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <label className="flex items-start gap-4 cursor-pointer group">
                  <div className={`mt-0.5 flex-shrink-0 w-6 h-6 rounded border flex items-center justify-center transition-all ${checked1 ? 'bg-black border-black text-white shadow-md' : 'border-gray-300 bg-white group-hover:border-black'}`}>
                    {checked1 && <Check size={16} strokeWidth={3} />}
                  </div>
                  <input type="checkbox" className="hidden" checked={checked1} onChange={() => setChecked1(!checked1)} />
                  <span className="text-gray-800 leading-snug font-medium pt-0.5">{data.checkboxes[0]}</span>
                </label>

                <label className="flex items-start gap-4 cursor-pointer group">
                  <div className={`mt-0.5 flex-shrink-0 w-6 h-6 rounded border flex items-center justify-center transition-all ${checked2 ? 'bg-black border-black text-white shadow-md' : 'border-gray-300 bg-white group-hover:border-black'}`}>
                    {checked2 && <Check size={16} strokeWidth={3} />}
                  </div>
                  <input type="checkbox" className="hidden" checked={checked2} onChange={() => setChecked2(!checked2)} />
                  <span className="text-gray-800 leading-snug font-medium pt-0.5">{data.checkboxes[1]}</span>
                </label>

                <label className="flex items-start gap-4 cursor-pointer group">
                  <div className={`mt-0.5 flex-shrink-0 w-6 h-6 rounded border flex items-center justify-center transition-all ${checked3 ? 'bg-black border-black text-white shadow-md' : 'border-gray-300 bg-white group-hover:border-black'}`}>
                    {checked3 && <Check size={16} strokeWidth={3} />}
                  </div>
                  <input type="checkbox" className="hidden" checked={checked3} onChange={() => setChecked3(!checked3)} />
                  <span className="text-gray-800 leading-snug font-medium pt-0.5">
                    {data.checkboxes[2]} (<Link href={data.agbLink} target="_blank" className="text-blue-600 hover:text-blue-800 hover:underline transition-colors">AGB</Link>)
                  </span>
                </label>
              </div>
            </div>

            {/* Button */}
            <div className="mt-10 text-center">
              <button
                onClick={handleStartOrder}
                disabled={!allChecked || isSubmitting}
                className={`w-full sm:w-auto px-12 py-5 text-sm  uppercase tracking-widest rounded transition-all flex items-center justify-center mx-auto ${allChecked && !isSubmitting ? 'bg-transparent text-black border border-[#e5e7eb] hover:bg-black/5 hover:-translate-y-1' : 'bg-gray-100 text-gray-400 border border-[#e5e7eb] cursor-not-allowed'}`}
                style={{ fontFamily: 'Arial' }}
              >
                {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : data.finishOrderTitle}
              </button>

              <div className="mt-8 text-xs text-gray-500 max-w-lg mx-auto bg-gray-50 p-4 rounded-lg border border-gray-100">
                <span className=" uppercase tracking-wider block mb-2 text-gray-700">{data.noteTitle}</span>
                {data.noteDesc}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Email Verification Modal */}
      <AnimatePresence>
        {isEmailModalOpen && (
          <motion.div
            className='fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 backdrop-blur-sm'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className='bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-8 shadow-2xl rounded-2xl flex flex-col gap-6 max-w-md w-full relative text-black dark:text-white'
            >
              <button
                className='absolute top-4 right-4 text-neutral-400 hover:text-neutral-700 dark:hover:text-white transition-colors cursor-pointer'
                onClick={() => setIsEmailModalOpen(false)}
              >
                <IconX size={20} />
              </button>

              <div className='flex flex-col gap-2'>
                <h3
                  className='text-xl font-bold text-black dark:text-white uppercase tracking-wider'
                  style={{ fontFamily: 'Arial' }}
                >
                  {tModal('title')}
                </h3>
                <p className='text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed'>
                  {tModal('description')}
                </p>
              </div>

              <div className='space-y-4'>
                <div className='relative'>
                  <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                    <IconMail className='h-5 w-5 text-neutral-400' />
                  </div>
                  <input
                    type='email'
                    className='block w-full pl-10 pr-3 py-3 border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-black dark:text-white text-sm rounded-xl focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition-all placeholder:text-neutral-400'
                    placeholder={tModal('placeholder')}
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleEmailSubmit()}
                    disabled={isVerifyingEmail}
                  />
                </div>

                {emailError && (
                  <div className='flex items-center gap-2 text-red-500 text-xs mt-1'>
                    <IconAlertCircle size={14} />
                    <span>{emailError}</span>
                  </div>
                )}

                <div className='flex flex-col gap-3 pt-2'>
                  <label className='flex items-start gap-3 cursor-pointer group'>
                    <input
                      type='checkbox'
                      className='mt-1 size-4 border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 accent-blue-600 cursor-pointer rounded-sm transition-all'
                      checked={marketingConsent}
                      onChange={(e) => setMarketingConsent(e.target.checked)}
                      disabled={isVerifyingEmail}
                    />
                    <span className='text-[11px] text-neutral-600 dark:text-neutral-300 select-none leading-tight'>
                      {tModal('marketingConsent')}
                    </span>
                  </label>

                  <label className='flex items-start gap-3 cursor-pointer group'>
                    <input
                      type='checkbox'
                      className='mt-1 size-4 border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 accent-blue-600 cursor-pointer rounded-sm transition-all'
                      checked={termsConsent && privacyConsent}
                      onChange={(e) => {
                        setTermsConsent(e.target.checked)
                        setPrivacyConsent(e.target.checked)
                      }}
                      disabled={isVerifyingEmail}
                    />
                    <span className='text-[11px] text-neutral-600 dark:text-neutral-300 select-none leading-tight'>
                      {tModal.rich('agbPrivacyConsent', {
                        privacyPolicy: (chunks) => (
                          <Link href='https://app.typus.ai/data-privacy' target='_blank' className='text-blue-600 dark:text-blue-400 underline hover:text-blue-700'>
                            {chunks}
                          </Link>
                        )
                      })}
                    </span>
                  </label>
                </div>

                <div className='flex flex-col gap-3 mt-4'>
                  <Button
                    onClick={handleEmailSubmit}
                    disabled={isVerifyingEmail || !privacyConsent || !termsConsent}
                    className='bg-blue-600 hover:bg-blue-700 text-white w-full py-6 text-xs uppercase tracking-widest transition-all rounded-full disabled:opacity-40 disabled:cursor-not-allowed border-0 shadow-sm'
                    style={{ fontFamily: 'Arial' }}
                  >
                    {isVerifyingEmail ? (
                      <IconLoader2 className='animate-spin mr-2 text-white' size={16} />
                    ) : null}
                    {tModal('continue')}
                  </Button>
                  <button
                    onClick={() => setIsEmailModalOpen(false)}
                    className='text-neutral-500 hover:text-neutral-800 dark:hover:text-white text-[10px] uppercase tracking-widest font-medium transition-colors cursor-pointer'
                    style={{ fontFamily: 'Arial' }}
                  >
                    {tModal('cancel')}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Onboarding Wizard */}
      {showOnboarding && (
        <OnboardingWizard
          email={userEmail}
          locale={locale}
          initialData={onboardingData}
          onComplete={handleOnboardingComplete}
          onCancel={() => setShowOnboarding(false)}
          isSubmitting={isSubmitting}
        />
      )}

      <ToastProvider />
    </div>
  )
}
