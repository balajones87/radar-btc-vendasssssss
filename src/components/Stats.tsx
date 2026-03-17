import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

interface StatCardProps {
  value: string;
  label: string;
  delay: number;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ value, label, delay, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame: frame - delay, fps, from: 0, to: 1, durationInFrames: 35 });
  const opacity = interpolate(frame, [delay, delay + 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale})`,
        background: 'rgba(255,255,255,0.05)',
        border: `1px solid ${color}44`,
        borderRadius: 16,
        padding: '32px 40px',
        textAlign: 'center',
        backdropFilter: 'blur(10px)',
        minWidth: 220,
      }}
    >
      <div style={{ fontSize: 48, fontWeight: 800, color, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 16, color: '#a0aec0', marginTop: 8 }}>{label}</div>
    </div>
  );
};

export const Stats: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = spring({ frame, fps, from: 0, to: 1, durationInFrames: 30 });

  const stats = [
    { value: '+1.530.928%', label: 'Retorno em 14 anos', color: '#34d399', delay: 20 },
    { value: '14+', label: 'Anos de histórico', color: '#60a5fa', delay: 40 },
    { value: '99%', label: 'Acurácia do sinal', color: '#f59e0b', delay: 60 },
  ];

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #0f1425 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        gap: 60,
      }}
    >
      <div
        style={{
          opacity: titleOpacity,
          fontSize: 42,
          fontWeight: 700,
          color: '#e0e0e0',
          textAlign: 'center',
        }}
      >
        Resultados Comprovados
      </div>

      <div style={{ display: 'flex', gap: 32 }}>
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
