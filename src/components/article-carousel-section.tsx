'use client'
import { Card, CardContent } from '@/components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { motion } from 'framer-motion'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { BreathingAnimationText } from './breathing-animation-text'
import { CornerSquares } from './common/corner-squares'

interface Article {
  id: number
  title: string
  excerpt: string
  image: string
  source: string
  link: string
  logo?: string
}

const articleDataDe: Article[] = [
  {
    id: 0,
    title: 'WHAT EXPERTS SAY',
    excerpt:
      '"Sehr vielversprechend sieht derzeit die Anwendung Yanus aus. Wenn man dies in Zukunft mit Materialien und deren Herstellung abstimmt, wäre das ein enormer Gewinn. Auch könnte man so entsprechende Moods in Sekunden erstellen."',
    image: '/blog/blog_1.png',
    logo: '/blog/dabonline_logo_white.png',
    source: 'DR. DIETMAR KÖRING - ARPHENOTYPE',
    link: 'https://www.dabonline.de/bueropraxis/ki-in-der-architektur-es-kommen-neue-aufgaben-auf-uns-zu'
  },
  {
    id: 1,
    title: 'KI-generierte architektonische Präzision und visuelle Exzellenz',
    excerpt:
      'Das mit Yanus generierte KI-Bild kann sich nicht nur optisch, sondern auch mit seiner architektonischen Exaktheit sehen lassen. Analyse von Branchenexperten.',
    image: '/blog/dab.png',
    source: 'DAB ONLINE',
    link: 'https://www.dabonline.de/bueropraxis/architektur-visualisierung-ki-bildgeneratoren',
  },
  {
    id: 2,
    title:
      'PRÄI: Materialien gezielt steuern – KI-Visualisierung neu definiert',
    excerpt:
      'Innovative, KI-gestützte Plattform für Architekturvisualisierung, die die Branche mit präziser Materialsteuerung und fortschrittlichen Visualisierungsfunktionen revolutioniert.',
    logo: '/logo/heinze-baunetz.png',
    image: '/blog/heinze.png',
    source: 'Heinze BauNetz-Newsletter',
    link: 'https://www.baunetz.de/newsletter/archiv/show_nl.php?fn=ausgabe_9917426.html&wt_mc=nla.2025-05-09.service.browseransicht&context=2239',
  },
  {
    id: 5,
    title: 'GOOGLE REVIEWS',
    excerpt:
      '"FANTASTISCH! TOLLE ERFAHRUNG UND BEEINDRUCKENDE QUALITÄT! EINFACHE BEDIENUNG UND SCHNELLE ERGEBNISSE!"',
    image: '/logo/google_logo.png',
    source: 'ROLAND WOBORSKY, SELBSTSTÄNDIG',
    link: 'https://www.google.com/maps/place/TYPUS.AI+formerly+YANUS.AI/@50.93654,6.9045451,662m/data=!3m2!1e3!4b1!4m6!3m5!1s0x47bf254b60018897:0xe59bac1b8b968df2!8m2!3d50.93654!4d6.90712!16s%2Fg%2F11w9p4ttwz?entry=ttu&g_ep=EgoyMDI1MDkyOS4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 6,
    title: 'Innovationsforum: Führende Startups im Bereich Bautechnologie',
    excerpt:
      'Präsentiert unter den besten Startups, die innovative Lösungen in der Bautechnologie, der Architekturvisualisierung und dem Branchenfortschritt zeigen.',
    image: '/logo/bauforum_logo.gif',
    source: 'Bauforum Innovation 2025',
    link: 'https://bauforum-innovationen.de/teilnahmeinformationen-vertretene-unternehmen/',
  },
  {
    id: 7,
    title: 'Innovationspräsentation der Bauindustrie',
    excerpt:
      'Teilnahme an führenden Konferenzen für Bautechnologie, Präsentation innovativer KI-Lösungen und Vernetzung mit etablierten Technologieführern.',
    image: '/logo/praii_logo.png',
    source: 'F.A.Z. Konferenzen',
    link: 'https://bauforum-innovationen.de/startups/',
  },
  {
    id: 8,
    title: 'DIGITAL INNOVATION AWARD',
    excerpt: 'Wir gehörten zu den 4 Finalisten für den Digital Innovation Award 2024',
    image: '/blog/vote_for_us.png',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7188164717385822208/?trk=public_post_embed_social-actions-reactions',
    source: 'LinkedIn',
  },
]

