'use client'

import { useTranslations } from 'next-intl'
import { renderLogo } from './integration-logos'

const PLATFORMS = [
  { key: 'acc', hasLogo: 'acc' },
  { key: 'ifc', hasLogo: 'ifc' },
  { key: 'revit', hasLogo: 'revit' },
  { key: 'powerbi', hasLogo: 'powerbi' },
  { key: 'rhino', hasLogo: 'rhino' },
  { key: 'sketchup', hasLogo: 'sketchup' },
  { key: 'navisworks', hasLogo: 'navisworks' },
  { key: 'grasshopper', hasLogo: 'grasshopper' },
  { key: 'blender', hasLogo: 'blender' },
  { key: 'archicad', hasLogo: 'archicad' },
  { key: 'civil3d', hasLogo: 'civil3d' },
  { key: 'autocad', hasLogo: 'autocad' },
  { key: 'etabs', hasLogo: 'etabs' },
  { key: 'tekla', hasLogo: 'tekla' },
  { key: 'vectorworks', hasLogo: 'vectorworks' },
  { key: 'databricks', hasLogo: 'databricks' },
  { key: 'snowflake', hasLogo: 'snowflake' },
]

const DOUBLED_PLATFORMS = [...PLATFORMS, ...PLATFORMS]

export const IntegrationsMarquee = () => {
  const t = useTranslations('Integrations')

  return (
    <div className="w-full py-2 md:py-4 -mt-4 md:-mt-8 overflow-hidden relative select-none z-20">
      {/* Premium Masking Fade Effect */}
      <div
        className="w-full flex flex-row flex-nowrap overflow-hidden mask-fade group"
        style={{
          maskImage: 'linear-gradient(to right, transparent, #000 15%, #000 85%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, #000 15%, #000 85%, transparent)',
        }}
      >
        <div className="integrations-marquee-track flex flex-row flex-nowrap min-w-max group-hover:[animation-play-state:paused]">
          {DOUBLED_PLATFORMS.map((platform, idx) => (
            <div
              key={`${platform.key}-${idx}`}
              className="flex items-center gap-3 px-5 py-2.5 mx-3 bg-white dark:bg-neutral-900/60 border border-neutral-200/50 dark:border-neutral-800/80 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.02)] whitespace-nowrap flex-shrink-0"
            >
              <div className="h-6 min-w-6 flex items-center justify-center flex-shrink-0 [&>svg]:w-full [&>svg]:h-full [&>img]:h-full [&>img]:w-auto [&>img]:max-w-none [&>img]:object-contain">
                {renderLogo(platform.hasLogo)}
              </div>
              <span className="text-[13px] font-bold text-neutral-800 dark:text-neutral-200 tracking-tight font-sans">
                {t(`${platform.key}.title`)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes integrations-marquee-scroll {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .integrations-marquee-track {
          animation: integrations-marquee-scroll 180s linear infinite;
          will-change: transform;
        }
      `}</style>
    </div>
  )
}
