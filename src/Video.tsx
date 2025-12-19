import { Composition } from 'remotion';
import NeonCountdown from './NeonCountdown';

export const RemotionVideo = () => (
  <Composition
    id="NeonCountdownVideo"
    component={NeonCountdown}
    durationInFrames={150} // 5 seconds at 30fps
    fps={30}
    width={1080}
    height={1920}
  />
);