const articleDataEn: Article[] = [
  {
    id: 0,
    title: 'WHAT EXPERTS SAY',
    excerpt:
      '"The Yanus application currently looks very promising. If this is coordinated with materials and their manufacture in the future, it would be an enormous benefit. It would also allow appropriate moods to be created in seconds."',
    image: '/blog/blog_1.png',
    logo: '/blog/dabonline_logo_white.png',
    source: 'DR. DIETMAR KÖRING - ARPHENOTYPE',
    link: 'https://www.dabonline.de/bueropraxis/ki-in-der-architektur-es-kommen-neue-aufgaben-auf-uns-zu'
  },
  {
    id: 1,
    title: 'AI-Generated Architectural Precision and Visual Excellence',
    excerpt:
      'The AI image generated with Yanus is impressive not only visually but also for its architectural accuracy. Analysis by industry experts.',
    image: '/blog/dab.png',
    source: 'DAB ONLINE',
    link: 'https://www.dabonline.de/bueropraxis/architektur-visualisierung-ki-bildgeneratoren',
  },
  {
    id: 2,
    title:
      'PRÄI: Targeting Materials - AI Visualization Redefined',
    excerpt:
      'Innovative AI-powered architectural visualization platform transforming the industry with precision material control and advanced visualization capabilities.',
    logo: '/logo/heinze-baunetz.png',
    image: '/blog/heinze.png',
    source: 'Heinze BauNetz-Newsletter',
    link: 'https://www.baunetz.de/newsletter/archiv/show_nl.php?fn=ausgabe_9917426.html&wt_mc=nla.2025-05-09.service.browseransicht&context=2239',
  },
  {
    id: 5,
    title: 'GOOGLE REVIEWS',
    excerpt:
      '"FANTASTIC! GREAT EXPERIENCE AND IMPRESSIVE QUALITY! EASY TO WORK AND FAST OUTPUT!"',
    image: '/logo/google_logo.png',
    source: 'ROLAND WOBORSKY, SELF-EMPLOYED',
    link: 'https://www.google.com/maps/place/TYPUS.AI+formerly+YANUS.AI/@50.93654,6.9045451,662m/data=!3m2!1e3!4b1!4m6!3m5!1s0x47bf254b60018897:0xe59bac1b8b968df2!8m2!3d50.93654!4d6.90712!16s%2Fg%2F11w9p4ttwz?entry=ttu&g_ep=EgoyMDI1MDkyOS4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 6,
    title: 'Innovation Forum: Leading Construction Technology Startups',
    excerpt:
      'Featured among the best startups showcasing innovative solutions in construction technology, architectural visualization, and industry advancement.',
    image: '/logo/bauforum_logo.gif',
    source: 'Bauforum Innovation 2025',
    link: 'https://bauforum-innovationen.de/teilnahmeinformationen-vertretene-unternehmen/',
  },
  {
    id: 7,
    title: 'Construction Industry Innovation Showcase',
    excerpt:
      'Participation in leading construction technology conferences, showcasing innovative AI solutions and networking with established technology leaders.',
    image: '/logo/praii_logo.png',
    source: 'F.A.Z. Konferenzen',
    link: 'https://bauforum-innovationen.de/startups/',
  },
  {
    id: 8,
    title: 'DIGITAL INNOVATION AWARD',
    excerpt: 'We were one of 4 finalists for the Digital Innovation Award 2024',
    image: '/blog/vote_for_us.png',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7188164717385822208/?trk=public_post_embed_social-actions-reactions',
    source: 'LinkedIn',
  },
]

