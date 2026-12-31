'use client';

import dynamic from 'next/dynamic';
import { Suspense, useRef } from 'react';
import { track } from '@/lib/analytics';

const Wait = () => <div className="h-72 animate-pulse rounded-[2rem] bg-bg-2" aria-hidden />;
const Domain = dynamic(() => import('./DomainCheck'), { loading: Wait });
const VIEWS: Record<string, React.ComponentType> = {
  'microsoft-365-license-calculator': dynamic(() => import('./LicenseCalc'), { loading: Wait }),
  'subnet-calculator': dynamic(() => import('./SubnetCalc'), { loading: Wait }),
  'email-signature-generator': dynamic(() => import('./SignatureMaker'), { loading: Wait }),
  'email-header-analyzer': dynamic(() => import('./HeaderAnalyzer'), { loading: Wait }),
  'microsoft-tenant-id-lookup': dynamic(() => import('./TenantLookup'), { loading: Wait }),
  'uptime-calculator': dynamic(() => import('./UptimeCalc'), { loading: Wait }),
  'software-cost-calculator': dynamic(() => import('./OwnOrRent'), { loading: Wait }),
  'microsoft-365-health-check': dynamic(() => import('./HealthCheck'), { loading: Wait }),
  'dmarc-checker': () => <Domain kind="dmarc" />,
  'spf-checker': () => <Domain kind="spf" />,
  'dkim-checker': () => <Domain kind="dkim" />,
  'mx-lookup': () => <Domain kind="mx" />,
};

export default function ToolHost({ slug }: { slug: string }) {
  const View = VIEWS[slug];
  const used = useRef(false);
  // Counts that a tool was used, never what was typed.
  const use = () => { if (!used.current) { used.current = true; track('tool_use', { tool: slug }); } };
  // Visitors paste email headers and domains here, so recordings must not show them.
  return <div data-clarity-mask="true" onInput={use}><Suspense fallback={<Wait />}><View /></Suspense></div>;
}
