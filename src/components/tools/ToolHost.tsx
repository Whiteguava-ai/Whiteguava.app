'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';

const Wait = () => <div className="h-72 animate-pulse rounded-[2rem] bg-bg-2" aria-hidden />;
const Domain = dynamic(() => import('./DomainCheck'), { loading: Wait });
const VIEWS: Record<string, React.ComponentType> = {
  'microsoft-365-license-calculator': dynamic(() => import('./LicenseCalc'), { loading: Wait }),
  'subnet-calculator': dynamic(() => import('./SubnetCalc'), { loading: Wait }),
  'email-signature-generator': dynamic(() => import('./SignatureMaker'), { loading: Wait }),
  'email-header-analyzer': dynamic(() => import('./HeaderAnalyzer'), { loading: Wait }),
  'microsoft-tenant-id-lookup': dynamic(() => import('./TenantLookup'), { loading: Wait }),
  'uptime-calculator': dynamic(() => import('./UptimeCalc'), { loading: Wait }),
  'dmarc-checker': () => <Domain kind="dmarc" />,
  'spf-checker': () => <Domain kind="spf" />,
  'dkim-checker': () => <Domain kind="dkim" />,
  'mx-lookup': () => <Domain kind="mx" />,
};

export default function ToolHost({ slug }: { slug: string }) {
  const View = VIEWS[slug];
  return <Suspense fallback={<Wait />}><View /></Suspense>;
}
