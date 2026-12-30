'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useRouter } from '@/i18n/navigation'
import { useState } from 'react'
import HeroEmailForm from './hero-email-form'
import { Check, X } from 'lucide-react'

const STORAGE_KEY = 'typus_email_provided'

export function EmailGateModal({
  redirectUrl,
  onClose,
}: {
  redirectUrl: string | null
  onClose: () => void
}) {
  const t = useTranslations('HeroEmailForm')
  const router = useRouter()
  const [isExiting, setIsExiting] = useState(false)

  const handleSuccess = () => {
    localStorage.setItem(STORAGE_KEY, '1')
    setIsExiting(true)
    document.body.style.overflow = ''
    setTimeout(() => {
      onClose()
      if (redirectUrl) {
        window.location.href = redirectUrl
      } else {
        router.push('/pricing')
      }
    }, 400)
  }

  return (
    <AnimatePresence>
      <motion.div
        key='email-gate'
        initial={{ opacity: 1 }}
        animate={{ opacity: isExiting ? 0 : 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
        className='fixed inset-0 z-[10000] overflow-y-auto'
      >
        <div className='fixed inset-0 bg-white/70 dark:bg-black/80 backdrop-blur-2xl' />

        <div className='fixed inset-0 overflow-hidden pointer-events-none'>
          <motion.div
            animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className='absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full opacity-20'
            style={{ background: 'radial-gradient(circle, #ef4444 0%, transparent 70%)' }}
          />
          <motion.div
            animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
            className='absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full opacity-10'
            style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)' }}
          />
        </div>

        <div className='relative min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-10 z-10'>
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className='relative bg-white dark:bg-[#0d0e12] border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-[0_40px_100px_rgba(0,0,0,0.15)] p-6 sm:p-10 md:p-14 max-w-lg w-full flex flex-col items-center text-center'
          >
            <button
              onClick={() => {
                setIsExiting(true)
                document.body.style.overflow = ''
                setTimeout(() => onClose(), 400)
              }}
              className='absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all duration-300 hover:rotate-90 hover:scale-105'
              aria-label='Close'
            >
              <X className='w-5 h-5' />
            </button>

            <div className='mb-4 sm:mb-6 flex flex-col items-center gap-2'>
              <div className='mb-0 flex items-center justify-center gap-2.5'>
                <div className='bg-black dark:bg-white w-4 h-4'></div>
                <span
                  className='text-center uppercase font-normal leading-none'
                  style={{
                    fontSize: '20px',
                    fontWeight: 400,
                    letterSpacing: '2.5px',
                    color: '#000',
                    textTransform: 'uppercase',
                    fontFamily: 'Arial, Helvetica, sans-serif',
                  }}
                >
                  TYPUS
                </span>
              </div>
            </div>

            <h2
              className='text-xl sm:text-2xl md:text-[32px] font-normal text-neutral-900 dark:text-white mb-2 sm:mb-3 leading-tight'
              style={{ fontFamily: 'Arial' }}
            >
              {t('gate.title')}
            </h2>
            <p
              className='text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mb-4 sm:mb-6 md:mb-8 leading-relaxed max-w-sm'
              style={{ fontFamily: 'Arial' }}
            >
              {t('gate.subtitle')}
            </p>

            <div className='flex flex-col gap-3 sm:gap-4 text-left w-full max-w-sm mx-auto mb-4 sm:mb-6 md:mb-8 bg-neutral-50 dark:bg-neutral-900/40 p-4 sm:p-6 rounded-2xl border border-neutral-100 dark:border-neutral-900'>
              {[
                t('features.caseStudies'),
                t('features.exclusiveOffers'),
                t('features.interactiveTutorial'),
                t('features.interactiveShowcase'),
                t('features.freeInitial'),
                t('features.viewLiveDemo'),
              ].map((feature, idx) => (
                <div key={idx} className='flex items-start gap-2.5 sm:gap-3 group/item'>
                  <div className='w-5 h-5 rounded-full bg-[#E6F7F2] dark:bg-[#003d2b] flex items-center justify-center flex-shrink-0 mt-0.5 transition-transform duration-300 group-hover/item:scale-110'>
                    <Check className='text-[#00A878] w-3.5 h-3.5' strokeWidth={3} />
                  </div>
                  <span className='text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200 transition-colors duration-300 group-hover/item:text-black dark:group-hover/item:text-white'>
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <div className='w-full'>
              <HeroEmailForm showFeatures={false} onSuccess={handleSuccess} />
            </div>

            <p className='mt-4 sm:mt-6 text-[10px] text-neutral-400 dark:text-neutral-600 flex flex-wrap items-center justify-center gap-1.5'>
              <span>{t('gate.privacy')}</span>
              <span className='inline-block w-0.5 h-0.5 bg-neutral-300 dark:bg-neutral-700 rounded-none' />
              <a
                href='https://app.typus.ai/data-privacy'
                target='_blank'
                rel='noopener noreferrer'
                className='underline hover:text-neutral-600 dark:hover:text-neutral-400'
              >
                {t('gate.privacyLink')}
              </a>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
