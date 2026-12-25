import type { ShapeName } from './cue';

/*
 * Each shape is a GLSL surface: q.x runs along the ribbon (-1.6 to 1.6), q.y across it (-1 to 1).
 * k is -1, 0 or 1 for the charcoal, red and white ribbon. Shapes fit inside a radius of about 0.8.
 */
/** half is the half-width, for shapes wider than they are tall. */
type Shape = { rot: [number, number, number]; scale: number; half?: number; glsl: string };

const TRACK = 'vec3 inPlane(vec3 d, float lean){ vec3 n = normalize(cross(vec3(0., 0., 1.), d)); return n * cos(lean) + vec3(0., 0., 1.) * sin(lean); }';

export const HELPERS = `
const float TAU = 6.2831853;
const float PI = 3.1415927;
vec3 turnY(vec3 p, float g){ float c = cos(g), s = sin(g); return vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x); }
vec3 turnX(vec3 p, float g){ float c = cos(g), s = sin(g); return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); }
${TRACK}`;

export const SHAPES: Record<ShapeName, Shape> = {
  flow: {
    rot: [0, 0, 0], scale: 1,
    glsl: `
vec3 flowPath(float s){
  float x = s * 1.75 + .16 * sin(s * 3.1 + .5 * sin(t * .31) + seed);
  float y = s * .3 + .34 * sin(s * 2.7 + .45 * sin(t * .27 + seed) + seed * .7) + lift;
  return vec3(x, y, .3 * cos(s * 2.3 + .6 * sin(t * .23) + seed * 1.3) + depth);
}
vec3 flow(vec2 q){
  float s = q.x;
  vec3 c = flowPath(s);
  vec3 d = normalize(flowPath(s + .01) - c);
  vec3 n = normalize(cross(vec3(0., 0., 1.), d));
  vec3 b = cross(d, n);
  float th = 1.05 * sin(s * 2.1 + .8 * sin(t * .25 + seed) + seed) + .9 * s + .35;
  float w = width * (.82 + .3 * sin(s * 1.9 + seed * 2.));
  return c + w * q.y * (n * cos(th) + b * sin(th)) + q.y * q.y * .16 * (b * cos(th) - n * sin(th));
}`,
  },
  apart: {
    rot: [0, 0, 0], scale: 1,
    glsl: `
vec3 apart(vec2 q){
  float x = q.x * 1.625, v = q.y, T = t * .35;
  float y = k < -.5 ? .74 : (k < .5 ? -.8 : -.5);
  float th = .6 + .9 * sin(x * 1.1 + T + k * 2.);
  return vec3(x, y + .1 * sin(x * 1.6 + T * 1.6 + k * 2.) + .13 * v * cos(th), .13 * v * sin(th));
}`,
  },
  folds: {
    rot: [0.42, -0.62, 0.1], scale: 0.94,
    glsl: `
vec3 folds(vec2 q){
  float u = q.x / 3.2 + .5, g = u * TAU * 3. + .4;
  return vec3((.6 + .05 * sin(t * .84 + u * 7. + k)) * sin(g), (u - .5) * 1.5 + .05 * cos(g * 2.), k * .5 + q.y * .225);
}`,
  },
  helix: {
    rot: [0.36, 0, 0.3], scale: 0.79,
    glsl: `
vec3 helix(vec2 q){
  float u = q.x / 3.2 + .5, g = u * TAU * 2.1 + t * .35 + k * TAU / 3.;
  return vec3(.56 * cos(g), (u - .5) * 1.75 + q.y * .098, .56 * sin(g));
}`,
  },
  wave: {
    rot: [0.55, -0.5, 0], scale: 0.96, half: 1.12,
    glsl: `
vec3 wave(vec2 q){
  float u = q.x / 3.2 + .5, z = k * .5 + q.y * .225;
  return vec3((u - .5) * 2.3, (.05 + .27 * u) * sin(u * TAU * 2.1 - t * .84 + z * 1.7) + (u - .5) * .75, z);
}`,
  },
  sphere: {
    rot: [0.4, 0, 0.35], scale: 1,
    glsl: `
vec3 sphere(vec2 q){
  float u = q.x / 3.2 + .5, g = u * TAU * 4. + t * .3 + k * TAU / 3.;
  float f = mix(.1, 3.0416, u) + q.y * .102;
  return .76 * vec3(sin(f) * cos(g), cos(f), sin(f) * sin(g));
}`,
  },
  rings: {
    rot: [0.1, 0.2, 0], scale: 1,
    glsl: `
vec3 rings(vec2 q){
  float g = (q.x / 3.2 + .5) * TAU, T = t * .35, th = g + T * 1.5;
  float R = k < -.5 ? .78 : (k < .5 ? .54 : .3);
  float r = R + .085 * q.y * cos(th);
  return turnX(turnY(vec3(r * cos(g), r * sin(g), .085 * q.y * sin(th)), .95 * sin(T * (1.1 - .4 * k)) + k * .45), .5 + k * .7);
}`,
  },
  knot: {
    rot: [0.25, 0.3, 0], scale: 1,
    glsl: `
vec3 knotPath(float g){ return .25 * vec3(sin(g) + 2. * sin(2. * g), cos(g) - 2. * cos(2. * g), -1.5 * sin(3. * g)); }
vec3 knot(vec2 q){
  float g = (q.x / 3.2 + .5) * TAU + t * .14;
  vec3 c = knotPath(g);
  vec3 d = normalize(knotPath(g + .01) - c);
  return c + normalize(cross(d, normalize(c))) * (q.y + k * 2.2) * .07;
}`,
  },
  gears: {
    rot: [-0.5, 0.55, 0], scale: 1,
    glsl: `
vec3 gears(vec2 q){
  float g = (q.x / 3.2 + .5) * TAU, n = k < -.5 ? 16. : (k < .5 ? 11. : 6.);
  float R = k < -.5 ? .7 : (k < .5 ? .45 : .2);
  float r = R + (k > .5 ? .035 : .055) * clamp(sin(g * n) * 2.6, -1., 1.);
  float a = g + t * (k < -.5 ? .16 : (k < .5 ? -.22 : .4));
  return vec3(r * cos(a), r * sin(a), q.y * .13);
}`,
  },
  bow: {
    rot: [-0.45, 0.4, 0], scale: 1,
    glsl: `
vec3 bow(vec2 q){
  float g = (q.x / 3.2 + .5) * PI, R = .6 - .19 * k;
  float r = R * cos(5. * g) * (1. + .04 * sin(t * .8 + k * 2.));
  float a = g + k * .32 + .12 * sin(t * .3 + k);
  return vec3(r * cos(a), r * sin(a), k * .2 + .16 * (1. - abs(r) / R) + q.y * .11);
}`,
  },
  dna: {
    rot: [0.15, 0, -0.42], scale: 0.8,
    glsl: `
vec3 dna(vec2 q){
  float u = q.x / 3.2 + .5, g = u * TAU * 1.5 + t * .35;
  float y = (u - .5) * 1.9;
  if (abs(k) < .5) { float c = .92 * sin(u * TAU * 9.); return vec3(.36 * c * cos(g), y + q.y * .03, .36 * c * sin(g)); }
  g += k > 0. ? PI : 0.;
  return vec3(.38 * cos(g), y + q.y * .085, .38 * sin(g));
}`,
  },
  coins: {
    rot: [0.5, -0.35, 0], scale: 1,
    glsl: `
vec3 coins(vec2 q){
  float u = q.x / 3.2 + .5, h = k < -.5 ? .6 : (k < .5 ? 1.3 : .95);
  float g = u * TAU * 9. + t * .5, r = .13 + .1 * q.y;
  return vec3(k * .53 + r * cos(g), -.66 + u * h * (1. + .05 * sin(t * .7 + k * 2.)), r * sin(g));
}`,
  },
  mind: {
    rot: [0.3, 0, 0.2], scale: 1,
    glsl: `
vec3 mind(vec2 q){
  float g = (q.x / 3.2 + .5) * TAU, a = g * 7. + t * .22 + k * 2.1;
  float f = PI * .5 + 1.2 * sin(g * 4. + k * 2.1 + .3 * sin(t * .4)) + q.y * .052;
  return (.74 + k * .035) * vec3(sin(f) * cos(a), cos(f), sin(f) * sin(a));
}`,
  },
  crate: {
    rot: [0.5, 0.35, 0], scale: 0.98,
    glsl: `
vec3 crate(vec2 q){
  float u = q.x / 3.2 + .5, g = u * TAU * 3. + k * TAU / 3.;
  float c = cos(g), s = sin(g), R = .5 / pow(pow(abs(c), 8.) + pow(abs(s), 8.), .125);
  return turnY(vec3(R * c, (u - .5) * 1.2 + q.y * .06, R * s), t * .16);
}`,
  },
  infinity: {
    rot: [-0.25, 0.35, 0.12], scale: 1.05, half: 0.98,
    glsl: `
vec3 infPath(float g){ float s = sin(g), c = cos(g), n = 1. + s * s; return vec3(.86 * c / n, 1.15 * s * c / n, .2 * s); }
vec3 infinity(vec2 q){
  float g = (q.x / 3.2 + .5) * TAU + t * .14;
  vec3 c = infPath(g);
  return c + inPlane(normalize(infPath(g + .01) - c), .75) * (q.y + k * 2.2) * .058;
}`,
  },
  steps: {
    rot: [0.42, 0.62, 0], scale: 1, half: 0.98,
    glsl: `
vec3 steps(vec2 q){
  float s = (q.x / 3.2 + .5) * 7., f = floor(s), r = s - f;
  float x = (f + smoothstep(0., .55, r)) / 7., y = (f + smoothstep(.45, 1., r)) / 7.;
  return vec3((x - .5) * 1.6, (y - .5) * 1.2 + .03 * sin(t * .9 - s * .7 + k), k * .42 + q.y * .19);
}`,
  },
  arches: {
    rot: [-0.05, 0.6, 0], scale: 1.05,
    glsl: `
vec3 arches(vec2 q){
  float u = q.x / 3.2 + .5, g = mix(-.12, PI + .12, u);
  float R = (.55 - .2 * k) * (1. + .025 * sin(t * .8 + u * 6. + k * 2.));
  return vec3(R * cos(g), R * sin(g) - .32, q.y * .2 + k * .12);
}`,
  },
  question: {
    rot: [0, 0.3, 0], scale: 1.12,
    glsl: `
vec3 askPath(float u){
  if (u < .72) { float a = mix(PI * .98, -PI * .4, u / .72); return vec3(.36 * cos(a), .3 + .36 * sin(a), .1 * cos(a)); }
  float w = (u - .72) / .28;
  vec2 a = vec2(.111, -.042), b = vec2(0., -.09), c = vec2(0., -.4);
  vec2 p = mix(mix(a, b, w), mix(b, c, w), w);
  return vec3(p, .03 * (1. - w));
}
vec3 question(vec2 q){
  float u = q.x / 3.2 + .5;
  vec3 p;
  if (k > .5) { float g = u * TAU; p = vec3(.075 * cos(g), -.62 + .075 * sin(g), q.y * .1); }
  else { float s = u * .985; vec3 c = askPath(s); p = c + inPlane(normalize(askPath(s + .008) - c), .8) * (q.y + (k + .5) * 2.15) * .085; }
  return turnY(p, .35 * sin(t * .5));
}`,
  },
  buoy: {
    rot: [-0.45, 0.4, 0], scale: 1,
    glsl: `
vec3 buoy(vec2 q){
  float u = q.x / 3.2 + .5, f = u * TAU * 12., g = u * TAU + (k + q.y * .43) * TAU / 36. + t * .1;
  float r = .56 + .2 * cos(f);
  return vec3(r * cos(g), r * sin(g), .2 * sin(f));
}`,
  },
  bubble: {
    rot: [-0.2, 0.45, 0], scale: 1,
    glsl: `
vec3 bubble(vec2 q){
  float g = (q.x / 3.2 + .5) * TAU, c = cos(g), s = sin(g);
  float r = 1. / pow(pow(abs(c), 5.) + pow(abs(s), 5.), .2);
  float tail = exp(-pow((g - 4.05) * 5.5, 2.));
  float m = 1. - .2 * (k + 1.) + .015 * sin(t * .9 + k * 2.);
  return vec3(.76 * r * c * m - .1 * tail * m, .52 * r * s * m + .1 - .3 * tail * m, k * .06 + q.y * .13);
}`,
  },
  book: {
    rot: [0.7, -0.35, 0.08], scale: 1.02, half: 0.92,
    glsl: `
vec3 book(vec2 q){
  float u = q.x / 3.2 + .5, x = (u - .5) * 1.66, a = abs(x);
  float y = pow(a, .55) * (1. - .62 * a) * (.55 + .27 * k) + k * .09 + .05 * a * sin(t * .8 + u * 5. + k * 2.);
  return vec3(x * (1. - .05 * k), y - .2, q.y * .52);
}`,
  },
};
