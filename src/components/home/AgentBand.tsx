'use client';

import { useEffect, useState } from 'react';
import { ChartNoAxesCombined, FileText, Headset, ReceiptIndianRupee, Scale, UserSearch, Check } from 'lucide-react';
import { AGENTS, AGENT_CAPABILITIES } from '@/data/platforms';
import SplitText from '@/components/motion/SplitText';
import Slot from '@/components/thread/Slot';
import { cue } from '@/components/thread/cue';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const ICONS = [Headset, FileText, UserSearch, ReceiptIndianRupee, Scale, ChartNoAxesCombined];

/** Six agents orbiting the ribbon, which is wound into a ball of thread. Advances on its own until someone takes over. */
export default function AgentBand({ action = true }: { action?: boolean }) {
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setOn((v) => (v + 1) % AGENTS.length), 3800);
    return () => clearInterval(t);
  }, [auto]);
  const a = AGENTS[on];
  const pick = (i: number) => {
    setAuto(false);
    setOn(i);
  };

  return (
    <section {...cue('mind', { w: 'agents' })} className="relative" aria-labelledby="agents">
      <div>
        <div className="shell section grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SplitText id="agents" text="AI agents, ready to go to work." accent="ready" className="t-h2 max-w-[13ch]" />
            <p className="t-lead mt-6 max-w-lg">AI Agent Studio gives you six pre-built agents that plug into the systems you already use and run in your own Azure or AWS environment.</p>
            <div key={a.id} className="swap mt-10 min-h-[15.5rem] rounded-3xl bg-white p-7 shadow-[var(--shadow-soft)] md:p-8">
              <h3 className="t-h3">{a.name}</h3>
              <p className="mt-2.5 text-fg-2">{a.pitch}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {a.does.map((d) => (
                  <li key={d} className="flex items-center gap-2.5 text-[0.95rem]"><Check className="size-4 shrink-0 text-red" strokeWidth={3} />{d}</li>
                ))}
              </ul>
            </div>
            {action && <div className="mt-9"><Button href="/ai-agents">Meet the agents</Button></div>}
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
            <span aria-hidden className="absolute inset-[11%] rounded-full border-2 border-dashed border-fg/20 [animation:spin_60s_linear_infinite]" />
            <Slot className="absolute inset-[21%]" />
            {AGENTS.map((g, i) => {
              const t = ((i * 60 - 90) * Math.PI) / 180;
              const I = ICONS[i];
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => pick(i)}
                  aria-pressed={on === i}
                  aria-label={`${g.fn}: ${g.name}`}
                  className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
                  style={{ left: `${(50 + 39 * Math.cos(t)).toFixed(2)}%`, top: `${(50 + 39 * Math.sin(t)).toFixed(2)}%` }}
                >
                  <span className={cn('grid size-14 place-items-center rounded-2xl transition-all duration-500 md:size-[4.5rem]', on === i ? 'scale-110 bg-red text-white shadow-[0_18px_34px_-14px_rgb(200_16_46/0.7)]' : 'bg-white text-fg shadow-[var(--shadow-soft)] hover:text-red')}>
                    <I className="size-6 md:size-7" strokeWidth={1.8} />
                  </span>
                  <span className="rounded-full px-2 text-xs font-semibold text-fg-2 md:text-sm">{g.fn}</span>
                </button>
              );
            })}
          </div>

          <ul className="grid gap-x-10 gap-y-4 border-t border-line pt-9 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-3">
            {AGENT_CAPABILITIES.map((c) => <li key={c} className="font-medium text-fg-2">{c}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
