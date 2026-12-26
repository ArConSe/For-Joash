// The "after" look for Balitang Kulot, as reusable pieces. Example: TollDemo.tsx.
import {
  AbsoluteFill, Easing, OffthreadVideo, Sequence, continueRender, delayRender,
  interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import { DigitRoll } from './shotcraft/DigitRoll';
import { FlashCut } from './shotcraft/FlashCut';

const wait = delayRender('font');
new FontFace('Mont', `url(${staticFile('montserrat-latin-800-normal.woff2')})`, { weight: '800' })
  .load().then((f) => { document.fonts.add(f); continueRender(wait); });

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const INK = '#111';
const GOLD = '#FFC21A';
const RED = '#D9232E';

/**
 * The finished episode with camera moves: a punch and shake at each frame in `hits`, a flash at each
 * scene change in `cuts`, and a slow push inside scenes, except those that start at a frame in `still`
 * (use `still` where an overlay must stay lined up with the drawing).
 */
export const Episode: React.FC<{ src: string; cuts: number[]; hits?: number[]; still?: number[]; children?: React.ReactNode }> = ({
  src, cuts, hits = [], still = [], children,
}) => {
  const f = useCurrentFrame();
  const start = [0, ...cuts].filter((c) => c <= f).pop() ?? 0;
  const hit = hits.filter((h) => h <= f && h >= start).pop();
  const age = hit === undefined ? Infinity : f - hit;
  const shake = 22 * Math.exp(-age / 7);
  const push = still.includes(start) ? 0
    : interpolate(f - start, [0, 110], [0, 0.05], { ...clamp, easing: Easing.out(Easing.quad) });
  return (
    <AbsoluteFill style={{ background: INK, fontFamily: 'Mont', fontWeight: 800 }}>
      <AbsoluteFill style={{
        transform: `translate(${shake * Math.sin(f * 2.3)}px, ${shake * Math.cos(f * 2.9)}px) scale(${1 + push + 0.07 * Math.exp(-age / 14)})`,
        transformOrigin: '50% 45%',
      }}>
        <OffthreadVideo src={staticFile(src)} />
      </AbsoluteFill>
      {children}
      {cuts.map((c) => <Sequence key={c} from={c - 4} durationInFrames={10}><FlashCut /></Sequence>)}
    </AbsoluteFill>
  );
};

/** A big number or short word that slams in and is gone after 20 frames. */
export const Pop: React.FC<{ at: number; y?: number; children: React.ReactNode }> = ({ at, y = 1290, children }) => (
  <Sequence from={at} durationInFrames={20}><PopInner y={y}>{children}</PopInner></Sequence>
);
const PopInner: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 11, stiffness: 220 } });
  return (
    <AbsoluteFill style={{
      alignItems: 'center', top: y, fontSize: 320, lineHeight: 1, color: GOLD,
      WebkitTextStroke: `26px ${INK}`, paintOrder: 'stroke fill',
      transform: `scale(${interpolate(s, [0, 1], [2.2, 1])})`, transformOrigin: '50% 160px',
      opacity: interpolate(f, [0, 3, 15, 19], [0, 1, 1, 0], clamp),
    }}>{children}</AbsoluteFill>
  );
};

/** Peso coins that burst out of a point and fall. */
export const Coins: React.FC<{ at: number; x: number; y: number; count?: number }> = ({ at, x, y, count = 22 }) => (
  <Sequence from={at} durationInFrames={60}><CoinsInner {...{ x, y, count }} /></Sequence>
);
const CoinsInner: React.FC<{ x: number; y: number; count: number }> = ({ x, y, count }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      {Array.from({ length: count }, (_, i) => {
        const a = -Math.PI * random(`a${i}`);
        const v = 16 + 20 * random(`v${i}`);
        const flip = Math.abs(Math.cos(f * (0.15 + 0.2 * random(`r${i}`)) + i));
        return (
          <div key={i} style={{
            position: 'absolute', left: x + Math.cos(a) * v * f - 38, top: y + Math.sin(a) * v * f + 0.9 * f * f - 38,
            width: 76, height: 76, borderRadius: 38, background: GOLD, border: `6px solid ${INK}`, boxSizing: 'border-box',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, color: INK,
            transform: `scaleX(${Math.max(0.12, flip)})`,
          }}>P</div>
        );
      })}
    </AbsoluteFill>
  );
};

/** A hanging sign whose number rolls from `was` to `now` (digits only) at frame `roll`, then gets a stamp. */
export const NumberSign: React.FC<{
  from: number; to: number; roll: number; label: string; was: string; now: string; prefix?: string; stamp?: string; top?: number;
}> = ({ from, to, top = 428, ...p }) => (
  <Sequence from={from} durationInFrames={to - from}><SignInner {...p} top={top} roll={p.roll - from} /></Sequence>
);
const SignInner: React.FC<{ top: number; roll: number; label: string; was: string; now: string; prefix?: string; stamp?: string }> = ({
  top, roll, label, was, now, prefix = 'P', stamp,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inn = spring({ frame: f, fps, config: { damping: 13, stiffness: 160 } });
  const hit = spring({ frame: f - roll - 34, fps, config: { damping: 10, stiffness: 240 } });
  const swing = 5 * Math.exp(-f / 22) * Math.cos(f / 5);
  const size = Math.min(190, 1000 / (prefix.length + Math.max(was.length, now.length)));
  return (
    <div style={{
      position: 'absolute', left: 130, top, width: 820, height: 322, background: '#fff', border: `9px solid ${INK}`,
      borderRadius: 30, boxSizing: 'border-box', color: INK, transformOrigin: '50% -60px',
      transform: `scale(${1.18 - 0.18 * inn}) rotate(${swing}deg)`,
    }}>
      <div style={{ textAlign: 'center', fontSize: 46, marginTop: 16 }}>{label}</div>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: size, height: 218, lineHeight: 1.15, color: f >= roll ? RED : INK }}>
        <span>{prefix}</span>
        {f < roll ? <span style={{ fontVariantNumeric: 'tabular-nums' }}>{was}</span>
          : <DigitRoll value={now} delay={roll} fontSize={size} color={RED} />}
      </div>
      {stamp && f >= roll + 34 && (
        <div style={{
          position: 'absolute', right: -50, top: -44, background: GOLD, border: `8px solid ${INK}`, borderRadius: 20,
          padding: '4px 24px', fontSize: 76, transform: `rotate(9deg) scale(${interpolate(hit, [0, 1], [1.6, 1])})`,
        }}>{stamp}</div>
      )}
    </div>
  );
};
