/*
 * Cues tell the site-wide ribbon what to become while a section is on screen.
 * Put {...cue('sphere')} on a section and a <Slot /> inside it: the ribbon takes
 * that shape and fits the slot. Sections without a slot pass an explicit pose.
 */
export type ShapeName =
  | 'flow' | 'apart' | 'folds' | 'helix' | 'wave' | 'sphere' | 'rings' | 'knot' | 'gears' | 'bow' | 'dna'
  | 'coins' | 'mind' | 'crate' | 'infinity' | 'steps' | 'arches' | 'question' | 'buoy' | 'bubble' | 'book';

/** x is a share of half the width, y runs from -1 (bottom) to 1 (top). */
export type Pose = { x: number; y: number; size: number };
export type CueSpec = {
  s: ShapeName | 'rest';
  /** Pale word shown behind the ribbon. */
  w?: string;
  /** Fills the page with red while this section is on screen. */
  flood?: boolean;
  /** Pose on wide and on narrow screens, when there is no slot. */
  at?: Pose;
  atNarrow?: Pose;
  rot?: [number, number, number];
  /** Multiplies the size taken from the slot. */
  scale?: number;
  hideNarrow?: boolean;
};

export const cue = (s: CueSpec['s'], opts: Omit<CueSpec, 's'> = {}) => ({ 'data-cue': JSON.stringify({ s, ...opts }) });

export const SERVICE_LOOK: Record<string, { shape: ShapeName; word: string }> = {
  'workplace-productivity': { shape: 'folds', word: 'work' },
  'cloud-infrastructure': { shape: 'helix', word: 'cloud' },
  'data-ai': { shape: 'wave', word: 'data' },
  security: { shape: 'sphere', word: 'secure' },
  'managed-support': { shape: 'rings', word: 'steady' },
  'cloud-marketplace': { shape: 'knot', word: 'choose' },
};
export const INDUSTRY_LOOK: Record<string, { shape: ShapeName; word: string }> = {
  manufacturing: { shape: 'gears', word: 'make' },
  retail: { shape: 'bow', word: 'sell' },
  healthcare: { shape: 'dna', word: 'care' },
  bfsi: { shape: 'coins', word: 'trust' },
};
