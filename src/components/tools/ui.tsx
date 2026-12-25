'use client';

import { useId, useState, type ReactNode } from 'react';
import { AlertTriangle, Check, CircleCheck, Copy, Info, OctagonAlert } from 'lucide-react';
import { cn } from '@/lib/cn';

export const inputCls = 'h-14 w-full rounded-2xl bg-white px-5 text-[1.05rem] text-fg shadow-[inset_0_0_0_1px_var(--color-line-2)] placeholder:text-fg-3 [&:focus-visible]:outline-offset-0';

export function Field({ label, hint, children, className }: { label: string; hint?: string; children: (id: string) => ReactNode; className?: string }) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block font-semibold">{label}</label>
      {children(id)}
      {hint && <p className="mt-2 text-sm text-fg-2">{hint}</p>}
    </div>
  );
}

export function TextField({ label, hint, value, set, className, ...rest }: { label: string; hint?: string; value: string; set: (v: string) => void; className?: string } & Pick<React.InputHTMLAttributes<HTMLInputElement>, 'placeholder' | 'inputMode' | 'maxLength' | 'autoComplete' | 'type'>) {
  return (
    <Field label={label} hint={hint} className={className}>
      {(id) => <input id={id} value={value} onChange={(e) => set(e.target.value)} spellCheck={false} autoCapitalize="none" className={inputCls} {...rest} />}
    </Field>
  );
}

/** Pill switch for a handful of choices. */
export function Choice<T extends string>({ label, value, set, options }: { label: string; value: T; set: (v: T) => void; options: readonly (readonly [T, string])[] }) {
  const id = useId();
  return (
    <fieldset>
      <legend className="mb-2 font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(([v, text]) => (
          <label key={v} className={cn('cursor-pointer rounded-full px-5 py-3 font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-red', value === v ? 'bg-fg text-white' : 'bg-white shadow-[inset_0_0_0_1px_var(--color-line-2)] hover:shadow-[inset_0_0_0_1px_var(--color-fg)]')}>
            <input type="radio" name={id} checked={value === v} onChange={() => set(v)} className="sr-only" />
            {text}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function CopyButton({ text, label = 'Copy', className }: { text: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          setDone(false);
        }
      }}
      className={cn('inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-[#17191d] shadow-[inset_0_0_0_1px_rgb(23_25_29/0.18)] transition-colors hover:bg-[#f4f5f7]', className)}
    >
      {done ? <Check className="size-4 text-red" /> : <Copy className="size-4" />}
      <span aria-live="polite">{done ? 'Copied' : label}</span>
    </button>
  );
}

const LOOK = {
  good: [CircleCheck, 'text-[#0d7a4a]', 'Good'],
  warn: [AlertTriangle, 'text-[#a15c00]', 'Check'],
  bad: [OctagonAlert, 'text-red', 'Problem'],
  info: [Info, 'text-fg-2', 'Note'],
} as const;

export function Notes({ notes }: { notes: { level: keyof typeof LOOK; text: string }[] }) {
  return (
    <ul className="space-y-3">
      {notes.map((n) => {
        const [Icon, tone, word] = LOOK[n.level];
        return (
          <li key={n.text} className="flex gap-3.5 text-[1.05rem] leading-relaxed">
            <Icon className={cn('mt-1 size-5 shrink-0', tone)} strokeWidth={2.2} aria-hidden />
            <span><span className={cn('font-semibold', tone)}>{word}: </span>{n.text}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function CodeLine({ text, label }: { text: string; label?: string }) {
  return (
    <div>
      {label && <p className="mb-2 font-semibold">{label}</p>}
      <div className="fill-dark on-dark flex flex-col items-start gap-4 rounded-3xl p-5 sm:flex-row sm:justify-between md:p-6">
        <code className="min-w-0 break-all font-mono text-[0.95rem] leading-relaxed text-white">{text}</code>
        <CopyButton text={text} />
      </div>
    </div>
  );
}

/** Large answer first, smaller facts after it. */
export function Facts({ rows, className }: { rows: [string, ReactNode][]; className?: string }) {
  return (
    <dl className={cn('fill-red on-red rounded-[2rem] p-7 md:p-9', className)} aria-live="polite">
      {rows.map(([k, v], i) => (
        <div key={k} className={i ? 'mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-line pt-4' : 'pb-2'}>
          <dt className="text-fg-2">{k}</dt>
          <dd className={i ? 'font-semibold tabular-nums' : 'mt-1 break-words text-[clamp(1.9rem,3.6vw,3.1rem)] font-bold leading-none tracking-[-0.04em] tabular-nums'}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export const go = 'inline-flex h-14 shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-red px-7 font-semibold text-white transition-colors hover:bg-red-2 disabled:opacity-50';
export const Panel = ({ children, className }: { children: ReactNode; className?: string }) => <div className={cn('rounded-[2rem] bg-bg-2 p-5 md:p-9', className)}>{children}</div>;
