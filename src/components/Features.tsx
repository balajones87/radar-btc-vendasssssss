import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

interface FeatureItemProps {
  icon: string;
  title: string;
  desc: string;
  delay: number;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ icon, title, desc, delay }) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [delay, delay + 25], [0, 1], { extrapolateRight: 'clamp' });
  const x = interpolate(frame, [delay, delay + 25], [-50, 0], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${x}px)`,
        display: 'flex',
        alignItems: 'flex-start',
        gap: 20,
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(96,165,250,0.2)',
        borderRadius: 12,
        padding: '24px 28px',
        width: '100%',
        maxWidth: 700,
      }}
    >
      <div style={{ fontSize: 36 }}>{icon}</div>
      <div>
        <div style={{ fontSize: 22, fontWeight: 700, color: '#60a5fa' }}>{title}</div>
        <div style={{ fontSize: 16, color: '#a0aec0', marginTop: 6 }}>{desc}</div>
      </div>
    </div>
  );
};

export const Features: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = spring({ frame, fps, from: 0, to: 1, durationInFrames: 25 });

  const features = [
    { icon: '📡', title: 'Sinal em Tempo Real', desc: 'Alertas automáticos de compra e venda baseados em dados on-chain', delay: 20 },
    { icon: '📊', title: 'Análise On-Chain', desc: 'Métricas avançadas da blockchain Bitcoin para decisões precisas', delay: 45 },
    { icon: '🔒', title: 'Gestão de Risco', desc: 'Proteja seu capital com alocação inteligente e stop loss dinâmico', delay: 70 },
    { icon: '⚡', title: 'Automação Total', desc: 'Execute operações automaticamente com integração de exchanges', delay: 95 },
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
        gap: 20,
        padding: '60px 80px',
      }}
    >
      <div
        style={{
          opacity: titleOpacity,
          fontSize: 40,
          fontWeight: 700,
          color: '#e0e0e0',
          marginBottom: 20,
        }}
      >
        Como Funciona
      </div>

      {features.map((f, i) => (
        <FeatureItem key={i} {...f} />
      ))}
    </AbsoluteFill>
  );
};
