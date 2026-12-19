import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { RedThreadCanvas } from './RedThreadCanvas';
import { AtmosphericParticles } from './AtmosphericParticles';

export const CelestialInterlude: React.FC = () => {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.02, 1.09, 1.16]);
  const textY = useTransform(scrollYProgress, [0, 0.5, 1], [24, 0, -28]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.22, 0.72, 0.95], [0.55, 1, 1, 0]);

  return (
    <section
      id="celestial"
      ref={ref}
      className="relative h-[170vh] w-full bg-[#04122d]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        <motion.div style={{ scale }} className="absolute inset-0 will-change-transform">
          <img
            src="./images/night-comet.jpg"
            alt="Deep indigo night sky with diagonal blue comet trail"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(4,16,42,0.52) 0%, rgba(5,18,46,0.18) 50%, rgba(7,17,34,0.48) 100%)',
            }}
          />
        </motion.div>

        <AtmosphericParticles mode="stars" count={42} />

        <div className="pointer-events-none absolute inset-0 z-10">
          <RedThreadCanvas variant="cosmic" />
        </div>

        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-20 mx-auto max-w-3xl px-6 text-center"
        >
          <p className="mb-3 text-[10px] font-medium tracking-[0.34em] text-sky-200/85 uppercase">
            星雲 · The Celestial Journey
          </p>
          <h2 className="font-display text-shadow-cinematic text-4xl leading-[1.15] font-light italic text-white sm:text-6xl">
            Somewhere Between Troubleshooting &amp; Innovation...
          </h2>
        </motion.div>
      </div>
    </section>
  );
};
