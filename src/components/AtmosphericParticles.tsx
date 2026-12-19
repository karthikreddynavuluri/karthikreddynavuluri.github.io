import React, { useMemo } from 'react';

interface AtmosphericParticlesProps {
  mode: 'petals' | 'stars' | 'embers';
  count?: number;
}

export const AtmosphericParticles: React.FC<AtmosphericParticlesProps> = ({
  mode,
  count = 20,
}) => {
  const items = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      // Deterministic pseudo-random distribution so particles don't jump on re-render
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((i * 3571 + 12347) % 233280) / 233280;
      const r3 = ((i * 6133 + 8191) % 233280) / 233280;
      const r4 = ((i * 7919 + 2911) % 233280) / 233280;
      return {
        id: i,
        left: `${(r1 * 108).toFixed(2)}%`,
        top: `${(r2 * 100).toFixed(2)}%`,
        size: mode === 'petals' ? 7 + r3 * 9 : mode === 'embers' ? 2 + r3 * 3.5 : 1.5 + r3 * 2.5,
        duration: mode === 'petals' ? 11 + r4 * 12 : 2.8 + r4 * 4.5,
        delay: -(r1 * 14),
        opacity: 0.4 + r2 * 0.55,
      };
    });
  }, [mode, count]);

  if (mode === 'petals') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {items.map((p) => (
          <span
            key={p.id}
            style={{
              left: p.left,
              top: '-6%',
              width: `${p.size}px`,
              height: `${p.size * 0.62}px`,
              background:
                p.id % 3 === 0
                  ? 'linear-gradient(135deg, rgba(255,105,135,0.92), rgba(224,48,80,0.75))'
                  : 'linear-gradient(135deg, rgba(255,204,218,0.92), rgba(255,138,166,0.75))',
              borderRadius: '80% 10% 80% 10%',
              animation: `driftPetal ${p.duration}s linear ${p.delay}s infinite`,
              filter: 'drop-shadow(0 0 6px rgba(255, 130, 160, 0.35))',
            }}
            className="absolute block"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map((p) => (
        <span
          key={p.id}
          style={
            {
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              '--twinkle-dur': `${p.duration}s`,
              '--twinkle-delay': `${p.delay}s`,
              background:
                mode === 'embers'
                  ? 'radial-gradient(circle, rgba(255,235,195,1) 0%, rgba(255,175,115,0.3) 65%, transparent 100%)'
                  : 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(165,220,255,0.45) 60%, transparent 100%)',
            } as React.CSSProperties
          }
          className="animate-twinkle absolute rounded-full"
        />
      ))}

      {mode === 'stars' && (
        <>
          <span
            style={{ '--shoot-dur': '7.5s', '--shoot-delay': '1s' } as React.CSSProperties}
            className="animate-shooting-star absolute top-[18%] right-[12%] h-[2px] w-[140px] rounded-full bg-gradient-to-r from-white via-sky-200 to-transparent opacity-0 shadow-[0_0_12px_rgba(175,230,255,0.9)]"
          />
          <span
            style={{ '--shoot-dur': '9.5s', '--shoot-delay': '4.2s' } as React.CSSProperties}
            className="animate-shooting-star absolute top-[34%] right-[26%] h-[1.5px] w-[105px] rounded-full bg-gradient-to-r from-white via-indigo-200 to-transparent opacity-0 shadow-[0_0_10px_rgba(195,225,255,0.8)]"
          />
        </>
      )}
    </div>
  );
};
