import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

export const CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, from: 0.8, to: 1, durationInFrames: 40 });
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });

  const pulse = interpolate(
    Math.sin((frame / 30) * Math.PI),
    [-1, 1],
    [0.95, 1.05]
  );

  const btnOpacity = spring({ frame: frame - 30, fps, from: 0, to: 1, durationInFrames: 30 });
  const btnY = interpolate(frame, [30, 60], [30, 0], { extrapolateRight: 'clamp' });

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
      {/* Glow */}
      <div
        style={{
          position: 'absolute',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%)',
        }}
      />

      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          textAlign: 'center',
          zIndex: 1,
        }}
      >
        <div style={{ fontSize: 24, color: '#60a5fa', marginBottom: 16, letterSpacing: 4, textTransform: 'uppercase' }}>
          Comece Agora
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: '#e0e0e0',
            lineHeight: 1.1,
            maxWidth: 800,
          }}
        >
          Multiplique seu Bitcoin com{' '}
          <span style={{ color: '#34d399' }}>Inteligência</span>
        </div>

        <div style={{ fontSize: 22, color: '#a0aec0', marginTop: 20, marginBottom: 50 }}>
          Acesse o Radar BTC e receba sinais precisos em tempo real
        </div>

        {/* Botão CTA */}
        <div
          style={{
            opacity: btnOpacity,
            transform: `translateY(${btnY}px) scale(${pulse})`,
            display: 'inline-block',
            background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
            color: '#fff',
            fontSize: 24,
            fontWeight: 700,
            padding: '22px 60px',
            borderRadius: 50,
            boxShadow: '0 0 40px rgba(59,130,246,0.5)',
            letterSpacing: 1,
          }}
        >
          QUERO ACESSO AGORA →
        </div>
      </div>
    </AbsoluteFill>
  );
};
