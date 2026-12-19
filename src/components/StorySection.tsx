import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { RedThreadCanvas } from './RedThreadCanvas';
import { AtmosphericParticles } from './AtmosphericParticles';

export const StorySection: React.FC = () => {
  const ref = React.useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  // Extended 440vh pacing so every boy-with-red-thread scene lingers smoothly
  // Scene 1: 0 -> 0.36
  const scene1Opacity = useTransform(scrollYProgress, [0, 0.08, 0.27, 0.38], [0.4, 1, 1, 0]);
  const scene1Scale = useTransform(scrollYProgress, [0, 0.38], [1.02, 1.1]);
  const scene1TextY = useTransform(scrollYProgress, [0, 0.35], [22, -16]);

  // Scene 2: 0.32 -> 0.72
  const scene2Opacity = useTransform(scrollYProgress, [0.3, 0.42, 0.62, 0.74], [0, 1, 1, 0]);
  const scene2Scale = useTransform(scrollYProgress, [0.3, 0.74], [1.03, 1.11]);
  const scene2TextY = useTransform(scrollYProgress, [0.34, 0.7], [26, -20]);

  // Scene 3: Pale misty sky + animated red thread stroke (0.68 -> 1)
  const scene3Opacity = useTransform(scrollYProgress, [0.66, 0.77, 0.96, 1], [0, 1, 1, 0.94]);
  const strokeDraw = useTransform(scrollYProgress, [0.7, 0.91], [0, 1]);
  const scene3TextOpacity = useTransform(scrollYProgress, [0.74, 0.84, 0.98], [0, 1, 1]);

  return (
    <section
      id="story"
      ref={ref}
      className="relative h-[440vh] w-full bg-[#dce8f5]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Scene 1: Anime boy looking across pastel clouds with glowing red thread */}
        <motion.div
          style={{ opacity: scene1Opacity, scale: scene1Scale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="./images/story-boy-1.jpg"
            alt="Anime boy in white shirt with glowing red thread looking across sunlit pastel clouds"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(16,28,58,0.32) 0%, rgba(255,220,235,0.08) 55%, rgba(12,24,48,0.2) 100%)',
            }}
          />
          <motion.div
            style={{ y: scene1TextY }}
            className="absolute inset-0 flex items-center justify-center px-6 text-center"
          >
            <h2 className="font-display text-shadow-cinematic max-w-2xl text-4xl font-light italic text-white sm:text-6xl">
              This is where my journey begins.
            </h2>
          </motion.div>
        </motion.div>

        {/* Scene 2: Anime boy with outstretched arms surrounded by swirling crimson ribbons */}
        <motion.div
          style={{ opacity: scene2Opacity, scale: scene2Scale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="./images/story-boy-1.jpg"
            alt="Anime boy in white shirt surrounded by glowing crimson silk ribbons against sunlit pastel clouds"
            className="h-full w-full -scale-x-100 object-cover object-[70%_center]"
          />
          <div className="pointer-events-none absolute inset-0">
            <RedThreadCanvas variant="hero" />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 45%, rgba(255,235,240,0.08) 0%, rgba(20,30,58,0.38) 100%)',
            }}
          />
          <motion.div
            style={{ y: scene2TextY }}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          >
            <p className="mb-3 text-[10px] font-medium tracking-[0.34em] text-white/90 uppercase text-shadow-soft">
              紐 · Two Worlds Connected
            </p>
            <h2 className="font-display text-shadow-cinematic max-w-3xl text-3xl leading-[1.2] font-light italic text-white sm:text-5xl">
              Enterprise IT and IoT hardware.
              <br />
              Two worlds, one red thread.
            </h2>
          </motion.div>
        </motion.div>

        {/* Scene 3: Pale misty-blue canvas with animated crimson thread swoosh */}
        <motion.div
          style={{ opacity: scene3Opacity }}
          className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-6 text-center"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 40%, #f4f9ff 0%, #dbeaf5 52%, #bdd6ea 100%)',
            }}
          />

          <svg
            viewBox="0 0 1200 420"
            className="pointer-events-none relative z-10 h-auto w-[min(94vw,980px)] overflow-visible"
            aria-hidden="true"
          >
            <motion.path
              d="M 80 250 C 260 110, 560 105, 760 185 C 940 255, 860 355, 650 320"
              fill="none"
              stroke="rgba(224, 52, 82, 0.25)"
              strokeWidth="18"
              strokeLinecap="round"
              style={{ pathLength: strokeDraw }}
            />
            <motion.path
              d="M 80 250 C 260 110, 560 105, 760 185 C 940 255, 860 355, 650 320"
              fill="none"
              stroke="#df2e4e"
              strokeWidth="4.5"
              strokeLinecap="round"
              style={{ pathLength: strokeDraw }}
            />
          </svg>

          <motion.div
            style={{ opacity: scene3TextOpacity }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
          >
            <p className="mb-3 text-[10px] font-semibold tracking-[0.34em] text-[#355276] uppercase">
              約束 · Precision &amp; Reliability
            </p>
            <h2 className="font-display max-w-3xl text-4xl font-normal italic tracking-tight text-[#1a2c44] sm:text-6xl">
              Every Solution Begins With Listening.
            </h2>
            <p className="mt-4 max-w-lg text-sm font-normal text-[#385373]/90">
              Guided by curiosity, sharpened by hands-on troubleshooting, and driven by dependable execution.
            </p>
          </motion.div>
        </motion.div>

        <AtmosphericParticles mode="petals" count={16} />
      </div>
    </section>
  );
};
