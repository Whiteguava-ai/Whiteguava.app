import type { ShapeName } from './cue';
import { createEngine, CONTEXT, type Frame } from './engine';

/*
 * Draws ribbons away from the page's own thread. Switching on WebGL can hold a
 * thread for most of a second, and here nothing on the page has to wait for it.
 */
export type Order =
  | { do: 'open'; canvas: OffscreenCanvas; opts: { nu?: number; nv?: number } }
  | { do: 'prepare'; from: ShapeName; to: ShapeName }
  | { do: 'draw'; frame: Frame; w: number; h: number };
export type Report = { can: 'yes' | 'slow' | 'no' } | { ready: string } | { shown: true } | { lost: true };

const say = (r: Report) => self.postMessage(r);

const check = (): 'yes' | 'slow' | 'no' => {
  if (typeof OffscreenCanvas === 'undefined' || typeof self.requestAnimationFrame !== 'function') return 'no';
  const gl = new OffscreenCanvas(1, 1).getContext('webgl', CONTEXT);
  if (gl) {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return 'yes';
  }
  // Works, but only without a graphics chip: the still picture looks better than a slideshow.
  return new OffscreenCanvas(1, 1).getContext('webgl') ? 'slow' : 'no';
};

let engine: ReturnType<typeof createEngine> = null;
let waiting: [ShapeName, ShapeName][] = [];
let next: Extract<Order, { do: 'draw' }> | null = null;
let polling = false;
let queued = false;
let shown = false;

const poll = () => {
  waiting = waiting.filter(([a, b]) => {
    if (!engine?.prepare(a, b)) return true;
    say({ ready: `${a}|${b}` });
    return false;
  });
  polling = waiting.length > 0;
  if (polling) setTimeout(poll, 12);
};

// Only the newest frame is drawn, so a slow graphics chip can never build up a backlog.
const paint = () => {
  queued = false;
  if (!next || !engine) return;
  const drawn = engine.draw(next.frame, next.w, next.h);
  next = null;
  if (drawn && !shown) {
    shown = true;
    self.requestAnimationFrame(() => say({ shown: true }));
  }
};

self.addEventListener('message', ({ data }: MessageEvent<Order>) => {
  if (data.do === 'open') {
    data.canvas.addEventListener('webglcontextlost', () => {
      engine = null;
      say({ lost: true });
    });
    engine = createEngine(data.canvas, data.opts);
    if (!engine) say({ lost: true });
  } else if (data.do === 'prepare') {
    waiting.push([data.from, data.to]);
    if (!polling) poll();
  } else {
    next = data;
    if (!queued) {
      queued = true;
      self.requestAnimationFrame(paint);
    }
  }
});

say({ can: check() });
