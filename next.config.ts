import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV === 'development';

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://*.clarity.ms ${isDev ? "'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com https://*.clarity.ms https://c.bing.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.clarity.ms https://c.bing.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');

const securityHeaders = [
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=()' },
  { key: 'Content-Security-Policy', value: csp },
];

/** Old site URLs mapped to their closest new page, so existing links and rankings carry over. */
const legacy: [string, string][] = [
  ['/services/microsoft-cloud', '/microsoft'],
  ['/microsoft-partner', '/microsoft'],
  ['/managed-services', '/services/managed-support'],
  ['/managed-services/:page', '/services/managed-support'],
  ['/services/cloud-deployment', '/services/cloud-infrastructure'],
  ['/services/data-analytics', '/services/data-ai'],
  ['/services/ai-software-development', '/services/data-ai'],
  ['/services/ai-agents', '/ai-agents'],
  ['/services/cybersecurity', '/services/security'],
  ['/services/cloud-licensing', '/services/microsoft-licensing'],
  ['/agents', '/ai-agents'],
  ['/contact', '/book-consultation'],
  ['/work', '/how-we-work'],
  ['/blog/feed.xml', '/blog'],
  ['/blog/one-time-payment-bi-dashboards', '/blog/power-bi-pro-price-india'],
  ['/blog/one-time-payment-crm', '/guava/crm'],
  ['/blog/one-time-payment-erp', '/guava/erp'],
  ['/blog/one-time-payment-hr-software', '/guava/hr'],
  ['/blog/one-time-payment-lms', '/guava/learn'],
  ['/blog/one-time-payment-helpdesk', '/guava/desk'],
  ['/blog/one-time-payment-website-builder', '/guava/builder'],
  ['/blog/one-time-payment-loan-management', '/guava/lend'],
  ['/blog/one-time-payment-project-management', '/guava/plan'],
  ['/blog/one-time-payment-app-platform', '/guava/framework'],
  ['/blog/one-time-payment-:product', '/guava'],
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' },
    },
  },
  async redirects() {
    return [
      ...legacy.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/tools/email-signature-generator', headers: [{ key: 'Content-Security-Policy', value: csp.replace("img-src 'self'", "img-src 'self' https:") }] },
      { source: '/brand/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
};

export default nextConfig;
