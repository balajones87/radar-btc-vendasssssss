import { Series } from 'remotion';
import { Intro } from './components/Intro';
import { Stats } from './components/Stats';
import { Features } from './components/Features';
import { CTA } from './components/CTA';

export const RadarBTC: React.FC = () => {
  return (
    <Series>
      <Series.Sequence durationInFrames={120}>
        <Intro />
      </Series.Sequence>
      <Series.Sequence durationInFrames={150}>
        <Stats />
      </Series.Sequence>
      <Series.Sequence durationInFrames={180}>
        <Features />
      </Series.Sequence>
      <Series.Sequence durationInFrames={150}>
        <CTA />
      </Series.Sequence>
    </Series>
  );
};
