import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV === 'development';

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${isDev ? "'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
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
  ['/services/microsoft-cloud', '/services/workplace-productivity'],
  ['/services/cloud-deployment', '/services/cloud-infrastructure'],
  ['/services/data-analytics', '/services/data-ai'],
  ['/services/ai-software-development', '/services/data-ai'],
  ['/services/ai-automation', '/services/data-ai'],
  ['/services/ai-agents', '/ai-agents'],
  ['/services/whatsapp-ai', '/ai-agents'],
  ['/services/document-ai', '/ai-agents'],
  ['/services/cybersecurity', '/services/security'],
  ['/services/cloud-licensing', '/services/cloud-marketplace'],
  ['/agents', '/ai-agents'],
  ['/contact', '/book-consultation'],
  ['/work', '/how-we-work'],
  ['/guava', '/services'],
  ['/blog/feed.xml', '/blog'],
  ['/blog/one-time-payment-bi-dashboards', '/blog/power-bi-pro-price-india'],
  ['/blog/one-time-payment-:product', '/services'],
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
    return legacy.map(([source, destination]) => ({ source, destination, permanent: true }));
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
