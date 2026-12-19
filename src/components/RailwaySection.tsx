import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion';
import { MapPin, Calendar, TrainFront, CheckCircle2 } from 'lucide-react';
import { RAILWAY_STATIONS } from '../data/portfolioData';
import { AtmosphericParticles } from './AtmosphericParticles';

export const RailwaySection: React.FC = () => {
  const ref = useRef<HTMLElement | null>(null);
  const [stationIdx, setStationIdx] = useState(0);
  const [manualLock, setManualLock] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (manualLock) return;
    const nextIdx = Math.min(
      RAILWAY_STATIONS.length - 1,
      Math.max(0, Math.floor(v * RAILWAY_STATIONS.length))
    );
    setStationIdx(nextIdx);
  });

  const selectStation = (idx: number) => {
    setManualLock(true);
    setStationIdx(idx);
    setTimeout(() => setManualLock(false), 1800);
  };

  const station = RAILWAY_STATIONS[stationIdx];

  return (
    <section
      id="experience"
      ref={ref}
      className="relative h-[260vh] w-full bg-[#2b4d82]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden">
        {/* Sunny Rural Sakura Railway Background — zooms forward gently per station! */}
        <motion.div
          animate={{ scale: station.trainScale }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="./images/railway-sakura.jpg"
            alt="Sunny Japanese rural railway crossing with cherry blossoms and approaching express train"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(12,24,48,0.28) 0%, rgba(12,24,48,0.08) 50%, rgba(9,16,32,0.72) 100%)',
            }}
          />
        </motion.div>

        <AtmosphericParticles mode="petals" count={18} />

        {/* Main Content Row */}
        <div className="relative z-20 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 px-6 pt-24 pb-6 lg:grid-cols-12 lg:px-12">
          {/* Top-Left Glass Title Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="flex items-center gap-2.5 text-[10px] font-medium tracking-[0.26em] text-sky-100/90 uppercase">
                <span>03</span>
                <span className="h-px w-6 bg-white/40" />
                <span>The Railway</span>
                <span className="font-[var(--font-jp)] text-xs opacity-85">鉄道</span>
              </p>

              {/* Live Signal Light */}
              <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-2.5 py-1">
                <span
                  className={`h-2 w-2 rounded-full transition ${
                    station.signalState === 'green'
                      ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                      : 'bg-emerald-950'
                  }`}
                />
                <span
                  className={`h-2 w-2 rounded-full transition ${
                    station.signalState === 'amber'
                      ? 'bg-amber-400 shadow-[0_0_8px_#fbbf24]'
                      : 'bg-amber-950'
                  }`}
                />
                <span
                  className={`h-2 w-2 rounded-full transition ${
                    station.signalState === 'red'
                      ? 'bg-rose-500 shadow-[0_0_8px_#f43f5e]'
                      : 'bg-rose-950'
                  }`}
                />
              </div>
            </div>

            <h2 className="font-display text-4xl leading-[1.06] font-light text-white sm:text-5xl">
              Every role, a{' '}
              <span className="italic text-[#ffb3c2]">station</span> on the line.
            </h2>

            <p className="mt-4 text-xs leading-relaxed text-white/75 sm:text-sm">
              Scroll slowly or pick any stop below to ride through workshops, internships, IoT builds, and my Desktop Support role at Wipro.
            </p>
          </motion.div>

          <div className="hidden lg:col-span-2 lg:block" />

          {/* Right Floating Glass Role Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.article
                key={station.id}
                initial={{ opacity: 0, x: 24, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -18, scale: 0.98 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel rounded-2xl p-6 sm:p-7"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.18em] text-sky-100/80 uppercase">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3 w-3 text-[#ff8fa3]" />
                    {station.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3 w-3 text-sky-200" />
                    {station.location}
                  </span>
                </div>

                <h3 className="font-display text-3xl font-normal text-white sm:text-[32px]">
                  {station.role}
                </h3>
                <p className="mt-1 text-xs font-medium tracking-[0.16em] text-[#ffb3c2] uppercase">
                  {station.company}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-white/85 sm:text-sm">
                  {station.summary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-white/12 pt-3.5">
                  {station.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-snug text-white/80"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff8fa3]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {station.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/18 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Interactive Horizontal Railway Timeline Track */}
        <div className="relative z-20 mx-auto w-full max-w-6xl px-6 pb-12">
          <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {RAILWAY_STATIONS.map((st, idx) => {
              const isActive = idx === stationIdx;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => selectStation(idx)}
                  className={`rounded-xl px-4 py-2.5 text-left transition-all duration-300 ${
                    isActive
                      ? 'scale-[1.03] bg-white text-[#0c1d38] shadow-[0_8px_28px_rgba(255,255,255,0.42)]'
                      : 'border border-white/40 bg-white/75 text-[#1a2c44] backdrop-blur-md hover:bg-white/92'
                  }`}
                >
                  <p className="text-[9.5px] font-semibold tracking-[0.2em] text-[#cf3050] uppercase">
                    {st.shortLabel}
                  </p>
                  <p className="mt-0.5 truncate font-display text-base font-semibold">
                    {st.company}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="relative h-2.5 w-full rounded-full border border-white/30 bg-[#0b1629]/65 backdrop-blur-md">
            <motion.div
              animate={{ width: `${station.trackProgress}%` }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-[#ff6b86] via-white to-sky-200 shadow-[0_0_14px_rgba(255,255,255,0.7)]"
            />
            <motion.div
              animate={{ left: `${station.trackProgress}%` }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60 bg-white p-1 text-[#0c1d38] shadow-[0_0_18px_rgba(255,255,255,0.9)]"
            >
              <TrainFront className="h-3.5 w-3.5" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
