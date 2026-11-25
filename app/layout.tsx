import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Lora, Source_Sans_3 } from 'next/font/google'
import { OrganizationJsonLd, WebSiteJsonLd } from '@/components/json-ld'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { StickyCall } from '@/components/sticky-call'
import { heroImages, phone, siteName, siteUrl } from '@/lib/site'
import './globals.css'

/** Body / UI font — Source Sans 3 for navigation, buttons, forms, and paragraphs. */
const sourceSans = Source_Sans_3({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-source-sans',
  display: 'swap',
})

/** Display font — Lora for H1 and H2 headings. */
const lora = Lora({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  style: ['normal'],
  variable: '--font-lora',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Absolute default title — no template suffix (page metaTitles already include the phone).
  title: {
    default: `${siteName} | ${phone}`,
    absolute: `${siteName} | ${phone}`,
  },
  description: `${siteName} oferă servicii funerare complete în București și Ilfov. Asistență non-stop la ${phone}.`,
  openGraph: {
    title: siteName,
    description: `Servicii funerare complete în București și Ilfov. Dispecerat ${phone}.`,
    url: siteUrl,
    siteName,
    locale: 'ro_RO',
    type: 'website',
    images: [
      {
        url: heroImages.desktop.src,
        width: heroImages.desktop.width,
        height: heroImages.desktop.height,
        alt: heroImages.alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description: `Servicii funerare complete în București și Ilfov. Dispecerat ${phone}.`,
    images: [heroImages.desktop.src],
  },
  robots: { index: true, follow: true },
  verification: {
    // Google Search Console — already connected. Do not remove.
    google: 'moteBK-4JSfx-K1aYRBo_nt9S84XCz0e3tt36KR5FhY',
    // Bing Webmaster Tools: after you copy the msvalidate.01 value from
    // https://www.bing.com/webmasters, add it here as
    // other: { 'msvalidate.01': 'PASTE_THE_CODE' }.
    // Do not invent a verification code.
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro" data-scroll-behavior="smooth" className={`${sourceSans.variable} ${lora.variable}`}>
      <body className="font-sans antialiased">
        {/* First focusable control — visible only while focused. Target is each page H1. */}
        <a href="#continut" className="skip-link">
          Sari la conținut
        </a>
        <OrganizationJsonLd />
        <WebSiteJsonLd />
        <SiteHeader />
        {children}
        <SiteFooter />
        <StickyCall />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
