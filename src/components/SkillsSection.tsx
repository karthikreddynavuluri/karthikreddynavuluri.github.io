import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { SKILL_STARS } from '../data/portfolioData';
import { AtmosphericParticles } from './AtmosphericParticles';

export const SkillsSection: React.FC = () => {
  const ref = useRef<HTMLElement | null>(null);
  const [selectedId, setSelectedId] = useState<string>('networking');
  const [manualLock, setManualLock] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (manualLock) return;
    const idx = Math.min(
      SKILL_STARS.length - 1,
      Math.max(0, Math.floor(v * SKILL_STARS.length))
    );
    setSelectedId(SKILL_STARS[idx].id);
  });

  const selectStar = (id: string) => {
    setManualLock(true);
    setSelectedId(id);
    setTimeout(() => setManualLock(false), 1800);
  };

  const selected = SKILL_STARS.find((s) => s.id === selectedId) ?? SKILL_STARS[2];

  // Build unique edge pairs for constellation lines
  const edges: { a: (typeof SKILL_STARS)[number]; b: (typeof SKILL_STARS)[number]; key: string }[] = [];
  const seen = new Set<string>();
  SKILL_STARS.forEach((star) => {
    star.connectedTo.forEach((targetId) => {
      const pairKey = [star.id, targetId].sort().join('--');
      if (seen.has(pairKey)) return;
      seen.add(pairKey);
      const target = SKILL_STARS.find((s) => s.id === targetId);
      if (target) edges.push({ a: star, b: target, key: pairKey });
    });
  });

  return (
    <section
      id="skills"
      ref={ref}
      className="relative h-[220vh] w-full bg-[#060e21]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden">
      {/* Moon, Spiral Galaxy & Snowy Mountains */}
      <div className="absolute inset-0">
        <img
          src="./images/skills-constellation.jpg"
          alt="Cosmic night sky with glowing moon, spiral galaxy, and snowy mountain peaks"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 55% 42%, rgba(20,38,84,0.12) 0%, rgba(5,10,24,0.55) 100%)',
          }}
        />
      </div>

      <AtmosphericParticles mode="stars" count={48} />

      {/* Interactive Constellation Map (SVG Lines + Glowing Star Nodes) */}
      <div className="pointer-events-none absolute inset-0 z-10 hidden md:block">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          {edges.map(({ a, b, key }) => {
            const isHighlighted = a.id === selectedId || b.id === selectedId;
            return (
              <line
                key={key}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={
                  isHighlighted
                    ? 'rgba(255, 224, 155, 0.82)'
                    : 'rgba(180, 215, 255, 0.28)'
                }
                strokeWidth={isHighlighted ? '0.28' : '0.14'}
                strokeDasharray={isHighlighted ? '0' : '0.8 0.8'}
              />
            );
          })}
        </svg>

        {SKILL_STARS.map((star) => {
          const isSelected = star.id === selectedId;
          const isConnected = selected.connectedTo.includes(star.id);
          const coreSize =
            star.size === 'lg' ? 'h-4 w-4' : star.size === 'md' ? 'h-3 w-3' : 'h-2.5 w-2.5';

          return (
            <button
              key={star.id}
              type="button"
              onClick={() => selectStar(star.id)}
              style={{ left: `${star.x}%`, top: `${star.y}%` }}
              className="pointer-events-auto group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
              aria-label={`Inspect ${star.label}`}
            >
              <span className="relative flex flex-col items-center">
                {/* Radiant halo */}
                <span
                  className={`relative flex items-center justify-center rounded-full transition duration-300 ${
                    isSelected ? 'scale-125' : 'group-hover:scale-115'
                  }`}
                >
                  <span
                    className={`absolute h-11 w-11 rounded-full transition-opacity duration-300 ${
                      isSelected
                        ? 'bg-amber-200/35 blur-md opacity-100'
                        : isConnected
                        ? 'bg-sky-200/30 blur-md opacity-90'
                        : 'bg-white/20 blur-md opacity-55 group-hover:opacity-100'
                    }`}
                  />
                  {isSelected && (
                    <span className="animate-pulse-ring absolute h-8 w-8 rounded-full border border-amber-200/80" />
                  )}
                  <span
                    className={`${coreSize} relative block rounded-full transition ${
                      isSelected
                        ? 'bg-amber-100 shadow-[0_0_24px_#fde68a,0_0_8px_#fff]'
                        : isConnected
                        ? 'bg-sky-100 shadow-[0_0_16px_#bae6fd]'
                        : 'bg-white shadow-[0_0_14px_rgba(255,255,255,0.9)]'
                    }`}
                  />
                </span>

                {/* Compact label pill */}
                <span
                  className={`mt-2.5 rounded-full border px-2.5 py-0.5 text-[8.5px] font-semibold tracking-[0.14em] whitespace-nowrap uppercase backdrop-blur-md transition ${
                    isSelected
                      ? 'border-amber-200/70 bg-[#121c34]/85 text-amber-100'
                      : 'border-white/20 bg-[#081224]/65 text-white/80 group-hover:border-white/50 group-hover:text-white'
                  }`}
                >
                  {star.shortLabel}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Foreground Copy & Detail Card */}
      <div className="relative z-20 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 px-6 pt-28 pb-10 md:grid-cols-12 md:px-12">
        {/* Top-Left Editorial Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="self-start md:col-span-4 md:pt-12"
        >
          <p className="mb-3 flex items-center gap-3 text-[10.5px] font-medium tracking-[0.26em] text-sky-200/90 uppercase">
            <span>04</span>
            <span className="h-px w-8 bg-sky-200/45" />
            <span>The Stars</span>
            <span className="font-[var(--font-jp)] text-xs opacity-85">星</span>
          </p>

          <h2 className="font-display text-shadow-cinematic text-4xl leading-[1.06] font-light text-white sm:text-5xl">
            Every skill, a star.
            <br />
            Together, a{' '}
            <span className="italic text-sky-100">constellation.</span>
          </h2>

          <p className="mt-4 max-w-xs text-xs leading-relaxed text-white/80 sm:text-sm">
            Scroll gently or touch a star to explore my Windows/Linux support, Active Directory, networking, and IoT skills.
          </p>
        </motion.div>

        <div className="hidden md:col-span-4 md:block" />

        {/* Right Floating Glass Skill Detail Panel */}
        <div className="md:col-span-4 md:self-end md:pb-8">
          <AnimatePresence mode="wait">
            <motion.aside
              key={selected.id}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="glass-panel rounded-2xl p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-[var(--font-jp)] text-2xl font-light text-amber-200/95">
                  {selected.kanji}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-sky-200/30 bg-sky-200/12 px-2.5 py-0.5 text-[9.5px] font-medium tracking-[0.16em] text-sky-100 uppercase">
                  <Sparkles className="h-2.5 w-2.5" />
                  {selected.years}
                </span>
              </div>

              <h3 className="font-display mt-2 text-2xl font-normal text-white">
                {selected.label}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-white/75">
                {selected.description}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-white/12 pt-4">
                {selected.tools.map((tool) => (
                  <div
                    key={tool}
                    className="flex items-center gap-2 text-xs font-medium text-white/90"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-200 shadow-[0_0_8px_#fde68a]" />
                    <span>{tool}</span>
                  </div>
                ))}
              </div>
            </motion.aside>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Filter Pills */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-2 px-6 pb-12 sm:justify-start sm:pl-20">
        {SKILL_STARS.map((star) => {
          const isSelected = star.id === selectedId;
          return (
            <button
              key={star.id}
              type="button"
              onClick={() => selectStar(star.id)}
              className={`rounded-full px-3 py-1 text-[10px] font-medium tracking-wide transition ${
                isSelected
                  ? 'bg-white text-[#0b1830] shadow-[0_0_18px_rgba(255,255,255,0.45)]'
                  : 'border border-white/25 bg-[#091326]/65 text-white/80 backdrop-blur-md hover:border-white/55 hover:text-white'
              }`}
            >
              # {star.label}
            </button>
          );
        })}
      </div>
      </div>
    </section>
  );
};
