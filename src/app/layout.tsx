import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import './globals.css';
import { figtree } from '@/lib/fonts';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, SITE_LOCALE } from '@/lib/site';
import { graph, organizationSchema, websiteSchema } from '@/lib/seo';
import ThreadCanvas from '@/components/thread/ThreadCanvas';
import JsonLd from '@/components/seo/JsonLd';
import SmoothScroll from '@/components/motion/SmoothScroll';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Analytics from '@/components/analytics/Analytics';
import Assistant from '@/components/ask/Assistant';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} | Cloud, Data and AI Services in India`, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: SITE_LOCALE, url: SITE_URL },
  twitter: { card: 'summary_large_image', site: '@wearewhiteguava' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  icons: { icon: '/favicon.png', apple: '/brand/whiteguava-mark-square.png' },
  other: {
    'geo.region': 'IN-KA',
    'geo.placename': 'Bengaluru',
    'geo.position': '12.9279;77.5190',
    ICBM: '12.9279, 77.5190',
  },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en-IN" className={figtree.variable}>
      <head>
        <noscript>
          <style>{`.fade-up,.reveal-word>span{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-fg focus:px-5 focus:py-2.5 focus:text-bg">
          Skip to content
        </a>
        <JsonLd data={graph(organizationSchema(), websiteSchema())} />
        <ThreadCanvas />
        <SmoothScroll>
          <div data-page>
            <Suspense fallback={null}>
              <Header />
            </Suspense>
            <main id="main">{children}</main>
            <Footer />
          </div>
        </SmoothScroll>
        <Assistant />
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
      </body>
    </html>
  );
}
