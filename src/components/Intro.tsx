import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = spring({ frame, fps, from: 0, to: 1, durationInFrames: 40 });
  const titleY = interpolate(frame, [0, 40], [-60, 0], { extrapolateRight: 'clamp' });

  const subtitleOpacity = spring({ frame: frame - 20, fps, from: 0, to: 1, durationInFrames: 40 });
  const subtitleY = interpolate(frame, [20, 60], [-40, 0], { extrapolateRight: 'clamp' });

  const badgeScale = spring({ frame: frame - 40, fps, from: 0, to: 1, durationInFrames: 30 });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #0f1425 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Glow background */}
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Logo / Ícone BTC */}
      <div
        style={{
          fontSize: 80,
          opacity: badgeScale,
          transform: `scale(${badgeScale})`,
          marginBottom: 30,
          filter: 'drop-shadow(0 0 20px rgba(96, 165, 250, 0.8))',
        }}
      >
        ₿
      </div>

      {/* Título */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          fontSize: 72,
          fontWeight: 800,
          color: '#60a5fa',
          textAlign: 'center',
          letterSpacing: '-2px',
          textShadow: '0 0 40px rgba(96, 165, 250, 0.5)',
        }}
      >
        RADAR BTC
      </div>

      {/* Subtítulo */}
      <div
        style={{
          opacity: subtitleOpacity,
          transform: `translateY(${subtitleY}px)`,
          fontSize: 28,
          color: '#a0aec0',
          textAlign: 'center',
          marginTop: 16,
          maxWidth: 700,
        }}
      >
        Sistema de Alocação Inteligente para Bitcoin
      </div>
    </AbsoluteFill>
  );
};
