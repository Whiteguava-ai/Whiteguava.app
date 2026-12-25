import type { ShapeName } from './cue';
import { HELPERS, SHAPES } from './shapes';

/*
 * Draws the three satin ribbons. One small shader program is built per pair of
 * shapes, so a page only pays for the forms it uses, and the ribbon can blend
 * from any shape to any other with the change rippling along its length.
 */
const vert = (a: ShapeName, b: ShapeName) => `
attribute vec2 a;
uniform float t, aspect, k, m, layer, seed, width, lift, depth, size;
uniform vec3 rot;
uniform vec2 anchor;
varying vec3 vN; varying vec3 vP; varying vec2 vUv;
${HELPERS}
${SHAPES[a].glsl}
${a === b ? '' : SHAPES[b].glsl}
vec3 surf(vec2 q){
  ${a === b ? `return ${a}(q);` : `
  if (m < .001) return ${a}(q);
  if (m > .999) return ${b}(q);
  float u = q.x / 3.2 + .5;
  return mix(${a}(q), ${b}(q), smoothstep(u * .5, u * .5 + .5, m));`}
}
void main(){
  vec3 p = surf(a);
  vec3 du = surf(a + vec2(.006, 0.)) - p;
  vec3 dv = surf(a + vec2(0., .02)) - p;
  float cz = cos(rot.z), sz = sin(rot.z);
  #define R(q) (q = turnX(turnY(q, rot.y), rot.x), q = vec3(cz * q.x - sz * q.y, sz * q.x + cz * q.y, q.z))
  R(p); R(du); R(dv);
  vN = normalize(cross(du, dv) + vec3(0., 0., 1e-7));
  vP = p; vUv = a;
  vec2 o = p.xy / (1. - p.z * .24) * size + anchor;
  gl_Position = vec4(o.x / aspect, o.y, mix(-p.z * .3, -p.z * .06 - k * .3, layer), 1.);
}`;

const FRAG = `
precision highp float;
uniform vec3 deepA, baseA, lightA, deepB, baseB, lightB;
uniform float gloss, flood;
varying vec3 vN; varying vec3 vP; varying vec2 vUv;
void main(){
  // The new colours run along the ribbon as a front, instead of fading through pink.
  float front = 1. - smoothstep(-.012, .012, vUv.x / 3.2 + .5 - flood * 1.1 + .05 + .03 * vUv.y);
  vec3 deep = mix(deepA, deepB, front), base = mix(baseA, baseB, front), light = mix(lightA, lightB, front);
  vec3 n = normalize(vN);
  n = n.z < 0. ? -n : n;
  float pleat = sin(vUv.y * 34.) * .05 + sin(vUv.y * 11. + vUv.x * 2.) * .05;
  n = normalize(n + vec3(pleat, pleat * .8, 0.));
  vec3 L = normalize(vec3(-.45, .75, .62));
  float d = dot(n, L) * .5 + .5;
  float sp = pow(max(dot(n, normalize(L + vec3(0., 0., 1.))), 0.), 26.);
  vec3 c = mix(deep, base, smoothstep(.22, .74, d));
  c = mix(c, light, smoothstep(.76, 1., d) * .55);
  c += gloss * sp;
  c = mix(c, deep, pow(1. - n.z, 3.) * .45);
  c *= .8 + .2 * smoothstep(-.8, .3, vP.z);
  c = mix(c, light, smoothstep(.955, .975, abs(vUv.y)) * .35);
  gl_FragColor = vec4(c, 1.);
}`;

type RGB = [number, number, number];
const ink = (...h: string[]) => h.map((c) => [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16) / 255) as RGB);
const RIBBONS = [
  { k: -1, seed: 1.1, width: 0.13, lift: 0.2, depth: -0.3, gloss: 0.3, ink: ink('0d0f11', '2b2e33', '6b717b'), end: ink('0d0f11', '2b2e33', '6b717b') },
  { k: 0, seed: 0.4, width: 0.44, lift: 0.04, depth: 0, gloss: 0.3, ink: ink('6d0016', 'c8102e', 'ee3f58'), end: ink('9aa1ad', 'f1f2f5', 'ffffff') },
  { k: 1, seed: 0.9, width: 0.25, lift: -0.36, depth: 0.25, gloss: 0.12, ink: ink('969daa', 'e9ebef', 'ffffff'), end: ink('50000f', 'a30a23', 'd92342') },
];

