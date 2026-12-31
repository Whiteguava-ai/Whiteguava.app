import type { Metadata } from 'next';
import { ROLES_POSTED, type Role } from '@/data/roles';
import {
  BRAND_ALTERNATE_NAMES,
  BRAND_KNOWS_ABOUT,
  CONTACT_EMAILS,
  LEGAL_ENTITY,
  SITE_DESCRIPTION,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
} from './site';

export const absolute = (path = '/') => `${SITE_URL}${path === '/' ? '' : path}`;

/** Name of a page's share picture, drawn by app/og/[card]. */
export const shareKey = (path: string) => (path === '/' ? 'home' : path.slice(1).replaceAll('/', '--'));
export const shareImage = (path: string) => `${SITE_URL}/og/${shareKey(path)}`;

/** Per-page metadata with canonical, Open Graph and Twitter set consistently. */
export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
  publishedTime,
  modifiedTime,
  keywords,
  absoluteTitle = false,
  global = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
  absoluteTitle?: boolean;
  /** Pages written for readers in every country, not only India. */
  global?: boolean;
}): Metadata {
  const url = absolute(path);
  const images = [{ url: shareImage(path), width: 1200, height: 630, alt: title }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url, languages: { [global ? 'en' : 'en-IN']: url, 'x-default': url } },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      images,
      ...(type === 'article' ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images, site: '@wearewhiteguava' },
  };
}

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function organizationSchema() {
  const a = LEGAL_ENTITY.address;
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: SITE_NAME,
    legalName: LEGAL_ENTITY.name,
    alternateName: [...BRAND_ALTERNATE_NAMES],
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/brand/whiteguava-logo.png` },
    image: shareImage('/'),
    description: SITE_DESCRIPTION,
    email: CONTACT_EMAILS[0],
    telephone: LEGAL_ENTITY.phones[0].tel,
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: LEGAL_ENTITY.phones[0].tel, email: CONTACT_EMAILS[0], areaServed: 'IN' },
    foundingDate: LEGAL_ENTITY.incorporated,
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.countryCode,
    },
    geo: { '@type': 'GeoCoordinates', latitude: 12.9274, longitude: 77.5155 },
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'City', name: 'Bengaluru' },
      { '@type': 'City', name: 'Mumbai' },
      { '@type': 'City', name: 'Delhi' },
      { '@type': 'City', name: 'Hyderabad' },
      { '@type': 'City', name: 'Chennai' },
      { '@type': 'City', name: 'Pune' },
      'Worldwide',
    ],
    knowsAbout: [...BRAND_KNOWS_ABOUT, 'Microsoft 365', 'Microsoft Copilot', 'Azure', 'Cybersecurity', 'Managed IT support'],
    priceRange: '₹₹',
    sameAs: SOCIAL_LINKS,
    identifier: { '@type': 'PropertyValue', propertyID: 'LLPIN', value: LEGAL_ENTITY.llpin },
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: 'en-IN',
    publisher: { '@id': ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absolute(it.path),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function serviceSchema(s: { name: string; description: string; path: string; serviceType?: string }) {
  return {
    '@type': 'Service',
    '@id': `${absolute(s.path)}#service`,
    name: s.name,
    serviceType: s.serviceType ?? s.name,
    description: s.description,
    url: absolute(s.path),
    provider: { '@id': ORG_ID },
    areaServed: [{ '@type': 'Country', name: 'India' }, 'Worldwide'],
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: absolute('/book-consultation') },
  };
}

export function productSchema(p: { name: string; description: string; path: string; category: string }) {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${absolute(p.path)}#software`,
    name: p.name,
    description: p.description,
    url: absolute(p.path),
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: p.category,
    operatingSystem: 'Web',
    image: shareImage(p.path),
    publisher: { '@id': ORG_ID },
  };
}

export function itemListSchema(name: string, items: { name: string; path: string }[]) {
  return {
    '@type': 'ItemList',
    name,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: absolute(it.path) })),
  };
}

export function articleSchema(p: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt: string;
  tags: string[];
}) {
  return {
    '@type': 'BlogPosting',
    '@id': `${absolute(p.path)}#article`,
    headline: p.title,
    description: p.description,
    url: absolute(p.path),
    mainEntityOfPage: absolute(p.path),
    datePublished: p.publishedAt,
    dateModified: p.updatedAt,
    inLanguage: 'en-IN',
    keywords: p.tags.join(', '),
    image: shareImage(p.path),
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  };
}

export function caseStudySchema(p: { title: string; description: string; path: string; publishedAt: string; about?: { name: string; url: string } }) {
  return {
    '@type': 'Article',
    '@id': `${absolute(p.path)}#article`,
    headline: p.title,
    description: p.description,
    url: absolute(p.path),
    mainEntityOfPage: absolute(p.path),
    datePublished: p.publishedAt,
    dateModified: p.publishedAt,
    inLanguage: 'en-IN',
    image: shareImage(p.path),
    ...(p.about ? { about: { '@type': 'Organization', ...p.about } } : {}),
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  };
}

export function webAppSchema(p: { name: string; description: string; path: string }) {
  return {
    '@type': 'WebApplication',
    '@id': `${absolute(p.path)}#app`,
    name: p.name,
    description: p.description,
    url: absolute(p.path),
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
    publisher: { '@id': ORG_ID },
  };
}

export function softwareSchema(p: { name: string; category: string; description: string; path: string }) {
  return {
    '@type': 'SoftwareApplication',
    name: p.name,
    applicationCategory: p.category,
    operatingSystem: 'Web',
    description: p.description,
    url: absolute(p.path),
    publisher: { '@id': ORG_ID },
  };
}

/** Lets Google show the role in its job results. */
export function jobSchema(r: Role) {
  const a = LEGAL_ENTITY.address;
  const list = (title: string, items: string[]) => `<p><strong>${title}</strong></p><ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  return {
    '@type': 'JobPosting',
    title: r.title,
    description: `<p>${r.intro}</p>${list('What you will do', r.work)}${list('What you bring', r.need)}${list('Nice to have', r.plus)}${list('Tools', r.tools.flatMap((t) => t.items))}<p>Type: ${r.typeLabel}. Pay: ${r.pay}.${r.type === 'INTERN' ? ' A pre-placement offer (PPO) is possible after 6 months, based on performance.' : ''}</p>`,
    datePosted: r.posted ?? ROLES_POSTED,
    employmentType: r.type,
    ...(r.seats && { totalJobOpenings: r.seats }),
    directApply: true,
    url: absolute(`/careers/${r.slug}`),
    identifier: { '@type': 'PropertyValue', name: SITE_NAME, value: r.slug },
    hiringOrganization: { '@type': 'Organization', name: SITE_NAME, sameAs: SITE_URL, logo: `${SITE_URL}/brand/whiteguava-logo.png` },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', streetAddress: a.street, addressLocality: a.locality, addressRegion: a.region, postalCode: a.postalCode, addressCountry: a.countryCode } },
  };
}

/** Wraps nodes into one @graph document. */
export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
