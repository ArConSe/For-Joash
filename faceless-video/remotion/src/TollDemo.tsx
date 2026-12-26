// Test of Remotion on episode 28: new motion and sounds on top of the finished video (0 to 20.1 s).
// Source clip: public/ep28.mp4 (not in git), copied from the project's videos folder.
import {
  AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, continueRender, delayRender,
  interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import { DigitRoll } from './shotcraft/DigitRoll';
import { FlashCut } from './shotcraft/FlashCut';

const wait = delayRender('font');
new FontFace('Mont', `url(${staticFile('montserrat-latin-800-normal.woff2')})`, { weight: '800' })
  .load().then((f) => { document.fonts.add(f); continueRender(wait); });

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const COUNT = [2, 21, 40]; // "Tatlo, dalawa, isa"
const SLAM = 110; // "Bagong bayad!"
const CUTS = [171, 282, 375];
const PRICE = 375;
const ROLL = 507; // "Sampung piso ang dagdag"

const Sfx: React.FC<{ at: number; name: string; volume?: number }> = ({ at, name, volume = 0.5 }) => (
  <Sequence from={at} layout="none"><Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} /></Sequence>
);

const Count: React.FC<{ n: number }> = ({ n }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 11, stiffness: 220 } });
  return (
    <AbsoluteFill style={{
      alignItems: 'center', top: 1290, fontSize: 320, lineHeight: 1, color: '#FFC21A',
      WebkitTextStroke: '26px #111', paintOrder: 'stroke fill',
      transform: `scale(${interpolate(s, [0, 1], [2.2, 1])})`, transformOrigin: '50% 160px',
      opacity: interpolate(f, [0, 3, 15, 19], [0, 1, 1, 0], clamp),
    }}>{n}</AbsoluteFill>
  );
};

const Coins: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      {Array.from({ length: 22 }, (_, i) => {
        const a = -Math.PI * random(`a${i}`);
        const v = 16 + 20 * random(`v${i}`);
        const flip = Math.abs(Math.cos(f * (0.15 + 0.2 * random(`r${i}`)) + i));
        return (
          <div key={i} style={{
            position: 'absolute', left: 700 + Math.cos(a) * v * f - 38, top: 900 + Math.sin(a) * v * f + 0.9 * f * f - 38,
            width: 76, height: 76, borderRadius: 38, background: '#FFC21A', border: '6px solid #111', boxSizing: 'border-box',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, color: '#111',
            transform: `scaleX(${Math.max(0.12, flip)})`,
          }}>P</div>
        );
      })}
    </AbsoluteFill>
  );
};

const PriceSign: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inn = spring({ frame: f, fps, config: { damping: 13, stiffness: 160 } });
  const roll = ROLL - PRICE;
  const stamp = spring({ frame: f - roll - 34, fps, config: { damping: 10, stiffness: 240 } });
  const swing = 5 * Math.exp(-f / 22) * Math.cos(f / 5);
  return (
    <div style={{
      position: 'absolute', left: 130, top: 428, width: 820, height: 322, background: '#fff', border: '9px solid #111',
      borderRadius: 30, boxSizing: 'border-box', color: '#111', transformOrigin: '50% -60px',
      transform: `scale(${1.18 - 0.18 * inn}) rotate(${swing}deg)`,
    }}>
      <div style={{ textAlign: 'center', fontSize: 46, marginTop: 16 }}>TOLL NG KOTSE</div>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', fontSize: 190, lineHeight: '218px', color: f >= roll ? '#D9232E' : '#111' }}>
        <span>P</span>
        {f < roll ? <span style={{ fontVariantNumeric: 'tabular-nums' }}>107</span>
          : <DigitRoll value="117" delay={roll} fontSize={190} color="#D9232E" />}
      </div>
      {f >= roll + 34 && (
        <div style={{
          position: 'absolute', right: -50, top: -44, background: '#FFC21A', border: '8px solid #111', borderRadius: 20,
          padding: '4px 24px', fontSize: 76, transform: `rotate(9deg) scale(${interpolate(stamp, [0, 1], [1.6, 1])})`,
        }}>+P10</div>
      )}
    </div>
  );
};

export const TollDemo: React.FC = () => {
  const f = useCurrentFrame();
  // Camera: a hard punch on "Bagong bayad!", then a slow push in every scene.
  const start = [0, ...CUTS].filter((c) => c <= f).pop() ?? 0;
  const punch = f >= SLAM && f < CUTS[0] ? 0.07 * Math.exp(-(f - SLAM) / 14) : 0;
  const push = start === 0 || start === PRICE ? 0 : interpolate(f - start, [0, 110], [0, 0.05], { ...clamp, easing: Easing.out(Easing.quad) });
  const shake = f >= SLAM && f < CUTS[0] ? 22 * Math.exp(-(f - SLAM) / 7) : 0;
  return (
    <AbsoluteFill style={{ background: '#111', fontFamily: 'Mont', fontWeight: 800 }}>
      <AbsoluteFill style={{
        transform: `translate(${shake * Math.sin(f * 2.3)}px, ${shake * Math.cos(f * 2.9)}px) scale(${1 + punch + push})`,
        transformOrigin: '50% 45%',
      }}>
        <OffthreadVideo src={staticFile('ep28.mp4')} />
      </AbsoluteFill>
      {COUNT.map((at, i) => <Sequence key={at} from={at} durationInFrames={20}><Count n={3 - i} /></Sequence>)}
      <Sequence from={SLAM} durationInFrames={CUTS[0] - SLAM}><Coins /></Sequence>
      <Sequence from={PRICE}><PriceSign /></Sequence>
      {CUTS.map((c) => <Sequence key={c} from={c - 4} durationInFrames={10}><FlashCut /></Sequence>)}

      {COUNT.map((at) => <Sfx key={at} at={at} name="tick" volume={0.8} />)}
      <Sfx at={SLAM} name="slam" />
      <Sfx at={SLAM + 2} name="coins" volume={0.45} />
      {CUTS.map((c) => <Sfx key={c} at={c - 4} name="swipe" volume={0.35} />)}
      <Sfx at={ROLL + 34} name="stamp" volume={0.6} />
    </AbsoluteFill>
  );
};
