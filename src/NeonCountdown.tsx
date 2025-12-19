import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from 'remotion';

const NeonCountdown: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Example animation: text opacity fade in
  const opacity = interpolate(frame, [0, fps], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <AbsoluteFill style={{ background: 'linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)' }}>
      <h1
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: 96,
          fontWeight: 'bold',
          color: '#fff',
          textAlign: 'center',
          opacity,
          textShadow: '2px 2px 8px rgba(0,0,0,0.3)',
          margin: 0
        }}
      >
        3...2...1...
      </h1>
    </AbsoluteFill>
  );
};

export default NeonCountdown;