export type Frame = { from: ShapeName; to: ShapeName; m: number; x: number; y: number; size: number; rot: RGB; flood: number; time: number };
type Program = { p: WebGLProgram; ready: boolean; loc: Record<string, WebGLUniformLocation | null> };

export const CONTEXT: WebGLContextAttributes = { antialias: true, alpha: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true };

/** nu and nv set how finely the ribbon is cut: small pictures need far fewer pieces. */
export function createEngine(canvas: HTMLCanvasElement | OffscreenCanvas, { nu: NU = 480, nv: NV = 32 } = {}) {
  const gl = canvas.getContext('webgl', CONTEXT) as WebGLRenderingContext | null;
  if (!gl) return null;
  const parallel = gl.getExtension('KHR_parallel_shader_compile');

  const verts = new Float32Array((NU + 1) * (NV + 1) * 2);
  const idx = new Uint16Array(NU * NV * 6);
  let v = 0;
  let n = 0;
  for (let i = 0; i <= NU; i++) for (let j = 0; j <= NV; j++) {
    verts[v++] = (i / NU) * 3.2 - 1.6;
    verts[v++] = (j / NV) * 2 - 1;
    if (i < NU && j < NV) {
      const p = i * (NV + 1) + j;
      idx.set([p, p + NV + 1, p + 1, p + 1, p + NV + 1, p + NV + 2], n);
      n += 6;
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.DEPTH_TEST);

  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const frag = shader(gl.FRAGMENT_SHADER, FRAG);
  const programs = new Map<string, Program>();

  /** Starts building the program for a pair of shapes. Returns it once usable. */
  const prepare = (a: ShapeName, b: ShapeName): Program | null => {
    const key = `${a}|${b}`;
    let it = programs.get(key);
    if (!it) {
      const p = gl.createProgram()!;
      const vs = shader(gl.VERTEX_SHADER, vert(a, b));
      gl.attachShader(p, vs);
      gl.attachShader(p, frag);
      gl.bindAttribLocation(p, 0, 'a');
      gl.linkProgram(p);
      it = { p, ready: false, loc: {} };
      programs.set(key, it);
      if (parallel) return null;
    }
    if (!it.ready) {
      if (parallel && !gl.getProgramParameter(it.p, parallel.COMPLETION_STATUS_KHR)) return null;
      if (!gl.getProgramParameter(it.p, gl.LINK_STATUS)) {
        console.error('Ribbon shape failed', key, gl.getProgramInfoLog(it.p));
        return null;
      }
      it.ready = true;
    }
    return it;
  };

  /** False while the needed program is still being built: the last picture stays up. */
  const draw = (f: Frame, w: number, h: number): boolean => {
    const prog = prepare(f.from, f.to);
    if (!prog) return false;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(prog.p);
    const u = (name: string) => (name in prog.loc ? prog.loc[name] : (prog.loc[name] = gl.getUniformLocation(prog.p, name)));
    const flat = (s: ShapeName) => (s === 'flow' ? 1 : 0);
    const e = f.m * f.m * (3 - 2 * f.m);
    gl.uniform1f(u('t'), f.time);
    gl.uniform1f(u('aspect'), w / h);
    gl.uniform1f(u('m'), f.m);
    gl.uniform1f(u('flood'), f.flood);
    gl.uniform1f(u('layer'), flat(f.from) + (flat(f.to) - flat(f.from)) * e);
    gl.uniform2f(u('anchor'), f.x, f.y);
    gl.uniform1f(u('size'), f.size);
    gl.uniform3fv(u('rot'), f.rot);
    for (const r of RIBBONS) {
      for (const key of ['k', 'seed', 'width', 'lift', 'depth', 'gloss'] as const) gl.uniform1f(u(key), r[key]);
      (['deep', 'base', 'light'] as const).forEach((key, i) => {
        gl.uniform3fv(u(`${key}A`), r.ink[i]);
        gl.uniform3fv(u(`${key}B`), r.end[i]);
      });
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
    }
    return true;
  };
  return { prepare, draw };
}
