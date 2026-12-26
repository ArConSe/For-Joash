// Example: the new look and sounds on top of finished episode 28 (0 to 29 s).
// Source clip: public/ep28.mp4 (not in git), copied from the project's videos folder.
import { Coins, Episode, NumberSign, Pop } from './Kit';
import { Sfx, SpeechFromSrt } from './Sfx';

const COUNT = [2, 21, 40]; // "Tatlo, dalawa, isa"
const SLAM = 110; // "Bagong bayad!"
const CUTS = [171, 282, 375, 603, 745];
const ROLL = 507; // "Sampung piso ang dagdag"

export const TollDemo: React.FC = () => (
  <Episode src="ep28.mp4" cuts={CUTS} hits={[SLAM, 851]} still={[0, 375]}>
    {COUNT.map((at, i) => <Pop key={at} at={at}>{3 - i}</Pop>)}
    <Coins at={SLAM} x={700} y={900} />
    <NumberSign from={375} to={603} roll={ROLL} label="TOLL NG KOTSE" was="107" now="117" stamp="+P10" />
    <Coins at={851} x={870} y={1300} />

    <SpeechFromSrt src="ep28.srt">
      {/* On the action: these overlap the voice, so they are turned down automatically. */}
      {COUNT.map((at) => <Sfx key={at} at={at} name="tick" volume={0.9} />)}
      <Sfx at={SLAM} name="slam" />
      {Array.from({ length: 8 }, (_, i) => <Sfx key={i} at={ROLL + i * 4} name="click" />)}
      <Sfx at={ROLL + 34} name="stamp" />
      {CUTS.map((c) => <Sfx key={c} at={c - 4} name="swipe" volume={0.4} />)}
      {/* The punch of each scene, placed in the pause right after the line. */}
      <Sfx at={156} name="popper" volume={0.35} />
      <Sfx at={266} name="door" />
      <Sfx at={357} name="coin" volume={0.5} />
      <Sfx at={588} name="cash" volume={1} />
      <Sfx at={731} name="boing" />
      <Sfx at={851} name="blast" />
      <Sfx at={855} name="coins" />
    </SpeechFromSrt>
  </Episode>
);
