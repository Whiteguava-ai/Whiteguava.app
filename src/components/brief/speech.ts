import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { askState } from '@/components/ask/store';

type Heard = { results: ArrayLike<ArrayLike<{ transcript: string }>> };
type Recogniser = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: Heard) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type Maker = new () => Recogniser;

const maker = () => {
  const w = window as unknown as { SpeechRecognition?: Maker; webkitSpeechRecognition?: Maker };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};
const never = () => () => {};

export const LANGUAGES = [
  { code: 'en-IN', label: 'English' },
  { code: 'hi-IN', label: 'हिन्दी' },
  { code: 'kn-IN', label: 'ಕನ್ನಡ' },
  { code: 'ta-IN', label: 'தமிழ்' },
  { code: 'te-IN', label: 'తెలుగు' },
];

const WHY: Record<string, string> = {
  'not-allowed': 'The microphone is blocked for this site. You can allow it in your browser, or type instead.',
  'service-not-allowed': 'Voice typing is switched off in this browser. Please type instead.',
  'audio-capture': 'We could not find a microphone. Please type instead.',
  network: 'Voice typing needs a connection we could not reach. Please type instead.',
  'no-speech': 'We did not hear anything. Tap the microphone and try again.',
};

/** Voice typing by the visitor's own browser. The words arrive as they are spoken. */
export function useSpeech(onWords: (all: string) => void) {
  const can = useSyncExternalStore(never, () => Boolean(maker()), () => false);
  const [on, setOn] = useState(false);
  const [problem, setProblem] = useState('');
  const rec = useRef<Recogniser | null>(null);
  const tell = useRef(onWords);
  useEffect(() => {
    tell.current = onWords;
  }, [onWords]);

  const stop = useCallback(() => rec.current?.stop(), []);
  const start = useCallback((lang: string, before: string) => {
    const Make = maker();
    if (!Make) return;
    rec.current?.abort();
    const r = new Make();
    r.lang = lang;
    r.interimResults = true;
    // Android repeats every earlier word when it listens without pause.
    r.continuous = !/android/i.test(navigator.userAgent);
    r.onresult = (e) => {
      const words = Array.from(e.results, (x) => x[0].transcript.trim()).join(' ');
      askState.pop = 1;
      tell.current([before.trim(), words].filter(Boolean).join(' '));
    };
    r.onerror = (e) => e.error !== 'aborted' && setProblem(WHY[e.error] ?? 'Voice typing stopped. You can type instead.');
    r.onend = () => {
      if (rec.current === r) {
        rec.current = null;
        setOn(false);
      }
    };
    rec.current = r;
    setProblem('');
    setOn(true);
    try {
      r.start();
    } catch {
      rec.current = null;
      setOn(false);
    }
  }, []);

  useEffect(() => () => rec.current?.abort(), []);
  return { can, on, problem, start, stop };
}
