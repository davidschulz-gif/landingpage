'use client'

import React from 'react'
import { useLocale } from 'next-intl'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { NavbarDemo } from '@/components/adaptive-navbar-2'
import { FooterSection } from '@/components/footer-section'
import { CornerSquares } from '@/components/common/corner-squares'
import { ArrowLeft, ArrowRight, Newspaper } from 'lucide-react'
import { motion } from 'framer-motion'
import { BLOG_ARTICLES, type BlogLocale } from '@/lib/blog-articles'

export default function BlogIndexPage() {
  const locale = useLocale()
  const lang: BlogLocale = locale === 'de' ? 'de' : 'en'
  const isDe = lang === 'de'

  return (
    <div className='relative w-full bg-[#FFFFFF] min-h-screen flex flex-col justify-between'>
      <div>
        <NavbarDemo />

        <main className='pt-28 sm:pt-32 pb-28 px-4 sm:px-6 lg:px-8'>
          <div className='max-w-5xl mx-auto space-y-10'>
            <div>
              <Link
                href='/'
                className='inline-flex items-center text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-black transition-colors group'
              >
                <ArrowLeft className='w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform' />
                {isDe ? 'Zurück zur Startseite' : 'Back to Home'}
              </Link>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className='text-center space-y-4 max-w-3xl mx-auto'
            >
              <div className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-200 text-xs font-bold uppercase tracking-wider text-neutral-800'>
                <Newspaper className='w-4 h-4 text-black' />
                <span>{isDe ? 'TYPUS BLOG & ARTIKEL' : 'TYPUS BLOG & ARTICLES'}</span>
              </div>

              <h1 className='heading-primary leading-tight'>
                {isDe ? 'Blog & Erfolgsgeschichten' : 'Blog & Success Stories'}
              </h1>

              <p className='text-neutral-600 text-sm sm:text-base md:text-lg leading-relaxed font-sans'>
                {isDe
                  ? 'Alle Artikel, Workflows und Praxisberichte rund um KI-gestützte Architekturvisualisierung mit Typus.'
                  : 'All articles, workflows, and case studies around AI-powered architectural visualization with Typus.'}
              </p>
            </motion.div>

            <div className='space-y-6'>
              {BLOG_ARTICLES.map((article, index) => {
                const cardContent = (
                  <motion.article
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
                    className='relative flex flex-col md:flex-row gap-6 items-center bg-white border border-neutral-200 rounded-2xl p-4 sm:p-6 transition-all hover:bg-neutral-50/80 shadow-xs hover:shadow-md'
                  >
                    <CornerSquares />

                    <div className='w-full md:w-[300px] lg:w-[340px] shrink-0'>
                      <div className='w-full border border-[#e5e7eb] rounded-xl overflow-hidden relative aspect-[16/10] bg-neutral-100'>
                        <Image
                          src={article.image}
                          alt={article.title[lang]}
                          fill
                          className='object-cover transition-transform duration-500 group-hover:scale-105'
                          sizes='(max-width: 768px) 100vw, 340px'
                        />
                      </div>
                    </div>

                    <div className='w-full flex-1 min-w-0 flex flex-col justify-between py-1 space-y-4'>
                      <div className='space-y-2.5'>
                        <div className='flex flex-wrap items-center gap-2'>
                          <span className='inline-flex items-center px-2.5 py-0.5 border border-[#e5e7eb] rounded-full text-[10px] font-bold uppercase tracking-widest text-neutral-800 bg-neutral-50'>
                            {article.badge[lang]}
                          </span>
                          <span className='text-[11px] font-medium text-neutral-500 uppercase tracking-wider'>
                            {article.category[lang]}
                          </span>
                        </div>

                        <h2 className='text-lg sm:text-xl md:text-2xl font-normal tracking-tight text-black leading-snug group-hover:text-neutral-700 transition-colors'>
                          {article.title[lang]}
                        </h2>

                        <p className='text-sm text-neutral-600 leading-relaxed font-sans'>
                          {article.excerpt[lang]}
                        </p>

                        <div className='flex items-center gap-3 text-[11px] font-medium text-neutral-400 uppercase tracking-wider pt-1'>
                          <span>{article.date[lang]}</span>
                          <span className='w-1 h-1 bg-neutral-300 rounded-full' />
                          <span>{article.readTime[lang]}</span>
                        </div>
                      </div>

                      <div className='pt-1'>
                        <span className='inline-flex items-center gap-2 font-bold text-xs bg-transparent text-black border border-[#e5e7eb] px-4 py-2 rounded-lg uppercase tracking-wider group-hover:bg-black group-hover:text-white group-hover:border-black transition-colors'>
                          {article.ctaLabel ? article.ctaLabel[lang] : isDe ? 'ARTIKEL LESEN' : 'READ ARTICLE'}
                          <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                )

                if (article.externalUrl) {
                  return (
                    <a
                      key={article.id}
                      href={article.externalUrl[lang]}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='block group'
                    >
                      {cardContent}
                    </a>
                  )
                }

                const resolvedHref =
                  typeof article.href === 'string'
                    ? article.href
                    : article.href?.[lang] || '/blog'

                return (
                  <Link key={article.id} href={resolvedHref} className='block group'>
                    {cardContent}
                  </Link>
                )
              })}
            </div>
          </div>
        </main>
      </div>

      <FooterSection />
    </div>
  )
}
