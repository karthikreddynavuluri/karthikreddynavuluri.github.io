import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { AtmosphericParticles } from './AtmosphericParticles';

export const RedThreadTransition: React.FC = () => {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.03, 1.1]);
  const textY = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [30, 0, -24]);

  return (
    <section
      id="red-thread"
      ref={ref}
      className="relative h-[170vh] w-full bg-[#2b6db0]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
      <motion.div style={{ scale }} className="absolute inset-0 will-change-transform">
        <img
          src="./images/red-thread-sky.jpg"
          alt="Braided crimson silk cord sweeping across bright sunlit anime clouds"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(16,32,62,0.18) 0%, rgba(10,24,52,0.34) 100%)',
          }}
        />
      </motion.div>

      <AtmosphericParticles mode="petals" count={18} />

      <motion.div
        style={{ y: textY }}
        className="relative z-20 mx-auto max-w-3xl px-6 text-center"
      >
        <p className="mb-3 text-[10.5px] font-medium tracking-[0.32em] text-white/95 uppercase text-shadow-soft">
          05 · The Red Thread · 糸
        </p>
        <h2 className="font-display text-shadow-cinematic text-4xl leading-[1.18] font-light italic text-white sm:text-6xl">
          From circuits &amp; sensors to the web.
        </h2>
        <p className="font-display text-shadow-soft mt-4 text-2xl font-light text-white/95 sm:text-3xl">
          These are the projects &amp; milestones I have built.
        </p>
      </motion.div>
      </div>
    </section>
  );
};