//  | NOA NORD ORDINARY ARCHITECTURE

export function ArticleCarouselSection() {
  const t = useTranslations('Articles')
  const locale = useLocale()
  const articleData = locale === 'de' ? articleDataDe : articleDataEn

  return (
    <div
      className='w-full py-20'
      style={{ backgroundColor: '#FFFFFF' }}
      id='press'
    >
      <div className='max-w-7xl mx-auto px-4'>
        {/* <div className='text-center mb-16'>
          <BreathingAnimationText animationType='black-gray'>
            <motion.h2
              className='text-[30px] font-normal text-black mb-4'
              style={{ fontFamily: 'Arial' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {t('title')}
            </motion.h2>
          </BreathingAnimationText>
        </div> */}
     
         <div className="mb-12 relative z-10 max-w-7xl mx-auto text-left px-4">
          <div className="">
            <h2 className="text-center heading-primary mb-4">
               {t('title')}
            </h2>
           </div>
          </div>

         {/* <CornerSquares /> */}

        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className='w-full max-w-6xl mx-auto'
        >
          <CarouselContent className='-ml-2 md:-ml-4'>
            {articleData.map((article, index) => (
              <CarouselItem
                key={index}
                className='pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3'
              >
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className='relative border border-neutral-200 dark:border-neutral-800 gap-0 py-0 mb-4 md:ml-4 shadow-sm hover:shadow-md transition-shadow duration-300 bg-white rounded-2xl'>
              
                    <CardContent className='p-0 overflow-hidden rounded-2xl'>
                      <div className='aspect-square relative overflow-hidden '>
                        {/* Conditional rendering based on ID instead of source type */}
                        {[1, 3, 4, 5].includes(article.id) ? (
                          <div className='w-full h-full bg-white flex items-center justify-center p-8'>
                            <Image
                              src={article.image}
                              alt={article.title}
                              width={300}
                              height={200}
                              loading='lazy'
                              sizes='300px'
                              className='object-contain transition-transform duration-300 hover:scale-105'
                              style={{
                                width:
                                  article.id === 5
                                    ? '122px'
                                    : article.id === 4
                                      ? '86px'
                                      : article.id === 3
                                        ? '73px'
                                        : 'auto',
                                height:
                                  article.id === 5
                                    ? '101px'
                                    : article.id === 4
                                      ? '86px'
                                      : article.id === 3
                                        ? '22px'
                                        : 'auto',
                                maxWidth: '300px',
                                maxHeight: '200px',
                              }}
                            />
                          </div>
                        ) : [2].includes(article.id) ?  (
                          <div className='w-full h-full bg-white flex items-center justify-center p-8'>
                            <Image
                              src={article.image}
                              alt={article.title}
                              width={300}
                              height={200}
                              loading='lazy'
                              sizes='300px'
                              className='object-contain transition-transform duration-300 hover:scale-105 -translate-y-14'
                              style={{
                                width : 'auto',
                                height : 'auto',
                                maxWidth: '300px',
                                maxHeight: '200px',
                              }}
                            />
                          </div>
                        ) : (
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            loading='lazy'
                            unoptimized={article.image.endsWith('.gif')}
                            sizes='(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'
                            className='object-cover transition-transform duration-300 hover:scale-105'
                          />
                        )
                      }
                        <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent' />
                        
                        {/* Overlay DAB Online logo on Dr. Dietmar Köring's photo (article ID 0) */}
                        {article.logo  && (
                          <div className='absolute bottom-[16%] left-1/2 -translate-x-1/2 pointer-events-none z-10 w-[55%] max-w-[150px] aspect-square'>
                            <Image
                              src={article.logo}
                              alt='Logo'
                              fill
                              loading='lazy'
                              sizes='150px'
                              className='object-contain filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]'
                            />
                          </div>
                        )}

                        <div className='absolute bottom-4 left-4 right-4'>
                          <span className='text-white uppercase text-xs font-medium bg-black/30 px-2 py-1  backdrop-blur-sm'>
                            {article.source}
                          </span>
                        </div>
                      </div>
                      <div className='p-6'>
                        <BreathingAnimationText animationType='black-gray'>
                          <h3
                            className='subheading-primary mb-3'
                            style={{
                              fontFamily: 'Arial',
                            }}
                          >
                            {article.title}
                          </h3>
                        </BreathingAnimationText>
                        {/* Add star rating for Google Reviews */}
                        {article.title === 'GOOGLE REVIEWS' && (
                          <div className='flex items-center mb-3'>
                            <div className='flex items-center'>
                              {[1, 2, 3, 4, 5].map(star => (
                                <svg
                                  key={star}
                                  className={`w-5 h-5 ${
                                    star <= 4
                                      ? 'text-yellow-400'
                                      : star === 5
                                        ? 'text-gray-300'
                                        : 'text-gray-300'
                                  }`}
                                  fill={
                                    star <= 4 || (star === 5 && star <= 4.5)
                                      ? 'currentColor'
                                      : 'none'
                                  }
                                  viewBox='0 0 24 24'
                                  stroke='currentColor'
                                >
                                  {star === 5 ? (
                                    <path
                                      strokeLinecap='round'
                                      strokeLinejoin='round'
                                      strokeWidth={2}
                                      d='M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z'
                                      fill='url(#half-star)'
                                    />
                                  ) : (
                                    <path
                                      strokeLinecap='round'
                                      strokeLinejoin='round'
                                      strokeWidth={2}
                                      d='M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z'
                                    />
                                  )}
                                </svg>
                              ))}
                              {/* Half star for 4.5 rating */}
                              <svg
                                className='w-5 h-5 text-yellow-400 absolute'
                                style={{ marginLeft: '80px' }}
                              >
                                <defs>
                                  <linearGradient id='half-star'>
                                    <stop
                                      offset='50%'
                                      stopColor='currentColor'
                                    />
                                    <stop offset='50%' stopColor='#d1d5db' />
                                  </linearGradient>
                                </defs>
                              </svg>
                            </div>
                            <BreathingAnimationText animationType='black-gray'>
                              <span className='ml-2 text-sm font-medium text-gray-700'>
                                4.5/5
                              </span>
                            </BreathingAnimationText>
                          </div>
                        )}
                        <BreathingAnimationText animationType='black-gray'>
                          <p className='text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3'>
                            {article.excerpt}
                          </p>
                        </BreathingAnimationText>
                        <BreathingAnimationText animationType='black-gray'>
                          <a
                            href={article.link}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='inline-flex items-center text-sm font-medium text-black hover:text-gray-700 transition-colors'
                            style={{
                              fontFamily: 'Arial',
                            }}
                          >
                            {t('readFullArticle')}
                            <svg
                              className='ml-2 w-4 h-4'
                              fill='none'
                              stroke='currentColor'
                              viewBox='0 0 24 24'
                            >
                              <path
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                strokeWidth={2}
                                d='M17 8l4 4m0 0l-4 4m4-4H3'
                              />
                            </svg>
                          </a>
                        </BreathingAnimationText>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className='p-2.5 bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 rounded-full shadow-md border border-neutral-200 dark:border-neutral-800 hover:bg-black hover:border-black hover:text-white dark:hover:bg-white dark:hover:border-white dark:hover:text-black transition-all duration-300 cursor-pointer active:scale-95' />
          <CarouselNext className='p-2.5 bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 rounded-full shadow-md border border-neutral-200 dark:border-neutral-800 hover:bg-black hover:border-black hover:text-white dark:hover:bg-white dark:hover:border-white dark:hover:text-black transition-all duration-300 cursor-pointer active:scale-95' />
        </Carousel>

        {/* Company Evolution Note */}
        <div className='text-center my-4'>
          <BreathingAnimationText animationType='black-gray'>
            <p className='text-sm text-gray-600 max-w-2xl mx-auto leading-relaxed'>
              {t('companyEvolution')}
            </p>
          </BreathingAnimationText>
        </div>
      </div>
    </div>
  )
}
