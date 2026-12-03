'use client'

import { useLocale } from 'next-intl'

interface OfficeLogo {
  src: string
  alt: string
  className?: string
}

const OFFICE_LOGOS: OfficeLogo[] = [
  { src: '/logo/offices/herbertarchitekten.png', alt: 'herbertarchitekten', className: 'h-6 sm:h-7' },
  { src: '/logo/offices/kessler-architektur.png', alt: 'KESSLER² Architektur Bauabwicklung', className: 'h-8 sm:h-10' },
  { src: '/logo/offices/mk-plan.png', alt: 'mk plan²', className: 'h-10 sm:h-12' },
  { src: '/logo/offices/re-buero-stadtentwicklung.png', alt: 'Büro für resiliente Raum- und Stadtentwicklung', className: 'h-11 sm:h-14' },
  { src: '/logo/offices/upa-architekten.png', alt: 'upa Unnewehr Packbauer Architekten', className: 'h-8 sm:h-10' },
  { src: '/logo/offices/kraftwerk.png', alt: 'KRAFT:WERK', className: 'h-6 sm:h-7' },
  { src: '/logo/offices/gaeher-architektur.png', alt: 'gäher architektur', className: 'h-9 sm:h-11' },
  { src: '/logo/offices/lohse-architekten.png', alt: 'Lohse Architekten', className: 'h-6 sm:h-7' },
  { src: '/logo/offices/klaiber-oettle.png', alt: 'Klaiber + Oettle Architekten Ingenieure', className: 'h-9 sm:h-11' },
  { src: '/logo/offices/meier-partner.png', alt: 'm+p meier+partner architekten', className: 'h-10 sm:h-12' },
]

export function OfficeLogosSlideshow({ className = '' }: { className?: string }) {
  const locale = useLocale()
  const isDe = locale === 'de'
  const title = isDe
    ? 'Vertrauen von 2000+ Architekturschaffenden'
    : 'Trusted by 2,000+ Architecture Professionals'

  const track = [...OFFICE_LOGOS, ...OFFICE_LOGOS]

  return (
    <section
      aria-label={title}
      className={`w-full max-w-7xl mx-auto px-4 py-6 sm:py-8 overflow-hidden select-none ${className}`}
    >
      <p
        className='text-center text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-neutral-500 mb-5 sm:mb-6'
        style={{ fontFamily: 'Arial' }}
      >
        {title}
      </p>

      <div
        className='w-full overflow-hidden group'
        style={{
          maskImage: 'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)',
        }}
      >
        <div className='office-logos-track flex w-max items-center gap-10 sm:gap-14 md:gap-16 group-hover:[animation-play-state:paused]'>
          {track.map((logo, idx) => (
            <div
              key={`${logo.alt}-${idx}`}
              className='flex items-center justify-center shrink-0 px-1'
            >
              <img
                src={logo.src}
                alt={logo.alt}
                loading='lazy'
                className={`${logo.className || 'h-8 sm:h-10'} w-auto max-w-[180px] object-contain opacity-80 hover:opacity-100 transition-opacity duration-200`}
              />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes office-logos-scroll {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .office-logos-track {
          animation: office-logos-scroll 36s linear infinite;
          will-change: transform;
        }
      `}</style>
    </section>
  )
}
