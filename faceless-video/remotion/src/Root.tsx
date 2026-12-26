import { Composition } from 'remotion';
import { TollDemo } from './TollDemo';

export const Root: React.FC = () => (
  <Composition id="TollDemo" component={TollDemo} width={1080} height={1920} fps={30} durationInFrames={872} />
);
