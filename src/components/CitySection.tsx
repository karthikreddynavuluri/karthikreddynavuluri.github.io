import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, Compass, Layers, Camera } from 'lucide-react';
import { CITY_HOTSPOTS } from '../data/portfolioData';

const iconMap = {
  origin: Compass,
  craft: Layers,
  philosophy: Sparkles,
  beyond: Camera,
};

export const CitySection: React.FC = () => {
  const ref = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [manualLock, setManualLock] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (manualLock) return;
    const nextIdx = Math.min(
      CITY_HOTSPOTS.length - 1,
      Math.max(0, Math.floor(v * CITY_HOTSPOTS.length))
    );
    setActiveIndex(nextIdx);
  });

  const selectHotspot = (idx: number) => {
    setManualLock(true);
    setActiveIndex(idx);
    setTimeout(() => setManualLock(false), 1800);
  };

  const active = CITY_HOTSPOTS[activeIndex];

  const handlePrev = () => {
    selectHotspot((activeIndex - 1 + CITY_HOTSPOTS.length) % CITY_HOTSPOTS.length);
  };

  const handleNext = () => {
    selectHotspot((activeIndex + 1) % CITY_HOTSPOTS.length);
  };

  return (
    <section
      id="about"
      ref={ref}
      className="relative h-[240vh] w-full bg-[#1e162e]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
      {/* Golden-hour Tokyo Skyline Background */}
      <div className="absolute inset-0">
        <img
          src="./images/city-sunset.jpg"
          alt="Golden hour Tokyo anime skyline with elevated train tracks and sunset"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(125deg, rgba(20,16,42,0.58) 0%, rgba(28,18,46,0.16) 48%, rgba(16,12,34,0.42) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, rgba(12,18,32,0.68) 100%)',
          }}
        />
      </div>

      {/* Connecting luminous pink thread SVG between city hotspots */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        aria-hidden="true"
      >
        <path
          d={`M ${CITY_HOTSPOTS.map((h) => `${h.x} ${h.y}`).join(' L ')}`}
          fill="none"
          stroke="rgba(255, 130, 155, 0.42)"
          strokeWidth="0.35"
          strokeDasharray="1.2 1.2"
        />
        <path
          d={`M ${CITY_HOTSPOTS[activeIndex].x} ${CITY_HOTSPOTS[activeIndex].y} Q 50 56 ${
            CITY_HOTSPOTS[(activeIndex + 1) % CITY_HOTSPOTS.length].x
          } ${CITY_HOTSPOTS[(activeIndex + 1) % CITY_HOTSPOTS.length].y}`}
          fill="none"
          stroke="rgba(255, 185, 120, 0.72)"
          strokeWidth="0.45"
        />
      </svg>

      {/* Interactive Glowing City Hotspot Pins */}
      <div className="pointer-events-none absolute inset-0 z-20 hidden md:block">
        {CITY_HOTSPOTS.map((spot, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => selectHotspot(idx)}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 group"
              aria-label={`View ${spot.label}`}
            >
              <span className="relative flex items-center gap-2 rounded-full border border-white/45 bg-[#11182c]/70 px-3 py-1 text-[10px] font-medium tracking-[0.16em] text-white uppercase backdrop-blur-md transition duration-300 group-hover:scale-105 group-hover:border-amber-200/80">
                <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                  {isSelected && (
                    <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-amber-300" />
                  )}
                  <span
                    className={`relative inline-flex h-2 w-2 rounded-full ${
                      isSelected ? 'bg-amber-300 shadow-[0_0_12px_#fcd34d]' : 'bg-white/80'
                    }`}
                  />
                </span>
                <span>{spot.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Content Layout */}
      <div className="relative z-30 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 py-28 md:grid-cols-12 md:px-12">
        {/* Left Editorial Block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-6 lg:col-span-5"
        >
          <p className="mb-3 flex items-center gap-3 text-[10.5px] font-medium tracking-[0.26em] text-amber-100/90 uppercase text-shadow-soft">
            <span>02</span>
            <span className="h-px w-8 bg-amber-100/50" />
            <span>The City</span>
            <span className="font-[var(--font-jp)] text-xs opacity-80">都市</span>
          </p>

          <h2 className="font-display text-shadow-cinematic text-5xl leading-[1.04] font-light text-white sm:text-6xl">
            A city of{' '}
            <span className="italic text-amber-100">small lights,</span>
            <br />
            each one a story.
          </h2>

          <p className="text-shadow-soft mt-5 max-w-md text-sm leading-relaxed text-white/88">
            Click or scroll slowly through the skyline lights to explore my IT support background, Wipro experience, IoT passion, and languages.
          </p>

          {/* Mobile Hotspot Switcher */}
          <div className="mt-6 flex flex-wrap gap-2 md:hidden">
            {CITY_HOTSPOTS.map((spot, idx) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => selectHotspot(idx)}
                className={`rounded-full px-3.5 py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase transition ${
                  idx === activeIndex
                    ? 'bg-amber-200 text-[#1a1528]'
                    : 'border border-white/30 bg-[#11182c]/60 text-white/85 backdrop-blur-md'
                }`}
              >
                {spot.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Spacer for skyline view on desktop */}
        <div className="hidden md:col-span-1 md:block lg:col-span-2" />

        {/* Right Floating Glass Narrative Card */}
        <div className="md:col-span-5">
          <AnimatePresence mode="wait">
            <motion.article
              key={active.id}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel rounded-2xl p-6 sm:p-7"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-200/35 bg-amber-200/12 px-3 py-1 text-[9.5px] font-semibold tracking-[0.2em] text-amber-100 uppercase">
                  {React.createElement(iconMap[active.icon], { className: 'h-3 w-3' })}
                  {active.eyebrow}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous city story"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:border-white/50 hover:bg-white/15 hover:text-white"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next city story"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:border-white/50 hover:bg-white/15 hover:text-white"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <h3 className="font-display text-3xl font-normal text-white">
                {active.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-white/85">
                {active.summary}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-white/65">
                {active.detail}
              </p>

              {/* Metrics Strip */}
              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/12 pt-4">
                {active.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-display text-xl font-medium text-amber-100">
                      {m.value}
                    </p>
                    <p className="text-[9.5px] tracking-[0.14em] text-white/60 uppercase">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Quick Dots */}
              <div className="mt-5 flex items-center gap-2">
                {CITY_HOTSPOTS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => selectHotspot(idx)}
                    aria-label={s.label}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? 'w-7 bg-gradient-to-r from-[#ff7a92] to-amber-200'
                        : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
      </div>
    </section>
  );
};
