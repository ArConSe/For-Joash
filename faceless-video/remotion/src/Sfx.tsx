import { createContext, useContext, useEffect, useState } from 'react';
import { Audio, Sequence, cancelRender, continueRender, delayRender, interpolate, staticFile, useVideoConfig } from 'remotion';

type Span = [number, number]; // seconds
const Speech = createContext<Span[]>([]);
const DUCK = 0.22; // how much of an effect is left while someone speaks

const sec = (t: string) => t.split(/[:,]/).reduce((a, x, i) => a + Number(x) * [3600, 60, 1, 0.001][i], 0);

/** Reads the episode's .srt so every <Sfx> inside goes quiet while a line is spoken. */
export const SpeechFromSrt: React.FC<{ src: string; children: React.ReactNode }> = ({ src, children }) => {
  const [spans, setSpans] = useState<Span[] | null>(null);
  const [wait] = useState(() => delayRender('captions'));
  useEffect(() => {
    fetch(staticFile(src))
      .then((r) => { if (!r.ok) throw new Error(`Missing public/${src}`); return r.text(); })
      .then((s) => {
        const found = [...s.matchAll(/([\d:,]+) --> ([\d:,]+)/g)].map((m): Span => [sec(m[1]), sec(m[2])]);
        if (!found.length) throw new Error(`No captions in public/${src}`);
        setSpans(found);
        continueRender(wait);
      })
      .catch(cancelRender);
  }, [src, wait]);
  return spans && <Speech.Provider value={spans}>{children}</Speech.Provider>;
};

/** One sound effect from public/sfx, starting at frame `at`. */
export const Sfx: React.FC<{ at: number; name: string; volume?: number }> = ({ at, name, volume = 0.6 }) => {
  const spans = useContext(Speech);
  const { fps } = useVideoConfig();
  const level = (f: number) => {
    const t = (at + f) / fps;
    // Distance in seconds to the nearest spoken line; 0 while speaking. Fades over 0.1 s.
    const gap = Math.min(...spans.map(([a, b]) => Math.max(a - t, t - b, 0)), 1);
    return volume * interpolate(gap, [0, 0.1], [DUCK, 1], { extrapolateRight: 'clamp' });
  };
  return <Sequence from={at} layout="none"><Audio src={staticFile(`sfx/${name}.wav`)} volume={level} /></Sequence>;
};
