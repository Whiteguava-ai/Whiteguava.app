import type { ShapeName } from './cue';
import { createEngine, type Frame } from './engine';
import type { Order, Report } from './worker';

type Opts = { nu?: number; nv?: number; dpr?: number };
export type Ribbon = {
  /** Asks for the program that blends two shapes. True once it can be used. */
  prepare: (a: ShapeName, b: ShapeName) => boolean;
  /** False while there is nothing on screen yet, or while the needed program is still being built. */
  draw: (f: Frame) => boolean;
  /** Called once if ribbons cannot be drawn on this device. */
  onLost: () => void;
  gone: boolean;
};

// A canvas can be handed to a worker only once, so its ribbon is kept if the component starts again.
const open = new WeakMap<HTMLCanvasElement, Ribbon>();

export function openRibbon(canvas: HTMLCanvasElement, { dpr = 1.75, ...opts }: Opts, onLost: () => void): Ribbon {
  const known = open.get(canvas);
  if (known) {
    known.onLost = onLost;
    if (known.gone) onLost();
    return known;
  }
  const ready = new Set<string>();
  const asked = new Set<string>();
  let worker: Worker | null = null;
  let live = false;
  let shown = false;
  let here: ReturnType<typeof createEngine> = null;

  const size = () => {
    const by = Math.min(window.devicePixelRatio || 1, dpr);
    return [Math.max(1, Math.round(canvas.clientWidth * by)), Math.max(1, Math.round(canvas.clientHeight * by))] as const;
  };
  const send = (o: Order, move: Transferable[] = []) => worker?.postMessage(o, move);
  const lose = () => {
    live = false;
    here = null;
    worker?.terminate();
    worker = null;
    ribbon.gone = true;
    ribbon.onLost();
  };
  /** Older browsers draw on the page's own thread. */
  const stay = () => {
    worker?.terminate();
    worker = null;
    canvas.addEventListener('webglcontextlost', lose);
    here = createEngine(canvas, opts);
    if (!here) lose();
  };

  const ribbon: Ribbon = {
    onLost,
    gone: false,
    prepare: (a, b) => {
      if (here) return Boolean(here.prepare(a, b));
      if (!live) return false;
      const key = `${a}|${b}`;
      if (!asked.has(key)) {
        asked.add(key);
        send({ do: 'prepare', from: a, to: b });
      }
      return ready.has(key);
    },
    draw: (frame) => {
      if (!ribbon.prepare(frame.from, frame.to)) return false;
      const [w, h] = size();
      if (here) return here.draw(frame, w, h);
      send({ do: 'draw', frame, w, h });
      return shown;
    },
  };
  open.set(canvas, ribbon);

  if (typeof Worker === 'undefined' || !('transferControlToOffscreen' in canvas)) {
    stay();
    return ribbon;
  }
  worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
  worker.onerror = () => (live ? lose() : stay());
  worker.onmessage = ({ data }: MessageEvent<Report>) => {
    if ('ready' in data) ready.add(data.ready);
    else if ('shown' in data) shown = true;
    else if ('lost' in data || data.can === 'slow') lose();
    else if (data.can === 'no') stay();
    else {
      const off = canvas.transferControlToOffscreen();
      live = true;
      send({ do: 'open', canvas: off, opts }, [off]);
    }
  };
  return ribbon;
}
