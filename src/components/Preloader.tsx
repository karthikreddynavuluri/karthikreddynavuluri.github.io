import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 2200;
    let raf = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, ((now - start) / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 280);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-6 text-center"
          style={{
            background:
              'linear-gradient(180deg, #06132c 0%, #0d346b 38%, #1e6fb8 68%, #7dbce8 88%, #dce5f2 100%)',
          }}
        >
          {/* Twin comet streak from the video preloader */}
          <svg
            viewBox="0 0 600 180"
            className="mb-4 h-28 w-[min(90vw,540px)] overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="cometA" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="55%" stopColor="rgba(185,230,255,0.65)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.98)" />
              </linearGradient>
            </defs>
            <motion.path
              d="M 105 142 Q 290 95 495 36"
              fill="none"
              stroke="url(#cometA)"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M 160 156 Q 315 112 455 62"
              fill="none"
              stroke="url(#cometA)"
              strokeWidth="1.2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.72 }}
              transition={{ duration: 1.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.85, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-3 text-[11px] font-medium tracking-[0.34em] text-sky-100 uppercase"
          >
            IT Infrastructure · IoT · ECE Graduate
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-display text-shadow-cinematic text-4xl font-normal tracking-tight text-white sm:text-6xl"
          >
            Every Layer, One Thread.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="mt-5 max-w-md text-[10px] tracking-[0.26em] text-white/80 uppercase"
          >
            From endpoint to circuit, crafted in the stars · Navuluri Karthik Reddy
          </motion.p>

          {/* Subtle progress track */}
          <div className="mt-10 h-[1.5px] w-40 overflow-hidden rounded-full bg-white/25">
            <div
              className="h-full rounded-full bg-white transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
