import Link from 'next/link';
import type { ReactNode } from 'react';
import { FabricCalc, M365Calc } from './Calculators';

export const headingId = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const headings = (body: string) => [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1]);

/** Bold and links inside a line. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <Link key={i} href={link[2]} className="font-medium text-red underline decoration-red/30 underline-offset-4 hover:decoration-red">{link[1]}</Link>;
    if (part.startsWith('**')) return <strong key={i} className="font-semibold text-fg">{part.slice(2, -2)}</strong>;
    return part;
  });
}

const cells = (row: string) => row.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

function block(raw: string, key: number): ReactNode {
  const lines = raw.split('\n');
  const first = lines[0];
  if (first === '{{m365-calc}}') return <M365Calc key={key} />;
  if (first === '{{fabric-calc}}') return <FabricCalc key={key} />;
  if (first.startsWith('## ')) return <h2 key={key} id={headingId(first.slice(3))} className="scroll-mt-32 pt-8 text-fg text-[clamp(1.6rem,2.4vw,2.15rem)] font-bold leading-[1.15] tracking-[-0.03em]">{first.slice(3)}</h2>;
  if (first.startsWith('### '))
    return (
      <div key={key} className="space-y-3 pt-3">
        <h3 className="text-xl font-bold text-fg tracking-[-0.02em]">{first.slice(4)}</h3>
        {lines.length > 1 && <p>{inline(lines.slice(1).join(' '))}</p>}
      </div>
    );
  if (first.startsWith('> ')) return <aside key={key} className="rounded-3xl bg-bg-2 px-7 py-6 text-fg">{inline(lines.map((l) => l.replace(/^> ?/, '')).join(' '))}</aside>;
  if (first.startsWith('|')) {
    const [head, ...rows] = lines.map(cells);
    return (
      <div key={key} className="overflow-x-auto rounded-3xl shadow-[inset_0_0_0_1px_var(--color-line)]" tabIndex={0} role="region" aria-label="Table">
        <table className="w-full min-w-[34rem] border-collapse text-left text-[0.98rem]">
          <thead className="bg-bg-2 text-fg">
            <tr>{head.map((h, i) => <th key={i} scope="col" className="px-5 py-4 font-semibold">{h || <span className="sr-only">Feature</span>}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-line align-top">
                {r.map((c, j) => (j === 0 ? <th key={j} scope="row" className="px-5 py-4 font-medium text-fg">{inline(c)}</th> : <td key={j} className="px-5 py-4 tabular-nums">{inline(c)}</td>))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (/^(- |\d+\. )/.test(first)) {
    const ordered = /^\d/.test(first);
    const items = lines.map((l) => <li key={l} className="pl-1.5">{inline(l.replace(/^(- |\d+\. )/, ''))}</li>);
    const cls = 'space-y-2.5 pl-6 marker:font-semibold marker:text-red';
    return ordered ? <ol key={key} className={`list-decimal ${cls}`}>{items}</ol> : <ul key={key} className={`list-disc ${cls}`}>{items}</ul>;
  }
  return <p key={key}>{inline(lines.join(' '))}</p>;
}

/** Splits so headings always stand alone, and lists or tables directly under a line of text become their own block. */
function blocks(body: string): string[] {
  const kind = (l: string) => (l.startsWith('|') ? 't' : /^(- |\d+\. )/.test(l) ? 'l' : l.startsWith('> ') ? 'q' : 'p');
  return body.trim().split(/\n\s*\n/).flatMap((b) => {
    const out: string[] = [];
    let prev = '';
    for (const l of b.split('\n')) {
      const k = kind(l);
      if (out.length && k === prev && !l.startsWith('#')) out[out.length - 1] += `\n${l}`;
      else out.push(l);
      prev = l.startsWith('## ') ? 'h' : k;
    }
    return out;
  });
}

export default function GuideBody({ body }: { body: string }) {
  return <div className="space-y-6 text-[1.1rem] leading-[1.75] text-fg-2">{blocks(body).map(block)}</div>;
}
