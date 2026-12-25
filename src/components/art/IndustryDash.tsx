import { cn } from '@/lib/cn';

/** Illustrative dashboards, always labelled as sample data. */
type Dash = { title: string; kpis: [string, string][]; donut: string; parts: [string, number][]; bars: string; series: number[] };

const DASH: Record<string, Dash> = {
  manufacturing: { title: 'Plant overview', kpis: [['OEE', '78%'], ['Scrap rate', '2.4%'], ['Lines running', '6 of 7'], ['Parts at risk', '11']], donut: 'Downtime by reason', parts: [['Changeover', 45], ['Breakdown', 30], ['Material wait', 25]], bars: 'Output by shift', series: [60, 82, 70, 91, 76, 88] },
  retail: { title: 'Store performance', kpis: [['Sell-through', '64%'], ['Stockouts', '18'], ['Returns', '5.1%'], ['Transfers due', '32']], donut: 'Sales by channel', parts: [['Stores', 50], ['Website', 30], ['Marketplace', 20]], bars: 'Demand forecast', series: [48, 55, 62, 58, 95, 80] },
  healthcare: { title: 'Hospital operations', kpis: [['Occupancy', '81%'], ['Avg. discharge', '3.2 h'], ['Expiring soon', '24'], ['Claims open', '57']], donut: 'Beds by unit', parts: [['General', 55], ['ICU', 20], ['Day care', 25]], bars: 'Admissions by day', series: [70, 84, 66, 78, 90, 52] },
  bfsi: { title: 'Portfolio health', kpis: [['KYC cleared', '92%'], ['Avg. approval', '1.8 d'], ['Calls reviewed', '100%'], ['Flags open', '9']], donut: 'Loans by segment', parts: [['Retail', 48], ['SME', 34], ['Corporate', 18]], bars: 'Collections by week', series: [62, 68, 74, 71, 83, 92] },
};
const COL = ['#c8102e', '#f08a99', '#c3c7ce'];

export default function IndustryDash({ slug, className }: { slug: string; className?: string }) {
  const d = DASH[slug];
  const starts = d.parts.map((_, i) => d.parts.slice(0, i).reduce((n, p) => n + p[1], 0));
  return (
    <div aria-hidden key={slug} className={cn('relative pb-20 sm:pl-14', className)}>
      <div className="fill-dark on-dark rounded-[1.75rem] p-6 shadow-[var(--shadow-lift)] sm:p-8">
        <div className="flex items-baseline justify-between">
          <p className="text-lg font-bold">{d.title}</p>
          <p className="text-sm text-fg-3">Sample data</p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {d.kpis.map(([k, v], i) => (
            <div key={k} className="swap rounded-2xl bg-white/[0.08] px-5 py-4" style={{ animationDelay: `${i * 0.06}s` }}>
              <p className="text-sm text-fg-2">{k}</p>
              <p className="mt-1 text-2xl font-bold tracking-[-0.02em] tabular-nums">{v}</p>
            </div>
          ))}
        </div>
        <p className="mt-7 text-sm text-fg-2">{d.bars}</p>
        <div className="mb-24 mt-3 flex h-32 items-end gap-3 border-b border-line">
          {d.series.map((b, i) => (
            <span key={i} className={cn('bar-grow flex-1 rounded-t-lg', b === Math.max(...d.series) ? 'bg-red' : 'bg-white/20')} style={{ height: `${b}%`, ['--d' as string]: `${0.1 + i * 0.06}s` }} />
          ))}
        </div>
      </div>
      <div className="swap absolute bottom-0 left-4 right-4 flex items-center gap-6 rounded-3xl bg-white p-5 shadow-[var(--shadow-lift)] sm:left-0 sm:right-16 sm:p-6" style={{ animationDelay: '.15s' }}>
        <svg viewBox="0 0 42 42" className="size-24 shrink-0 -rotate-90 sm:size-28">
          {d.parts.map(([k, v], i) => (
            <circle key={k} cx="21" cy="21" r="15.9" pathLength={100} fill="none" stroke={COL[i]} strokeWidth="8" strokeDasharray={`${v - 1.5} ${101.5 - v}`} strokeDashoffset={-starts[i]} />
          ))}
        </svg>
        <div className="flex-1">
          <p className="font-bold">{d.donut}</p>
          <ul className="mt-2.5 space-y-1.5 text-sm text-fg-2">
            {d.parts.map(([k, v], i) => (
              <li key={k} className="flex items-center gap-2.5">
                <span className="size-2.5 rounded-full" style={{ background: COL[i] }} /> {k}
                <span className="ml-auto font-semibold tabular-nums text-fg">{v}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
