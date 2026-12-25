'use client';

import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Choice, CopyButton, Panel, TextField, go } from './ui';

type Data = { name: string; role: string; company: string; phone: string; email: string; site: string; address: string; linkedin: string; logo: string };
type Style = 'line' | 'stack' | 'card';

const esc = (s: string) => s.trim().replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const link = (u: string) => {
  const s = u.trim();
  if (!s) return '';
  try {
    const url = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`);
    return /^https?:$/.test(url.protocol) && url.hostname.includes('.') ? url.href : '';
  } catch {
    return '';
  }
};

/** Outlook on Windows only understands tables and inline styles, so that is all this uses. */
function build(d: Data, color: string, style: Style) {
  const font = 'font-family:Arial,Helvetica,sans-serif;';
  const a = (href: string, text: string) => `<a href="${esc(href)}" style="color:#333333;text-decoration:none;">${esc(text)}</a>`;
  const site = link(d.site);
  const lines = [
    d.phone.trim() && a(`tel:${d.phone.replace(/[^\d+]/g, '')}`, d.phone),
    d.email.trim() && a(`mailto:${d.email.trim()}`, d.email),
    site && a(site, d.site.replace(/^https?:\/\//i, '').replace(/\/$/, '')),
    d.address.trim() && esc(d.address),
    link(d.linkedin) && `<a href="${esc(link(d.linkedin))}" style="color:${color};text-decoration:none;font-weight:bold;">LinkedIn</a>`,
  ].filter(Boolean) as string[];
  const small = `${font}font-size:13px;line-height:20px;color:#333333;`;
  const sub = [d.role, d.company].map((x) => x.trim()).filter(Boolean).map(esc).join(', ');
  const who = `<div style="${font}font-size:17px;line-height:22px;font-weight:bold;color:${style === 'card' ? '#ffffff' : '#17191d'};">${esc(d.name) || 'Your name'}</div>${sub ? `<div style="${font}font-size:13px;line-height:20px;color:${style === 'card' ? '#ffffff' : color};">${sub}</div>` : ''}`;
  const logo = link(d.logo) ? `<img src="${esc(link(d.logo))}" width="96" alt="${esc(d.company) || 'Logo'}" style="display:block;border:0;width:96px;height:auto;">` : '';
  const table = (inner: string) => `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">${inner}</table>`;
  if (style === 'card') return table(`<tr><td bgcolor="${color}" style="background-color:${color};padding:14px 20px;">${who}</td></tr><tr><td style="padding:12px 20px;border:1px solid #dddddd;border-top:0;">${logo ? `<div style="padding-bottom:10px;">${logo}</div>` : ''}<div style="${small}">${lines.join(' &nbsp;|&nbsp; ')}</div></td></tr>`);
  if (style === 'stack') return table(`${logo ? `<tr><td style="padding-bottom:10px;">${logo}</td></tr>` : ''}<tr><td style="padding-bottom:8px;border-bottom:2px solid ${color};">${who}</td></tr><tr><td style="padding-top:8px;${small}">${lines.join('<br>')}</td></tr>`);
  return table(`<tr>${logo ? `<td style="padding-right:16px;vertical-align:middle;">${logo}</td>` : ''}<td style="padding-left:16px;border-left:3px solid ${color};vertical-align:middle;">${who}<div style="${small}padding-top:6px;">${lines.join('<br>')}</div></td></tr>`);
}

const COLORS = ['#c8102e', '#17191d', '#0f5fc2', '#0d7a4a', '#7a3fb0', '#b85c00'];

export default function SignatureMaker() {
  const [d, setD] = useState<Data>({ name: 'Asha Rao', role: 'Operations Manager', company: 'Example Ltd', phone: '+91 98765 43210', email: 'asha@example.com', site: 'www.example.com', address: '', linkedin: '', logo: '' });
  const [color, setColor] = useState(COLORS[0]);
  const [style, setStyle] = useState<Style>('line');
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle');
  const html = useMemo(() => build(d, color, style), [d, color, style]);
  const set = (k: keyof Data) => (v: string) => { setD((x) => ({ ...x, [k]: v })); setState('idle'); };

  async function copy() {
    try {
      const box = document.createElement('div');
      box.innerHTML = html.replace(/<br>|<\/div>|<\/td>/g, '$&\n');
      await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([box.textContent ?? ''], { type: 'text/plain' }) })]);
      setState('done');
    } catch {
      setState('failed');
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
      <Panel className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="Name" value={d.name} set={set('name')} maxLength={80} autoComplete="name" />
          <TextField label="Job title" value={d.role} set={set('role')} maxLength={80} />
          <TextField label="Company" value={d.company} set={set('company')} maxLength={80} />
          <TextField label="Phone" value={d.phone} set={set('phone')} maxLength={40} inputMode="tel" />
          <TextField label="Email" value={d.email} set={set('email')} maxLength={120} inputMode="email" />
          <TextField label="Website" value={d.site} set={set('site')} maxLength={160} inputMode="url" />
        </div>
        <TextField label="Address (optional)" value={d.address} set={set('address')} maxLength={160} />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="LinkedIn page (optional)" value={d.linkedin} set={set('linkedin')} maxLength={200} inputMode="url" />
          <TextField label="Logo web address (optional)" value={d.logo} set={set('logo')} maxLength={400} inputMode="url" placeholder="https://" />
        </div>
      </Panel>
      <div className="space-y-6 lg:sticky lg:top-32 lg:self-start">
        <Panel className="space-y-6">
          <Choice label="Layout" value={style} set={(s) => { setStyle(s); setState('idle'); }} options={[['line', 'Side line'], ['stack', 'Stacked'], ['card', 'Colour bar']]} />
          <fieldset>
            <legend className="mb-2 font-semibold">Colour</legend>
            <div className="flex flex-wrap items-center gap-2.5">
              {COLORS.map((c) => <button key={c} type="button" onClick={() => setColor(c)} aria-label={`Use colour ${c}`} aria-pressed={c === color} style={{ background: c }} className="grid size-11 place-items-center rounded-full text-white">{c === color && <Check className="size-5" />}</button>)}
              <input type="color" value={color} onChange={(e) => setColor(e.target.value)} aria-label="Pick any colour" className="h-11 w-14 cursor-pointer rounded-xl bg-white p-1" />
            </div>
          </fieldset>
        </Panel>
        <div className="overflow-x-auto rounded-[2rem] bg-white p-7 shadow-[inset_0_0_0_1px_var(--color-line-2)]">
          <p className="mb-5 text-fg-2">Kind regards,</p>
          {/* Every value is escaped in build(). */}
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={copy} className={go}>{state === 'done' ? <Check className="size-5" /> : <Copy className="size-5" />} <span aria-live="polite">{state === 'done' ? 'Copied. Paste it in Outlook or Gmail' : 'Copy signature'}</span></button>
          <CopyButton text={html} label="Copy HTML" className="h-14 px-6 text-base" />
        </div>
        {state === 'failed' && <p role="alert" className="font-medium text-red">Your browser blocked copying. Select the signature above and copy it by hand.</p>}
      </div>
    </div>
  );
}
