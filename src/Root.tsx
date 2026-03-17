import { Composition } from 'remotion';
import { RadarBTC } from './RadarBTC';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RadarBTC"
        component={RadarBTC}
        durationInFrames={600}  // 20 segundos a 30fps
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
