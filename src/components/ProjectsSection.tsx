import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Github,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { RedThreadCanvas } from './RedThreadCanvas';

export const ProjectsSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedIdx = PROJECTS.findIndex((p) => p.id === selectedId);
  const selected: ProjectItem | null = selectedIdx >= 0 ? PROJECTS[selectedIdx] : null;

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedId(null);
      if (e.key === 'ArrowRight') {
        setSelectedId(PROJECTS[(selectedIdx + 1) % PROJECTS.length].id);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedId(
          PROJECTS[(selectedIdx - 1 + PROJECTS.length) % PROJECTS.length].id
        );
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected, selectedIdx]);

  const navigateProject = (dir: -1 | 1) => {
    if (selectedIdx < 0) return;
    const nextIdx = (selectedIdx + dir + PROJECTS.length) % PROJECTS.length;
    setSelectedId(PROJECTS[nextIdx].id);
  };

  return (
    <section
      id="projects"
      className="relative flex min-h-[135vh] w-full items-center justify-center overflow-hidden bg-[#2b6db0] px-6 py-36"
    >
      {/* Cloud Sky Background + Soft Pink Ribbon */}
      <div className="absolute inset-0">
        <img
          src="./images/musubi-sky.jpg"
          alt="Sunlit blue anime clouds with delicate silk thread"
          className="h-full w-full object-cover object-center opacity-92"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,44,86,0.28) 0%, rgba(16,38,76,0.18) 50%, rgba(10,22,48,0.48) 100%)',
          }}
        />
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 opacity-70">
        <RedThreadCanvas variant="story" />
      </div>

      {/* 3×2 Tall Glass Card Grid matching video frames 00:38–00:39 */}
      <div className="relative z-20 mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-2 flex items-center gap-2.5 text-[10px] font-medium tracking-[0.28em] text-white/95 uppercase text-shadow-soft">
              <span>06</span>
              <span className="h-px w-6 bg-white/60" />
              <span>Selected Work</span>
              <span className="font-[var(--font-jp)] text-xs opacity-90">作品</span>
            </p>
            <h2 className="font-display text-shadow-cinematic text-4xl font-light text-white sm:text-5xl">
              Crafted across <span className="italic text-pink-100">IoT, firmware &amp; web.</span>
            </h2>
          </div>
          <p className="text-shadow-soft text-xs tracking-wide text-white/90">
            Click any card to open the full case study
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => setSelectedId(project.id)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.07 }}
              className="group relative flex h-[300px] w-full flex-col justify-end overflow-hidden rounded-2xl border border-white/25 text-left shadow-[0_18px_48px_rgba(7,18,42,0.38)] transition duration-500 hover:-translate-y-1.5 hover:border-white/55 hover:shadow-[0_26px_60px_rgba(7,18,42,0.52)]"
            >
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 h-full w-full object-cover object-center transition duration-700 group-hover:scale-108"
              />
              {/* Dark bottom scrim */}
              <div
                className="absolute inset-0 transition duration-500"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(8,16,32,0.08) 0%, rgba(8,16,32,0.45) 52%, rgba(7,14,28,0.92) 100%)',
                }}
              />

              {/* Top-right subtle expand icon */}
              <span className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-[#0b1629]/45 text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                <ArrowUpRight className="h-4 w-4" />
              </span>

              <div className="relative z-10 p-5">
                <p className="text-[9px] font-semibold tracking-[0.22em] text-sky-200/95 uppercase">
                  {project.category} · {project.year}
                </p>
                <h3 className="font-display mt-1 text-3xl font-normal text-white">
                  {project.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/80">
                  {project.tagline}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/20 bg-white/12 px-2 py-0.5 text-[9px] font-medium text-white/90 backdrop-blur-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Full Split-Layout Project Detail Modal (matches video frames 00:40–00:41!) */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedId(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#091224]/82 p-4 backdrop-blur-xl sm:p-6"
          >
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-white/18 bg-[#0e1524] shadow-[0_32px_90px_rgba(0,0,0,0.68)] md:grid-cols-12"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#0b1322]/75 text-white/85 backdrop-blur-md transition hover:border-white/60 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Left 55% Artwork Panel */}
              <div className="relative min-h-[260px] md:col-span-7 md:min-h-[500px]">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e1524]/70 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#0e1524]/35" />
                <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-[#081224]/65 px-3.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-amber-100 uppercase backdrop-blur-md">
                  {selected.metrics}
                </span>
              </div>

              {/* Right 45% Details Panel */}
              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-[#ff8fa3] uppercase">
                    {selected.category} · {selected.year}
                  </p>
                  <h3 className="font-display mt-2 text-4xl font-normal text-white">
                    {selected.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-sky-200/90">
                    {selected.tagline}
                  </p>
                  <p className="mt-4 text-xs leading-relaxed text-white/75 sm:text-[13px]">
                    {selected.description}
                  </p>

                  {/* 2-col Highlights */}
                  <div className="mt-5 grid grid-cols-1 gap-2 border-t border-white/10 pt-4 sm:grid-cols-2">
                    {selected.highlights.map((h) => (
                      <div
                        key={h}
                        className="flex items-start gap-1.5 text-[11px] leading-snug text-white/80"
                      >
                        <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[#ff8fa3]" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stack Pills */}
                  <div className="mt-5">
                    <p className="mb-2 text-[9px] font-semibold tracking-[0.22em] text-white/50 uppercase">
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {selected.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/15 bg-white/8 px-2.5 py-0.5 text-[10px] text-white/88"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions + Prev/Next */}
                <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={selected.liveUrl}
                      onClick={() => setSelectedId(null)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-[10px] font-semibold tracking-[0.18em] text-[#0c1d38] uppercase transition hover:bg-sky-50"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={selected.repoUrl}
                      onClick={() => setSelectedId(null)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/8 px-4 py-2 text-[10px] font-medium tracking-[0.16em] text-white uppercase transition hover:border-white/55 hover:bg-white/15"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </a>
                  </div>

                  <div className="flex items-center justify-between text-[10px] tracking-[0.18em] text-white/55 uppercase">
                    <button
                      type="button"
                      onClick={() => navigateProject(-1)}
                      className="inline-flex items-center gap-1 transition hover:text-white"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      Prev Project
                    </button>
                    <span>
                      {String(selectedIdx + 1).padStart(2, '0')} /{' '}
                      {String(PROJECTS.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateProject(1)}
                      className="inline-flex items-center gap-1 transition hover:text-white"
                    >
                      Next Project
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
