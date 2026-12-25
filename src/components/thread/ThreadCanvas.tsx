'use client';

import { useEffect, useRef } from 'react';
import { askState } from '@/components/ask/store';
import type { CueSpec, ShapeName } from './cue';
import type { Frame } from './engine';
import { openRibbon, type Ribbon } from './ribbon';
import { SHAPES } from './shapes';

type Live = { el: HTMLElement; raw: string; spec: CueSpec; slot: HTMLElement | null };
type State = { shape: ShapeName; x: number; y: number; size: number; rot: [number, number, number]; alpha: number; flood: number };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => { const x = clamp(n); return x * x * (3 - 2 * x); };
const mix = (a: number, b: number, m: number) => a + (b - a) * m;

/**
 * The one ribbon behind every page. It lives in the root layout, so it survives
 * navigation and reshapes from page to page. Sections steer it with cue().
 */
export default function ThreadCanvas() {
  const box = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = box.current;
    const canvas = ref.current;
    if (!root || !canvas) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const floodEl = root.querySelector<HTMLElement>('[data-flood]')!;
    const ghosts = [...root.querySelectorAll<HTMLElement>('[data-ghost]')];
    let engine: Ribbon | null = null;
    let drawn = false;
    const lost = () => {
      engine = null;
      canvas.style.display = 'none';
      document.documentElement.classList.add('no-gl');
    };
    engine = openRibbon(canvas, {}, lost);
    if (engine.gone) engine = null;

    let cues: Live[] = [];
    let queue: [ShapeName, ShapeName][] = [];
    let shown: State | null = null;
    let snap: State | null = null;
    let snapAt = 0;
    let opacity = 0;
    let time = 6;
    let rush = 0;
    let last = performance.now();
    let lastY = window.scrollY;
    let frame = 0;
    let raf = 0;
    let dirty = true;
    let asked = '';
    let wordAt = 0;
    let spin = 0;
    let energy = 0;
    const aim = [0, 0];
    const target = [0, 0];

    const shapeOf = (list: Live[], i: number): ShapeName => {
      // A rest section keeps the shape next to it, so the ribbon fades without changing form.
      for (let d = 0; d < list.length; d++) for (const j of [i - d, i + d]) if (list[j] && list[j].spec.s !== 'rest') return list[j].spec.s as ShapeName;
      return 'flow';
    };

    const scan = () => {
      const found = [...document.querySelectorAll<HTMLElement>('[data-cue]')].filter((el) => el.getClientRects().length > 0);
      const same = found.length === cues.length && found.every((el, i) => el === cues[i].el && el.dataset.cue === cues[i].raw);
      if (same) return;
      const next = found.map((el) => ({ el, raw: el.dataset.cue!, spec: JSON.parse(el.dataset.cue!) as CueSpec, slot: el.querySelector<HTMLElement>('[data-slot]') }));
      if (cues.length && shown) {
        snap = { ...shown };
        snapAt = performance.now();
      }
      cues = next;
      queue = next.slice(1).map((_, i) => [shapeOf(next, i), shapeOf(next, i + 1)] as [ShapeName, ShapeName]);
      dirty = true;
    };

    const state = (i: number, w: number, h: number, wide: boolean): State | null => {
      const c = cues[i];
      if (!c || c.spec.s === 'rest') return null;
      const meta = SHAPES[c.spec.s];
      const base = { shape: c.spec.s, rot: c.spec.rot ?? meta.rot, alpha: !wide && c.spec.hideNarrow ? 0 : 1, flood: c.spec.flood ? 1 : 0 };
      if (c.slot && !c.spec.at) {
        const r = c.slot.getBoundingClientRect();
        return { ...base, x: (((r.left + r.width / 2) / w) * 2 - 1) * (w / h), y: 1 - ((r.top + r.height / 2) / h) * 2, size: Math.min(r.height / h / 0.82, r.width / h / (meta.half ?? 0.82)) * meta.scale * (c.spec.scale ?? 1) };
      }
      const at = (wide ? c.spec.at : (c.spec.atNarrow ?? c.spec.at)) ?? { x: 0, y: 0, size: 1 };
      const fit = c.spec.s === 'apart' ? 1 : wide ? Math.min(1, w / h / 1.6) : Math.min(1.25, w / h / 0.46);
      // A red scene takes the ribbon with it as it leaves, so its text never crosses the white band.
      const lift = c.spec.flood ? Math.max(0, h - c.el.getBoundingClientRect().bottom) / h : 0;
      return { ...base, x: (at.x * w) / h, y: at.y + lift * 2, size: at.size * fit };
    };

    /** Where the ribbon sits while the assistant is open: beside the text, or above it on phones. */
    const askPose = (w: number, h: number, wide: boolean): State => {
      const { shape, compact } = askState;
      const meta = SHAPES[shape];
      const side = w >= 1024;
      const tall = side ? 0.78 : compact ? 0.15 : 0.31;
      const across = side ? (w * 0.42) / h : (w * 0.86) / h;
      const beat = energy * 0.045 * Math.sin(time * 5) + askState.pop * 0.06;
      return {
        shape, alpha: 1, flood: 0,
        rot: [meta.rot[0], meta.rot[1] + spin, meta.rot[2]],
        x: side ? (w / h) * (wide ? 0.52 : 0.5) : 0,
        y: side ? 0.02 : compact ? 0.66 : 0.47,
        size: Math.min(tall / 0.82, across / (meta.half ?? 0.82)) * meta.scale * (1 + beat),
      };
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // A page left behind stays in the document but hidden, and its sections all measure as zero.
      if (frame++ % 8 === 0 || cues.some((c) => c.el.getClientRects().length === 0)) scan();
      const asking = askState.open;
      const key = asking ? `${askState.shape}${askState.compact}` : '';
      if (key !== asked) {
        if (shown) {
          snap = { ...shown };
          snapAt = now;
        }
        asked = key;
        dirty = true;
      }
      if (askState.warm && engine) {
        askState.warm = false;
        queue.unshift([shown?.shape ?? 'flow', 'mind']);
      }
      if (!cues.length && !asking) return;
      const y = window.scrollY;
      const moved = Math.abs(y - lastY);
      lastY = y;
      if (still && !moved && !snap && !dirty && opacity > 0.99) return;
      rush += (Math.min(5, moved / 14) - rush) * 0.1;
      energy += ((askState.busy ? 1 : 0) - energy) * Math.min(1, dt * 4);
      askState.pop *= Math.exp(-dt * 5);
      if (!still) {
        time += dt * (1 + rush + energy * 3 + askState.pop * 2);
        // It turns while it thinks, then carries on round to face the front again.
        if (energy > 0.1) spin = (spin + dt * energy * 3.2) % (Math.PI * 2);
        else if (spin) {
          const rest = spin > 0.9 ? Math.PI * 2 : 0;
          spin += (rest - spin) * Math.min(1, dt * 3);
          if (Math.abs(rest - spin) < 0.004) spin = 0;
        }
      }
      aim[0] += (target[0] - aim[0]) * 0.05;
      aim[1] += (target[1] - aim[1]) * 0.05;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const wide = w / h > 1.15 && w >= 1024;
      const tops = cues.map((c) => c.el.getBoundingClientRect().top);
      let i = 0;
      while (i < cues.length - 1 && tops[i + 1] <= h * 0.07) i++;
      const m = !asking && i < cues.length - 1 ? clamp((h - tops[i + 1]) / (h * 0.93)) : 0;
      const e = smooth(m);

      const a = asking ? askPose(w, h, wide) : state(i, w, h, wide);
      const b = !asking && i < cues.length - 1 ? state(i + 1, w, h, wide) : null;
      const from = asking ? askState.shape : shapeOf(cues, i);
      const to = !asking && i < cues.length - 1 ? shapeOf(cues, i + 1) : from;

      // Pale words slide past behind the ribbon.
      [cues[i], cues[i + 1]].forEach((c, g) => {
        const word = asking ? (g ? '' : askState.word) : (c?.spec.w ?? '');
        const el = ghosts[g];
        if (el.textContent !== word) {
          el.textContent = word;
          if (asking && !g) wordAt = now;
          el.style.fontSize = `${Math.min(27, 122 / Math.max(4.4, word.length * 0.58))}vw`;
        }
        el.style.opacity = (g ? smooth((m - 0.45) / 0.5) : 1 - smooth(m * 1.7)).toFixed(3);
        if (asking && !g) el.style.opacity = smooth((now - wordAt) / 700).toFixed(3);
        el.style.transform = still ? '' : `translate3d(${(g ? (1 - m) * 16 : -m * 16).toFixed(2)}vw,0,0)`;
      });

      let flood = clamp((m - 0.22) / 0.68) * (b?.flood ?? 0);
      if (a?.flood) flood = 1;
      if (!a && i > 0 && cues[i - 1].spec.flood && tops[i] > 0) flood = 1;

      const A = a ?? b ?? shown;
      const B = b ?? a ?? shown;
      if (!A || !B) {
        // Nothing but plain content on this page yet: keep the ribbon hidden.
        canvas.style.visibility = 'hidden';
        floodEl.style.clipPath = 'circle(0% at 50% 50%)';
        dirty = false;
        return;
      }
      // Sheets are solid, so the ribbon stays whole beneath them and only stops once one fills the screen.
      const covered = !a && m === 0 && tops[i] <= 0;
      const alpha = covered ? 0 : mix(A.alpha, B.alpha, smooth(m * 1.25));
      let f: Frame = {
        from, to, m, time, flood,
        x: mix(A.x, B.x, e), y: mix(A.y, B.y, e), size: mix(A.size, B.size, e),
        rot: [mix(A.rot[0], B.rot[0], e), mix(A.rot[1], B.rot[1], e), mix(A.rot[2], B.rot[2], e)],
      };
      const settled: State = { shape: m < 0.5 ? from : to, x: f.x, y: f.y, size: f.size, rot: f.rot, alpha, flood };
      let now1 = settled;

      // Between pages, or when a list picks another shape, blend over time instead of scroll.
      if (snap) {
        if (engine && !engine.prepare(snap.shape, settled.shape)) snapAt = now;
        const p = clamp((now - snapAt) / 1150);
        if (p >= 1 || still) snap = null;
        else {
          const q = smooth(p);
          const s = snap;
          now1 = {
            shape: p < 0.5 ? s.shape : settled.shape,
            x: mix(s.x, settled.x, q), y: mix(s.y, settled.y, q), size: mix(s.size, settled.size, q),
            rot: [mix(s.rot[0], settled.rot[0], q), mix(s.rot[1], settled.rot[1], q), mix(s.rot[2], settled.rot[2], q)],
            alpha: mix(s.alpha, settled.alpha, q), flood: mix(s.flood, settled.flood, q),
          };
          f = { ...f, from: s.shape, to: settled.shape, m: p, x: now1.x, y: now1.y, size: now1.size, rot: now1.rot, flood: now1.flood };
        }
      }
      shown = now1;

      const cx = ((now1.x / (w / h) + 1) / 2) * 100;
      const cy = ((1 - now1.y) / 2) * 100;
      floodEl.style.clipPath = `circle(${(smooth(now1.flood) * 150).toFixed(2)}% at ${clamp(cx / 100) * 100}% ${clamp(cy / 100) * 100}%)`;

      // It fades in once there is something to see.
      if (drawn) opacity = still ? now1.alpha : opacity + (now1.alpha - opacity) * 0.09;
      canvas.style.opacity = opacity.toFixed(3);
      const on = opacity > 0.01 || now1.alpha > 0;
      canvas.style.visibility = on ? 'visible' : 'hidden';
      if (engine && on) {
        // The contact page makes it think and react too. While asking, the pose already includes this.
        const beat = asking ? 0 : energy * 0.045 * Math.sin(time * 5) + askState.pop * 0.05;
        const done = engine.draw({ ...f, size: f.size * (1 + beat), rot: [f.rot[0] + aim[1], f.rot[1] + aim[0] + (asking ? 0 : spin), f.rot[2]] });
        dirty = !done || !drawn;
        drawn ||= done;
      } else dirty = false;
      // Build the shapes further down the page a few at a time, ahead of need.
      if (engine && queue.length && frame % 6 === 0) {
        const [qa, qb] = queue[0];
        if (engine.prepare(qa, qb)) queue.shift();
      }
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      target[0] = (e.clientX / window.innerWidth - 0.5) * 0.5;
      target[1] = (e.clientY / window.innerHeight - 0.5) * 0.3;
    };
    const redraw = () => (dirty = true);
    if (!still) window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('resize', redraw);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('resize', redraw);
    };
  }, []);

  return (
    <div ref={box} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-lvh overflow-hidden bg-[radial-gradient(75%_80%_at_50%_42%,#fff_0%,#f6f7f9_52%,#e2e5ea_100%)]">
      {[0, 1].map((i) => (
        <span key={i} data-ghost className="absolute inset-x-0 top-[32%] -mt-[0.62em] block whitespace-nowrap bg-[linear-gradient(180deg,#d3d7dd,#eef0f3_78%)] bg-clip-text text-center font-bold leading-[1.2] tracking-[-0.065em] text-transparent opacity-0 will-change-[transform,opacity] lg:top-1/2" />
      ))}
      <div data-flood className="fill-red absolute inset-0" style={{ clipPath: 'circle(0% at 50% 50%)' }} />
      <canvas ref={ref} className="absolute inset-x-0 top-0 block h-svh w-full" style={{ opacity: 0 }} />
    </div>
  );
}
