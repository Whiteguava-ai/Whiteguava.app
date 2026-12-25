import type { ShapeName } from '@/components/thread/cue';

/**
 * Shared between the assistant and the site-wide ribbon. A plain object, read
 * once per frame, so typing never re-renders the page to move the ribbon.
 */
export const askState = {
  open: false,
  /** Set when the visitor reaches for the launcher, so the first shape is built early. */
  warm: false,
  busy: false,
  /** On phones the ribbon moves up and shrinks once an answer is showing. */
  compact: false,
  shape: 'mind' as ShapeName,
  word: 'ask',
  /** Rises with every keystroke and settles again. */
  pop: 0,
};
