import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { RedThreadCanvas } from './RedThreadCanvas';
import { AtmosphericParticles } from './AtmosphericParticles';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  ready: boolean;
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ ready, onOpenResume }) => {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 0.75, 1], [1, 1.12, 1.2]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const textY = useTransform(scrollYProgress, [0, 0.5, 1], ['0%', '-8%', '-28%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55, 0.88], [1, 1, 0]);
  const threadY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.18], [0.9, 0]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative h-[180vh] w-full bg-[#1a5da8]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Parallax Sky Background */}
        <motion.div
          style={{ scale: bgScale, y: bgY }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="./images/hero-sky.jpg"
            alt="Vibrant anime sky with cumulus clouds and comet"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 48%, rgba(16,42,86,0.18) 0%, rgba(10,30,68,0.3) 70%, rgba(6,16,38,0.48) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-32"
            style={{
              background: 'linear-gradient(180deg, transparent 0%, rgba(6,16,36,0.55) 100%)',
            }}
          />
        </motion.div>

        {/* Floating Sunlit Petals */}
        <AtmosphericParticles mode="petals" count={14} />

        {/* Undulating Crimson Red Thread (Musubi) across the Hero */}
        <motion.div
          style={{ y: threadY }}
          className="pointer-events-none absolute inset-0 z-10"
        >
          <RedThreadCanvas variant="hero" />
        </motion.div>

        {/* Central Typography Stack */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-20 mx-auto flex max-w-5xl flex-col items-center px-6 pt-12 text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 0.92, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-4 text-[10px] font-medium tracking-[0.28em] text-white uppercase text-shadow-soft sm:text-[11px]"
          >
            IT Support · IoT Innovation · Written in the Stars
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={ready ? { opacity: 0.92, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="font-display mb-1 text-lg font-light italic tracking-wide text-white/95 text-shadow-soft sm:text-xl"
          >
            Welcome to my world
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1.0, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-shadow-cinematic text-[clamp(2.85rem,7.8vw,6.4rem)] leading-[0.98] font-light tracking-[-0.01em] text-white"
          >
            {PROFILE.fullName}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={ready ? { opacity: 0.95, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-4 text-[11px] font-medium tracking-[0.32em] text-white uppercase text-shadow-soft"
          >
            Desktop Support Associate · BTech ECE
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 0.95, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.62 }}
            className="font-display text-shadow-soft mt-5 text-2xl font-normal italic text-white sm:text-3xl"
          >
            Keeping Systems Alive, Building Tomorrow’s IoT.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 0.88 } : {}}
            transition={{ duration: 0.8, delay: 0.72 }}
            className="mt-2 max-w-lg text-xs font-normal tracking-wide text-white/90 text-shadow-soft sm:text-[13px]"
          >
            From Windows & Linux enterprise support at Wipro to hands-on Arduino, ESP8266 & web projects.
          </motion.p>

          {/* Three Sleek Pill CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.85 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollTo('celestial')}
              className="rounded-full bg-white px-6 py-2.5 text-[10.5px] font-semibold tracking-[0.18em] text-[#0c2142] uppercase shadow-[0_0_28px_rgba(255,255,255,0.55)] transition hover:scale-[1.03] hover:bg-sky-50"
            >
              Begin the Journey
            </button>
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="rounded-full border border-white/45 bg-[#0a1830]/42 px-6 py-2.5 text-[10.5px] font-medium tracking-[0.18em] text-white uppercase backdrop-blur-md transition hover:scale-[1.03] hover:border-white/75 hover:bg-[#0a1830]/65"
            >
              View Projects
            </button>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/45 bg-[#0a1830]/42 px-6 py-2.5 text-[10.5px] font-medium tracking-[0.18em] text-white uppercase backdrop-blur-md transition hover:scale-[1.03] hover:border-white/75 hover:bg-[#0a1830]/65"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="rounded-full border border-[#ff8fa3]/70 bg-[#e03a58]/28 px-6 py-2.5 text-[10.5px] font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-md transition hover:scale-[1.03] hover:border-[#ffb3c2] hover:bg-[#e03a58]/50"
            >
              Resume
            </button>
          </motion.div>
        </motion.div>

        {/* Bottom Scroll Cue */}
        <motion.button
          type="button"
          onClick={() => scrollTo('celestial')}
          style={{ opacity: hintOpacity }}
          className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[9.5px] font-medium tracking-[0.26em] text-white/90 uppercase text-shadow-soft transition hover:text-white"
        >
          <span>Scroll slowly to explore</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </motion.button>
      </div>
    </section>
  );
};
