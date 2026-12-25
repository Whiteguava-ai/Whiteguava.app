import type { Metadata } from 'next';
import { TOOLS } from '@/data/tools';
import PageHero from '@/components/sections/PageHero';
import CtaBand from '@/components/sections/CtaBand';
import ThreadPicker from '@/components/thread/ThreadPicker';
import JsonLd from '@/components/seo/JsonLd';
import { graph, itemListSchema, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Free IT Tools for Microsoft 365, Email and Networks',
  absoluteTitle: true,
  description: 'Free tools for IT teams: Microsoft 365 licenses, DMARC, SPF, DKIM and MX checks, tenant ID lookup, subnets, email headers and uptime. No sign-up.',
  path: '/tools',
  global: true,
});

export default function ToolsPage() {
  return (
    <>
      <JsonLd data={graph(itemListSchema('Free IT tools', TOOLS.map((t) => ({ name: t.name, path: `/tools/${t.slug}` }))))} />
      <PageHero compact crumbs={[{ name: 'Free tools', path: '/tools' }]} title="Free tools for busy IT teams." accent="busy IT teams." lead="Small, fast and honest. No sign-up, no email gate, and no limits that matter." shape="crate" word="tools" />
      <ThreadPicker id="all-tools" title="What do you need to check?" accent="check?" items={TOOLS.map((t) => ({ slug: t.slug, name: t.menu, short: t.lead, href: `/tools/${t.slug}`, shape: t.shape, word: t.word, tags: t.tags }))} />
      <CtaBand title="Need more than a tool?" lead="Tell us what you are trying to fix. We will tell you what we would do, and what it would cost." />
    </>
  );
}
