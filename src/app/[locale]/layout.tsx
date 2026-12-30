import { ThemeProvider } from '@/components/theme-provider'
import { routing } from '@/i18n/routing'
import type { Metadata, Viewport } from 'next'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'

import dynamic from 'next/dynamic'
import Script from 'next/script'
import { notFound } from 'next/navigation'
import { EmailGate } from '@/components/email-gate'
import './globals.css'

const BeforeYouGoPopup = dynamic(() => import('@/components/before-you-go-popup'))
const FloatingEmailBuzzer = dynamic(() =>
  import('@/components/floating-email-buzzer').then(mod => mod.FloatingEmailBuzzer)
)
const Toaster = dynamic(() => import('@/components/ui/sonner').then(mod => mod.Toaster))

export const metadata: Metadata = {
  metadataBase: new URL('https://typus.ai'),
  title: {
    default:
      'Typus AI - AI-Powered Architectural Visualization & Design Platform',
    template: '%s | Typus AI',
  },
  description:
    'Transform your architectural designs with AI. Typus AI preserves structure while creating photorealistic visualizations from CAD files, sketches, and 3D models. Professional AI rendering for architects.',
  keywords: [
    'AI architecture',
    'architectural visualization',
    'CAD to render',
    'AI design',
    'building visualization',
    'architectural rendering',
    'AI powered design',
    'photorealistic rendering',
    '3D visualization',
    'architectural AI',
    'design automation',
    'building design AI',
  ],
  authors: [{ name: 'Typus AI', url: 'https://typus.ai' }],
  creator: 'Typus AI',
  publisher: 'Typus AI',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      {
        url: '/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: '/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
    ],
    shortcut: '/favicon-32x32.png',
    apple: [
      {
        url: '/apple-touch-icon.png',
        type: 'image/png',
      },
    ],
  },
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://typus.ai',
    siteName: 'Typus AI',
    title: 'TYPUS – AI Rendering for Architects',
    description:
      'Transform sketches, CAD and 3D models into high-end architectural renders in seconds.',
    images: [
      {
        url: 'https://typus.ai/preview-image.png',
        width: 1200,
        height: 630,
        alt: 'TYPUS – AI Rendering for Architects',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@TypusAI',
    creator: '@TypusAI',
    title: 'TYPUS – AI Rendering for Architects',
    description:
      'Transform sketches, CAD and 3D models into high-end architectural renders in seconds.',
    images: ['https://typus.ai/preview-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://typus.ai',
    languages: {
      de: 'https://typus.ai/de',
      en: 'https://typus.ai/en',
      'x-default': 'https://typus.ai/en',
    },
  },
  category: 'Technology',
  classification: 'AI Software',
  referrer: 'origin-when-cross-origin',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  // Ensure that the incoming `locale` is valid
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  // Enable static rendering
  setRequestLocale(locale)

  return (
    <html
      lang={locale}
      className='antialiased overflow-x-clip'
      suppressHydrationWarning
    >
      <head>
        <link rel='dns-prefetch' href='https://app.typus.ai' />
        <link rel='preconnect' href='https://prai-vision.s3.eu-central-1.amazonaws.com' crossOrigin='anonymous' />
        <link rel='preconnect' href='https://typus-ai.s3.eu-central-1.amazonaws.com' crossOrigin='anonymous' />
        <meta name='theme-color' content='#ff3636' />
        <meta name='msapplication-TileColor' content='#ff3636' />
      </head>
      <body
        className='bg-[#FFFFFF] text-gray-900 transition-colors duration-300 overflow-x-clip'
        /* suppressHydrationWarning is needed because browser extensions (like ColorZilla) 
           inject attributes that cause Next.js hydration mismatches. */
        suppressHydrationWarning
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://load.ss.typus.ai/ns.html?id=GTM-W2MLJGLN"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <ThemeProvider
          attribute='class'
          defaultTheme='light'
          enableSystem={false}
          disableTransitionOnChange
        >
          <NextIntlClientProvider>
            <EmailGate>
              {children}
              <BeforeYouGoPopup />
              {/* Floating Email Buzzer */}
              <FloatingEmailBuzzer />
            </EmailGate>
          </NextIntlClientProvider>
        </ThemeProvider>
        <Toaster />
        {/* Deferred Analytics & Tracking Scripts */}
        <Script
          id="gtm-script"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `!function(){"use strict";function l(e){for(var t=e,r=0,n=document.cookie.split(";");r<n.length;r++){var o=n[r].split("=");if(o[0].trim()===t)return o[1]}}function s(e){return localStorage.getItem(e)}function u(e){return window[e]}function A(e,t){e=document.querySelector(e);return t?null==e?void 0:e.getAttribute(t):null==e?void 0:e.textContent}var e=window,t=document,r="script",n="dataLayer",o="https://ss.typus.ai",a="https://load.ss.typus.ai",i="d75patrvfsjx",c="c001u=EQ5OISI%2FWTZKJz8sMT46Rw5XQUhHVBAPRR4KFgMBWgAR",g="stapeUserId",v="",E="",d=!1;try{var d=!!g&&(m=navigator.userAgent,!!(m=new RegExp("Version/([0-9._]+)(.*Mobile)?.*Safari.*").exec(m)))&&16.4<=parseFloat(m[1]),f="stapeUserId"===g,I=d&&!f?function(e,t,r){void 0===t&&(t="");var n={cookie:l,localStorage:s,jsVariable:u,cssSelector:A},t=Array.isArray(t)?t:[t];if(e&&n[e])for(var o=n[e],a=0,i=t;a<i.length;a++){var c=i[a],c=r?o(c,r):o(c);if(c)return c}else console.warn("invalid uid source",e)}(g,v,E):void 0;d=d&&(!!I||f)}catch(e){console.error(e)}var m=e,g=(m[n]=m[n]||[],m[n].push({"gtm.start":(new Date).getTime(),event:"gtm.js"}),t.getElementsByTagName(r)[0]),v=I?"&bi="+encodeURIComponent(I):"",E=t.createElement(r),f=(d&&(i=8<i.length?i.replace(/([a-z]{8}$)/,"kp$1"):"kp"+i),!d&&a?a:o);E.async=!0,E.src=f+"/"+i+".js?"+c+v,null!=(e=g.parentNode)&&e.insertBefore(E,g)}();`,
          }}
        />
        <Script
          id="capture-params"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const urlParams = new URLSearchParams(window.location.search);
                  const params = [
                    'gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid', 
                    'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 
                    'utm_campaign_name', 'gad_source', 'gad_campaignid', 'stapeUserId'
                  ];
                  params.forEach(param => {
                    let value = urlParams.get(param);
                    if (!value && param === 'stapeUserId') {
                      value = document.cookie.split('; ').find(row => row.startsWith('stapeUserId='))?.split('=')[1];
                    }
                    if (value) {
                      const domain = window.location.hostname.endsWith('typus.ai') ? '; domain=.typus.ai' : '';
                      document.cookie = param + '=' + value + '; path=/; max-age=7776000; SameSite=Lax' + domain;
                    }
                  });
                } catch (e) {}
              })();
            `,
          }}
        />
        <Script
          id="vtag-ai-js"
          strategy="lazyOnload"
          src="https://r2.leadsy.ai/tag.js"
          data-pid="91T92U78hCpk9Nyg"
          data-version="062024"
        />
      </body>
    </html>
  )
}
